(() => {
    "use strict";
    //Author: Leslie Brockman
    //Date: 2026-11-28
    // English answer | Arabic answer | English clue | Arabic clue
    const entries = [
        `
PALESTINE|فلسطين|What country are we learning about today?|ما اسم البلد الذي نتعرّف إليه اليوم؟
OLIVE|زيتون|What little fruit grows on many Palestinian trees?|ما الثمرة الصغيرة التي نعصرها لنحصل على زيت مشهور في فلسطين؟
DOVE|حمامة|What bird is a symbol of peace?|ما الطائر الذي نراه كثيرًا في رسومات السلام؟
RED|أحمر|What color is the triangle on the Palestinian flag?|ما لون المثلث في علم فلسطين؟
JAFFA|يافا|What Palestinian coastal city is famous for its oranges?|ما المدينة الفلسطينية الساحلية المشهورة ببرتقالها؟
`,
        `
DATE|تمر|What sweet fruit grows on palm trees in Jericho?|ما الثمر الحلو الذي ينمو على نخيل أريحا؟
HUMMUS|حمص|What delicious dip is made from chickpeas?|ما اسم الطبق الذي نحضّره بطحن حبّات مستديرة مسلوقة مع الطحينة والليمون؟
PITA|خبز|What round, flat bread can have a pocket inside?|ما الطعام الذي نخبزه من العجين ونضع الفلافل داخل رغيفه؟
ZAATAR|زعتر|What traditional herb mixture is eaten with olive oil and bread?|ما الخلطة العطرية التي نغمس فيها الخبز بعد غمسه في زيت الزيتون؟
FALAFEL|فلافل|What crispy food is often made from ground chickpeas?|ما الأقراص المقرمشة التي تُصنع غالبًا من الحمص المطحون؟
SUMAC|سماق|What red spice has a tangy, lemon-like taste?|ما البهار الأحمر الذي يشبه طعمه الحامض طعم الليمون؟
KNAFEH|كنافة|What sweet Palestinian dessert is famously associated with Nablus?|ما الحلوى الفلسطينية المشهورة في نابلس، وفيها جبن وقطر؟
POMEGRANATE|رمان|What fruit has a thick skin and many juicy red seeds?|ما الفاكهة التي تخبّئ داخل قشرتها السميكة حبّات حمراء كثيرة؟
`,
        `
JERICHO|أريحا|What ancient city is famous for its date palms?|ما المدينة القديمة المشهورة بنخيلها؟
BETHLEHEM|بيت لحم|What city is traditionally known as the birthplace of Jesus?|ما المدينة التي يُقال إن السيد المسيح وُلد فيها؟
NABLUS|نابلس|What Palestinian city is famous for its traditional olive oil soap?|ما المدينة الفلسطينية المشهورة بصابون زيت الزيتون؟
HEBRON|الخليل|What city is known for its beautiful handmade glass?|ما المدينة المشهورة بصناعة الزجاج الملوّن يدويًا؟
GAZA|غزة|What Palestinian coastal city shares its name with an entire strip of land?|ما المدينة الفلسطينية الساحلية التي يحمل القطاع اسمها؟
JERUSALEM|القدس|What city is home to the Dome of the Rock?|في أي مدينة تقع قبة الصخرة؟
JENIN|جنين|What city is home to the Freedom Theatre?|في أي مدينة يقع مسرح الحرية؟
MEDITERRANEAN|البحر المتوسط|What sea lies along the coast of Gaza?|ما اسم البحر الذي تطل عليه غزة؟
DEAD SEA|البحر الميت|What very salty sea lies east of the West Bank?|ما اسم البحر الشديد الملوحة شرق الضفة الغربية؟
JORDAN|الأردن|What river flows into the Dead Sea from the north?|ما اسم النهر الذي يصبّ في البحر الميت من الشمال؟
RAMALLAH|رام الله|What Palestinian city is home to Al-Manara Square?|في أي مدينة فلسطينية يقع ميدان المنارة؟
AKKA|عكا|What historic coastal city is also known as Acre?|ما المدينة الساحلية التاريخية التي تُعرف بالإنجليزية باسم Acre؟
`,
        `
TATREEZ|تطريز|What traditional Palestinian embroidery uses colorful stitched patterns?|ماذا نسمّي فن تزيين القماش بغرز وخيوط ملوّنة؟
KEFFIYEH|كوفية|What traditional patterned scarf is a symbol of Palestinian identity?|ما اسم الوشاح التقليدي المنقوش الذي يرمز إلى الهوية الفلسطينية؟
DABKE|دبكة|What traditional dance involves stepping and stomping together?|ما الرقصة الشعبية التي نقف فيها صفًا ونضرب الأرض بأقدامنا معًا؟
OUD|عود|What stringed musical instrument has a rounded wooden body?|ما الآلة الموسيقية الوترية التي لها جسم خشبي مستدير؟
THOBE|ثوب|What traditional embroidered dress is worn by Palestinian women?|ما اسم اللباس الطويل المطرّز الذي ترتديه النساء الفلسطينيات في المناسبات؟
ARABIC|العربية|What language is primarily spoken in Palestine?|ما اللغة التي يتحدث بها معظم الناس في فلسطين؟
POTTERY|فخار|What traditional clay craft makes bowls, jars and plates?|ماذا نسمّي الأواني والجرار التي تُصنع من الطين المشوي؟
MOSAIC|فسيفساء|What art uses tiny colored pieces to create a picture?|ما الفن الذي نرتّب فيه قطعًا صغيرة ملوّنة لتكوين صورة؟
KEY|مفتاح|What traditional object symbolizes the hope of returning home?|ما الشيء الذي نفتح به الباب ويرمز إلى الأمل في العودة إلى البيت؟
WATERMELON|بطيخ|What red fruit with green skin has the colors of the Palestinian flag?|ما الفاكهة التي قشرتها خضراء ولبّها أحمر وفيها بذور سوداء؟
POET|شاعر|What do we call a person who writes poems?|ماذا نسمّي من يكتب القصائد؟
MUSAKHAN|مسخن|What traditional Palestinian meal contains chicken, onions, sumac and bread?|ما اسم الطبق الفلسطيني الذي نضع فيه الدجاج والبصل والسماق فوق الخبز؟
MAQLUBA|مقلوبة|What rice dish is flipped upside down before serving?|ما اسم طبق الأرز والخضار الذي نقلب قدره في صحن قبل تقديمه؟
COFFEE|قهوة|What hot drink is often served to welcome guests?|ما المشروب الساخن الذي يُعدّ من البن ويُقدَّم للضيوف؟
MINT|نعناع|What fragrant herb is often added to Palestinian tea?|ما العشبة العطرية التي نضع أوراقها الخضراء في الشاي؟
WEAVING|نسيج|What traditional craft uses threads to create cloth?|ماذا نسمّي القماش الناتج عن تشابك الخيوط على النول؟
`,
        `
SUNBIRD|عصفور الشمس|What is the national bird of Palestine?|ما اسم طائر فلسطين الوطني الذي يتغذّى على رحيق الأزهار؟
POPPY|شقائق النعمان|What beautiful spring flower is known for its bright red petals?|ما اسم زهرة الربيع البرّية المشهورة ببتلاتها الحمراء الزاهية؟
FIG|تين|What purple or green fruit grows on trees and contains many tiny seeds?|ما الثمرة الخضراء أو البنفسجية التي تنمو على الشجر وفيها بذور صغيرة كثيرة؟
GRAPE|عنب|What fruit grows in bunches and can be dried into raisins?|ما الفاكهة التي تنمو في عناقيد وتصبح زبيبًا عندما تجفّ؟
ALMOND|لوز|What nut grows on a flowering tree and has a hard shell?|ما الثمر الذي له قشرة صلبة وتنمو على شجرته أزهار بيضاء أو وردية؟
CAMEL|جمل|What large animal traditionally carried travelers across deserts?|ما الحيوان ذو السنام الذي حمل المسافرين عبر الصحراء؟
HARVEST|حصاد|What do we call the season when farmers gather their olives?|ماذا نسمّي موسم جمع المحصول مثل الزيتون؟
SALAM|سلام|What is the Arabic word for peace?|ما الكلمة التي تسبق «عليكم» في التحية؟
BAYT|بيت|What is the Arabic word for home or house?|ما الكلمة القصيرة التي تعني المكان الذي نسكن فيه مع عائلتنا؟
SHUKRAN|شكرا|What is the Arabic word for thank you?|ماذا تقول لمن قدّم لك هدية؟
WATAN|وطن|What is the Arabic word for homeland?|ما الكلمة التي تعني البلد الذي ننتمي إليه؟
BETHLEHEM|بيت لحم|What Palestinian city is home to the Church of the Nativity?|في أي مدينة فلسطينية تقع كنيسة المهد؟
HAIFA|حيفا|What historic coastal city is home to the Baháʼí Gardens on Mount Carmel?|في أي مدينة ساحلية تقع الحدائق البهائية على جبل الكرمل؟
BATTIR|بتير|What Palestinian village is famous for its ancient agricultural terraces?|ما القرية الفلسطينية المشهورة بمدرّجاتها الزراعية القديمة؟
HEBRON|الخليل|What Palestinian city is famous for its grapes and glassmaking?|ما المدينة الفلسطينية المشهورة بعنبها وصناعة الزجاج؟
AL AQSA|الأقصى|What historic Jerusalem mosque has a silver-gray dome and stands south of the Dome of the Rock?|ما اسم المسجد التاريخي ذي القبة الرمادية جنوب قبة الصخرة في القدس؟
DARWISH|درويش|What Palestinian poet wrote “Identity Card”?|ما اسم عائلة الشاعر الفلسطيني محمود صاحب قصيدة «بطاقة هوية»؟
HANDALA|حنظلة|What Palestinian cartoon character is often drawn with his hands behind his back?|ما اسم الطفل الذي رسمه ناجي العلي ويداه خلف ظهره؟
HOSPITALITY|ضيافة|What traditional Palestinian value describes welcoming and caring for guests?|ماذا نسمّي عادة استقبال الزائر والترحيب به وتقديم الطعام أو الشراب له؟
PEACE|سلم|What English word describes living together without war?|ما الكلمة من ثلاثة حروف التي تعني عكس الحرب؟
`
    ];

    const reserve = `
OLIVE OIL|زيت الزيتون|What oil do families press from olives?|ما الزيت الذي نحصل عليه عند عصر ثمار الزيتون؟
LENTILS|عدس|What small round seeds are cooked with rice in mujaddara?|ما الحبوب الصغيرة المستديرة التي تُطبخ مع الأرز في المجدّرة؟
ORANGE|برتقال|What citrus fruit made Jaffa famous?|ما الفاكهة الحمضية التي اشتهرت بها يافا؟
SOAP|صابون|What do Nablus makers traditionally produce from olive oil to wash with?|ما الشيء الذي يُصنع في نابلس من زيت الزيتون ونستخدمه لغسل اليدين؟
TERRACE|مدرج|What do we call a flat step made on a hillside for farming, like those in Battir?|ماذا نسمّي الدرجة الواسعة التي تُبنى على منحدر للزراعة، مثل الدرجات في بتير؟
FLAG|علم|What cloth with four colors represents Palestine?|ما الشيء الذي نرفعه على سارية ليرمز إلى فلسطين بألوانه الأربعة؟
`;

    const levels = [
        [5, "Wonderful! Every great explorer starts with a little curiosity!", "رائع! كل مستكشف عظيم يبدأ بقليل من الفضول!"],
        [8, "Brilliant! You're discovering the delicious flavors of Palestine!", "أحسنت! ها أنت تكتشف نكهات فلسطين اللذيذة!"],
        [12, "Amazing! You're becoming quite the Palestinian adventurer!", "مذهل! لقد أصبحت مغامرًا بارعًا يتعرّف إلى فلسطين!"],
        [16, "Outstanding! You're keeping Palestinian traditions alive!", "عمل رائع! أنت تساعد في إبقاء التقاليد الفلسطينية حيّة!"],
        [20, "You did it! You're officially an Explorer of Palestine! I'm so proud of you!", "نجحت! أنت الآن مستكشف فلسطين! أنا فخور بك جدًا!"]
    ];

    function normalizeLetters(text, language) {
        if (language === "en") {
            return text.replace(/[^a-z]/gi, "").toUpperCase();
        }

        return text.normalize("NFKC")
            .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
            .replace(/[أإآٱ]/g, "ا")
            .replace(/ى/g, "ي")
            .replace(/ک/g, "ك")
            .replace(/ی/g, "ي")
            .replace(/[^\u0621-\u063A\u0641-\u064A]/g, "");
    }

    function readEntries(source, language) {
        return source.trim().split("\n").map(line => {
            const [english, arabic, englishClue, arabicClue] = line.split("|");
            const answer = language === "ar" ? arabic : english;
            return {
                answer: normalizeLetters(answer, language),
                clue: language === "ar" ? arabicClue : englishClue
            };
        });
    }

    const key = (row, col) => `${row},${col}`;
    const directions = ["across", "down"];

    function squareAt(word, index, language) {
        const acrossStep = language === "ar" ? -1 : 1;
        return {
            row: word.row + (word.direction === "down" ? index : 0),
            col: word.col + (word.direction === "across" ? index * acrossStep : 0)
        };
    }

    function validatePuzzle(puzzle, requiredCount) {
        const { rows, cols, language, words } = puzzle;
        if (!Number.isInteger(rows) || !Number.isInteger(cols) || rows < 1 || cols < 1 ||
            !["en", "ar"].includes(language) || !Array.isArray(words) ||
            words.length !== requiredCount || !words.length) {
            return false;
        }

        const answers = new Set();
        const board = new Map();
        const neighbors = words.map(() => new Set());
        for (const [wordIndex, word] of words.entries()) {
            if (typeof word.answer !== "string" || word.answer.length < 2 ||
                normalizeLetters(word.answer, language) !== word.answer ||
                answers.has(word.answer) || !directions.includes(word.direction) ||
                !Number.isInteger(word.row) || !Number.isInteger(word.col)) return false;
            answers.add(word.answer);

            for (let index = 0; index < word.answer.length; index += 1) {
                const { row, col } = squareAt(word, index, language);
                if (row < 0 || row >= rows || col < 0 || col >= cols) return false;
                const position = key(row, col);
                const letter = word.answer[index];
                const cell = board.get(position) ?? { row, col, letter };
                if (cell.letter !== letter || cell[word.direction] !== undefined) return false;
                const other = cell[word.direction === "across" ? "down" : "across"];
                if (other !== undefined) {
                    neighbors[wordIndex].add(other);
                    neighbors[other].add(wordIndex);
                }
                cell[word.direction] = wordIndex;
                board.set(position, cell);
            }
        }

        for (const cell of board.values()) {
            const right = board.get(key(cell.row, cell.col + 1));
            const below = board.get(key(cell.row + 1, cell.col));
            if (right && (cell.across === undefined || cell.across !== right.across)) return false;
            if (below && (cell.down === undefined || cell.down !== below.down)) return false;
        }

        const connected = new Set([0]);
        for (const index of connected) {
            for (const neighbor of neighbors[index]) connected.add(neighbor);
        }
        return connected.size === requiredCount;
    }

    function connectionCounts(entries) {
        return entries.map((entry, index) => entries.filter((other, otherIndex) =>
            index !== otherIndex && [...entry.answer].some(letter => other.answer.includes(letter))
        ).length);
    }

    function buildLayout(entries, language, attempt, budget) {
        const board = new Map();
        const placed = [];
        const remaining = new Set(entries.keys());
        const connections = connectionCounts(entries);
        const ranked = [...remaining].sort((a, b) => entries[b].answer.length - entries[a].answer.length);
        const seed = ranked[attempt % Math.min(3, ranked.length)];
        const seedWord = { ...entries[seed], row: 0, col: 0, direction: directions[attempt % 2] };

        function place(word, add) {
            for (let index = 0; index < word.answer.length; index += 1) {
                const { row, col } = squareAt(word, index, language);
                const position = key(row, col);
                const cell = board.get(position) ?? { row, col, letter: word.answer[index] };
                if (add) {
                    cell[word.direction] = true;
                    board.set(position, cell);
                } else {
                    delete cell[word.direction];
                    if (!cell.across && !cell.down) board.delete(position);
                }
            }
        }

        function boundsFor(word, bounds) {
            const end = squareAt(word, word.answer.length - 1, language);
            return {
                top: Math.min(bounds.top, word.row, end.row),
                bottom: Math.max(bounds.bottom, word.row, end.row),
                left: Math.min(bounds.left, word.col, end.col),
                right: Math.max(bounds.right, word.col, end.col)
            };
        }

        function countCrossings(word) {
            for (const index of [-1, word.answer.length]) {
                const end = squareAt(word, index, language);
                if (board.has(key(end.row, end.col))) return 0;
            }
            const sideRow = word.direction === "across" ? 1 : 0;
            const sideCol = 1 - sideRow;
            let crossings = 0;
            for (let index = 0; index < word.answer.length; index += 1) {
                const { row, col } = squareAt(word, index, language);
                const cell = board.get(key(row, col));
                if (cell) {
                    if (cell[word.direction] || cell.letter !== word.answer[index]) return 0;
                    crossings += 1;
                } else if (board.has(key(row + sideRow, col + sideCol)) ||
                           board.has(key(row - sideRow, col - sideCol))) {
                    return 0;
                }
            }
            return crossings;
        }

        function search(bounds) {
            if (!remaining.size) return bounds;
            if (budget.nodes <= 0) return null;
            budget.nodes -= 1;
            const candidates = [];
            for (const entryIndex of remaining) {
                const entry = entries[entryIndex];
                const seen = new Set();
                for (const cell of board.values()) {
                    if (cell.across && cell.down) continue;
                    const direction = cell.across ? "down" : "across";
                    for (let index = entry.answer.indexOf(cell.letter); index !== -1;
                        index = entry.answer.indexOf(cell.letter, index + 1)) {
                        const word = { ...entry, direction, row: cell.row, col: cell.col };
                        const offset = squareAt(word, -index, language);
                        Object.assign(word, offset);
                        const position = `${word.row},${word.col},${direction}`;
                        if (seen.has(position)) continue;
                        seen.add(position);
                        const crossings = countCrossings(word);
                        if (!crossings) continue;
                        const nextBounds = boundsFor(word, bounds);
                        const height = nextBounds.bottom - nextBounds.top + 1;
                        const width = nextBounds.right - nextBounds.left + 1;
                        const variation = ((word.row * 31 + word.col * 17 + entryIndex * 13 +
                            attempt * (word.row * 7 - word.col * 11 + entryIndex)) >>> 0) % 19;
                        const score = height * width + Math.abs(height - width) * 4 -
                            crossings * 25 - entry.answer.length * 3 -
                            18 / Math.max(1, connections[entryIndex]) + (attempt ? variation : 0);
                        candidates.push({ word, entryIndex, nextBounds, score });
                    }
                }
            }

            candidates.sort((a, b) => a.score - b.score);
            for (const { word, entryIndex, nextBounds } of candidates.slice(0, 16)) {
                place(word, true);
                placed.push(word);
                remaining.delete(entryIndex);
                const result = search(nextBounds);
                if (result) return result;
                remaining.add(entryIndex);
                placed.pop();
                place(word, false);
                if (budget.nodes <= 0) break;
            }
            return null;
        }

        place(seedWord, true);
        placed.push(seedWord);
        remaining.delete(seed);
        const bounds = search(boundsFor(seedWord, { top: 0, bottom: 0, left: 0, right: 0 }));
        if (!bounds) return null;
        return {
            language,
            rows: bounds.bottom - bounds.top + 1,
            cols: bounds.right - bounds.left + 1,
            words: placed.map(word => ({
                ...word,
                row: word.row - bounds.top,
                col: word.col - bounds.left
            }))
        };
    }

    const layoutCache = new Map();

    function getPuzzle(level, language) {
        const id = key(level, language);
        if (layoutCache.has(id)) return layoutCache.get(id);

        const requiredCount = levels[level - 1][0];
        const original = readEntries(entries[level - 1], language);
        const available = readEntries(reserve, language);
        const connections = connectionCounts(original);
        const leastConnected = [...original.keys()].sort((a, b) => connections[a] - connections[b]);
        // Try the complete approved set first. Reserve clues retain the original count.
        for (let attempt = 0; attempt < 24; attempt += 1) {
            let dataset = original;
            let substitution = null;
            if (attempt >= 8) {
                const index = leastConnected[Math.floor((attempt - 8) / 6)];
                const replacement = available[(attempt - 8) % available.length];
                if (original.some(entry => entry.answer === replacement.answer)) continue;
                dataset = [...original];
                dataset[index] = replacement;
                substitution = { original: original[index].answer, replacement: replacement.answer };
            }
            const puzzle = buildLayout(dataset, language, attempt, { nodes: 48 });
            if (puzzle && validatePuzzle(puzzle, requiredCount)) {
                puzzle.substitution = substitution;
                layoutCache.set(id, puzzle);
                return puzzle;
            }
        }
        return null;
    }
    const copy = {
        en: {
            across: "Across", down: "Down", grid: "Crossword grid",
            errors: "Show Errors", solution: "Show Solution", reset: "Start Over",
            progress: (done, total) => `${done} of ${total} words complete`,
            square: (row, col, words) => `Row ${row}, column ${col}. ${words}`,
            clue: (number, direction, clue, length) => `${number} ${direction}. ${clue} (${length})`,
            incorrect: "Incorrect letters are marked.", clear: "No incorrect letters entered.",
            revealed: "Solution revealed.", restarted: "Puzzle cleared.",
            help: "Choose a clue or a square. Use the arrow keys to move and Space to switch direction at a crossing.",
            failure: "This crossword could not be built. Choose another level or language."
        },
        ar: {
            across: "أفقي", down: "عمودي", grid: "شبكة الكلمات المتقاطعة",
            errors: "إظهار الأخطاء", solution: "إظهار الحل", reset: "ابدأ من جديد",
            progress: (done, total) => `الكلمات المكتملة: ${done} من ${total}`,
            square: (row, col, words) => `الصف ${row}، العمود ${col}. ${words}`,
            clue: (number, direction, clue, length) => `${number} ${direction}. ${clue} (${length})`,
            incorrect: "تم تمييز الحروف الخاطئة.", clear: "لا توجد حروف خاطئة.",
            revealed: "تم إظهار الحل.", restarted: "تم مسح الإجابات.",
            help: "اختر تلميحًا أو مربعًا. استخدم الأسهم للتنقّل، ومفتاح المسافة لتغيير الاتجاه عند التقاطع.",
            failure: "تعذّر إنشاء هذه الكلمات المتقاطعة. اختر مستوى آخر أو غيّر اللغة."
        }
    };

    function element(tag, className, content) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (content) node.textContent = content;
        return node;
    }

    function createGame(root, puzzle, state, celebration) {
        const { rows, cols, language } = puzzle;
        const labels = copy[language];
        const arabic = language === "ar";
        const format = new Intl.NumberFormat(arabic ? "ar-u-nu-arab" : "en").format;
        const cells = Array.from({ length: rows }, () => Array(cols).fill(null));
        const solution = Array.from({ length: rows }, () => Array(cols).fill(""));
        const words = puzzle.words.map(word => ({
            ...word,
            squares: Array.from({ length: word.answer.length }, (_, index) => squareAt(word, index, language)),
            correct: false
        }));
        words.sort((a, b) => a.row - b.row || (arabic ? b.col - a.col : a.col - b.col));

        const startingNumbers = new Map();
        for (const word of words) {
            const start = key(word.row, word.col);
            if (!startingNumbers.has(start)) startingNumbers.set(start, startingNumbers.size + 1);
            word.number = startingNumbers.get(start);
            word.squares.forEach(({ row, col }, index) => { solution[row][col] = word.answer[index]; });
        }

        let currentRow;
        let currentCol;
        let direction = "across";
        let activeWord = null;
        let revealed = state.revealed;
        let completed = false;

        const controls = element("div", "crossword-controls");
        for (const [label, action] of [
            [labels.errors, checkAnswers], [labels.solution, showSolution], [labels.reset, resetGame]
        ]) {
            const button = element("button", "", label);
            button.type = "button";
            button.addEventListener("click", action);
            controls.append(button);
        }
        const help = element("p", "", labels.help);
        help.id = "crossword-help";
        const progress = element("p", "crossword-progress");
        progress.setAttribute("aria-live", "polite");
        const feedback = element("p", "crossword-feedback");
        feedback.setAttribute("role", "status");
        const scroll = element("div", "crossword-scroll");
        scroll.dir = "ltr";
        const grid = element("div", "crossword-grid");
        grid.setAttribute("role", "group");
        grid.setAttribute("aria-label", labels.grid);
        grid.setAttribute("aria-describedby", help.id);
        grid.style.setProperty("--crossword-columns", cols);
        scroll.append(grid);
        const clueLists = element("div", "crossword-clues");

        function wordsAt(row, col) {
            return words.filter(word =>
                word.squares.some(square =>
                    square.row === row &&
                    square.col === col
                )
            );
        }

        function showDirection() {
            for (const word of words) {
                word.button.setAttribute("aria-pressed", String(word === activeWord));
            }
        }

        function highlightCell() {
            for (const row of cells) {
                for (const cell of row) {
                    if (!cell) continue;
                    cell.node.classList.remove("is-active", "is-selected");
                    cell.input.tabIndex = -1;
                }
            }
            for (const square of activeWord.squares) cells[square.row][square.col].node.classList.add("is-active");
            const cell = cells[currentRow][currentCol];
            cell.node.classList.add("is-selected");
            cell.input.tabIndex = 0;
            showDirection();
        }

        function selectCell(row, col, preferredWord) {
            const choices = wordsAt(row, col);
            activeWord = preferredWord ??
                (choices.includes(activeWord) ? activeWord : choices.find(word => word.direction === direction)) ??
                choices[0];
            currentRow = row;
            currentCol = col;
            direction = activeWord.direction;
            state.selection = { row, col, direction };
            highlightCell();
        }

        function moveTo(row, col, preferredWord) {
            selectCell(row, col, preferredWord);
            const input = cells[row][col].input;
            input.focus();
            input.select();
        }

        function moveBy(rowStep, colStep) {
            let row = currentRow + rowStep;
            let col = currentCol + colStep;
            while (row >= 0 && row < rows && col >= 0 && col < cols) {
                if (cells[row][col]) {
                    const heading = rowStep ? "down" : "across";
                    moveTo(row, col, wordsAt(row, col).find(word => word.direction === heading));
                    return;
                }
                row += rowStep;
                col += colStep;
            }
        }

        function moveInDirection() {
            if (!activeWord) return;

            const index = activeWord.squares.findIndex(
                square => square.row === currentRow && square.col === currentCol
            );
            const next = activeWord.squares[index + 1];
            if (index >= 0 && next) moveTo(next.row, next.col, activeWord);
        }

        function updateCompletion(announce) {
            let correct = 0;
            for (const word of words) {
                word.correct = word.squares.every(({ row, col }) => cells[row][col].input.value === solution[row][col]);
                word.button.classList.toggle("correct", word.correct);
                if (word.correct) correct += 1;
            }
            const summary = labels.progress(format(correct), format(words.length));
            if (progress.textContent !== summary) progress.textContent = summary;
            const wasComplete = completed;
            completed = correct === words.length && !revealed;
            if (completed && (announce || state.message === "celebration")) {
                state.message = "celebration";
                if (!wasComplete) feedback.textContent = celebration;
            } else if (!completed && state.message === "celebration") {
                state.message = "";
                feedback.textContent = "";
            }
        }

        function clearError(cell) {
            cell.node.classList.remove("error");
            cell.input.removeAttribute("aria-invalid");
            state.errors.delete(cell.position);
        }

        function setMessage(message) {
            state.message = message;
            feedback.textContent = message === "celebration" ? celebration : (labels[message] ?? "");
        }

        function setLetter(cell, letter) {
            cell.input.value = letter;
            if (letter) state.letters.set(cell.position, letter);
            else state.letters.delete(cell.position);
            clearError(cell);
        }

        function handleKeyDown(event, cell) {
            if (event.isComposing || event.keyCode === 229) return;
            const arrows = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
            if (Object.hasOwn(arrows, event.key)) {
                event.preventDefault();
                moveBy(...arrows[event.key]);
            } else if (event.key === " ") {
                event.preventDefault();
                const other = wordsAt(currentRow, currentCol).find(word => word !== activeWord);
                if (other) selectCell(currentRow, currentCol, other);
            } else if (event.key === "Backspace" || event.key === "Delete") {
                event.preventDefault();
                if (!revealed) {
                    setLetter(cell, "");
                    setMessage("");
                    updateCompletion(false);
                }
            }
        }

        function resetGame() {
            revealed = state.revealed = false;
            completed = false;
            for (const cell of cells.flat()) {
                if (!cell) continue;
                cell.input.readOnly = false;
                setLetter(cell, "");
            }
            moveTo(words[0].row, words[0].col, words[0]);
            updateCompletion(false);
            setMessage("restarted");
        }

        function checkAnswers() {
            let errors = 0;
            for (const cell of cells.flat()) {
                if (!cell) continue;
                clearError(cell);
                if (cell.input.value && cell.input.value !== solution[cell.row][cell.col]) {
                    cell.node.classList.add("error");
                    cell.input.setAttribute("aria-invalid", "true");
                    state.errors.add(cell.position);
                    errors += 1;
                }
            }
            setMessage(revealed ? "revealed" : (completed ? "celebration" : (errors ? "incorrect" : "clear")));
        }

        function showSolution() {
            revealed = state.revealed = true;
            for (const cell of cells.flat()) {
                if (!cell) continue;
                setLetter(cell, solution[cell.row][cell.col]);
                cell.input.readOnly = true;
            }
            updateCompletion(false);
            setMessage("revealed");
        }

        function renderCell(row, col) {
            const node = element("div", "crossword-cell");
            grid.append(node);
            if (!solution[row][col]) {
                node.classList.add("is-blocked");
                node.setAttribute("aria-hidden", "true");
                return;
            }

            const position = key(row, col);
            const number = startingNumbers.get(position);
            if (number) {
                const marker = element("span", "crossword-number", format(number));
                marker.setAttribute("aria-hidden", "true");
                node.append(marker);
            }
            const input = element("input");
            input.type = "text";
            // Arabic input may need multiple code units before normalization.
            if (!arabic) input.maxLength = 1;
            input.autocomplete = "off";
            input.autocapitalize = arabic ? "off" : "characters";
            input.spellcheck = false;
            input.dir = arabic ? "rtl" : "ltr";
            input.readOnly = revealed;
            input.value = state.letters.get(position) ?? "";
            const description = wordsAt(row, col).map(word =>
                `${format(word.number)} ${labels[word.direction]}`);
            input.setAttribute("aria-label", labels.square(format(row + 1),
                format(arabic ? cols - col : col + 1), description.join(arabic ? "، " : ", ")));
            if (state.errors.has(position)) {
                node.classList.add("error");
                input.setAttribute("aria-invalid", "true");
            }
            node.append(input);
            const cell = { node, input, row, col, position };
            cells[row][col] = cell;

            let composing = false;
            let committedComposition = null;
            function enterLetter(event) {
                if (revealed || composing || event.isComposing) return;
                const previous = state.letters.get(position) ?? "";
                const compositionEnd = event.type === "compositionend";
                const beforeInput = event.type === "beforeinput";
                const inputType = event.inputType ?? "";
                const focused = document.activeElement === input;

                // Some keyboards emit a final input after compositionend has committed the letter.
                if (!compositionEnd && (!focused || /composition/i.test(inputType) ||
                    (committedComposition !== null && event.data === committedComposition))) {
                    if (beforeInput && event.cancelable) {
                        event.preventDefault();
                        committedComposition = null;
                    } else if (!beforeInput) {
                        input.value = previous;
                        committedComposition = null;
                    }
                    return;
                }

                if (beforeInput) {
                    if (!event.cancelable || !inputType.startsWith("insert") || typeof event.data !== "string") return;
                    event.preventDefault();
                }

                committedComposition = compositionEnd ? event.data : null;
                const deletion = !compositionEnd && !beforeInput &&
                    (inputType.startsWith("delete") || (!inputType && input.value === "" && event.data == null));
                const letter = deletion ? "" : normalizeLetters(event.data ?? input.value, language).slice(0, 1);
                if (!letter && !deletion) {
                    input.value = previous;
                    if (focused) input.select();
                    return;
                }

                setLetter(cell, letter);
                if (state.message !== "celebration") setMessage("");
                if (letter && focused && currentRow === row && currentCol === col) {
                    moveInDirection();
                    if (document.activeElement === input) input.select();
                }
                updateCompletion(true);
            }

            input.addEventListener("compositionstart", () => {
                composing = true;
                committedComposition = null;
            });
            input.addEventListener("compositionend", event => {
                composing = false;
                enterLetter(event);
            });
            input.addEventListener("beforeinput", enterLetter);
            input.addEventListener("input", enterLetter);
            input.addEventListener("keydown", event => {
                if (composing || event.isComposing || event.keyCode === 229) return;
                committedComposition = null;
                handleKeyDown(event, cell);
            });
            input.addEventListener("focus", () => {
                committedComposition = null;
                selectCell(row, col);
                input.select();
            });
            input.addEventListener("click", () => {
                if (!composing) input.select();
            });
        }

        for (let row = 0; row < rows; row += 1) {
            for (let col = 0; col < cols; col += 1) renderCell(row, col);
        }
        for (const heading of directions) {
            const group = element("section");
            const title = element("h3", "", labels[heading]);
            const list = element("ul");
            for (const word of words.filter(word => word.direction === heading)) {
                const item = element("li");
                const button = element("button", "crossword-clue", labels.clue(
                    format(word.number), labels[heading], word.clue, format(word.answer.length)
                ));
                button.type = "button";
                button.addEventListener("click", () => moveTo(word.row, word.col, word));
                word.button = button;
                item.append(button);
                list.append(item);
            }
            group.append(title, list);
            clueLists.append(group);
        }
        root.replaceChildren(help, controls, progress, feedback, scroll, clueLists);
        const saved = state.selection;
        const first = words[0];
        if (saved) selectCell(saved.row, saved.col,
            wordsAt(saved.row, saved.col).find(word => word.direction === saved.direction));
        else selectCell(first.row, first.col, first);
        const selectedCell = cells[currentRow][currentCol].node;
        const viewport = scroll.getBoundingClientRect();
        const selectedBounds = selectedCell.getBoundingClientRect();
        if (selectedBounds.right > viewport.right) {
            scroll.scrollLeft += selectedBounds.right - viewport.right + 4;
        }
        updateCompletion(false);
        setMessage(state.message);
    }

    document.addEventListener("DOMContentLoaded", () => {
        const root = document.getElementById("crossword-game");
        const panel = root.closest(".workshop-gameplay");
        const title = document.getElementById("gameplay-title");
        const buttons = [...document.querySelectorAll(".workshop-levels [data-level]")];
        const sessions = new Map();
        let level = 1;
        let rendered;

        function render() {
            const language = document.documentElement.lang === "ar" ? "ar" : "en";
            const id = key(level, language);
            if (rendered === id) return;
            rendered = id;
            const selected = buttons.find(button => Number(button.dataset.level) === level);
            for (const button of buttons) button.setAttribute("aria-pressed", String(button === selected));
            panel.dir = language === "ar" ? "rtl" : "ltr";
            panel.lang = language;
            panel.style.setProperty("--crossword-accent", getComputedStyle(selected).getPropertyValue("--level-glow"));
            title.textContent = selected.querySelector(`.level-name .lang-${language}`).textContent;

            const puzzle = getPuzzle(level, language);
            if (!puzzle) {
                const status = element("div");
                status.setAttribute("role", "alert");
                for (const lang of [language, language === "ar" ? "en" : "ar"]) {
                    const message = element("p", "", copy[lang].failure);
                    message.lang = lang;
                    message.dir = lang === "ar" ? "rtl" : "ltr";
                    status.append(message);
                }
                root.replaceChildren(status);
                return;
            }
            if (!sessions.has(id)) {
                sessions.set(id, { letters: new Map(), errors: new Set(), revealed: false, message: "" });
            }
            createGame(root, puzzle, sessions.get(id), levels[level - 1][language === "ar" ? 2 : 1]);
        }

        for (const button of buttons) {
            button.addEventListener("click", () => {
                level = Number(button.dataset.level);
                render();
            });
        }
        new MutationObserver(render).observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["lang"]
        });
        render();
    });
})();
