(() => {
    "use strict";
    //Author:Leslie Brockman
    //Date: 11-29-2026
    // Each factor expresses one unit in its category's reference unit.
    // Record shape: [factor, symbol, English label, Arabic label].
    const units = {
        temperature: {
            celsius: [1, "°C", "Degrees Celsius", "درجات مئوية"],
            fahrenheit: [1, "°F", "Degrees Fahrenheit", "درجات فهرنهايت"],
            kelvin: [1, "K", "Kelvin", "كلفن"]
        },
        mass: {
            milligrams: [0.000001, "mg", "Milligrams", "مليغرام"],
            grams: [0.001, "g", "Grams", "غرام"],
            kilograms: [1, "kg", "Kilograms", "كيلوغرام"],
            ounces: [0.028349523125, "oz", "Ounces", "أونصة"],
            pounds: [0.45359237, "lb", "Pounds", "رطل"],
            tonnes: [1000, "t", "Metric tonnes", "طن متري"]
        },
        length: {
            millimeters: [0.001, "mm", "Millimeters", "مليمتر"],
            centimeters: [0.01, "cm", "Centimeters", "سنتيمتر"],
            meters: [1, "m", "Meters", "متر"],
            kilometers: [1000, "km", "Kilometers", "كيلومتر"],
            inches: [0.0254, "in", "Inches", "بوصة"],
            feet: [0.3048, "ft", "Feet", "قدم"],
            yards: [0.9144, "yd", "Yards", "ياردة"],
            miles: [1609.344, "mi", "Miles", "ميل"]
        },
        volume: {
            milliliters: [0.001, "mL", "Milliliters", "مليلتر"],
            liters: [1, "L", "Liters", "لتر"],
            fluidOunces: [0.0295735295625, "US fl oz", "U.S. fluid ounces", "أونصة سائلة أمريكية"],
            cups: [0.2365882365, "US cup", "U.S. cups", "كوب أمريكي"],
            pints: [0.473176473, "US pt", "U.S. pints", "باينت أمريكي"],
            quarts: [0.946352946, "US qt", "U.S. quarts", "كوارت أمريكي"],
            gallons: [3.785411784, "US gal", "U.S. gallons", "غالون أمريكي"],
            imperialPints: [0.56826125, "imp pt", "British imperial pints", "باينت إمبراطوري بريطاني"],
            imperialGallons: [4.54609, "imp gal", "British imperial gallons", "غالون إمبراطوري بريطاني"]
        },
        area: {
            squareCentimeters: [0.0001, "cm²", "Square centimeters", "سنتيمتر مربع"],
            squareMeters: [1, "m²", "Square meters", "متر مربع"],
            squareFeet: [0.09290304, "ft²", "Square feet", "قدم مربعة"],
            squareKilometers: [1000000, "km²", "Square kilometers", "كيلومتر مربع"],
            dunams: [1000, "dunam", "Dunams", "دونم"],
            acres: [4046.8564224, "ac", "Acres", "أكر"],
            hectares: [10000, "ha", "Hectares", "هكتار"]
        },
        time: {
            seconds: [1, "s", "Seconds", "ثانية"],
            minutes: [60, "min", "Minutes", "دقيقة"],
            hours: [3600, "h", "Hours", "ساعة"],
            days: [86400, "d", "Days", "يوم"],
            weeks: [604800, "wk", "Weeks", "أسبوع"]
        },
        currency: {
            USD: [1, "USD", "United States dollars", "دولار أمريكي"],
            ILS: [3.5, "ILS", "Israeli new shekels", "شيكل إسرائيلي جديد"],
            JOD: [0.71, "JOD", "Jordanian dinars", "دينار أردني"],
            EGP: [50, "EGP", "Egyptian pounds", "جنيه مصري"],
            EUR: [0.9, "EUR", "Euros", "يورو"],
            SAR: [3.75, "SAR", "Saudi riyals", "ريال سعودي"]
        },
        speed: {
            metersPerSecond: [1, "m/s", "Meters per second", "متر في الثانية"],
            kilometersPerHour: [1 / 3.6, "km/h", "Kilometers per hour", "كيلومتر في الساعة"],
            milesPerHour: [0.44704, "mph", "Miles per hour", "ميل في الساعة"]
        },
        energy: {
            joules: [1, "J", "Joules", "جول"],
            kilojoules: [1000, "kJ", "Kilojoules", "كيلوجول"],
            calories: [4.184, "cal", "Calories", "سعرة حرارية"],
            kilocalories: [4184, "kcal", "Kilocalories", "كيلوسعرة حرارية"],
            wattHours: [3600, "Wh", "Watt-hours", "واط ساعة"],
            kilowattHours: [3600000, "kWh", "Kilowatt-hours", "كيلوواط ساعة"]
        },
        storage: {
            bytes: [1, "B", "Bytes", "بايت"],
            kilobytes: [1000, "kB", "Kilobytes", "كيلوبايت"],
            megabytes: [1000000, "MB", "Megabytes", "ميغابايت"],
            gigabytes: [1000000000, "GB", "Gigabytes", "غيغابايت"],
            terabytes: [1000000000000, "TB", "Terabytes", "تيرابايت"],
            kibibytes: [1024, "KiB", "Kibibytes", "كيبيبايت"],
            mebibytes: [1048576, "MiB", "Mebibytes", "ميبيبايت"],
            gibibytes: [1073741824, "GiB", "Gibibytes", "غيبيبايت"]
        }
    };

    const minimums = { fahrenheit: -459.67, celsius: -273.15, kelvin: 0 };
    // Fictional educational rates, in units per USD.
    const practiceRates = Object.fromEntries(Object.entries(units.currency).map(([key, unit]) => [key, unit[0]]));

    function convertTemperature(value, from, to) {
        if (value < minimums[from]) throw new Error("BELOW_ABSOLUTE_ZERO");
        if (from === to) return value;
        if (to === "kelvin") return (value - minimums[from]) * (from === "fahrenheit" ? 5 / 9 : 1);
        if (from === "kelvin") return value * (to === "fahrenheit" ? 9 / 5 : 1) + minimums[to];
        if (from === "fahrenheit") return (value - 32) * (5 / 9);
        return value * (9 / 5) + 32;
    }

    function convertCurrency(value, from, to) {
        return (value / practiceRates[from]) * practiceRates[to];
    }

    function convertMeasurement(value, category, from, to) {
        if (!Number.isFinite(value)) throw new Error("INVALID_NUMBER");
        const supported = Object.hasOwn(units, category) && units[category];
        if (!supported || !Object.hasOwn(supported, from) || !Object.hasOwn(supported, to)) {
            throw new Error("INVALID_UNIT");
        }
        if (category !== "temperature" && category !== "time" && value < 0) {
            throw new Error("NEGATIVE_MEASUREMENT");
        }

        let result;
        if (category === "temperature") result = convertTemperature(value, from, to);
        else if (category === "currency") result = convertCurrency(value, from, to);
        else result = value * (supported[from][0] / supported[to][0]);

        if (!Number.isFinite(result)) throw new Error("RESULT_TOO_LARGE");
        if (result === 0 && value !== 0 && category !== "temperature") {
            throw new Error("RESULT_TOO_SMALL");
        }
        return result;
    }

    function parseMeasurement(raw) {
        const text = raw.trim()
            .replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) & 15))
            .replace(/٫/g, ".").replace(/−/g, "-");
        if (!text) throw new Error("EMPTY_NUMBER");
        const match = text.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(?:e[+-]?\d+)?$/i);
        if (!match) throw new Error("INVALID_NUMBER");
        const value = Number(text);
        if (value === 0 && /[1-9]/.test(match[1])) throw new Error("RESULT_TOO_SMALL");
        return value;
    }

    function formatNumber(value, language = "en") {
        if (value === 0) return "0";
        const magnitude = Math.abs(value);
        if (magnitude < 0.000001 || magnitude >= 1e12) return value.toExponential(9);
        return new Intl.NumberFormat(language === "ar" ? "ar" : "en-US", {
            maximumSignificantDigits: 12
        }).format(value);
    }

    const temperatureFormulas = {
        celsius: { fahrenheit: "°F = °C × 9/5 + 32", kelvin: "K = °C + 273.15" },
        fahrenheit: { celsius: "°C = (°F − 32) × 5/9", kelvin: "K = (°F + 459.67) × 5/9" },
        kelvin: { celsius: "°C = K − 273.15", fahrenheit: "°F = K × 9/5 − 459.67" }
    };

    const copy = {
        en: {
            idle: "Everything is ready! Please don't explode the laboratory.",
            thinking: "Measuring twice, calculating once. Hold onto your goggles!",
            success: "Great galaxies! The numbers behaved themselves!",
            error: "My goggles spotted a problem! Check your measurement and units.",
            EMPTY_NUMBER: "Enter a measurement first. Zero is welcome!",
            INVALID_NUMBER: "Enter a number, such as 12 or 3.5.",
            INVALID_UNIT: "Choose two units from this station.",
            BELOW_ABSOLUTE_ZERO: "That is colder than absolute zero, the lowest possible temperature.",
            NEGATIVE_MEASUREMENT: "Use zero or a positive number at this station.",
            RESULT_TOO_LARGE: "That number is too large to show. Try a smaller measurement.",
            RESULT_TOO_SMALL: "That number is too close to zero to show. Try a larger measurement.",
            same: "The units match, so the number stays the same.",
            factor: "Multiply the value by the source unit’s factor divided by the target unit’s factor.",
            rate: "Divide by the source practice rate to get US dollars, then multiply by the target rate.",
            temperature: "Use the temperature scale formula.",
            interval: "A minus sign means an interval directed backward from a reference time."
        },
        ar: {
            idle: "كل شيء جاهز! أرجو ألّا تُفجّروا المختبر.",
            thinking: "نقيس مرتين ونحسب مرة واحدة. تمسّكوا بنظّاراتكم!",
            success: "يا للمجرّات! لقد تعاونت الأرقام معنا!",
            error: "رصدت نظّارتي مشكلة! تحقّق من القيمة والوحدات.",
            EMPTY_NUMBER: "أدخل قيمة أولًا. يمكنك إدخال الصفر أيضًا!",
            INVALID_NUMBER: "أدخل عددًا مثل ١٢ أو ٣٫٥.",
            INVALID_UNIT: "اختر وحدتين من هذه المحطة.",
            BELOW_ABSOLUTE_ZERO: "هذه القيمة أبرد من الصفر المطلق، وهو أدنى درجة حرارة ممكنة.",
            NEGATIVE_MEASUREMENT: "استخدم الصفر أو عددًا موجبًا في هذه المحطة.",
            RESULT_TOO_LARGE: "العدد كبير جدًا لعرضه. جرّب قيمة أصغر.",
            RESULT_TOO_SMALL: "العدد قريب جدًا من الصفر لعرضه. جرّب قيمة أكبر.",
            same: "الوحدتان متماثلتان، لذا تبقى القيمة كما هي.",
            factor: "اضرب القيمة في معامل وحدة البداية مقسومًا على معامل الوحدة المطلوبة.",
            rate: "اقسم على السعر التدريبي لوحدة البداية لتحصل على الدولار، ثم اضرب في سعر الوحدة المطلوبة.",
            temperature: "استخدم صيغة التحويل بين مقياسي الحرارة.",
            interval: "تعني إشارة الطرح أن الفترة تمتدّ إلى الوراء من وقت مرجعي."
        }
    };

    // Each entry contains a fact, a reference, an explanation and an everyday example.
    const notebook = {
        temperature: {
            en: [
                "At standard atmospheric pressure, pure water freezes at 0 °C and boils near 100 °C.",
                "0 °C = 32 °F = 273.15 K.",
                "Celsius, Fahrenheit and kelvin use different starting points. Fahrenheit degrees also have a different size.",
                "If it is 25 °C outside in Ramallah, the same temperature is 77 °F."
            ],
            ar: [
                "عند الضغط الجوي القياسي، يتجمّد الماء النقي عند ٠ درجة مئوية ويغلي قرب ١٠٠ درجة مئوية.",
                "صفر درجة مئوية يساوي ٣٢ درجة فهرنهايت و٢٧٣٫١٥ كلفن.",
                "تختلف نقطة البداية بين المئوي والفهرنهايت والكلفن، كما يختلف مقدار الدرجة في الفهرنهايت.",
                "إذا كانت الحرارة في رام الله ٢٥ درجة مئوية، فهي تساوي ٧٧ درجة فهرنهايت."
            ]
        },
        mass: {
            en: [
                "Mass describes how much matter an object contains. Weight is the force of gravity on it.",
                "1 kilogram = 1,000 grams.",
                "The station converts mass. An object keeps the same mass on the Moon, even though its weight there is lower.",
                "For bread dough or a bag of olives, half a kilogram is 500 grams."
            ],
            ar: [
                "الكتلة تعبّر عن كمية المادة في الجسم. أما الوزن فهو قوة الجاذبية المؤثرة فيه.",
                "كيلوغرام واحد يساوي ١٠٠٠ غرام.",
                "تحوّل هذه المحطة وحدات الكتلة. تبقى كتلة الجسم كما هي على القمر، بينما يقل وزنه هناك.",
                "نصف كيلوغرام من الطحين للعجين أو من الزيتون يساوي ٥٠٠ غرام."
            ]
        },
        length: {
            en: ["Length measures the distance between two points.", "1 meter = 100 centimeters.",
                "Use small units for short lengths and larger ones for longer distances.",
                "A classroom that is 6 meters long is 600 centimeters long."],
            ar: ["يقيس الطول المسافة بين نقطتين.", "متر واحد يساوي ١٠٠ سنتيمتر.",
                "استخدم وحدات صغيرة للأطوال القصيرة ووحدات أكبر للمسافات الطويلة.",
                "إذا كان طول الصف ٦ أمتار، فطوله ٦٠٠ سنتيمتر."]
        },
        volume: {
            en: ["Volume measures how much space something occupies. Capacity tells how much a container can hold.",
                "1 liter = 1,000 milliliters.", "U.S. customary and British imperial pints and gallons have different capacities.",
                "Two 500-milliliter bottles fill a 1-liter jug for a family meal."],
            ar: ["الحجم هو الحيّز الذي يشغله الشيء، والسعة هي ما يمكن أن يتّسع له الوعاء.",
                "لتر واحد يساوي ١٠٠٠ مليلتر.", "يختلف حجم الباينت والغالون الأمريكيين عن نظيريهما في النظام الإمبراطوري البريطاني.",
                "زجاجتان سعة كل منهما ٥٠٠ مليلتر تملآن إبريقًا سعته لتر واحد على مائدة العائلة."]
        },
        area: {
            en: ["Area measures the size of a surface.", "1 metric dunam = 1,000 square meters.",
                "A hectare contains 10,000 square meters, so it contains 10 metric dunams.",
                "An olive farmer with two hectares of land has twenty dunams."],
            ar: ["تقيس المساحة مقدار السطح.", "الدونم المتري الواحد يساوي ١٠٠٠ متر مربع.",
                "الهكتار يساوي ١٠٠٠٠ متر مربع، أي ١٠ دونمات مترية.",
                "إذا كان لدى مزارع زيتون هكتاران من الأرض، فمساحتها عشرون دونمًا."]
        },
        time: {
            en: ["A duration is the interval between two times.", "1 hour = 60 minutes = 3,600 seconds.",
                "A negative interval points backward from a reference time. For example, −30 minutes means half an hour earlier.",
                "Two hours of studying are 120 minutes."],
            ar: ["المدة الزمنية هي الفترة بين وقتين.", "ساعة واحدة تساوي ٦٠ دقيقة أو ٣٦٠٠ ثانية.",
                "تشير الفترة السالبة إلى وقت أسبق من وقت مرجعي. فمثلًا، تعني سالب ٣٠ دقيقة نصف ساعة قبل ذلك الوقت.",
                "ساعتان من الدراسة تساويان ١٢٠ دقيقة."]
        },
        currency: {
            en: ["An exchange rate describes the value of one currency in another.", "At the practice rates, 1 USD = 3.5 ILS.",
                "This exercise uses fictional rates. Convert through US dollars to compare amounts on a common scale.",
                "At these practice rates, a school notebook priced at 7 ILS would cost 2 USD."],
            ar: ["يبيّن سعر الصرف قيمة عملة بوحدات عملة أخرى.", "وفق السعر التدريبي، الدولار الأمريكي الواحد يساوي ٣٫٥ شيكل.",
                "يستخدم هذا التمرين أسعارًا افتراضية. حوّل أولًا إلى الدولار الأمريكي لمقارنة المبالغ بمقياس مشترك.",
                "حسب هذه الأسعار التدريبية، دفتر مدرسي ثمنه ٧ شواكل يعادل دولارين أمريكيين."]
        },
        speed: {
            en: ["Speed measures distance traveled per unit of time.", "1 meter per second = 3.6 kilometers per hour.",
                "There are 3,600 seconds in an hour and 1,000 meters in a kilometer.",
                "A bicycle moving at 5 meters per second travels at 18 kilometers per hour."],
            ar: ["تقيس السرعة المسافة المقطوعة في وحدة زمنية.", "متر واحد في الثانية يساوي ٣٫٦ كيلومتر في الساعة.",
                "في الساعة ٣٦٠٠ ثانية، وفي الكيلومتر ١٠٠٠ متر.",
                "دراجة تسير بسرعة ٥ أمتار في الثانية تسير بسرعة ١٨ كيلومترًا في الساعة."]
        },
        energy: {
            en: ["Electrical energy use depends on power and how long a device runs.", "1 kilowatt-hour = 3,600,000 joules.",
                "A watt-hour is the energy used by a device drawing one watt for one hour.",
                "A 10-watt study lamp left on for 2 hours uses 20 watt-hours."],
            ar: ["يعتمد استهلاك الطاقة الكهربائية على قدرة الجهاز ومدة تشغيله.", "كيلوواط ساعة واحد يساوي ٣٦٠٠٠٠٠ جول.",
                "الواط ساعة هو الطاقة التي يستهلكها جهاز قدرته واط واحد خلال ساعة واحدة.",
                "مصباح للدراسة قدرته ١٠ واط يستهلك ٢٠ واط ساعة إذا شُغّل لساعتين."]
        },
        storage: {
            en: ["Digital files store information as bytes.", "1 kB = 1,000 bytes. 1 KiB = 1,024 bytes.",
                "Decimal units grow by powers of 1,000. Binary units grow by powers of 1,024.",
                "A school photo of 3 MB uses 3,000,000 bytes of space."],
            ar: ["تُقاس مساحة تخزين الملفات الرقمية بالبايت.", "كيلوبايت واحد يساوي ١٠٠٠ بايت، وكيبيبايت واحد يساوي ١٠٢٤ بايت.",
                "في النظام العشري نضرب في ١٠٠٠ عند الانتقال إلى الوحدة التالية، وفي النظام الثنائي نضرب في ١٠٢٤.",
                "صورة مدرسية حجمها ٣ ميغابايت تشغل ٣٠٠٠٠٠٠ بايت."]
        }
    };

    const defaults = {
        temperature: ["celsius", "fahrenheit"], mass: ["kilograms", "grams"],
        length: ["meters", "centimeters"], volume: ["liters", "milliliters"],
        area: ["hectares", "dunams"], time: ["hours", "minutes"], currency: ["USD", "ILS"],
        speed: ["kilometersPerHour", "metersPerSecond"], energy: ["kilowattHours", "joules"],
        storage: ["megabytes", "bytes"]
    };

    const visualScales = {
        mass: 1, length: 1, volume: 1, area: 1000, time: 3600,
        currency: 10, speed: 10, energy: 3600, storage: 1000000
    };
    const clamp = value => Math.max(0, Math.min(1, value));
    const ltr = text => `\u2066${text}\u2069`;

    function conversionRelationship(category, from, to, language) {
        const wording = copy[language];
        const [sourceFactor, sourceSymbol] = units[category][from];
        const [targetFactor, targetSymbol] = units[category][to];
        if (from === to) return wording.same;
        if (category === "temperature") {
            return `${wording.temperature} ${ltr(temperatureFormulas[from][to])}`;
        }
        const source = formatNumber(sourceFactor, language);
        const target = formatNumber(targetFactor, language);
        if (category === "currency") {
            return `${wording.rate} ${ltr(`${targetSymbol} = ${sourceSymbol} ÷ ${source} × ${target}`)}`;
        }
        return `${wording.factor} ${ltr(`${targetSymbol} = ${sourceSymbol} × (${source} ÷ ${target})`)}`;
    }

    function resetInstrument(instrument) {
        instrument.classList.remove("lab-converted");
        for (const property of ["--level", "--fraction", "--angle", "--secondary-angle"]) {
            instrument.style.removeProperty(property);
        }
    }

    function updateInstrument(instrument, category, value, from) {
        let fraction;
        if (category === "temperature") {
            const celsius = convertTemperature(value, from, "celsius");
            fraction = clamp((celsius + 20) / 140);
        } else {
            const factor = units[category][from][0];
            const referenceValue = category === "currency" ? value / factor : value * factor;
            fraction = clamp(Math.log1p(Math.abs(referenceValue) / visualScales[category]) / Math.log(11));
            if (category === "time") {
                // Reduce the input before multiplying so the illustrative angles stay finite.
                const seconds = (value % (43200 / factor)) * factor;
                instrument.style.setProperty("--angle", `${(seconds % 3600) / 10}deg`);
                instrument.style.setProperty("--secondary-angle", `${seconds / 120}deg`);
            }
        }
        instrument.style.setProperty("--level", `${fraction * 100}%`);
        instrument.style.setProperty("--fraction", fraction);
        instrument.classList.remove("lab-converted");
        // Restart the finite CSS effect even when the same value is submitted again.
        instrument.getBoundingClientRect();
        instrument.classList.add("lab-converted");
    }

    // The station key and local ID form the unique question ID.
    const questionBank = {
        temperature: [
            ["freezing", 0, "celsius", "fahrenheit",
                "Water freezes at 0°C. What is that in Fahrenheit?",
                "يتجمّد الماء عند ٠ درجات مئوية. كم تساوي هذه الدرجة بالفهرنهايت؟",
                "Multiply the Celsius value by 9/5, then add 32.",
                "اضرب القيمة المئوية في ٩⁄٥، ثم أضف ٣٢."],
            ["ramallah", 25, "celsius", "fahrenheit",
                "It is 25°C outside in Ramallah. What is that in Fahrenheit?",
                "درجة الحرارة في الخارج في رام الله ٢٥ درجة مئوية. كم تساوي بالفهرنهايت؟",
                "Multiply the Celsius value by 9/5, then add 32.",
                "اضرب القيمة المئوية في ٩⁄٥، ثم أضف ٣٢."],
            ["boiling", 100, "celsius", "fahrenheit",
                "Water boils near 100°C at standard atmospheric pressure. What is that in Fahrenheit?",
                "يغلي الماء قرب ١٠٠ درجة مئوية عند الضغط الجوي القياسي. كم تساوي هذه الدرجة بالفهرنهايت؟",
                "Multiply 100 by 9/5, then add 32.",
                "اضرب ١٠٠ في ٩⁄٥، ثم أضف ٣٢."]
        ],
        mass: [
            ["olives", 3, "kilograms", "grams",
                "An olive farmer collects 3 kilograms of olives. How many grams is that?",
                "جمع مزارع زيتون ٣ كيلوغرامات من الزيتون. كم غرامًا جمع؟",
                "Each kilogram has 1,000 grams. Multiply by 1,000.",
                "في كل كيلوغرام ١٠٠٠ غرام. اضرب في ١٠٠٠."],
            ["flour", 500, "grams", "kilograms",
                "A bag contains 500 grams of flour. How many kilograms is that?",
                "يحتوي كيس على ٥٠٠ غرام من الطحين. كم كيلوغرامًا فيه؟",
                "Divide the number of grams by 1,000.",
                "اقسم عدد الغرامات على ١٠٠٠."],
            ["delivery", 2, "tonnes", "kilograms",
                "A delivery contains 2 metric tonnes of supplies. How many kilograms is that?",
                "تحتوي شحنة على طنّين متريين من المستلزمات. كم كيلوغرامًا فيها؟",
                "One metric tonne contains 1,000 kilograms.",
                "الطنّ المتري الواحد يساوي ١٠٠٠ كيلوغرام."]
        ],
        length: [
            ["classroom", 5, "meters", "centimeters",
                "A classroom is 5 meters long. How many centimeters is that?",
                "طول غرفة الصف ٥ أمتار. كم سنتيمترًا يبلغ طولها؟",
                "There are 100 centimeters in each meter.",
                "في كل متر ١٠٠ سنتيمتر."],
            ["walk", 2, "kilometers", "meters",
                "You walk 2 kilometers. How many meters did you walk?",
                "مشيت كيلومترين. كم مترًا مشيت؟",
                "Multiply the kilometers by 1,000.",
                "اضرب عدد الكيلومترات في ١٠٠٠."],
            ["ruler", 10, "inches", "centimeters",
                "A ruler measures 10 inches. How many centimeters is that?",
                "يبلغ طول مسطرة ١٠ بوصات. كم سنتيمترًا يبلغ طولها؟",
                "One inch is 2.54 centimeters. Multiply by 2.54.",
                "البوصة الواحدة تساوي ٢٫٥٤ سنتيمتر. اضرب في ٢٫٥٤."]
        ],
        volume: [
            ["bottle", 1.5, "liters", "milliliters",
                "A water bottle holds 1.5 liters. How many milliliters is that?",
                "تتّسع زجاجة ماء إلى لتر ونصف. كم مليلترًا تتّسع له؟",
                "There are 1,000 milliliters in each liter.",
                "في كل لتر ١٠٠٠ مليلتر."],
            ["drinking-water", 2500, "milliliters", "liters",
                "A family has 2500 milliliters of drinking water. How many liters is that?",
                "لدى عائلة ٢٥٠٠ مليلتر من ماء الشرب. كم لترًا لديها؟",
                "Divide the milliliters by 1,000.",
                "اقسم عدد المليلترات على ١٠٠٠."],
            ["recipe", 2, "cups", "milliliters",
                "A recipe requires 2 US cups of water. Approximately how many milliliters is that, rounded to the nearest whole milliliter?",
                "تحتاج وصفة إلى كوبين أمريكيين من الماء. كم مليلترًا تقريبًا، بعد التقريب إلى أقرب مليلتر صحيح؟",
                "Multiply by about 236.588 milliliters per US cup, then round to the nearest whole milliliter.",
                "اضرب في نحو ٢٣٦٫٥٨٨ مليلتر لكل كوب أمريكي، ثم قرّب إلى أقرب مليلتر صحيح.", 0]
        ],
        area: [
            ["olive-grove", 3, "dunams", "squareMeters",
                "An olive grove covers 3 dunams. How many square meters is that?",
                "تبلغ مساحة بستان زيتون ٣ دونمات. كم مترًا مربعًا تبلغ مساحته؟",
                "Each metric dunam covers 1,000 square meters.",
                "مساحة الدونم المتري الواحد ١٠٠٠ متر مربع."],
            ["farm", 2, "hectares", "dunams",
                "A farmer owns 2 hectares of land. How many dunams is that?",
                "يملك مزارع هكتارين من الأرض. كم دونمًا تبلغ مساحة أرضه؟",
                "One hectare is 10 metric dunams.",
                "الهكتار الواحد يساوي ١٠ دونمات مترية."],
            ["garden", 5000, "squareMeters", "dunams",
                "A garden covers 5000 square meters. How many dunams is that?",
                "تبلغ مساحة حديقة ٥٠٠٠ متر مربع. كم دونمًا تبلغ مساحتها؟",
                "Divide the square meters by 1,000.",
                "اقسم عدد الأمتار المربعة على ١٠٠٠."]
        ],
        time: [
            ["study", 2, "hours", "minutes",
                "You study for 2 hours. How many minutes is that?",
                "درست لمدة ساعتين. كم دقيقة درست؟",
                "Each hour has 60 minutes.",
                "في كل ساعة ٦٠ دقيقة."],
            ["experiment", 180, "seconds", "minutes",
                "A science experiment takes 180 seconds. How many minutes is that?",
                "تستغرق تجربة علمية ١٨٠ ثانية. كم دقيقة تستغرق؟",
                "Divide the seconds by 60.",
                "اقسم عدد الثواني على ٦٠."],
            ["project", 2, "weeks", "days",
                "Your school project takes 2 weeks. How many days is that?",
                "يستغرق مشروعك المدرسي أسبوعين. كم يومًا يستغرق؟",
                "There are seven days in each week.",
                "في كل أسبوع سبعة أيام."]
        ],
        currency: [
            ["shekels", 10, "USD", "ILS",
                "Using David's practice rates, convert 10 US dollars into Israeli new shekels.",
                "باستخدام أسعار ديفيد التدريبية، حوّل ١٠ دولارات أمريكية إلى شيكل إسرائيلي جديد.",
                "Use 3.5 shekels for each dollar at the practice rate.",
                "استخدم ٣٫٥ شيكل لكل دولار وفق السعر التدريبي."],
            ["dinars", 20, "USD", "JOD",
                "Using David's practice rates, convert 20 US dollars into Jordanian dinars.",
                "باستخدام أسعار ديفيد التدريبية، حوّل ٢٠ دولارًا أمريكيًا إلى دينار أردني.",
                "Use 0.71 dinars for each dollar at the practice rate.",
                "استخدم ٠٫٧١ دينار لكل دولار وفق السعر التدريبي."],
            ["pounds", 5, "USD", "EGP",
                "Using David's practice rates, convert 5 US dollars into Egyptian pounds.",
                "باستخدام أسعار ديفيد التدريبية، حوّل ٥ دولارات أمريكية إلى جنيه مصري.",
                "Use 50 Egyptian pounds for each dollar at the practice rate.",
                "استخدم ٥٠ جنيهًا مصريًا لكل دولار وفق السعر التدريبي."]
        ],
        speed: [
            ["bicycle", 18, "kilometersPerHour", "metersPerSecond",
                "A bicycle travels at 18 kilometers per hour. How many meters per second is that?",
                "تسير دراجة بسرعة ١٨ كيلومترًا في الساعة. كم مترًا في الثانية تبلغ سرعتها؟",
                "To change kilometers per hour into meters per second, divide by 3.6.",
                "للتحويل من كيلومتر في الساعة إلى متر في الثانية، اقسم على ٣٫٦."],
            ["vehicle", 72, "kilometersPerHour", "metersPerSecond",
                "A vehicle travels at 72 kilometers per hour. How many meters per second is that?",
                "تسير مركبة بسرعة ٧٢ كيلومترًا في الساعة. كم مترًا في الثانية تبلغ سرعتها؟",
                "Divide the speed in kilometers per hour by 3.6.",
                "اقسم السرعة بالكيلومتر في الساعة على ٣٫٦."],
            ["moving-object", 10, "metersPerSecond", "kilometersPerHour",
                "An object moves at 10 meters per second. How many kilometers per hour is that?",
                "يتحرّك جسم بسرعة ١٠ أمتار في الثانية. كم كيلومترًا في الساعة تبلغ سرعته؟",
                "Multiply the speed in meters per second by 3.6.",
                "اضرب السرعة بالمتر في الثانية في ٣٫٦."]
        ],
        energy: [
            ["device-joules", 2, "kilojoules", "joules",
                "A device uses 2 kilojoules of energy. How many joules is that?",
                "يستهلك جهاز ٢ كيلوجول من الطاقة. كم جولًا يستهلك؟",
                "There are 1,000 joules in one kilojoule.",
                "في كل كيلوجول ١٠٠٠ جول."],
            ["lamp", 1, "wattHours", "joules",
                "A lamp uses 1 watt-hour of energy. How many joules is that?",
                "يستهلك مصباح واط ساعة واحدًا من الطاقة. كم جولًا يستهلك؟",
                "A watt uses one joule per second. Count the seconds in one hour.",
                "الواط يساوي جولًا واحدًا في الثانية. احسب عدد الثواني في ساعة واحدة."],
            ["device-watt-hours", 2, "kilowattHours", "wattHours",
                "A device uses 2 kilowatt-hours. How many watt-hours is that?",
                "يستهلك جهاز ٢ كيلوواط ساعة من الطاقة. كم واط ساعة يستهلك؟",
                "There are 1,000 watt-hours in each kilowatt-hour.",
                "في كل كيلوواط ساعة ١٠٠٠ واط ساعة."]
        ],
        storage: [
            ["school-document", 2, "megabytes", "kilobytes",
                "A school document occupies 2 decimal megabytes. How many kilobytes is that?",
                "يشغل ملف مدرسي ٢ ميغابايت بالنظام العشري. كم كيلوبايت يشغل؟",
                "In decimal storage, one megabyte has 1,000 kilobytes.",
                "في النظام العشري، الميغابايت الواحد يساوي ١٠٠٠ كيلوبايت."],
            ["photo", 3, "megabytes", "bytes",
                "A photograph occupies 3 decimal megabytes. How many bytes is that?",
                "تشغل صورة ٣ ميغابايت بالنظام العشري. كم بايت تشغل؟",
                "One decimal megabyte is one million bytes.",
                "الميغابايت العشري الواحد يساوي مليون بايت."],
            ["binary-file", 1, "mebibytes", "kibibytes",
                "A file occupies 1 mebibyte. How many kibibytes is that?",
                "يشغل ملف ميبيبايت واحدًا. كم كيبيبايت يشغل؟",
                "Binary storage steps use 1,024 instead of 1,000.",
                "تستخدم وحدات التخزين الثنائية ١٠٢٤ بدلًا من ١٠٠٠ عند الانتقال بين الوحدات."]
        ]
    };

    const challengeCopy = {
        en: {
            progress: (current, total) => `Challenge ${current} of ${total}`,
            rewards: (earned, total) => `Peace symbols earned: ${earned} of ${total}`,
            unit: label => `Answer unit: ${label}`,
            correct: "Brilliant work, little scientist! Another peace symbol powered up!",
            incorrect: "Oops! A little steam escaped the machine. Let's try that again!",
            hint: "Every great scientist needs a notebook. Let's investigate!",
            complete: "Great galaxies! You've powered up all ten peace symbols. You're officially one of my brilliant little scientists!"
        },
        ar: {
            progress: (current, total) => `التحدّي ${current} من ${total}`,
            rewards: (earned, total) => `رموز السلام المكتسبة: ${earned} من ${total}`,
            unit: label => `وحدة الإجابة: ${label}`,
            correct: "أحسنت يا عالِمي الصغير! أضأت رمز سلام جديدًا!",
            incorrect: "أوه! تسرّب قليل من البخار من الآلة. فلنحاول من جديد!",
            hint: "كل عالِم بارع يحتاج إلى دفتر ملاحظات. فلنستكشف معًا!",
            complete: "يا للمجرّات! أضأت رموز السلام العشرة كلها. لقد أصبحت رسميًا أحد علمائي الصغار المبدعين!"
        }
    };

    function buildChallengeRound(random = Math.random) {
        const round = Object.entries(questionBank).map(([station, questions]) => {
            const [key, value, from, to, en, ar, hintEn, hintAr, decimals] =
                questions[Math.floor(random() * questions.length)];
            return {
                id: `${station}-${key}`, station, value, from, to, decimals,
                question: { en, ar }, hint: { en: hintEn, ar: hintAr }
            };
        });
        for (let index = round.length - 1; index > 0; index -= 1) {
            const other = Math.floor(random() * (index + 1));
            [round[index], round[other]] = [round[other], round[index]];
        }
        return round;
    }

    function challengeAnswerMatches(answer, question) {
        const expected = convertMeasurement(question.value, question.station, question.from, question.to);
        if (question.decimals !== undefined) return answer === Number(expected.toFixed(question.decimals));
        const tolerance = 32 * Number.EPSILON * Math.max(1, Math.abs(expected));
        return Math.abs(answer - expected) <= tolerance;
    }

    function parseChallengeAnswer(raw) {
        // Allow conventional digit grouping here without changing the converter's input rules.
        const grouped = /^[+\-−]?[0-9٠-٩۰-۹]{1,3}([,٬])[0-9٠-٩۰-۹]{3}(?:\1[0-9٠-٩۰-۹]{3})*(?:[.٫][0-9٠-٩۰-۹]+)?$/;
        const text = raw.trim();
        return parseMeasurement(grouped.test(text) ? text.replace(/[,٬]/g, "") : text);
    }

    function initChallenges(byId, initialLanguage, configureExperiment) {
        const panel = byId("lab-challenges");
        const freePanel = byId("lab-exploration");
        const freeMode = byId("lab-mode-free");
        const challengeMode = byId("lab-mode-challenge");
        const questionPanel = byId("lab-challenge-question-panel");
        const achievement = byId("lab-challenge-achievement");
        const achievementTitle = byId("lab-achievement-title");
        const form = byId("lab-challenge-form");
        const answer = byId("lab-challenge-answer");
        const prompt = byId("lab-challenge-question");
        const check = byId("lab-challenge-check");
        const next = byId("lab-challenge-next");
        const ask = byId("lab-challenge-ask");
        const hint = byId("lab-challenge-hint");
        const feedback = byId("lab-challenge-feedback");
        const score = byId("lab-challenge-score");
        const earned = new Set();
        const svgNamespace = "http://www.w3.org/2000/svg";
        const rewards = Array.from({ length: Object.keys(questionBank).length }, () => {
            const svg = document.createElementNS(svgNamespace, "svg");
            const use = document.createElementNS(svgNamespace, "use");
            svg.setAttribute("class", "lab-peace");
            svg.setAttribute("viewBox", "0 0 28 28");
            svg.setAttribute("focusable", "false");
            use.setAttribute("href", "#lab-peace-symbol");
            svg.append(use);
            return svg;
        });
        const rewardDisplay = byId("lab-challenge-rewards");
        rewardDisplay.append(...rewards);
        rewardDisplay.addEventListener("animationend", event => {
            event.target.classList.remove("lab-reward-new");
        });
        let language = initialLanguage;
        let round = [];
        let index = 0;
        let feedbackState = "";
        let errorCode = "";
        let hintOpen = false;

        function renderChallenge() {
            const current = round[index];
            if (!current) return;

            const wording = challengeCopy[language];
            const done = earned.size === round.length;
            const solved = earned.has(current.id);
            const number = value => formatNumber(value, language);
            questionPanel.hidden = done;
            achievement.hidden = !done;
            answer.readOnly = solved;
            check.disabled = solved;
            next.disabled = !solved || done;
            hint.hidden = !hintOpen;
            ask.setAttribute("aria-expanded", String(hintOpen));
            byId("lab-challenge-progress").textContent = wording.progress(number(index + 1), number(round.length));
            const stationLabel = byId(`station-${current.station}`).labels[0];
            byId("lab-challenge-station").textContent = stationLabel.querySelector(`.lang-${language}`).textContent;
            prompt.textContent = current.question[language];

            const [, symbol, english, arabic] = units[current.station][current.to];
            const unitLabel = `${language === "ar" ? arabic : english} (${ltr(symbol)})`;
            byId("lab-challenge-unit").textContent = wording.unit(unitLabel);
            feedback.dataset.state = feedbackState;
            feedback.textContent = [wording[feedbackState], copy[language][errorCode]].filter(Boolean).join(" ");
            hint.textContent = hintOpen ? `${wording.hint} ${current.hint[language]}` : "";
            const rewardText = wording.rewards(number(earned.size), number(round.length));
            if (score.textContent !== rewardText) score.textContent = rewardText;
            rewards.forEach((reward, position) => {
                reward.classList.toggle("lab-reward-earned", earned.has(round[position].id));
            });
            byId("lab-challenge-congratulations").textContent = done ? wording.complete : "";
        }

        function loadQuestion() {
            rewards.forEach(reward => reward.classList.remove("lab-reward-new"));
            answer.value = "";
            answer.removeAttribute("aria-invalid");
            feedbackState = "";
            errorCode = "";
            hintOpen = false;
            configureExperiment(round[index]);
            renderChallenge();
        }

        function startRound() {
            panel.removeAttribute("data-celebrating");
            earned.clear();
            round = buildChallengeRound();
            index = 0;
            loadQuestion();
        }

        function setMode(challengesActive) {
            freeMode.setAttribute("aria-pressed", String(!challengesActive));
            challengeMode.setAttribute("aria-pressed", String(challengesActive));
            panel.hidden = !challengesActive;
            freePanel.hidden = challengesActive;
            if (challengesActive && !round.length) startRound();
            if (!challengesActive) {
                panel.removeAttribute("data-celebrating");
                rewards.forEach(reward => reward.classList.remove("lab-reward-new"));
            }
        }

        form.addEventListener("submit", event => {
            event.preventDefault();
            const current = round[index];
            if (panel.hidden || !current || earned.has(current.id)) return;

            let correct = false;
            errorCode = "";
            try {
                const value = parseChallengeAnswer(answer.value);
                if (!Number.isFinite(value)) throw new Error("INVALID_NUMBER");
                correct = challengeAnswerMatches(value, current);
            } catch (error) {
                errorCode = Object.hasOwn(copy[language], error.message) ? error.message : "INVALID_NUMBER";
            }
            if (!correct) {
                feedbackState = "incorrect";
                hintOpen = true;
                answer.setAttribute("aria-invalid", "true");
                renderChallenge();
                return;
            }

            earned.add(current.id);
            feedbackState = "correct";
            answer.removeAttribute("aria-invalid");
            renderChallenge();
            rewards[index].classList.add("lab-reward-new");
            if (earned.size === round.length) {
                panel.setAttribute("data-celebrating", "");
                achievementTitle.focus();
            } else {
                next.focus();
            }
        });

        answer.addEventListener("input", () => {
            answer.removeAttribute("aria-invalid");
            if (feedbackState !== "incorrect") return;
            feedbackState = "";
            errorCode = "";
            renderChallenge();
        });
        ask.addEventListener("click", () => {
            hintOpen = !hintOpen;
            renderChallenge();
        });
        next.addEventListener("click", () => {
            if (!earned.has(round[index]?.id) || index + 1 >= round.length) return;
            index += 1;
            loadQuestion();
            prompt.focus();
        });
        freeMode.addEventListener("click", () => setMode(false));
        challengeMode.addEventListener("click", () => setMode(true));
        byId("lab-challenge-replay").addEventListener("click", () => {
            startRound();
            prompt.focus();
        });
        byId("lab-challenge-return").addEventListener("click", () => {
            setMode(false);
            freeMode.focus();
        });

        return nextLanguage => {
            language = nextLanguage;
            renderChallenge();
        };
    }

    // Guided entries contain the exact recipe used to load and credit an experiment.
    const guidedExperiments = [
        ["temperature", 25, "celsius", "fahrenheit",
            "Discover what an outdoor temperature of 25°C is in Fahrenheit.",
            "اكتشف كم تساوي حرارة الجو عند ٢٥ درجة مئوية بالفهرنهايت."],
        ["temperature", -5, "celsius", "fahrenheit",
            "Convert a frosty morning temperature of −5°C to Fahrenheit.",
            "حوّل حرارة صباح بارد، سالب ٥ درجات مئوية، إلى الفهرنهايت."],
        ["temperature", 20, "celsius", "kelvin",
            "Find the temperature of a 20°C classroom in kelvin.",
            "اكتشف كم تساوي حرارة صفّ تبلغ ٢٠ درجة مئوية بالكلفن."],
        ["mass", 1, "kilograms", "grams",
            "Find out how many grams are in a kilogram of Palestinian olives.",
            "اكتشف كم غرامًا في كيلوغرام واحد من الزيتون الفلسطيني."],
        ["mass", 750, "grams", "kilograms",
            "Weigh 750 grams of flour in kilograms for a bread recipe.",
            "حوّل ٧٥٠ غرامًا من الطحين إلى كيلوغرامات لتحضير الخبز."],
        ["mass", 2, "pounds", "kilograms",
            "A kitchen scale shows 2 pounds of dates. Find the mass in kilograms.",
            "يعرض ميزان المطبخ رطلين من التمر. احسب كتلتهما بالكيلوغرام."],
        ["length", 2, "meters", "centimeters",
            "Discover how many centimeters are in 2 meters of fabric.",
            "اكتشف كم سنتيمترًا في مترين من القماش."],
        ["length", 1.5, "kilometers", "meters",
            "Measure a 1.5-kilometer walk to school in meters.",
            "عبّر بالمتر عن مسافة ١٫٥ كيلومتر مشيًا إلى المدرسة."],
        ["length", 12, "inches", "centimeters",
            "Convert the length of a 12-inch ruler to centimeters.",
            "حوّل طول مسطرة قياسها ١٢ بوصة إلى سنتيمترات."],
        ["volume", 0.75, "liters", "milliliters",
            "A bottle holds 0.75 liters of water. Discover its capacity in milliliters.",
            "تتّسع زجاجة ماء إلى ٠٫٧٥ لتر. اكتشف سعتها بالمليلتر."],
        ["volume", 3, "cups", "milliliters",
            "Measure 3 US cups of water for a soup recipe in milliliters.",
            "حوّل ٣ أكواب أمريكية من الماء لتحضير الحساء إلى مليلترات."],
        ["volume", 1, "imperialPints", "liters",
            "Find out how many liters a British imperial pint can hold.",
            "اكتشف كم لترًا يتّسع له الباينت الإمبراطوري البريطاني الواحد."],
        ["area", 5, "dunams", "squareMeters",
            "Discover the size in square meters of an olive grove measuring 5 dunams.",
            "اكتشف بالمتر المربع مساحة بستان زيتون تبلغ مساحته ٥ دونمات."],
        ["area", 1.5, "hectares", "dunams",
            "Convert 1.5 hectares of farmland into dunams.",
            "حوّل مساحة ١٫٥ هكتار من الأرض الزراعية إلى دونمات."],
        ["area", 600, "squareCentimeters", "squareMeters",
            "Measure a 600-square-centimeter sheet of cardboard in square meters.",
            "عبّر بالمتر المربع عن مساحة قطعة كرتون تبلغ ٦٠٠ سنتيمتر مربع."],
        ["time", 1, "hours", "seconds",
            "Find out how many seconds are in a school hour.",
            "اكتشف كم ثانية في ساعة دراسية واحدة."],
        ["time", 45, "minutes", "hours",
            "Express a 45-minute lesson in hours.",
            "عبّر بالساعات عن حصّة مدتها ٤٥ دقيقة."],
        ["time", 3, "days", "hours",
            "Find out how many hours a three-day school project lasts.",
            "اكتشف كم ساعة يستغرق مشروع مدرسي مدته ٣ أيام."],
        ["currency", 10, "JOD", "ILS",
            "Explore how much 10 Jordanian dinars represents in shekels using David's fictional practice rates.",
            "اكتشف كم تساوي ١٠ دنانير أردنية بالشيكل باستخدام أسعار ديفيد التدريبية الافتراضية."],
        ["currency", 4, "USD", "EGP",
            "Convert 4 US dollars to Egyptian pounds using David's fictional practice rates.",
            "حوّل ٤ دولارات أمريكية إلى جنيهات مصرية باستخدام أسعار ديفيد التدريبية الافتراضية."],
        ["currency", 7, "ILS", "USD",
            "Compare the price of a 7-shekel notebook in US dollars using David's fictional practice rates.",
            "اكتشف سعر دفتر ثمنه ٧ شواكل بالدولار الأمريكي باستخدام أسعار ديفيد التدريبية الافتراضية."],
        ["speed", 15, "kilometersPerHour", "metersPerSecond",
            "Discover how fast a bicycle traveling at 15 km/h moves in meters per second.",
            "اكتشف سرعة دراجة تسير بسرعة ١٥ كيلومترًا في الساعة بالمتر في الثانية."],
        ["speed", 2, "metersPerSecond", "kilometersPerHour",
            "Convert a runner's speed of 2 meters per second to kilometers per hour.",
            "حوّل سرعة عدّاء يقطع مترين في الثانية إلى كيلومترات في الساعة."],
        ["speed", 25, "milesPerHour", "kilometersPerHour",
            "Explore how fast 25 miles per hour is in kilometers per hour.",
            "اكتشف كم تساوي سرعة ٢٥ ميلًا في الساعة بالكيلومتر في الساعة."],
        ["energy", 2, "wattHours", "joules",
            "Explore how many joules are in 2 watt-hours.",
            "اكتشف كم جولًا في وحدتَي واط ساعة من الطاقة."],
        ["energy", 0.5, "kilowattHours", "wattHours",
            "Express half a kilowatt-hour of electricity in watt-hours.",
            "عبّر بالواط ساعة عن نصف كيلوواط ساعة من الطاقة الكهربائية."],
        ["energy", 1500, "joules", "kilojoules",
            "Convert 1,500 joules of energy into kilojoules.",
            "حوّل ١٥٠٠ جول من الطاقة إلى كيلوجولات."],
        ["storage", 5, "megabytes", "kilobytes",
            "Discover how many kilobytes are in a 5-megabyte photograph using decimal units.",
            "اكتشف كم كيلوبايت في صورة حجمها ٥ ميغابايت باستخدام الوحدات العشرية."],
        ["storage", 2, "gibibytes", "mebibytes",
            "Find out how many mebibytes are in 2 gibibytes of binary storage.",
            "اكتشف كم ميبيبايت في ٢ غيبيبايت باستخدام وحدات التخزين الثنائية."],
        ["storage", 750, "kilobytes", "bytes",
            "Find the size in bytes of a 750-kilobyte school worksheet using decimal units.",
            "احسب حجم ورقة عمل مدرسية تبلغ ٧٥٠ كيلوبايت بالبايت، باستخدام الوحدات العشرية."]
    ];

    function initExploration(byId, initialLanguage, configureExperiment) {
        const panel = byId("lab-exploration");
        const prompt = byId("lab-guided-prompt");
        const counter = byId("lab-discovery-count");
        const surprise = byId("lab-guided-surprise");
        const tryExperiment = byId("lab-guided-try");
        const another = byId("lab-guided-another");
        const discovered = new Set();
        let language = initialLanguage;
        let selected = 0;
        let loaded = null;

        function render() {
            const [, , , , english, arabic] = guidedExperiments[selected];
            const count = formatNumber(discovered.size, language);
            const total = formatNumber(guidedExperiments.length, language);
            prompt.textContent = language === "ar" ? arabic : english;
            const status = language === "ar" ? `الاكتشافات: ${count} من ${total}` : `Discoveries: ${count} of ${total}`;
            if (counter.textContent !== status) counter.textContent = status;
        }

        function select(index) {
            selected = index;
            loaded = null;
            render();
        }

        surprise.addEventListener("click", () => {
            const draw = Math.floor(Math.random() * (guidedExperiments.length - 1));
            select(draw < selected ? draw : draw + 1);
        });
        another.addEventListener("click", () => select((selected + 1) % guidedExperiments.length));
        tryExperiment.addEventListener("click", () => {
            const [station, value, from, to] = guidedExperiments[selected];
            loaded = selected;
            configureExperiment({ station, value, from, to });
            const form = byId("lab-experiment");
            form.querySelector('button[type="submit"]').focus({ preventScroll: true });
            form.closest(".lab-console").scrollIntoView({ block: "start", behavior: "instant" });
        });
        for (const button of [surprise, tryExperiment, another]) button.disabled = false;
        render();

        return {
            setLanguage(next) {
                language = next;
                render();
            },
            recordConversion(category, value, from, to) {
                if (panel.hidden || loaded === null || discovered.has(loaded)) return;
                const [station, amount, source, target] = guidedExperiments[loaded];
                if (category !== station || value !== amount || from !== source || to !== target) return;
                discovered.add(loaded);
                render();
            }
        };
    }

    function initLab() {
        const byId = id => document.getElementById(id);
        const form = byId("lab-experiment");
        const measurement = byId("lab-value");
        const from = byId("lab-from");
        const to = byId("lab-to");
        const result = byId("lab-result");
        const rate = byId("lab-rate");
        const rateRow = byId("lab-rate-row");
        const formula = byId("lab-formula");
        const reaction = byId("lab-reaction");
        const errorText = byId("lab-error");
        const stations = document.querySelector(".lab-stations");
        const previews = new Map([...document.querySelectorAll("[data-preview]")].map(preview =>
            [preview.dataset.preview, preview]));
        const notebookFields = ["lab-fact", "lab-reference", "lab-explanation", "lab-example"].map(byId);
        let category;
        let language = document.documentElement.lang === "ar" ? "ar" : "en";
        let reactionState = "idle";
        let errorCode = null;
        let experiment = null;

        function instrument() {
            return previews.get(category).querySelector(".lab-instrument");
        }

        function setReaction(state) {
            reactionState = state;
            reaction.dataset.state = state;
            reaction.textContent = copy[language][state];
        }

        function fillUnits(source, target) {
            for (const [select, selected] of [[from, source], [to, target]]) {
                const options = Object.entries(units[category]).map(([key, [, symbol, english, arabic]]) =>
                    new Option(`${language === "ar" ? arabic : english} (${ltr(symbol)})`, key));
                select.replaceChildren(...options);
                select.value = selected;
            }
        }

        function renderNotebook() {
            notebook[category][language].forEach((line, index) => {
                notebookFields[index].textContent = line;
            });
            const validUnits = Object.hasOwn(units[category], from.value) && Object.hasOwn(units[category], to.value);
            byId("lab-notebook-formula").textContent = validUnits
                ? conversionRelationship(category, from.value, to.value, language)
                : "—";
        }

        function renderResults() {
            errorText.textContent = errorCode ? copy[language][errorCode] : "";
            rateRow.hidden = !experiment || category !== "currency";
            if (!experiment) {
                result.textContent = "—";
                formula.textContent = "—";
                rate.textContent = "";
                return;
            }

            const { from: source, to: target, value, converted } = experiment;
            const targetSymbol = units[category][target][1];
            result.textContent = `${formatNumber(converted, language)} ${targetSymbol}`;
            formula.textContent = conversionRelationship(category, source, target, language);
            if (category === "time" && value < 0) formula.textContent += ` ${copy[language].interval}`;
            if (category === "currency") {
                const ratio = practiceRates[target] / practiceRates[source];
                const mark = Number(formatNumber(ratio, "en").replace(/,/g, "")) === ratio ? "=" : "≈";
                rate.textContent = ltr(`${formatNumber(1, language)} ${source} ${mark} ${formatNumber(ratio, language)} ${target}`);
            }
        }

        function clearResults() {
            experiment = null;
            errorCode = null;
            for (const control of [measurement, from, to]) control.removeAttribute("aria-invalid");
            renderResults();
            resetInstrument(instrument());
            setReaction("idle");
        }

        function clearExperiment() {
            measurement.value = "";
            clearResults();
        }

        function selectCategory(next) {
            if (category) resetInstrument(instrument());
            category = next;
            for (const [key, preview] of previews) preview.hidden = key !== category;
            byId("lab-currency-notice").hidden = category !== "currency";
            fillUnits(...defaults[category]);
            clearResults();
            renderNotebook();
        }

        function submitExperiment(event) {
            event.preventDefault();
            clearResults();
            setReaction("thinking");
            const source = from.value;
            const target = to.value;
            let value;
            let converted;
            try {
                value = parseMeasurement(measurement.value);
                converted = convertMeasurement(value, category, source, target);
            } catch (error) {
                errorCode = Object.hasOwn(copy[language], error.message) ? error.message : "INVALID_NUMBER";
                const invalidControls = errorCode === "INVALID_UNIT" ? [from, to] : [measurement];
                invalidControls.forEach(control => control.setAttribute("aria-invalid", "true"));
                setReaction("error");
                renderResults();
                return;
            }
            experiment = { from: source, to: target, value, converted };
            updateInstrument(instrument(), category, value, source);
            setReaction("success");
            renderResults();
            exploration.recordConversion(category, value, source, target);
        }

        function unitsChanged() {
            clearResults();
            renderNotebook();
        }

        stations.addEventListener("change", event => {
            if (event.target.checked && Object.hasOwn(units, event.target.value)) {
                selectCategory(event.target.value);
            }
        });
        form.addEventListener("submit", submitExperiment);
        form.addEventListener("reset", event => {
            event.preventDefault();
            clearExperiment();
            measurement.focus();
        });
        byId("lab-swap").addEventListener("click", () => {
            [from.value, to.value] = [to.value, from.value];
            unitsChanged();
        });
        measurement.addEventListener("input", clearResults);
        from.addEventListener("change", unitsChanged);
        to.addEventListener("change", unitsChanged);

        function configureExperiment(recipe, inputValue) {
            byId(`station-${recipe.station}`).checked = true;
            selectCategory(recipe.station);
            from.value = recipe.from;
            to.value = recipe.to;
            clearExperiment();
            measurement.value = inputValue;
            renderNotebook();
        }
        const exploration = initExploration(byId, language, recipe =>
            configureExperiment(recipe, String(recipe.value)));
        const updateChallengeLanguage = initChallenges(byId, language, question =>
            configureExperiment(question, ""));
        new MutationObserver(() => {
            language = document.documentElement.lang === "ar" ? "ar" : "en";
            fillUnits(from.value, to.value);
            renderNotebook();
            renderResults();
            setReaction(reactionState);
            updateChallengeLanguage(language);
            exploration.setLanguage(language);
        }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

        byId("station-temperature").checked = true;
        selectCategory("temperature");
        byId("lab-controls").disabled = false;
    }

    document.addEventListener("DOMContentLoaded", initLab);
})();
