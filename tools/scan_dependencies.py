
import argparse
from collections import Counter, defaultdict
from datetime import datetime, timezone
from html.parser import HTMLParser
import json
import os
from pathlib import Path, PurePosixPath
import re
import tempfile
from urllib.parse import unquote, urljoin, urlsplit

OUTPUT = "data/command-center/dependencies.json"
INVENTORY = "data/command-center/inventory.json"
MANIFEST = "archives/manifest.json"
SKIP = {"node_modules", "__pycache__", "venv", "env", "tmp", "temp", "cache",
        "backups", "preserved", "private", "secrets", "credentials", "dist-cache"}
PRIVATE = re.compile(r"(?:^|[._-])(?:credentials?|secrets?|passwords?|tokens?|config|private|api[_-]?key|local|backup|tmp)(?:[._-]|$)", re.I)
TYPES = {
    "html": "html htm", "css": "css", "javascript": "js mjs cjs", "json": "json",
    "python": "py", "image": "png jpg jpeg gif svg webp avif ico bmp apng",
    "font": "woff woff2 ttf otf eot", "audio": "ogg wav mp3 aac m4a flac",
    "video": "mp4 webm mov m4v ogv", "resource": "pdf vtt wasm webmanifest xml csv glb obj srt"
}
EXTENSIONS = {ext: group for group, names in TYPES.items() for ext in names.split()}
LIMITS = [
    "Static references only. External hosts are untested and URLs are reduced to host names.",
    "JavaScript, CSS and tool patterns are heuristic. Runtime conditions and computed values may be unknown.",
    "Runtime reachability includes possible loads, not a trace of requests. Navigation is excluded.",
    "A file without an inbound reference may still be used."
]


def private_path(path: str) -> bool:
    return any(part.startswith((".", "~", "#")) or part.endswith(("~", ".bak", ".swp")) or part.lower() in SKIP or PRIVATE.search(part)
               for part in path.split("/") if part not in ("", ".", ".."))


def kind(path):
    return EXTENSIONS.get(PurePosixPath(path).suffix[1:].lower())


def discover(root: Path):
    """Only retain eligible regular files. Report exclusions by reason, never private names."""
    files, skipped = {}, Counter()

    def visit(folder):
        for item in sorted(folder.iterdir()):
            path = item.relative_to(root).as_posix()
            if item.is_symlink():
                skipped["symlink"] += 1
            elif path == OUTPUT:
                continue  # The output must never influence its own scan.
            elif private_path(path):
                skipped["excluded"] += 1
            elif item.is_dir():
                if path == "docs":
                    skipped["documentation"] += 1
                else:
                    visit(item)
            elif item.is_file() and kind(path):
                files[path] = {"type": kind(path)}
            else:
                skipped["other"] += 1
    visit(root)
    return files, dict(sorted(skipped.items()))


def safe_file(root, path):
    """Guard catalog-only docs and output locations, including ancestor links."""
    if not path or path.startswith("/") or "\\" in path or ".." in path.split("/"):
        raise ValueError("Unsafe repository path")
    target = root
    for part in path.split("/"):
        target = target / part
        if target.is_symlink():
            raise ValueError("Symbolic link in protected path")
    return target


def local_path(base: str, path: str):
    """Normalize a URL path without silently clamping traversal at the repository root."""
    parts = [] if path.startswith("/") else base.split("/")[:-1]
    for part in path.split("/"):
        if part in ("", "."):
            continue
        if part == "..":
            if not parts:
                return None
            parts.pop()
        else:
            parts.append(part)
    if not parts:
        return ""
    return "/".join(parts) + ("/" if path.endswith(("/", "/.", "/..")) or path in (".", "..") else "")


class Resolver:
    def __init__(self, files, prefix="/"):
        self.files = files
        self.prefix = prefix
        self.folded = defaultdict(list)
        for path in files:
            self.folded[path.casefold()].append(path)

    def resolve(self, raw, base, directory=False):
        """Return status and a safe destination. Never open a referenced path."""
        if raw is None:
            return "dynamic", None
        raw = raw.strip()
        if raw.startswith("#") and not base.startswith(("https://", "http://", "//")):
            return "fragment", None
        if base.startswith(("https://", "http://", "//")):
            raw = urljoin(base, raw)
        try:
            url = urlsplit(raw)
            if url.scheme in ("http", "https") or (not url.scheme and url.netloc):
                host = url.hostname or ""
                if re.fullmatch(r"[a-z0-9.-]+", host):
                    return "external", host
                return "external", None
        except ValueError:
            return "unsupported", None
        if url.scheme in ("data", "mailto", "tel"):
            return url.scheme, None
        if url.scheme or url.netloc:
            return "unsupported", None
        path = unquote(url.path)
        if not path:
            return "fragment", None
        if re.search(r"[\\\x00-\x1f?#]", path) or re.match(r"^/(?:Users|home|private|etc|var|tmp|Volumes|opt|root)/", path, re.I):
            return "blocked", None
        if path.startswith("/") and self.prefix != "/":
            if not path.startswith(self.prefix):
                return "outside-base", None
            path = "/" + path[len(self.prefix):]
        target = local_path(base, path)
        if target is None or private_path(target) or re.match(r"^(users|home|volumes|etc|var|opt|root)/", target, re.I):
            return "blocked", None
        if directory:
            return "base", target
        if not target or target.endswith("/"):
            target += "index.html"
        if target in self.files:
            return "verified", target
        matches = self.folded.get(target.casefold())
        if matches:
            return "case-mismatch", target
        if not kind(target) or target.startswith(("docs/", "tools/")) or "@" in target:
            return "review", None
        return "missing", target


# Each observation is (relationship, URL or None, evidence line, resolution basis).
def line_at(text, offset, first=1):
    return first + text.count("\n", 0, offset)


def blank(match):
    return re.sub(r"[^\n]", " ", match.group())


CSS_URL = re.compile(r"""
    @import\s+(?P<quote>["'])(?P<sheet>.*?)(?P=quote)
    | (?P<import>@import\s+)?url\(\s*
      (?:"(?P<double>[^"]*)"|'(?P<single>[^']*)'|(?P<plain>[^)'"]+))\s*\)
    """, re.I | re.X)


def css_refs(text, first=1):
    text = re.sub(r"/\*.*?\*/", blank, text, flags=re.S)
    for match in CSS_URL.finditer(text):
        target = match["sheet"] or match["double"] or match["single"] or match["plain"]
        if target and not target.lower().startswith("data:"):
            label = "css-import" if match["sheet"] or match["import"] else "css-url"
            yield label, target, line_at(text, match.start(), first), "file"


JS_TOKENS = re.compile(r"""//[^\n]*|/\*.*?\*/|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`""", re.S)
JS_CALL = re.compile(r"""\b(?P<call>fetch|import|loadCatalog|new\s+URL|new\s+Audio)\s*\(\s*
    |\b(?P<module>import|export)\s+(?:[^;'"\x60()]{0,400}?\bfrom\s*)?(?=['"\x60])
    |\.(?P<attr>src|href|poster)\s*=(?!=)\s*
    |(?P<source_key>["']url["']|\burl)\s*:\s*
    |\b(?P<field>imagePath|imageUrl|imageSrc|mediaUrl|destinationUrl|secondaryDestinationUrl|src|href|poster|embedUrl)\s*:\s*
    |\.setAttribute\(\s*['"](?P<setter>src|href|poster)['"]\s*,\s*
    """, re.X)


def js_refs(text, first=1, catalog_loader=False):
    """Recognize a small set of expressions outside strings and comments."""
    strings = {}
    def mask(match):
        if match.group()[0] == "/":
            return blank(match)
        strings[match.start()] = match
        if match.group() in ('"url"', "'url'", '"src"', "'src'", '"href"', "'href'", '"poster"', "'poster'"):
            return match.group()
        return match.group()[0] + blank(match)[1:-1] + match.group()[-1]
    masked = JS_TOKENS.sub(mask, text)
    for match in JS_CALL.finditer(masked):
        line = line_at(text, match.start(), first)
        call = match["call"]
        literal = strings.get(match.end())
        value = None
        tail = ""
        if literal:
            tail = masked[literal.end():].lstrip()
            raw = literal.group()[1:-1]
            # A variable fragment or query does not change the underlying local file.
            path = re.split(r"[?#]", raw, 1)[0]
            if "${" not in path and not tail.startswith("+"):
                value = raw
        if match["source_key"]:
            if value and value.startswith(("https://", "http://", "//")):
                yield "js-link", value, line, "document"
        elif match["module"] or call == "import":
            if value and not value.startswith((".", "/", "http:", "https:")):
                value = None  # Bare module names require import-map knowledge.
            yield "module", value, line, "file"
        elif call == "loadCatalog":
            if catalog_loader and value and re.fullmatch("[a-z-]+", value):
                yield "catalog-load", "data/command-center/" + value + ".json", line, "document"
        elif call == "fetch":
            if catalog_loader and text[match.end():].startswith("'data/command-center/' + name + '.json'"):
                continue
            yield "fetch", value, line, "document"
        elif call and call.endswith("URL"):
            if value and re.match(r",\s*(document\.currentScript\.src|import\.meta\.url)\b", tail):
                yield "script-url", value, line, "file"
            elif value and re.match(r",\s*document\.baseURI\b", tail):
                yield "document-url", value, line, "document"
            elif not value:
                yield "computed-url", None, line, "document"
        else:
            field = match["field"] or match["attr"] or match["setter"] or ""
            if match["field"] and not value:
                continue
            if value == "" or (value and value.startswith("data:")):
                continue
            label = "js-link" if field in ("href", "destinationUrl", "secondaryDestinationUrl") else "js-media"
            if label == "js-link" and value and value.split("#")[0].endswith(".svg"):
                label = "js-media"
            yield label, value, line, "document"


def srcset_urls(value):
    # A data URL can contain its own comma. Skip it as one URL token.
    while value.strip(" ,"):
        value = value.lstrip(" ,")
        pieces = value.split(None, 1)
        if not pieces:
            break
        url = pieces[0]
        value = pieces[1] if len(pieces) > 1 else ""
        if not url.lower().startswith("data:"):
            yield url.rstrip(",")
        if not url.endswith(","):
            value = value.partition(",")[2]


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = []
        self.base = None
        self.inline = None
        self.collection = None
        self.document = False

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        line = self.getpos()[0]
        if tag in ("html", "body"):
            self.document = True
        if tag == "base" and self.base is None:
            self.base = values.get("href")
        if tag == "main":
            self.collection = values.get("data-archive-collection")
        if tag == "style":
            self.inline = "style"
        if tag == "script" and not values.get("src") and (values.get("type") or "").lower() in (
                "", "module", "text/javascript", "application/javascript"):
            self.inline = "script"
        for attr, value in attrs:
            if not value or (value.lower().startswith("data:") and not attr.endswith("srcset")):
                continue
            if attr == "style":
                self.refs.extend(css_refs(value, line))
                continue
            if attr in ("srcset", "data-srcset"):
                self.refs.extend(("srcset", url, line, "file") for url in srcset_urls(value))
                continue
            if attr == "href" and tag in ("a", "area"):
                label = "link"
            elif attr == "href" and tag == "link":
                rel = (values.get("rel") or "").lower().split()
                label = "stylesheet" if "stylesheet" in rel else "link" if "canonical" in rel else "resource"
            elif attr in ("href", "xlink:href") and tag in ("use", "image"):
                label = "svg"
            elif attr == "src":
                label = {"script": "script", "iframe": "embed", "embed": "embed"}.get(tag, "media")
            elif tag == "object" and attr == "data":
                label = "embed"
            elif attr in ("poster", "data-src", "data-video-src", "data-intro-src", "data-flyer-image",
                          "data-lazy-src", "data-creator-video", "data-poster", "data-original"):
                label = attr
            elif attr == "action" and tag == "form":
                label = "link"
            else:
                continue
            self.refs.append((label, value, line, "file"))

    def handle_endtag(self, tag):
        if self.inline == tag:
            self.inline = None

    def handle_data(self, data):
        if self.inline:
            extract = js_refs if self.inline == "script" else css_refs
            self.refs.extend(extract(data, self.getpos()[0]))

def catalog_refs(path, data):
    """Only supported schemas establish file relationships. Never traverse free text."""
    if path == MANIFEST:
        for record in data["series"].values():
            for target in record["months"].values():
                yield "archive-month", target, record.get("collection", ""), "file"
    elif path == INVENTORY:
        for item in data["pages"]:
            yield "directory-entry", item["path"], item["id"], "root"
    elif path == "data/command-center/missions.json":
        for group in data["groups"]:
            for component in group["components"]:
                for key in ("page", "archive"):
                    if component.get(key):
                        yield "mission-" + key, component[key], component["id"], "root"
    elif path == "data/command-center/projects.json":
        for asset in data.get("shared", []):
            yield "project-file", asset, "shared", "root"
        for project in data["projects"]:
            deps = project["dependencies"]
            if project.get("page") and project["page"] not in deps["planned"]:
                yield "project-page", project["page"], project["id"], "root"
            for key in ("files", "shared", "planned"):
                for asset in deps[key]:
                    yield "planned" if key == "planned" else "project-file", asset, project["id"], "root"


def tool_refs(path, text):
    """Recognize only the two documented migration layouts, without executing them."""
    if path not in ("archives/gaza/migrate_history.py", "archives/west-bank/migrate_history.py"):
        return
    for line, source in enumerate(text.splitlines(), 1):
        match = re.fullmatch(r'DIRECTORY = HERE\.parents\[1\] / "(js/[a-z-]+\.js)"', source)
        if match:
            yield "tool-input", match[1], line, "root"
        if source == 'HISTORY = HERE / "history.js"':
            yield "tool-input", "history.js", line, "file"
        if source.strip() == "temp.replace(HISTORY)":
            yield "tool-output", "history.js", line, "file"


def parse_sources(root, files):
    refs, bases, collections, catalog = {}, {}, {}, []
    for path, record in sorted(files.items()):
        category = record["type"]
        if category not in ("html", "css", "javascript", "json", "python"):
            continue
        text = (root / path).read_text(encoding="utf-8-sig")
        if category == "html":
            parser = PageParser()
            parser.feed(text)
            parser.close()
            record["form"] = "document" if parser.document else "support"
            if parser.collection:
                collections[path] = parser.collection
            elif 'id="archive-entry-dialog"' in text:
                collections[path] = "ok-series"
            refs[path] = parser.refs
            if parser.base:
                bases[path] = parser.base
        elif category == "css":
            refs[path] = list(css_refs(text))
        elif category == "javascript":
            known = path == "js/leslie-updates.js" and "fetch('data/command-center/' + name + '.json')" in text
            refs[path] = list(js_refs(text, catalog_loader=known))
        elif category == "json":
            data = json.loads(text)
            refs[path] = list(catalog_refs(path, data))
            if path == INVENTORY:
                catalog = data["pages"]
        else:
            record["localOnly"] = True
            refs[path] = list(tool_refs(path, text))
    return refs, bases, collections, catalog


def join_inventory(root, files, pages):
    seen, ids, absent = set(), set(), []
    for item in pages:
        path, identifier = item["path"], item["id"]
        if (not re.fullmatch(r"(?:[a-zA-Z0-9_-]+/)*[a-zA-Z0-9_-]+\.html", path)
                or not re.fullmatch(r"[a-z0-9._-]+", identifier)
                or path in seen or identifier in ids or private_path(path)):
            raise ValueError("Invalid or duplicate inventory entry")
        seen.add(path)
        ids.add(identifier)
        if path.startswith("docs/") and safe_file(root, path).is_file():
            files[path] = {"type": "html", "form": "support", "localOnly": True}
        if path not in files:
            absent.append(path)
            continue
        files[path]["pageId"] = identifier
        if item.get("role") == "fragment":
            files[path]["form"] = "fragment"
    html = {path for path, record in files.items() if record["type"] == "html"}
    return {"entries": len(seen), "absent": sorted(absent), "unlisted": sorted(html - seen)}


def context_for(label):
    if label.startswith("tool-"):
        return "development"
    if label in ("link", "js-link", "directory-entry", "mission-page", "mission-archive", "project-page"):
        return "navigation"
    if label in ("project-file", "planned"):
        return "reference"
    return "runtime"


def edge_for(resolver, origin, ref, base, document=None):
    label, raw, evidence, basis = ref
    status, target = resolver.resolve(raw, base)
    if status == "data":
        return None
    if label == "planned" and status in ("missing", "verified"):
        status = "planned"
    edge = {"from": origin, "relation": label, "context": context_for(label), "status": status}
    if isinstance(evidence, int):
        edge["line"] = evidence
    elif evidence and re.fullmatch(r"[a-z0-9._-]+", evidence):
        edge["collection" if label == "archive-month" else "record"] = evidence
    if document:
        edge["document"] = document
    if status == "external":
        if target:
            edge["host"] = target
    elif target:
        edge["to"] = target
        if status == "case-mismatch":
            edge["candidates"] = sorted(resolver.folded[target.casefold()])
        if target in resolver.files and resolver.files[target].get("localOnly"):
            edge["context"] = "development"
    if status == "verified" and (label.startswith(("js-", "tool-")) or label in (
            "catalog-load", "script-url", "document-url") or (raw or "").startswith("/")):
        edge["status"] = "inferred"
    return edge


def runtime(edge):
    return (edge["context"] == "runtime" and edge["status"] in ("verified", "inferred"))


def build_edges(files, refs, bases, collections, resolver):
    """Resolve file-based edges once. Defer document-sensitive JS until consumers are known."""
    outgoing, deferred = defaultdict(list), defaultdict(list)
    for page, raw in bases.items():
        if raw.startswith(("http://", "https://", "//")):
            continue
        status, target = resolver.resolve(raw, page, directory=True)
        bases[page] = target if status == "base" else page if status == "fragment" else None

    def add(origin, ref, base, doc=None):
        if base is None:
            ref = (ref[0], None, ref[2], ref[3])
        edge = edge_for(resolver, origin, ref, base, doc)
        if edge:
            outgoing[origin].append(edge)
            if edge["relation"] == "archive-month" and runtime(edge):
                files[edge["to"]]["form"] = "fragment"

    for path, observations in refs.items():
        for ref in observations:
            if ref[3] == "document" and files[path]["type"] == "javascript":
                deferred[path].append(ref)
            else:
                add(path, ref, "" if ref[3] == "root" else bases.get(path, path))

    reached = set()
    for page, record in sorted(files.items()):
        if record.get("form") != "document":
            continue
        pending, visited = [page], set()
        while pending:
            origin = pending.pop()
            if origin in visited:
                continue
            visited.add(origin)
            if origin in deferred:
                reached.add(origin)
                for ref in deferred[origin]:
                    # Do not duplicate external or indeterminate expressions for each page.
                    if ref[1] is None or ref[1].startswith(("http:", "https:", "//")):
                        continue
                    add(origin, ref, bases.get(page, page), page)
            for edge in outgoing[origin]:
                if follows(edge, page, collections) and files[edge["to"]]["type"] != "html":
                    pending.append(edge["to"])

    for path, observations in deferred.items():
        for ref in observations:
            if ref[1] is None or ref[1].startswith(("http:", "https:", "//")):
                add(path, ref, path)
            elif path not in reached:
                add(path, ref, None)

    # Preserve occurrence counts without repeating identical evidence on a single line.
    unique = {}
    for links in outgoing.values():
        for edge in links:
            key = json.dumps(edge, sort_keys=True)
            if key in unique:
                unique[key]["occurrences"] = unique[key].get("occurrences", 1) + 1
            else:
                unique[key] = edge
    return sorted(unique.values(), key=lambda e: (e["from"], e.get("line", 0), json.dumps(e, sort_keys=True)))


def follows(edge, page, collections):
    if not runtime(edge) or edge.get("document", page) != page:
        return False
    if edge["relation"] == "archive-month" and "collection" in edge:
        return edge["collection"] == collections.get(page)
    return True


def circular_imports(files, edges):
    """Find back edges in CSS or module imports, even outside page entry points."""
    finished, active, cycles = set(), set(), []
    for path in sorted(files):
        if path in finished:
            continue
        stack = [(path, iter(files[path]["outgoing"]))]
        active.add(path)
        while stack:
            origin, numbers = stack[-1]
            number = next(numbers, None)
            if number is None:
                active.remove(origin)
                finished.add(origin)
                stack.pop()
                continue
            edge = edges[number]
            if edge["relation"] not in ("css-import", "module") or not runtime(edge):
                continue
            target = edge["to"]
            if target in active:
                cycles.append(number)
            elif target not in finished:
                active.add(target)
                stack.append((target, iter(files[target]["outgoing"])))
    return sorted(cycles)


def index_graph(files, edges, collections):
    """Index edge numbers in both directions, then walk runtime edges per document."""
    issues = defaultdict(list)
    for path, record in files.items():
        record.update(outgoing=[], incoming=[])
    for number, edge in enumerate(edges):
        files[edge["from"]]["outgoing"].append(number)
        if edge.get("to") in files:
            files[edge["to"]]["incoming"].append(number)
        if edge["status"] not in ("verified", "inferred", "external", "fragment", "tel", "mailto"):
            issues[edge["status"]].append(number)

    cycles = circular_imports(files, edges)
    if cycles:
        issues["circular-import"] = cycles

    consumers = defaultdict(list)
    for page, record in sorted(files.items()):
        if record.get("form") != "document":
            continue
        pending, visited, direct = [page], set(), set()
        while pending:
            origin = pending.pop()
            if origin in visited:
                continue
            visited.add(origin)
            for number in files[origin]["outgoing"]:
                edge = edges[number]
                if not follows(edge, page, collections):
                    continue
                target = edge["to"]
                if origin == page:
                    direct.add(target)
                pending.append(target)
        visited.discard(page)
        record["transitive"] = sorted(visited - direct)
        for target in visited:
            consumers[target].append(page)
    for path, users in consumers.items():
        files[path]["usedBy"] = users
    shared = {path: len(users) for path, users in consumers.items() if len(users) > 1}
    return dict(issues), shared


def scan(root: Path, prefix="/"):
    root = Path(root).resolve(strict=True)
    if not root.is_dir() or not re.fullmatch(r"/(?:[\w-]+/)*", prefix):
        raise ValueError("Expected a directory and a deployment prefix such as /site/")
    safe_file(root, OUTPUT)
    files, skipped = discover(root)
    refs, bases, collections, catalog = parse_sources(root, files)
    inventory = join_inventory(root, files, catalog)
    edges = build_edges(files, refs, bases, collections, Resolver(files, prefix))
    issues, shared = index_graph(files, edges, collections)
    counts = Counter(r["type"] for r in files.values())
    forms = Counter(r["form"] for r in files.values() if "form" in r)
    result = {
        "version": 1, "scannedUTC": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "deploymentPrefix": prefix, "inventory": inventory, "counts": dict(counts),
        "html": dict(forms), "skipped": skipped, "files": files, "edges": edges,
        "issues": issues, "shared": shared, "limitations": LIMITS
    }
    validate(result)
    return result


def validate(data):
    files = data["files"]
    if data["version"] != 1 or not data["html"].get("document"):
        raise ValueError("No HTML documents or invalid schema")
    for path in files:
        if path.startswith("/") or ".." in path.split("/") or "\\" in path or private_path(path):
            raise ValueError("Unsafe file record")
        record = files[path]
        if any(item not in files for item in record.get("transitive", []) + record.get("usedBy", [])):
            raise ValueError("Unknown graph member")
    for n, edge in enumerate(data["edges"]):
        destination = edge.get("to", "")
        if destination.startswith("/") or ".." in destination.split("/") or private_path(destination):
            raise ValueError("Unsafe destination")
        if "host" in edge and not re.fullmatch(r"[a-z0-9.-]+", edge["host"]):
            raise ValueError("Unsafe external host")
        if n not in files[edge["from"]]["outgoing"]:
            raise ValueError("Invalid forward edge")
        if edge["status"] in ("verified", "inferred") and edge.get("to") not in files:
            raise ValueError("Invalid target")
        if edge.get("to") in files and n not in files[edge["to"]]["incoming"]:
            raise ValueError("Invalid reverse edge")


def write_output(root, data):
    validate(data)
    output = safe_file(root, OUTPUT)
    output.parent.mkdir(parents=True, exist_ok=True)
    temporary = None
    try:
        with tempfile.NamedTemporaryFile("w", encoding="utf-8", dir=output.parent, delete=False) as stream:
            temporary = Path(stream.name)
            json.dump(data, stream, ensure_ascii=False, sort_keys=True, indent=2)
            stream.write("\n")
        os.replace(temporary, output)
    finally:
        if temporary is not None:
            temporary.unlink(missing_ok=True)


def comparison(path, data):
    if not path.exists():
        return "create"
    try:
        previous = json.loads(path.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, UnicodeDecodeError):
        return "replace invalid output"
    if isinstance(previous, dict):
        previous["scannedUTC"] = data["scannedUTC"]
    return "unchanged" if previous == data else "update"


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1],
                        help="Repository directory (default: parent of tools)")
    parser.add_argument("--base-path", default="/", help="Deployment prefix, e.g. /site/")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--dry-run", action="store_true", help="Preview only (default)")
    mode.add_argument("--write", action="store_true", help="Atomically write the generated JSON")
    mode.add_argument("--check", action="store_true", help="Exit 1 for stale or absent output")
    args = parser.parse_args(argv)
    try:
        root = args.root.resolve(strict=True)
        data = scan(root, args.base_path)
        action = comparison(safe_file(root, OUTPUT), data)
        issues = data["issues"]
        print(f"{len(data['files'])} files, HTML {data['html']}, {len(data['edges'])} edges, "
              f"{len(data['shared'])} shared files")
        print(f"Missing: {len(issues.get('missing', []))}, case mismatches: {len(issues.get('case-mismatch', []))}, "
              f"dynamic: {len(issues.get('dynamic', []))}. Output: {action}")
        if args.write and action != "unchanged":
            write_output(root, data)
            print("Wrote", OUTPUT)
        return int(args.check and action != "unchanged")
    except (OSError, ValueError, TypeError, KeyError, AttributeError, RuntimeError, IndexError) as error:
        print(f"Scan failed ({type(error).__name__}). Check source formats, root and permissions.")
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
