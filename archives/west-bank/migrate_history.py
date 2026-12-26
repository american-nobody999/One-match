"""Preview or append approved West Bank history. No browser or network required."""
import argparse
import json
import re
import sys
import unicodedata
from datetime import date
from pathlib import Path
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
DIRECTORY = HERE.parents[1] / "js/west-bank-communities.js"
HISTORY = HERE / "history.js"
PREFIX = "window.WEST_BANK_HISTORY = "
FLAGS = ("paragraphs", "emphasizeFinalParagraph")


def read_array(path, prefix):
    # Parse only the JSON literal. Never execute JavaScript from a batch.
    text = path.read_text(encoding="utf-8").split(prefix, 1)[1].strip()
    rows = json.loads(text.removesuffix(";"))
    if not isinstance(rows, list):
        raise ValueError("Expected an array in " + str(path))
    return rows


def require_text(row, field):
    value = row.get(field)
    if not isinstance(value, str) or not value.strip():
        raise ValueError("Missing or invalid " + field)
    return value


def validate(row, regions):
    if not isinstance(row, dict):
        raise ValueError("Expected a report object")
    community = require_text(row, "communityId")
    if community not in regions:
        raise ValueError("Unknown communityId: " + community)
    region = regions[community]
    if row.get("regionId", region) != region:
        raise ValueError("Region does not match community")
    day = require_text(row, "date")
    if not re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", day):
        raise ValueError("Expected date YYYY-MM-DD")
    date.fromisoformat(day)
    identifier = row.get("id", f"{community}-{day}")
    if not isinstance(identifier, str) or not re.fullmatch(r"[a-zA-Z0-9][a-zA-Z0-9._-]*", identifier):
        raise ValueError("Invalid report ID")
    for key in ("textEn", "textAr"):
        require_text(row, key)
    for key in ("dateLabelEn", "dateLabelAr"):
        if key in row:
            require_text(row, key)
    for key in FLAGS:
        if key in row and not isinstance(row[key], bool):
            raise ValueError("Expected boolean " + key)
    if not isinstance(row.get("sources"), list):
        raise ValueError("Expected a sources array")
    for source in row["sources"]:
        if not isinstance(source, dict):
            raise ValueError("Expected a source object")
        require_text(source, "labelEn")
        require_text(source, "labelAr")
        if "url" in source and source["url"] is None:
            continue
        url = require_text(source, "url")
        parts = urlsplit(url)
        if parts.scheme not in ("https", "http") or not parts.hostname or re.search(r"\s", url):
            raise ValueError("Invalid source URL: " + url)
    return dict(row, id=identifier, regionId=region)


def fingerprint(row):
    # Ignore incidental spacing and Unicode composition only during comparison.
    def normalize(value):
        if isinstance(value, str):
            lines = unicodedata.normalize("NFC", value).strip().splitlines()
            return "\n".join(" ".join(line.split()) for line in lines)
        if isinstance(value, dict):
            return {k: normalize(v) for k, v in value.items()}
        if isinstance(value, list):
            return [normalize(v) for v in value]
        return value

    content = dict.fromkeys(FLAGS, False)
    content.update(row)
    del content["id"]
    return json.dumps(normalize(content), sort_keys=True, ensure_ascii=False)


def migrate(communities, existing, batch):
    regions = {c["id"]: c["regionId"] for c in communities}
    if len(regions) != len(communities):
        raise ValueError("Duplicate community ID in directory")
    if not isinstance(batch, list):
        raise ValueError("Batch must be a JSON array")
    rows = list(existing)
    by_id = {}
    payloads = set()
    for row in existing:
        key = fingerprint(row)
        if row["id"] in by_id or key in payloads:
            raise ValueError("Duplicate in existing history: " + row["id"])
        by_id[row["id"]] = key
        payloads.add(key)

    result = dict(inserted=0, skipped=0, conflicting=0, rejected=0, issues=[])
    for position, item in enumerate(batch, 1):
        try:
            row = validate(item, regions)
        except ValueError as error:
            result["rejected"] += 1
            result["issues"].append({"row": position, "reason": str(error)})
            continue
        key = fingerprint(row)
        identifier = row["id"]
        if identifier in by_id and by_id[identifier] != key:
            result["conflicting"] += 1
            result["issues"].append({"row": position, "id": identifier,
                                     "reason": "Same ID, different payload. Review manually."})
        elif key in payloads:
            result["skipped"] += 1
        else:
            rows.append(row)
            by_id[identifier] = key
            payloads.add(key)
            result["inserted"] += 1
    return rows, result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    source = parser.add_mutually_exclusive_group(required=True)
    source.add_argument("--previous", action="store_true", help="Read previousReports only")
    source.add_argument("--batch", type=argparse.FileType("r", encoding="utf-8"), help="JSON array or - for stdin")
    parser.add_argument("--write", action="store_true", help="Apply a clean batch atomically")
    args = parser.parse_args()
    communities = read_array(DIRECTORY, "window.WEST_BANK_COMMUNITIES = ")
    if args.previous:
        batch = [dict(update, communityId=c["id"]) for c in communities for update in c.get("previousReports", [])]
    else:
        batch = json.load(args.batch)
    if not HISTORY.exists() and not args.previous:
        parser.error("Missing history.js. Restore the archive before adding new batches.")
    existing = read_array(HISTORY, PREFIX) if HISTORY.exists() else []
    rows, result = migrate(communities, existing, batch)
    result["written"] = False
    blocked = result["conflicting"] or result["rejected"]
    if args.write and not blocked and result["inserted"]:
        temp = HISTORY.with_suffix(".js.tmp")
        with temp.open("x", encoding="utf-8") as stream:
            stream.write(PREFIX + json.dumps(rows, ensure_ascii=False, indent=2) + ";\n")
        temp.replace(HISTORY)
        result["written"] = True
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return int(bool(blocked))


if __name__ == "__main__":
    sys.exit(main())
