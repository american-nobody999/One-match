"use strict";
//Author: Leslie Brockman
//Date: 12-11-2026
// Preliminary directory in north-to-south governorate order.
// Add researched fields and dated sources to the relevant record when verified.
// Keep the current recap separate from the dated archive.
// Date Modified: 12-18-2026
window.GAZA_COMMUNITIES = [
    // North Gaza
    {
        id: "jabalia", nameEn: "Jabalia", nameAr: "جباليا",
        governorateId: "north-gaza", governorateEn: "North Gaza", governorateAr: "شمال غزة",
        backgroundEn: [
            "Jabalia is a Palestinian community in the North Gaza Governorate, north of Gaza City. The neighboring Jabalia Refugee Camp was established following the Nakba of 1948, when displaced Palestinian families, primarily from villages in southern Palestine, sought refuge in the area.",
            "Jabalia Refugee Camp is the largest of Gaza's eight recognized refugee camps. Covering approximately 1.4 square kilometers, it had 111,340 Palestine refugees registered with UNRWA before October 2023. This historical registration figure does not represent the current resident population.",
            "Jabalia and its neighboring refugee camp have experienced extensive destruction and displacement since October 2023.",
        ].join("\n\n"),
        backgroundAr: [
            "جباليا مجتمع فلسطيني يقع في محافظة شمال غزة، شمال مدينة غزة. أُنشئ مخيم جباليا المجاور عقب نكبة عام 1948، عندما لجأت إليه عائلات فلسطينية مهجّرة، معظمها من قرى جنوب فلسطين.",
            "يُعد مخيم جباليا أكبر مخيمات اللاجئين الثمانية المعترف بها في قطاع غزة، وتبلغ مساحته نحو 1.4 كيلومتر مربع. وقبل أكتوبر 2023، بلغ عدد اللاجئين الفلسطينيين المسجلين لدى الأونروا في المخيم 111,340 لاجئًا. ولا يمثل هذا الرقم التاريخي عدد السكان المقيمين حاليًا.",
            "تعرضت جباليا ومخيمها المجاور لدمار واسع ونزوح منذ أكتوبر 2023.",
        ].join("\n\n"),
        sources: [
            {
                labelEn: "UNRWA — Jabalia Camp",
                labelAr: "الأونروا — مخيم جباليا",
                url: "https://www.unrwa.org/where-we-work/gaza-strip/jabalia-camp",
            },
            {
                labelEn: "Palestinian Central Bureau of Statistics — North Gaza Governorate",
                labelAr: "الجهاز المركزي للإحصاء الفلسطيني — محافظة شمال غزة",
                url: "https://pcbs.gov.ps/Downloads/book2505.pdf",
            },
            {
                labelEn: "Map coordinate reference — Jabalia Refugee Camp",
                labelAr: "مرجع إحداثيات الخريطة — مخيم جباليا للاجئين",
                url: "https://en.wikipedia.org/wiki/Jabalia_refugee_camp",
            },
        ],
        locationMap: {
            titleEn: "Map of Jabalia Refugee Camp",
            titleAr: "خريطة مخيم جباليا للاجئين",
            captionEn: "The marker shows Jabalia Refugee Camp, separate from the center of Jabalia town.",
            captionAr: "تشير العلامة إلى مخيم جباليا للاجئين، وهو موقع منفصل عن مركز مدينة جباليا.",
            buttonLabelEn: "Open larger map of Jabalia Refugee Camp",
            buttonLabelAr: "افتح خريطة أكبر لمخيم جباليا للاجئين",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.48139%2C31.52722%2C34.51139%2C31.54722&layer=mapnik&marker=31.53722%2C34.49639",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.53722&mlon=34.49639#map=14/31.53722/34.49639",
        },
        weeklyRecap: {
            date: "2026-12-18",
            dateLabelEn: "December 18, 2026",
            dateLabelAr: "١٨ ديسمبر ٢٠٢٦",
            paragraphs: true,
            textEn: [
                "Palestinian Lives Lost, Continued Attacks and Emergency Winter Assistance",
                "Israeli attacks continued across Jabalia during the reporting period.",
                "On December 11, brothers Abdullah Abdel Raouf Ismail Kaskeen, 32, and Nour al-Deen Abdel Raouf Ismail Kaskeen, 47, were killed in an Israeli strike.",
                "On December 12, Mahmoud Taher Ahmed Shehadah, 37, died from injuries sustained during an Israeli attack in Jabalia.",
                "On December 13, Mohammed Samir Ismail Kullab, 20, Yazan Mohammed Nazmi Abu Qamar, 20, and Ali Hasan Ismail Kullab, 36, were killed in an Israeli strike in Jabalia Refugee Camp.",
                "Further attacks injured Palestinian residents, including an elderly couple and their son sheltering at an UNRWA clinic, according to the Palestinian Centre for Human Rights.",
                "Meanwhile, humanitarian organizations continue to document severe winter conditions. Earlier assessments identified critically high water levels at the Abu Rashed stormwater lagoon, while flood mitigation efforts included the installation of a drainage pump at Saftawi.",
                "UNICEF reported on December 12 that approximately 48,000 households across Gaza were affected by flooding alerts, with winter shelter assistance remaining severely insufficient.",
                "Protection of Palestinian lives, emergency medical treatment, safe shelter, warm clothing, clean drinking water, sanitation repairs and assistance for bereaved and displaced families remain urgent humanitarian priorities."
            ].join("\n\n"),
            textAr: [
                "فقدان أرواح فلسطينية واستمرار الهجمات والمساعدات الشتوية الطارئة",
                "تواصلت الهجمات الإسرائيلية في أنحاء جباليا خلال فترة التقرير.",
                "في ١١ ديسمبر، قُتل الشقيقان عبد الله عبد الرؤوف إسماعيل كسكين، ٣٢ عامًا، ونور الدين عبد الرؤوف إسماعيل كسكين، ٤٧ عامًا، في غارة إسرائيلية.",
                "في ١٢ ديسمبر، توفي محمود طاهر أحمد شحادة، ٣٧ عامًا، متأثرًا بجروح أُصيب بها خلال هجوم إسرائيلي في جباليا.",
                "في ١٣ ديسمبر، قُتل محمد سمير إسماعيل كلاب، ٢٠ عامًا، ويزن محمد نظمي أبو قمر، ٢٠ عامًا، وعلي حسن إسماعيل كلاب، ٣٦ عامًا، في غارة إسرائيلية على مخيم جباليا للاجئين.",
                "وأسفرت هجمات أخرى عن إصابة سكان فلسطينيين، بينهم زوجان مسنّان وابنهما كانوا يحتمون في عيادة تابعة للأونروا، وفقًا للمركز الفلسطيني لحقوق الإنسان.",
                "وفي غضون ذلك، تواصل المنظمات الإنسانية توثيق ظروف الشتاء القاسية. وأظهرت تقييمات سابقة ارتفاع منسوب المياه إلى مستويات حرجة في بركة أبو راشد لتجميع مياه الأمطار، فيما شملت جهود الحد من الفيضانات تركيب مضخة لتصريف المياه في منطقة الصفطاوي.",
                "أفادت اليونيسف في ١٢ ديسمبر بأن تحذيرات الفيضانات طالت نحو ٤٨٬٠٠٠ أسرة في أنحاء قطاع غزة، فيما لا تزال مساعدات الإيواء الشتوية أقل بكثير من الاحتياجات.",
                "تظل حماية أرواح الفلسطينيين وتوفير العلاج الطبي الطارئ والمأوى الآمن والملابس الدافئة ومياه الشرب النظيفة وإصلاح مرافق الصرف الصحي ومساعدة الأسر المكلومة والنازحة من الأولويات الإنسانية العاجلة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "PCHR: Documentation of Palestinian fatalities",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان: توثيق مقتل فلسطينيين",
                    url: "https://pchrgaza.org/eisenkots-government-continues-genocidal-policy-israel-kills-16-palestinians-including-a-couple-and-two-children-in-gaza/",
                    publicationDate: "2026-12-12"
                },
                {
                    labelEn: "PCHR: Further fatalities and injuries",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان: مزيد من القتلى والجرحى",
                    url: "https://pchrgaza.org/israel-kills-18-palestinians-including-a-woman-a-girl-and-a-person-with-a-disability-in-gaza-continuing-its-genocidal-campaign/",
                    publicationDate: "2026-12-17"
                },
                {
                    labelEn: "WAFA: Death following injuries in Jabalia",
                    labelAr: "وفا: وفاة متأثرًا بإصابات في جباليا",
                    url: "https://english.wafa.ps/Pages/Details/177773",
                    publicationDate: "2026-12-12"
                },
                {
                    labelEn: "WAFA: Fatal strike in Jabalia Refugee Camp",
                    labelAr: "وفا: غارة أودت بحياة فلسطينيين في مخيم جباليا",
                    url: "https://english.wafa.ps/Pages/Details/177806",
                    publicationDate: "2026-12-13"
                },
                {
                    labelEn: "UN OCHA: Humanitarian situation report",
                    labelAr: "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية: تقرير الوضع الإنساني",
                    url: "https://www.ochaopt.org/content/humanitarian-situation-report-10-december-2026",
                    publicationDate: "2026-12-11"
                },
                {
                    labelEn: "UNICEF: Winter humanitarian response",
                    labelAr: "اليونيسف: الاستجابة الإنسانية الشتوية",
                    url: "https://www.unicef.org/sop/reports/gaza-strip-and-west-bank-winter-situation-update-and-humanitarian-response-0",
                    publicationDate: "2026-12-12"
                }
            ],
        },
    },
    {
        id: "beit-lahia", nameEn: "Beit Lahia", nameAr: "بيت لاهيا",
        governorateId: "north-gaza", governorateEn: "North Gaza", governorateAr: "شمال غزة",
        backgroundEn: [
            "Beit Lahia is a historic Palestinian town in the northern Gaza Strip, approximately seven kilometers from Gaza City.",
            "The town has a long agricultural tradition, with fertile farmland historically supporting citrus orchards, cereal crops and other agricultural production.",
            "Historical accounts document archaeological remains, ancient wells, mosques and cemeteries in the area. Beit Lahia established its first local council in 1964.",
            "Agriculture has played an important role in the community's economy, identity and heritage.",
        ].join("\n\n"),
        backgroundAr: [
            "بيت لاهيا مدينة فلسطينية تاريخية تقع شمال قطاع غزة، على بُعد نحو سبعة كيلومترات من مدينة غزة.",
            "تتمتع المدينة بتاريخ زراعي طويل، حيث ساهمت أراضيها الخصبة في زراعة الحمضيات والحبوب والمحاصيل الزراعية الأخرى.",
            "وتوثق المصادر التاريخية وجود آثار قديمة وآبار ومساجد ومقابر في المنطقة. تأسس أول مجلس محلي لبيت لاهيا عام 1964.",
            "وقد لعبت الزراعة دورًا مهمًا في اقتصاد المجتمع وهويته وتراثه.",
        ].join("\n\n"),
        sources: [
            {
                labelEn: "Al Mezan Center for Human Rights — Historical Beit Lahia community profile",
                labelAr: "مركز الميزان لحقوق الإنسان — نبذة تاريخية عن بيت لاهيا",
                url: "https://mezan.org/uploads/files/2662.pdf",
            },
            {
                labelEn: "Palestine Remembered — Historical agricultural and demographic records",
                labelAr: "فلسطين في الذاكرة — سجلات زراعية وسكانية تاريخية",
                url: "https://www.palestineremembered.com/GeoPoints/Bayt_Lahiya_872/index.html",
            },
            {
                labelEn: "GeoNames — Beit Lahia map coordinates",
                labelAr: "جيو نيمز — إحداثيات خريطة بيت لاهيا",
                url: "https://www.geonames.org/281145/bayt-lahya.html",
            },
        ],
        locationUrl: "https://www.geonames.org/281145/bayt-lahya.html",
        locationMap: {
            titleEn: "Map of Beit Lahia",
            titleAr: "خريطة بيت لاهيا",
            captionEn: "The marker shows Beit Lahia in North Gaza.",
            captionAr: "تشير العلامة إلى بيت لاهيا في شمال غزة.",
            buttonLabelEn: "Open larger map of Beit Lahia",
            buttonLabelAr: "افتح خريطة أكبر لبيت لاهيا",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.47514%2C31.53140%2C34.51514%2C31.56140&layer=mapnik&marker=31.54640%2C34.49514",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.54640&mlon=34.49514#map=14/31.54640/34.49514",
        },
        weeklyRecap: {
            date: "2026-12-18",
            dateLabelEn: "December 18, 2026",
            dateLabelAr: "١٨ ديسمبر ٢٠٢٦",
            paragraphs: true,
            textEn: [
                "Palestinian Lives Lost, Civilian Protection and Emergency Winter Assistance",
                "On December 11, a Palestinian resident was wounded by Israeli gunfire in Beit Lahia.",
                "On December 12, Mohammed Jaber Yousif Mushtaha, 37, was killed in an Israeli drone attack, according to the Palestinian Centre for Human Rights.",
                "On December 13, an elderly Palestinian man was wounded by Israeli gunfire.",
                "These incidents follow the December 10 killing of three-year-old Mustafa Saber al-Shishi, who was reportedly shot inside his family's displacement tent.",
                "Meanwhile, severe winter weather continues to threaten displaced families across Gaza. United Nations humanitarian reporting documents widespread shelter damage, flooding, inadequate drainage and shortages of essential emergency supplies.",
                "Protection of Palestinian lives, emergency medical treatment, secure winter shelter, warm clothing, clean drinking water, sanitation infrastructure and assistance for bereaved and displaced families remain urgent humanitarian priorities."
            ].join("\n\n"),
            textAr: [
                "فقدان أرواح فلسطينية وحماية المدنيين والمساعدات الشتوية الطارئة",
                "في ١١ ديسمبر، أُصيب مواطن فلسطيني برصاص إسرائيلي في بيت لاهيا.",
                "في ١٢ ديسمبر، قُتل محمد جابر يوسف مشتهى، ٣٧ عامًا، في هجوم بطائرة مسيّرة إسرائيلية، وفقًا للمركز الفلسطيني لحقوق الإنسان.",
                "في ١٣ ديسمبر، أُصيب رجل فلسطيني مسنّ برصاص إسرائيلي.",
                "تأتي هذه الحوادث بعد مقتل الطفل مصطفى صابر الشيشي، البالغ من العمر ثلاث سنوات، في ١٠ ديسمبر، إذ أفادت تقارير بأنه أُصيب بالرصاص داخل خيمة نزوح أسرته.",
                "وفي غضون ذلك، لا يزال الطقس الشتوي القاسي يهدد الأسر النازحة في أنحاء قطاع غزة. وتوثّق التقارير الإنسانية للأمم المتحدة أضرارًا واسعة النطاق لحقت بالمآوي وفيضانات وقصورًا في تصريف المياه ونقصًا في إمدادات الطوارئ الأساسية.",
                "تظل حماية أرواح الفلسطينيين وتوفير العلاج الطبي الطارئ والمأوى الشتوي الآمن والملابس الدافئة ومياه الشرب النظيفة والبنية التحتية للصرف الصحي ومساعدة الأسر المكلومة والنازحة من الأولويات الإنسانية العاجلة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "PCHR: Documentation of Mohammed Mushtaha's death",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان: توثيق مقتل محمد مشتهى",
                    url: "https://pchrgaza.org/israel-kills-18-palestinians-including-a-woman-a-girl-and-a-person-with-a-disability-in-gaza-continuing-its-genocidal-campaign/",
                    publicationDate: "2026-12-17"
                },
                {
                    labelEn: "WAFA: Palestinian casualties and injuries",
                    labelAr: "وفا: قتلى وجرحى فلسطينيون",
                    url: "https://english.wafa.ps/Pages/Details/177748",
                    publicationDate: "2026-12-11"
                },
                {
                    labelEn: "Sawa: Civilian injuries",
                    labelAr: "سوا: إصابات بين المدنيين",
                    url: "https://palsawa.com/en/palestinian-news/2026/12/13/gaza-youth-dies-of-wounds-others-injured-by-israeli-fire-in-khan-younis-and-deir-al-balah",
                    publicationDate: "2026-12-13"
                },
                {
                    labelEn: "Palestinian Information Center: Civilian injuries",
                    labelAr: "المركز الفلسطيني للإعلام: إصابات بين المدنيين",
                    url: "https://english.palinfo.com/news/2026/12/13/375376/",
                    publicationDate: "2026-12-13"
                },
                {
                    labelEn: "WAFA: Child killed in Beit Lahia (background)",
                    labelAr: "وفا: مقتل طفل في بيت لاهيا (خلفية)",
                    url: "https://english.wafa.ps/Pages/Details/177723",
                    publicationDate: "2026-12-10"
                },
                {
                    labelEn: "Ash-Shuhada: Named victims",
                    labelAr: "الشهداء: أسماء الضحايا",
                    url: "https://www.shuhada.live/en/news?place=gaza"
                },
                {
                    labelEn: "UN OCHA: Humanitarian situation report",
                    labelAr: "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية: تقرير الوضع الإنساني",
                    url: "https://www.ochaopt.org/content/humanitarian-situation-report-10-december-2026",
                    publicationDate: "2026-12-11"
                }
            ],
        },
    },
    {
        id: "beit-hanoun", nameEn: "Beit Hanoun", nameAr: "بيت حانون",
        governorateId: "north-gaza", governorateEn: "North Gaza", governorateAr: "شمال غزة",
        backgroundEn: [
            "Beit Hanoun is a historic agricultural city in northeastern Gaza, within the North Gaza Governorate. Known as Gaza's northern gateway, its fertile agricultural lands, olive groves and citrus orchards form an important part of its cultural and economic heritage.",
            "The city covers approximately 12.5 square kilometers. Its recorded population was 51,615 in 2017, with an estimated population of 62,916 in 2023 before the war. These historical figures do not represent the current population following displacement.",
            "Among its historical landmarks was the Al-Nasr Mosque, dating to 637 AH (1239–1240 CE), which was destroyed during an Israeli military incursion in November 2006.",
        ].join("\n\n"),
        backgroundAr: [
            "بيت حانون مدينة زراعية تاريخية تقع شمال شرق قطاع غزة، ضمن محافظة شمال غزة. وتُعرف بأنها البوابة الشمالية لغزة، وتشكل أراضيها الزراعية الخصبة وبساتين الزيتون والحمضيات جزءًا مهمًا من تراثها الثقافي والاقتصادي.",
            "تبلغ مساحة المدينة نحو 12.5 كيلومترًا مربعًا. وبلغ عدد سكانها 51,615 نسمة عام 2017، فيما قُدّر عدد السكان بنحو 62,916 نسمة عام 2023 قبل الحرب. ولا تمثل هذه الأرقام التاريخية عدد السكان الحالي بعد النزوح.",
            "ومن معالمها التاريخية مسجد النصر، الذي يعود تاريخه إلى عام 637 هجريًا (1239–1240 ميلاديًا)، والذي دُمّر خلال توغل عسكري إسرائيلي في نوفمبر 2006.",
        ].join("\n\n"),
        sources: [
            {
                labelEn: "Beit Hanoun Municipality",
                labelAr: "بلدية بيت حانون",
                url: "https://beithanoun.ps/",
            },
            {
                labelEn: "WAFA",
                labelAr: "وكالة وفا",
                url: "https://info.wafa.ps/pages/details/33099",
            },
            {
                labelEn: "Palestinian Central Bureau of Statistics",
                labelAr: "الجهاز المركزي للإحصاء الفلسطيني",
                url: "https://microdata.pcbs.gov.ps/statisticsIndicatorsTables.aspx?lang=ar&table_id=706",
            },
            {
                labelEn: "Palestinian Villages Encyclopedia",
                labelAr: "موسوعة القرى الفلسطينية",
                url: "https://palqura.com/ar/article/1301/youtube",
            },
        ],
        locationMap: {
            titleEn: "Map of Beit Hanoun",
            titleAr: "خريطة بيت حانون",
            captionEn: "The marker shows Beit Hanoun in North Gaza.",
            captionAr: "تشير العلامة إلى بيت حانون في شمال غزة.",
            buttonLabelEn: "Open larger map of Beit Hanoun",
            buttonLabelAr: "افتح خريطة أكبر لبيت حانون",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.51579%2C31.52030%2C34.55579%2C31.55030&layer=mapnik&marker=31.53530%2C34.53579",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.53530&mlon=34.53579#map=14/31.53530/34.53579",
        },
        weeklyRecap: {
            date: "2026-12-18",
            dateLabelEn: "December 18, 2026",
            dateLabelAr: "١٨ ديسمبر ٢٠٢٦",
            paragraphs: true,
            textEn: [
                "Displacement, Civilian Protection and Emergency Winter Assistance",
                "Palestinian families from Beit Hanoun continue to face humanitarian concerns surrounding displacement, housing security and access to essential services.",
                "Between December 11 and 15, further Israeli attacks in neighboring northern Gaza communities resulted in Palestinian deaths and injuries, including incidents in Jabalia and Beit Lahia documented by the Palestinian Centre for Human Rights.",
                "United Nations humanitarian reporting published on December 11 documented extensive winter storm damage to displacement shelters throughout Gaza, alongside severe shortages of emergency assistance.",
                "Gaza's Ministry of Health reported on December 8 that 13 Palestinians had died from causes associated with severe winter weather over the preceding month.",
                "Protection of Palestinian lives, safe return for displaced residents, emergency winter accommodation, medical assistance, clean drinking water and reconstruction of civilian infrastructure remain urgent humanitarian priorities."
            ].join("\n\n"),
            textAr: [
                "النزوح وحماية المدنيين والمساعدات الشتوية الطارئة",
                "لا تزال الأسر الفلسطينية من بيت حانون تواجه تحديات إنسانية تتعلق بالنزوح والاستقرار السكني والوصول إلى الخدمات الأساسية.",
                "بين ١١ و١٥ ديسمبر، أسفرت هجمات إسرائيلية إضافية على تجمعات مجاورة في شمال قطاع غزة عن مقتل وإصابة فلسطينيين، ومن بينها حوادث وثّقها المركز الفلسطيني لحقوق الإنسان في جباليا وبيت لاهيا.",
                "وثّقت التقارير الإنسانية للأمم المتحدة المنشورة في ١١ ديسمبر أضرارًا جسيمة ألحقتها العواصف الشتوية بمآوي النازحين في أنحاء قطاع غزة، إلى جانب نقص حاد في المساعدات الطارئة.",
                "أفادت وزارة الصحة في غزة في ٨ ديسمبر بأن ١٣ فلسطينيًا توفوا لأسباب مرتبطة بالطقس الشتوي القاسي خلال الشهر السابق.",
                "تظل حماية أرواح الفلسطينيين وضمان العودة الآمنة للسكان النازحين وتوفير المأوى الشتوي الطارئ والمساعدة الطبية ومياه الشرب النظيفة وإعادة بناء البنية التحتية المدنية من الأولويات الإنسانية العاجلة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "PCHR: Documentation of Palestinian fatalities and injuries",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان: توثيق مقتل وإصابة فلسطينيين",
                    url: "https://pchrgaza.org/eisenkots-government-continues-genocidal-policy-israel-kills-16-palestinians-including-a-couple-and-two-children-in-gaza/",
                    publicationDate: "2026-12-12"
                },
                {
                    labelEn: "PCHR: Continued attacks across Gaza",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان: استمرار الهجمات في أنحاء قطاع غزة",
                    url: "https://pchrgaza.org/israel-kills-18-palestinians-including-a-woman-a-girl-and-a-person-with-a-disability-in-gaza-continuing-its-genocidal-campaign/",
                    publicationDate: "2026-12-17"
                },
                {
                    labelEn: "UN OCHA: Humanitarian situation report",
                    labelAr: "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية: تقرير الوضع الإنساني",
                    url: "https://www.ochaopt.org/content/humanitarian-situation-report-10-december-2026",
                    publicationDate: "2026-12-11"
                }
            ],
        },
    },
    // Gaza
    {
        id: "gaza-city", nameEn: "Gaza City", nameAr: "مدينة غزة",
        governorateId: "gaza", governorateEn: "Gaza", governorateAr: "غزة",
        backgroundEn: [
            "Gaza City is one of the world's oldest cities, situated along the Mediterranean coast in southwestern Palestine. Its location between Asia and Africa made it an important historical center of commerce, cultural exchange and religious heritage.",
            "Covering approximately 56 square kilometers, the city had an estimated population of 645,576 in 2021, according to Gaza Municipality. This historical figure does not represent the current population following displacement.",
            "The Old City holds a rich architectural and cultural legacy. Its historic markets, traditional neighborhoods, Great Omari Mosque and Sayed Hashem Mosque reflect centuries of Palestinian urban life and religious heritage.",
        ].join("\n\n"),
        backgroundAr: [
            "تُعد مدينة غزة واحدة من أقدم مدن العالم، وتقع على ساحل البحر الأبيض المتوسط في جنوب غرب فلسطين. وقد جعلها موقعها بين آسيا وأفريقيا مركزًا تاريخيًا مهمًا للتجارة والتبادل الثقافي والتراث الديني.",
            "تبلغ مساحة المدينة نحو 56 كيلومترًا مربعًا، وقد بلغ عدد سكانها التقديري 645,576 نسمة عام 2021، وفقًا لبلدية غزة. ولا يمثل هذا الرقم التاريخي عدد السكان الحالي بعد النزوح.",
            "تتميز البلدة القديمة بإرث معماري وثقافي غني، وتعكس أسواقها التاريخية وأحياؤها التقليدية والمسجد العمري الكبير ومسجد السيد هاشم قرونًا من الحياة الحضرية والتراث الديني الفلسطيني.",
        ].join("\n\n"),
        sources: [
            {
                labelEn: "WAFA",
                labelAr: "وكالة وفا",
                url: "https://info.wafa.ps/Pages/Details/33100",
            },
            {
                labelEn: "Gaza Municipality",
                labelAr: "بلدية غزة",
                url: "https://mogaza.org/city/location",
            },
            {
                labelEn: "Gaza Municipality — Population and public services",
                labelAr: "بلدية غزة — السكان والخدمات العامة",
                url: "https://www.mogaza.org/services/home",
            },
            {
                labelEn: "Palestinian Ministry of Local Government",
                labelAr: "وزارة الحكم المحلي الفلسطينية",
                url: "https://molg.pna.ps/uploads/files/GCCDP%20-%20Urban%20and%20Spatial%20Analysis%20Report%20-29June_8910fa035eb0471cb958962c1b4a813a.pdf",
            },
        ],
        locationMap: {
            titleEn: "Map of Gaza City",
            titleAr: "خريطة مدينة غزة",
            captionEn: "The marker shows Gaza City on the Mediterranean coast.",
            captionAr: "تشير العلامة إلى مدينة غزة على ساحل البحر الأبيض المتوسط.",
            buttonLabelEn: "Open larger map of Gaza City",
            buttonLabelAr: "افتح خريطة أكبر لمدينة غزة",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.43672%2C31.48161%2C34.49672%2C31.52161&layer=mapnik&marker=31.50161%2C34.46672",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.50161&mlon=34.46672#map=13/31.50161/34.46672",
        },
        weeklyRecap: {
            date: "2026-12-18",
            dateLabelEn: "December 18, 2026",
            dateLabelAr: "١٨ ديسمبر ٢٠٢٦",
            paragraphs: true,
            textEn: [
                "Palestinian Lives Lost, Attacks on Displacement Shelters and Civilian Protection",
                "On December 11, an Israeli strike on an UNRWA school sheltering displaced families in Al-Daraj killed Salah Mohammed Sa'id Abu al-Atta, 45. Hassan Mohammed Rushdi al-Helou, 40, died from his injuries the following morning.",
                "On December 12, Abdel Aziz Emad al-Huweiti, 22, was killed in central Gaza City.",
                "On December 14, Abdel Salam Jamal Alian Marshoud, 35, died from injuries sustained during a December 11 attack on Palestinians at a water station. Nour Ali Azmi Abu Halimah, 19, was killed in a separate attack near Firas Market.",
                "Further attacks injured residents in Al-Tuffah and Al-Rimal. Displacement tents in Tal al-Hawa were also damaged.",
                "Families continue to face severe housing insecurity, compounded by winter weather and the dangers posed by previously damaged buildings.",
                "Protection of Palestinian lives, emergency medical treatment, secure winter shelter, clean drinking water, protection of educational facilities and assistance for bereaved and displaced families remain urgent humanitarian priorities."
            ].join("\n\n"),
            textAr: [
                "فقدان أرواح فلسطينية والهجمات على مآوي النازحين وحماية المدنيين",
                "في ١١ ديسمبر، قُتل صلاح محمد سعيد أبو العطا، ٤٥ عامًا، في غارة إسرائيلية على مدرسة تابعة للأونروا تؤوي أسرًا نازحة في حي الدرج. وتوفي حسن محمد رشدي الحلو، ٤٠ عامًا، متأثرًا بجروحه في صباح اليوم التالي.",
                "في ١٢ ديسمبر، قُتل عبد العزيز عماد الحويطي، ٢٢ عامًا، وسط مدينة غزة.",
                "في ١٤ ديسمبر، توفي عبد السلام جمال عليان مرشود، ٣٥ عامًا، متأثرًا بجروح أُصيب بها في هجوم استهدف فلسطينيين عند محطة مياه في ١١ ديسمبر. وقُتل نور علي عزمي أبو حليمة، ١٩ عامًا، في هجوم منفصل قرب سوق فراس.",
                "أُصيب سكان في هجمات أخرى في حيّي التفاح والرمال. كما تضررت خيام للنازحين في تل الهوى.",
                "لا تزال الأسر تعاني من انعدام حاد في الأمن السكني، وتفاقم الأحوال الجوية الشتوية والمخاطر التي تشكّلها المباني المتضررة سابقًا هذه المعاناة.",
                "تظل حماية أرواح الفلسطينيين وتوفير العلاج الطبي الطارئ والمأوى الشتوي الآمن ومياه الشرب النظيفة وحماية المرافق التعليمية ومساعدة الأسر المكلومة والنازحة من الأولويات الإنسانية العاجلة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Centre for Human Rights: Documentation of fatalities and injuries",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان: توثيق القتلى والجرحى",
                    url: "https://pchrgaza.org/?p=39600",
                    publicationDate: "2026-12-12"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights: Further attacks and fatalities",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان: هجمات أخرى ومزيد من القتلى",
                    url: "https://pchrgaza.org/israel-kills-18-palestinians-including-a-woman-a-girl-and-a-person-with-a-disability-in-gaza-continuing-its-genocidal-campaign/",
                    publicationDate: "2026-12-17"
                },
                {
                    labelEn: "Anadolu: Palestinian fatalities and injuries",
                    labelAr: "الأناضول: قتلى وجرحى فلسطينيون",
                    url: "https://aa.com.tr/en/middle-east/9-more-palestinians-fall-prey-to-israels-ongoing-gaza-ceasefire-violations/4156499",
                    publicationDate: "2026-12-12"
                }
            ],
        },
    },
    {
        id: "shujaiyya", nameEn: "Shuja'iyya", nameAr: "الشجاعية",
        governorateId: "gaza", governorateEn: "Gaza", governorateAr: "غزة",
        backgroundEn: [
            "Shuja'iyya is one of Gaza City's oldest historic neighborhoods, situated east of the city center. Its origins date to the Ayyubid period, when Gaza expanded beyond its historic city walls. According to Gaza Municipality, the neighborhood was named after Shuja al-Din al-Kurd, who died fighting the Crusaders in 1239.",
            "The neighborhood covers approximately six square kilometers and had a historical population of approximately 92,000, as documented in a 2015 United Nations report. This figure does not represent the current population following displacement.",
            "Among its significant historical landmarks was the Ibn Uthman Mosque, an important example of Palestinian Mamluk architecture with inscriptions dating to 1400 CE. The mosque was named after Sheikh Ahmad ibn Uthman, a scholar from Nablus who settled in Gaza. It was destroyed in an Israeli airstrike in July 2024.",
        ].join("\n\n"),
        backgroundAr: [
            "يُعد حي الشجاعية أحد أقدم الأحياء التاريخية في مدينة غزة، ويقع شرق مركز المدينة. وتعود أصوله إلى العصر الأيوبي، عندما توسعت غزة خارج أسوارها التاريخية. ووفقًا لبلدية غزة، سُمّي الحي نسبة إلى شجاع الدين الكردي، الذي قُتل أثناء قتاله الصليبيين عام 1239.",
            "تبلغ مساحة الحي نحو ستة كيلومترات مربعة، وبلغ عدد سكانه التاريخي نحو 92 ألف نسمة، وفقًا لتقرير صادر عن الأمم المتحدة عام 2015. ولا يمثل هذا الرقم عدد السكان الحالي بعد النزوح.",
            "ومن أبرز معالمه التاريخية جامع ابن عثمان، الذي يُعد مثالًا مهمًا على العمارة المملوكية الفلسطينية، وتعود بعض نقوشه إلى عام 1400 ميلادي. وسُمّي المسجد نسبة إلى الشيخ أحمد بن عثمان، وهو عالم من نابلس استقر في غزة. وقد دُمّر المسجد في غارة إسرائيلية في يوليو 2024.",
        ].join("\n\n"),
        sources: [
            {
                labelEn: "Gaza Municipality",
                labelAr: "بلدية غزة",
                url: "https://www.mogaza.org/storage/f/gaza_english_guidebook.pdf#page=63",
            },
            {
                labelEn: "United Nations, 2015",
                labelAr: "الأمم المتحدة",
                url: "https://www.un.org/unispal/wp-content/uploads/2015/06/cb361dbaf1526e5785257e6c004b1e94_20150622%20--%20OHCHR%20Report%20on%20Palestine%20%5BA_HRC_CRP_4%5D.pdf#page=70",
            },
            {
                labelEn: "Our Palestine",
                labelAr: "فلسطيننا",
                url: "https://pal48.ps/en/article/662/ibn-uthman-mosque-in-gaza",
            },
        ],
        locationMap: {
            titleEn: "Historic Ibn Uthman Mosque site, Shuja'iyya",
            titleAr: "موقع جامع ابن عثمان التاريخي، الشجاعية",
            captionEn: "Historic Ibn Uthman Mosque site, Shuja'iyya",
            captionAr: "موقع جامع ابن عثمان التاريخي، الشجاعية",
            buttonLabelEn: "Open larger map of Shuja'iyya",
            buttonLabelAr: "افتح خريطة أكبر للشجاعية",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.449403%2C31.484877%2C34.489403%2C31.514877&layer=mapnik&marker=31.499877%2C34.469403",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.499877&mlon=34.469403#map=15/31.499877/34.469403",
        },
        weeklyRecap: {
            date: "2026-12-18",
            dateLabelEn: "December 18, 2026",
            dateLabelAr: "١٨ ديسمبر ٢٠٢٦",
            paragraphs: true,
            textEn: [
                "Residential Security, Displacement and Civilian Protection",
                "Palestinian families from Shujaiyya continue to face concerns surrounding residential security, displacement and access to essential services.",
                "On December 12, eyewitnesses reported Israeli artillery shelling east of the Shujaiyya and Al-Tuffah neighborhoods.",
                "During the current reporting period, further Israeli attacks across Gaza City resulted in Palestinian deaths and injuries. On December 12, an attack in neighboring Al-Tuffah wounded several Palestinians, including one critically injured, according to the Palestinian Centre for Human Rights.",
                "Protection of Palestinian lives, safe accommodation for displaced residents, emergency medical assistance, restoration of essential services and reconstruction of residential infrastructure remain humanitarian priorities."
            ].join("\n\n"),
            textAr: [
                "الأمن السكني والنزوح وحماية المدنيين",
                "لا تزال الأسر الفلسطينية من الشجاعية تواجه تحديات تتعلق بالأمن السكني والنزوح والوصول إلى الخدمات الأساسية.",
                "في ١٢ ديسمبر، أفاد شهود عيان بوقوع قصف مدفعي إسرائيلي شرقي حيّي الشجاعية والتفاح.",
                "خلال فترة التقرير الحالية، أسفرت هجمات إسرائيلية أخرى في أنحاء مدينة غزة عن مقتل وإصابة فلسطينيين. وفي ١٢ ديسمبر، أُصيب عدد من الفلسطينيين، أحدهم إصابته حرجة، في هجوم في حي التفاح المجاور، وفقًا للمركز الفلسطيني لحقوق الإنسان.",
                "تظل حماية أرواح الفلسطينيين وتوفير مأوى آمن للنازحين والمساعدة الطبية الطارئة وإعادة الخدمات الأساسية وإعمار البنية التحتية السكنية من الأولويات الإنسانية."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Anadolu: Artillery shelling east of Shujaiyya and Al-Tuffah",
                    labelAr: "الأناضول: قصف مدفعي شرقي الشجاعية والتفاح",
                    url: "https://aa.com.tr/en/middle-east/9-more-palestinians-fall-prey-to-israels-ongoing-gaza-ceasefire-violations/4156499",
                    publicationDate: "2026-12-12"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights: Field documentation",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان: توثيق ميداني",
                    url: "https://pchrgaza.org/?p=39600",
                    publicationDate: "2026-12-12"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights: Continued attacks and injuries",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان: استمرار الهجمات والإصابات",
                    url: "https://pchrgaza.org/israel-kills-18-palestinians-including-a-woman-a-girl-and-a-person-with-a-disability-in-gaza-continuing-its-genocidal-campaign/",
                    publicationDate: "2026-12-17"
                }
            ],
        },
    },
    {
        id: "zeitoun", nameEn: "Zeitoun", nameAr: "الزيتون",
        governorateId: "gaza", governorateEn: "Gaza", governorateAr: "غزة",
        backgroundEn: [
            "Zeitoun is one of Gaza City's oldest historic neighborhoods, located in the southeastern part of the city. Its development dates to the Ayyubid period, when Gaza expanded beyond its original city walls.",
            "Its Arabic name means olive, reflecting the olive groves that historically characterized the area. Gaza Municipality identifies Zeitoun as one of the city's largest and most populous neighborhoods, covering approximately 9.156 square kilometers.",
            "A historical field study published in 1991 documented approximately 75,000 residents within its defined Zeitoun study area. This historical figure reflects different geographical boundaries and does not represent the current population.",
        ].join("\n\n"),
        backgroundAr: [
            "يُعد حي الزيتون أحد أقدم الأحياء التاريخية في مدينة غزة، ويقع في الجزء الجنوبي الشرقي من المدينة. ويعود تطوره إلى العصر الأيوبي، عندما توسعت غزة خارج أسوارها القديمة.",
            "ويعكس اسم الحي بساتين الزيتون التي اشتهرت بها المنطقة تاريخيًا. وتُصنف بلدية غزة حي الزيتون ضمن أكبر أحياء المدينة وأكثرها اكتظاظًا بالسكان، إذ تبلغ مساحته نحو 9.156 كيلومتر مربع.",
            "وثقت دراسة ميدانية تاريخية نُشرت عام 1991 وجود نحو 75 ألف نسمة ضمن منطقة الدراسة المحددة في حي الزيتون. ويعكس هذا الرقم التاريخي حدودًا جغرافية مختلفة، ولا يمثل عدد السكان الحالي.",
        ].join("\n\n"),
        sources: [
            {
                labelEn: "Gaza Municipality",
                labelAr: "بلدية غزة",
                url: "https://gaza-city.org/storage/f/gaza_english_guidebook.pdf#page=63",
            },
            {
                labelEn: "Palestinian Ministry of Local Government",
                labelAr: "وزارة الحكم المحلي الفلسطينية",
                url: "https://molg.pna.ps/uploads/files/GCCDP%20-%20Urban%20and%20Spatial%20Analysis%20Report%20-29June_8910fa035eb0471cb958962c1b4a813a.pdf#page=11",
            },
            {
                labelEn: "Historical field study, 1991",
                labelAr: "دراسة ميدانية تاريخية، 1991",
                url: "https://www.iied.org/sites/default/files/pdfs/migrate/G01369.pdf",
            },
        ],
        locationMap: {
            titleEn: "Zeitoun — Approximate neighborhood location",
            titleAr: "حي الزيتون — الموقع التقريبي للحي",
            captionEn: "Zeitoun — Approximate neighborhood location",
            captionAr: "حي الزيتون — الموقع التقريبي للحي",
            buttonLabelEn: "Open larger map of Zeitoun",
            buttonLabelAr: "افتح خريطة أكبر لحي الزيتون",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.42454%2C31.47290%2C34.46454%2C31.50290&layer=mapnik&marker=31.48790%2C34.44454",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.48790&mlon=34.44454#map=14/31.48790/34.44454",
        },
        weeklyRecap: {
            date: "2026-12-18",
            dateLabelEn: "December 18, 2026",
            dateLabelAr: "١٨ ديسمبر ٢٠٢٦",
            paragraphs: true,
            textEn: [
                "Remembering Abdullah and Aya, Displacement and Civilian Protection",
                "On December 11, an Israeli strike on a displacement tent in the Zeitoun neighborhood killed Abdullah Mohammed As'ad Malaka, 23, and his wife, Aya Rami Abu Zaid Karim, 22.",
                "The young couple had been married for only a few months. Their bodies were received at Al-Shifa Medical Complex in Gaza City.",
                "Their deaths were documented by the Palestinian Centre for Human Rights and reported by multiple news organizations.",
                "The attack highlights the continuing dangers faced by displaced Palestinian families, including those sheltering in temporary accommodation.",
                "Protection of Palestinian lives, secure shelter, emergency medical assistance, restoration of essential services, reconstruction of residential infrastructure and support for bereaved families remain urgent humanitarian priorities."
            ].join("\n\n"),
            textAr: [
                "في ذكرى عبد الله وآية، والنزوح وحماية المدنيين",
                "في ١١ ديسمبر، قُتل عبد الله محمد أسعد ملكة، ٢٣ عامًا، وزوجته آية رامي أبو زيد كريم، ٢٢ عامًا، في غارة إسرائيلية على خيمة للنازحين في حي الزيتون.",
                "لم يكن قد مضى على زواج الشابين سوى بضعة أشهر. واستقبل مجمع الشفاء الطبي في مدينة غزة جثمانيهما.",
                "وثّق المركز الفلسطيني لحقوق الإنسان مقتلهما، ونقلت الخبر عدة مؤسسات إعلامية.",
                "يسلّط الهجوم الضوء على المخاطر المستمرة التي تواجهها الأسر الفلسطينية النازحة، بما فيها الأسر التي تلجأ إلى مآوٍ مؤقتة.",
                "تظل حماية أرواح الفلسطينيين وتوفير المأوى الآمن والمساعدة الطبية الطارئة وإعادة الخدمات الأساسية وإعمار البنية التحتية السكنية ودعم الأسر المكلومة من الأولويات الإنسانية العاجلة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Centre for Human Rights: Documentation of fatalities",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان: توثيق القتلى",
                    url: "https://pchrgaza.org/?p=39600",
                    publicationDate: "2026-12-12"
                },
                {
                    labelEn: "WAFA: Confirmation of the couple's deaths",
                    labelAr: "وفا: تأكيد مقتل الزوجين",
                    url: "https://english.wafa.ps/Pages/Details/177748",
                    publicationDate: "2026-12-11"
                },
                {
                    labelEn: "Ahram Online / AFP: Remembering Abdullah and Aya",
                    labelAr: "الأهرام أونلاين / وكالة فرانس برس: في ذكرى عبد الله وآية",
                    url: "https://english.ahram.org.eg/NewsContent/58/1262/585678/War-on-Gaza/War-on-Gaza/Newlywed-couple-Abdullah-and-Aya-among-three-kille.aspx",
                    publicationDate: "2026-12-11"
                },
                {
                    labelEn: "Quds News Network: Al-Shifa medical confirmation",
                    labelAr: "شبكة قدس الإخبارية: تأكيد طبي من مجمع الشفاء",
                    url: "https://qudsnen.com/post?id=68735&slug=israeli-attack-on-tent-kills-palestinian-couple-in-gaza-city",
                    publicationDate: "2026-12-11"
                }
            ],
        },
    },
    {
        id: "al-shati-refugee-camp", nameEn: "Al-Shati Refugee Camp", nameAr: "مخيم الشاطئ",
        governorateId: "gaza", governorateEn: "Gaza", governorateAr: "غزة",
        backgroundEn: [
            "Al-Shati, also known as Beach Camp, is a Palestinian refugee camp situated along the Mediterranean coast of northwestern Gaza City.",
            "Established following the Nakba of 1948, the camp initially sheltered approximately 23,000 Palestinian refugees displaced from Jaffa, Lydda, Beersheba and surrounding coastal villages. Fishing became an important part of the community's economic and cultural identity.",
            "Over time, temporary tents were replaced by permanent housing, and the community developed schools, markets and public services.",
            "Covering approximately 0.52 square kilometers, Al-Shati is the third-largest of Gaza's eight refugee camps. According to UNRWA, the camp had 88,445 registered refugees before October 2023. This historical registration figure does not represent the current resident population.",
        ].join("\n\n"),
        backgroundAr: [
            "مخيم الشاطئ هو مخيم للاجئين الفلسطينيين يقع على ساحل البحر الأبيض المتوسط شمال غرب مدينة غزة.",
            "أُنشئ المخيم عقب نكبة عام 1948، وآوى في البداية نحو 23 ألف لاجئ فلسطيني هُجّروا من يافا واللد وبئر السبع والقرى الساحلية المحيطة. وأصبح صيد الأسماك جزءًا مهمًا من الهوية الاقتصادية والثقافية للمجتمع.",
            "ومع مرور الوقت، استُبدلت الخيام المؤقتة بمساكن دائمة، وتطورت في المخيم المدارس والأسواق والخدمات العامة.",
            "تبلغ مساحة المخيم نحو 0.52 كيلومتر مربع، وهو ثالث أكبر مخيمات اللاجئين الثمانية في قطاع غزة. ووفقًا للأونروا، بلغ عدد اللاجئين المسجلين في المخيم 88,445 لاجئًا قبل أكتوبر 2023. ولا يمثل هذا الرقم التاريخي عدد السكان المقيمين حاليًا.",
        ].join("\n\n"),
        sources: [
            {
                labelEn: "UNRWA",
                labelAr: "الأونروا",
                url: "https://www.unrwa.org/where-we-work/gaza-strip/beach-camp",
            },
            {
                labelEn: "Our Palestine",
                labelAr: "فلسطيننا",
                url: "https://pal48.ps/en/article/802/beach-camp-al-shati-in-gaza",
            },
            {
                labelEn: "Birzeit University, historical research, 1993",
                labelAr: "جامعة بيرزيت، دراسة تاريخية، 1993",
                url: "https://fada.birzeit.edu/bitstream/20.500.11889/873/1/1993%20-%20Disability%20and%20rehabilitation%20needs%20in%20the%20Gaza%20Strip.pdf#page=17",
            },
        ],
        locationMap: {
            titleEn: "Al-Shati Refugee Camp",
            titleAr: "مخيم الشاطئ للاجئين",
            captionEn: "Al-Shati Refugee Camp",
            captionAr: "مخيم الشاطئ للاجئين",
            buttonLabelEn: "Open larger map of Al-Shati Refugee Camp",
            buttonLabelAr: "افتح خريطة أكبر لمخيم الشاطئ للاجئين",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.43662%2C31.52741%2C34.45662%2C31.54241&layer=mapnik&marker=31.53491%2C34.44662",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.53491&mlon=34.44662#map=15/31.53491/34.44662",
        },
        weeklyRecap: {
            date: "2026-12-18",
            dateLabelEn: "December 18, 2026",
            dateLabelAr: "١٨ ديسمبر ٢٠٢٦",
            paragraphs: true,
            textEn: [
                "Residential Safety, Winter Flooding and Emergency Humanitarian Assistance",
                "Families in Al-Shati Refugee Camp continue to face dangers associated with damaged residential infrastructure and inadequate shelter.",
                "On December 10, two floors of a five-story residential building collapsed within the camp during severe winter weather.",
                "Across Gaza, UNICEF reported on December 12 that at least six children had died since November from flooding, hypothermia and shelter-related tragedies. Nearly 295,000 households required winter shelter assistance, with only 10 percent of minimum requirements being met.",
                "On December 17, renewed heavy rainfall flooded displacement shelters and disrupted medical services across the Gaza Strip. Emergency response efforts remain constrained by shortages of equipment and essential supplies.",
                "Protection of Palestinian lives, structural safety assessments, emergency winter accommodation, drainage repairs, clean drinking water, medical assistance and support for displaced families remain urgent humanitarian priorities."
            ].join("\n\n"),
            textAr: [
                "سلامة المساكن وفيضانات الشتاء والمساعدات الإنسانية الطارئة",
                "لا تزال الأسر في مخيم الشاطئ تواجه مخاطر مرتبطة بتضرر البنية التحتية السكنية وعدم كفاية المأوى.",
                "في ١٠ ديسمبر، انهار طابقان من مبنى سكني مكوّن من خمسة طوابق داخل المخيم خلال موجة من الطقس الشتوي القاسي.",
                "أفادت اليونيسف في ١٢ ديسمبر بأن ستة أطفال على الأقل توفوا في أنحاء قطاع غزة منذ نوفمبر جراء الفيضانات وانخفاض حرارة الجسم ومآسٍ مرتبطة بظروف الإيواء. واحتاجت نحو ٢٩٥٬٠٠٠ أسرة إلى مساعدات للإيواء الشتوي، ولم يُلبَّ سوى ١٠ في المئة من الحد الأدنى للاحتياجات.",
                "في ١٧ ديسمبر، أدّى تجدّد هطول الأمطار الغزيرة إلى غمر مآوي النازحين بالمياه وتعطّل الخدمات الطبية في أنحاء قطاع غزة. ولا يزال نقص المعدات والإمدادات الأساسية يحدّ من جهود الاستجابة للطوارئ.",
                "تظل حماية أرواح الفلسطينيين وتقييم السلامة الإنشائية للمباني وتوفير المأوى الشتوي الطارئ وإصلاح شبكات تصريف المياه وتوفير مياه الشرب النظيفة والمساعدة الطبية ودعم الأسر النازحة من الأولويات الإنسانية العاجلة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Safa: Residential building collapse",
                    labelAr: "صفا: انهيار مبنى سكني",
                    url: "https://en.safa.news/post/11800/Rain-Triggered-Building-Collapses-Kill-Four-Palestinians-Including-Child-in-Gaza",
                    publicationDate: "2026-12-10"
                },
                {
                    labelEn: "Palestine Media Agency: Residential destruction",
                    labelAr: "وكالة فلسطين للإعلام: تدمير مساكن",
                    url: "https://pmedia.ps/2026/12/10/palestinian-child-killed-by-israeli-fire-in-gaza-and-four-others-die-in-building-collapses-due-to-severe-weather/?lang=en",
                    publicationDate: "2026-12-10"
                },
                {
                    labelEn: "UN OCHA: Humanitarian situation report",
                    labelAr: "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية: تقرير الوضع الإنساني",
                    url: "https://www.ochaopt.org/content/humanitarian-situation-report-10-december-2026",
                    publicationDate: "2026-12-11"
                },
                {
                    labelEn: "UNICEF: Winter humanitarian response",
                    labelAr: "اليونيسف: الاستجابة الإنسانية الشتوية",
                    url: "https://www.unicef.org/sop/reports/gaza-strip-and-west-bank-winter-situation-update-and-humanitarian-response-0",
                    publicationDate: "2026-12-12"
                },
                {
                    labelEn: "WAFA: Renewed flooding and medical service disruptions",
                    labelAr: "وفا: تجدّد الفيضانات وتعطّل الخدمات الطبية",
                    url: "https://english.wafa.ps/Pages/Details/177906",
                    publicationDate: "2026-12-17"
                }
            ],
        },
    },
    // Deir al-Balah
    {
        id: "deir-al-balah", nameEn: "Deir al-Balah", nameAr: "دير البلح",
        governorateId: "deir-al-balah", governorateEn: "Deir al-Balah", governorateAr: "دير البلح",
        backgroundEn: [
            "Deir al-Balah is a historic Palestinian coastal city and the administrative center of the Middle Governorate. Its name means Monastery of the Date Palm, reflecting its religious history and agricultural heritage.",
            "According to the Joint Service Council, the city established a village council in 1950 to organize markets and provide public services. In 1973, it became a municipality, expanding its responsibilities to include water, sanitation and community development.",
            "Before 1948, a railway passing through the eastern part of the city connected Rafah with Haifa and extended through Sinai toward Cairo. Railway operations ceased in 1967.",
        ].join("\n\n"),
        backgroundAr: [
            "دير البلح مدينة ساحلية فلسطينية تاريخية والمركز الإداري للمحافظة الوسطى. ويعكس اسمها تاريخها الديني وتراثها الزراعي المرتبط بأشجار النخيل.",
            "وفقًا لمجلس الخدمات المشترك، تأسس مجلس قروي في المدينة عام 1950 لتنظيم الأسواق وتقديم الخدمات العامة. وفي عام 1973، تحوّل إلى بلدية، وتوسعت مسؤولياته لتشمل خدمات المياه والصرف الصحي والتنمية المجتمعية.",
            "قبل عام 1948، كان يمر في الجزء الشرقي من المدينة خط سكة حديد يربط رفح بحيفا ويمتد عبر سيناء باتجاه القاهرة. وتوقفت حركة السكك الحديدية عام 1967.",
        ].join("\n\n"),
        sources: [
            {
                labelEn: "Joint Service Council",
                labelAr: "مجلس الخدمات المشترك",
                url: "https://jsc-krm.ps/en/Home/MunicipalitiesDetails/1037/بلدية-دير-البلح",
            },
        ],
        locationMap: {
            titleEn: "Deir al-Balah City",
            titleAr: "مدينة دير البلح",
            captionEn: "Deir al-Balah City",
            captionAr: "مدينة دير البلح",
            buttonLabelEn: "Open larger map of Deir al-Balah City",
            buttonLabelAr: "افتح خريطة أكبر لمدينة دير البلح",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.32933%2C31.40334%2C34.36933%2C31.43334&layer=mapnik&marker=31.41834%2C34.34933",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.41834&mlon=34.34933#map=14/31.41834/34.34933",
        },
        weeklyRecap: {
            date: "2026-12-18",
            dateLabelEn: "December 18, 2026",
            dateLabelAr: "١٨ ديسمبر ٢٠٢٦",
            paragraphs: true,
            textEn: [
                "Palestinian Lives Lost, Civilian Displacement and Emergency Medical Assistance",
                "PCHR documented the death of Ghazal Mohsen Zaki al-Loh, 7, following Israeli gunfire in eastern Deir al-Balah on December 13. Najwa Jehad Mahmoud al-Louh, 38, was seriously injured.",
                "Three Palestinians were killed in further attacks near UNRWA facilities in Al-Berkah:",
                "- Fadel Ismail Hamdan Hamdan, 55.",
                "- Qasem Mohammed Qasem Abu Jumeizeh, 60.",
                "- His son, Mo'men Qasem Abu Jumeizeh, 20.",
                "Several injured Palestinians received treatment at Al-Aqsa Martyrs Hospital.",
                "On December 13, Hammad Soliman Hammad Abu Thaher, 48, a resident of Deir al-Balah, was detained while returning through Rafah Crossing.",
                "On December 15, neighboring Al-Zawaydah and Al-Musaddar experienced further attacks, resulting in casualties, residential destruction and displacement.",
                "Protection of Palestinian lives, emergency medical treatment, secure winter accommodation and assistance for bereaved and displaced families remain urgent priorities."
            ].join("\n\n"),
            textAr: [
                "فقدان أرواح فلسطينية ونزوح المدنيين والمساعدة الطبية الطارئة",
                "وثّق المركز الفلسطيني لحقوق الإنسان وفاة غزل محسن زكي اللوح، البالغة من العمر ٧ سنوات، إثر إطلاق نار إسرائيلي شرق دير البلح في ١٣ ديسمبر. وأُصيبت نجوى جهاد محمود اللوح، ٣٨ عامًا، بجروح خطيرة.",
                "قُتل ثلاثة فلسطينيين في هجمات أخرى قرب منشآت الأونروا في منطقة البركة:",
                "- فاضل إسماعيل حمدان حمدان، ٥٥ عامًا.",
                "- قاسم محمد قاسم أبو جميزة، ٦٠ عامًا.",
                "- وابنه مؤمن قاسم أبو جميزة، ٢٠ عامًا.",
                "تلقّى عدد من الجرحى الفلسطينيين العلاج في مستشفى شهداء الأقصى.",
                "في ١٣ ديسمبر، احتُجز حماد سليمان حماد أبو ظاهر، ٤٨ عامًا، من سكان دير البلح، أثناء عودته عبر معبر رفح.",
                "في ١٥ ديسمبر، شهدت منطقتا الزوايدة والمصدّر المجاورتان هجمات أخرى أسفرت عن وقوع ضحايا وتدمير منازل ونزوح سكان.",
                "تظل حماية أرواح الفلسطينيين وتوفير العلاج الطبي الطارئ والمأوى الشتوي الآمن ومساعدة الأسر المكلومة والنازحة من الأولويات العاجلة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Centre for Human Rights",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان",
                    url: "https://pchrgaza.org/israel-kills-18-palestinians-including-a-woman-a-girl-and-a-person-with-a-disability-in-gaza-continuing-its-genocidal-campaign/",
                    publicationDate: "2026-12-17"
                },
                {
                    labelEn: "UNICEF — Winter Situation Update",
                    labelAr: "اليونيسف — تحديث الوضع الشتوي",
                    url: "https://www.unicef.org/sop/reports/gaza-strip-and-west-bank-winter-situation-update-and-humanitarian-response-0",
                    publicationDate: "2026-12-12"
                }
            ],
        },
    },
    {
        id: "nuseirat", nameEn: "Nuseirat", nameAr: "النصيرات",
        governorateId: "deir-al-balah", governorateEn: "Deir al-Balah", governorateAr: "دير البلح",
        backgroundEn: [
            "Nuseirat is a Palestinian refugee camp located in the central Gaza Strip, within the Deir al-Balah Governorate. Established following the Nakba of 1948, the camp takes its name from a local Bedouin tribe.",
            "Covering approximately 0.68 square kilometers, Nuseirat developed into a densely populated community supported by educational, healthcare and social services.",
            "According to UNRWA, the camp had 84,292 registered Palestinian refugees, 14 school buildings and two health centers before October 2023. This historical registration figure does not represent the current resident population.",
            "Military operations since October 2023 have caused extensive destruction of residential buildings, civilian shelters and essential infrastructure, resulting in widespread displacement.",
        ].join("\n\n"),
        backgroundAr: [
            "مخيم النصيرات هو مخيم للاجئين الفلسطينيين يقع وسط قطاع غزة، ضمن محافظة دير البلح. أُنشئ المخيم عقب نكبة عام 1948، ويعود اسمه إلى إحدى القبائل البدوية المحلية.",
            "تبلغ مساحة المخيم نحو 0.68 كيلومتر مربع، وقد تطور ليصبح مجتمعًا مكتظًا بالسكان تدعمه الخدمات التعليمية والصحية والاجتماعية.",
            "وفقًا للأونروا، بلغ عدد اللاجئين الفلسطينيين المسجلين في المخيم 84,292 لاجئًا قبل أكتوبر 2023، وكان يضم 14 مبنى مدرسيًا ومركزين صحيين. ولا يمثل هذا الرقم التاريخي عدد السكان المقيمين حاليًا.",
            "تسببت العمليات العسكرية منذ أكتوبر 2023 في دمار واسع للمباني السكنية ومراكز إيواء المدنيين والبنية التحتية الأساسية، مما أدى إلى نزوح واسع النطاق.",
        ].join("\n\n"),
        sources: [
            {
                labelEn: "UNRWA",
                labelAr: "الأونروا",
                url: "https://www.unrwa.org/where-we-work/our-locations/gaza-strip/nuseirat-camp",
            },
        ],
        locationMap: {
            titleEn: "Nuseirat Refugee Camp",
            titleAr: "مخيم النصيرات للاجئين",
            captionEn: "Nuseirat Refugee Camp",
            captionAr: "مخيم النصيرات للاجئين",
            buttonLabelEn: "Open larger map of Nuseirat Refugee Camp",
            buttonLabelAr: "افتح خريطة أكبر لمخيم النصيرات للاجئين",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.37983%2C31.43808%2C34.39983%2C31.45308&layer=mapnik&marker=31.44558%2C34.38983",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.44558&mlon=34.38983#map=15/31.44558/34.38983",
        },
        weeklyRecap: {
            date: "2026-12-18",
            dateLabelEn: "December 18, 2026",
            dateLabelAr: "١٨ ديسمبر ٢٠٢٦",
            paragraphs: true,
            textEn: [
                "Remembering Amjad and Hammam, Healthcare Workers and Winter Shelter",
                "On December 11, Amjad Majed Mohammed Rommanah, 32, was killed in an Israeli strike on a displacement tent in eastern Nuseirat, according to PCHR.",
                "On December 14, WAFA reported that Palestinian paramedic Hammam Nahid Eid died from injuries sustained in an earlier attack on Nuseirat Refugee Camp.",
                "Al-Awda Hospital also received injured Palestinians from neighboring Bureij on December 12.",
                "UNICEF's winter report documented the experiences of children in Nuseirat whose shelter had flooded, leaving them dependent on improvised fires for warmth.",
                "Protection of Palestinian lives, healthcare workers, medical infrastructure, winter accommodation and assistance for displaced families remain urgent humanitarian priorities."
            ].join("\n\n"),
            textAr: [
                "في ذكرى أمجد وهمام، والعاملون في الرعاية الصحية والمأوى الشتوي",
                "في ١١ ديسمبر، قُتل أمجد ماجد محمد رمانة، ٣٢ عامًا، في غارة إسرائيلية على خيمة للنازحين شرق النصيرات، وفقًا للمركز الفلسطيني لحقوق الإنسان.",
                "في ١٤ ديسمبر، أفادت وكالة وفا بوفاة المسعف الفلسطيني همام ناهض عيد متأثرًا بجروح أُصيب بها في هجوم سابق على مخيم النصيرات.",
                "واستقبل مستشفى العودة أيضًا في ١٢ ديسمبر جرحى فلسطينيين من البريج المجاورة.",
                "وثّق تقرير اليونيسف عن الشتاء تجارب أطفال في النصيرات غمرت المياه مأواهم، فاضطروا إلى الاعتماد على ما تيسّر لهم من وسائل لإشعال النار للتدفئة.",
                "تظل حماية أرواح الفلسطينيين والعاملين في الرعاية الصحية والبنية التحتية الطبية وتوفير المأوى الشتوي ومساعدة الأسر النازحة من الأولويات الإنسانية العاجلة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Centre for Human Rights",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان",
                    url: "https://pchrgaza.org/eisenkots-government-continues-genocidal-policy-israel-kills-16-palestinians-including-a-couple-and-two-children-in-gaza/",
                    publicationDate: "2026-12-12"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان",
                    url: "https://pchrgaza.org/israel-kills-18-palestinians-including-a-woman-a-girl-and-a-person-with-a-disability-in-gaza-continuing-its-genocidal-campaign/",
                    publicationDate: "2026-12-17"
                },
                {
                    labelEn: "WAFA — Rafah attack and death of Palestinian paramedic",
                    labelAr: "وفا — الهجوم على رفح ووفاة مسعف فلسطيني",
                    url: "https://english.wafa.ps/pages/details/177832",
                    publicationDate: "2026-12-14"
                },
                {
                    labelEn: "UNICEF — Full humanitarian report",
                    labelAr: "اليونيسف — التقرير الإنساني الكامل",
                    url: "https://www.unicef.org/media/187441/file/UNICEF-State-of-Palestine-Humanitarian-Situation-Update%28Gaza-Strip-and-West-Bank-Winterization%29-12-December-2026.pdf",
                    publicationDate: "2026-12-12"
                }
            ],
        },
    },
    {
        id: "bureij", nameEn: "Bureij", nameAr: "البريج",
        governorateId: "deir-al-balah", governorateEn: "Deir al-Balah", governorateAr: "دير البلح",
        backgroundEn: [
            "Al-Bureij is a Palestinian refugee camp located in the central Gaza Strip, within the Deir al-Balah Governorate, near Nuseirat and Maghazi.",
            "The camp was established in the 1950s to accommodate Palestinian refugees who had previously lived in tents and former British military barracks. Many of its original residents were displaced from Palestinian towns east of Gaza, including Al-Faluja.",
            "Over the decades, Al-Bureij developed educational, healthcare and community services. According to UNRWA, the camp had 45,610 registered Palestinian refugees, eight school buildings and one health center before October 2023. This historical registration figure does not represent the current resident population.",
            "Military operations since October 2023 have caused extensive destruction and displacement, placing considerable pressure on local healthcare facilities and humanitarian services.",
        ].join("\n\n"),
        backgroundAr: [
            "مخيم البريج هو مخيم للاجئين الفلسطينيين يقع وسط قطاع غزة، ضمن محافظة دير البلح، بالقرب من مخيمي النصيرات والمغازي.",
            "أُنشئ المخيم في خمسينيات القرن العشرين لإيواء اللاجئين الفلسطينيين الذين كانوا يعيشون سابقًا في الخيام والثكنات العسكرية البريطانية السابقة. وينحدر العديد من سكانه الأصليين من بلدات فلسطينية تقع شرق غزة، ومنها الفالوجة.",
            "وعلى مدى العقود، تطورت في مخيم البريج الخدمات التعليمية والصحية والمجتمعية. ووفقًا للأونروا، بلغ عدد اللاجئين الفلسطينيين المسجلين في المخيم 45,610 لاجئين قبل أكتوبر 2023، وكان يضم ثمانية مبانٍ مدرسية ومركزًا صحيًا واحدًا. ولا يمثل هذا الرقم التاريخي عدد السكان المقيمين حاليًا.",
            "تسببت العمليات العسكرية منذ أكتوبر 2023 في دمار واسع ونزوح السكان، مما فرض ضغوطًا كبيرة على المرافق الصحية المحلية والخدمات الإنسانية.",
        ].join("\n\n"),
        sources: [
            {
                labelEn: "UNRWA",
                labelAr: "الأونروا",
                url: "https://www.unrwa.org/where-we-work/our-locations/gaza-strip/bureij-camp",
            },
        ],
        locationMap: {
            titleEn: "Al-Bureij Refugee Camp",
            titleAr: "مخيم البريج للاجئين",
            captionEn: "Al-Bureij Refugee Camp",
            captionAr: "مخيم البريج للاجئين",
            buttonLabelEn: "Open larger map of Al-Bureij Refugee Camp",
            buttonLabelAr: "افتح خريطة أكبر لمخيم البريج للاجئين",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.39409%2C31.43096%2C34.41409%2C31.44596&layer=mapnik&marker=31.43846%2C34.40409",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.43846&mlon=34.40409#map=15/31.43846/34.40409",
        },
        weeklyRecap: {
            date: "2026-12-18",
            dateLabelEn: "December 18, 2026",
            dateLabelAr: "١٨ ديسمبر ٢٠٢٦",
            paragraphs: true,
            textEn: [
                "Remembering Mahmoud, Displacement Shelter Safety and Emergency Medical Assistance",
                "On December 12, Mahmoud Rajab Abdullah Abu Hajar, 36, was killed in an Israeli strike near the Aa'edoon displacement camp, southwest of Bureij Refugee Camp, according to PCHR.",
                "Three other Palestinians were injured and received treatment at Al-Awda Hospital in Nuseirat.",
                "The wider humanitarian emergency continues to threaten displaced families through inadequate winter accommodation, flooding and shortages of essential supplies.",
                "Protection of Palestinian lives, emergency medical assistance, secure shelter, clean drinking water and support for bereaved and displaced families remain urgent priorities."
            ].join("\n\n"),
            textAr: [
                "في ذكرى محمود، وسلامة مآوي النازحين والمساعدة الطبية الطارئة",
                "في ١٢ ديسمبر، قُتل محمود رجب عبد الله أبو حجر، ٣٦ عامًا، في غارة إسرائيلية قرب مخيم العائدون للنازحين جنوب غرب مخيم البريج للاجئين، وفقًا للمركز الفلسطيني لحقوق الإنسان.",
                "وأُصيب ثلاثة فلسطينيين آخرين وتلقّوا العلاج في مستشفى العودة في النصيرات.",
                "لا تزال الأزمة الإنسانية الأوسع تهدد الأسر النازحة في ظل عدم كفاية المأوى الشتوي والفيضانات ونقص الإمدادات الأساسية.",
                "تظل حماية أرواح الفلسطينيين وتوفير المساعدة الطبية الطارئة والمأوى الآمن ومياه الشرب النظيفة ودعم الأسر المكلومة والنازحة من الأولويات العاجلة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Centre for Human Rights",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان",
                    url: "https://pchrgaza.org/israel-kills-18-palestinians-including-a-woman-a-girl-and-a-person-with-a-disability-in-gaza-continuing-its-genocidal-campaign/",
                    publicationDate: "2026-12-17"
                },
                {
                    labelEn: "UNICEF — Winter Situation Update",
                    labelAr: "اليونيسف — تحديث الوضع الشتوي",
                    url: "https://www.unicef.org/sop/reports/gaza-strip-and-west-bank-winter-situation-update-and-humanitarian-response-0",
                    publicationDate: "2026-12-12"
                }
            ],
        },
    },
    {
        id: "maghazi", nameEn: "Maghazi", nameAr: "المغازي",
        governorateId: "deir-al-balah", governorateEn: "Deir al-Balah", governorateAr: "دير البلح",
        backgroundEn: [
            "Al-Maghazi is a Palestinian refugee camp located in the central Gaza Strip, within the Deir al-Balah Governorate, south of Al-Bureij.",
            "Established in 1949, Al-Maghazi became home to Palestinian families displaced from villages in central and southern Palestine during the Nakba. Covering approximately 0.6 square kilometers, it is one of the smallest refugee camps in the Gaza Strip.",
            "According to UNRWA, the camp had 33,154 registered Palestinian refugees, five school buildings and one health center before October 2023. This historical registration figure does not represent the current resident population.",
            "Repeated military attacks since October 2023 have caused extensive damage to residential buildings and essential infrastructure, resulting in continued displacement and deteriorating humanitarian conditions.",
        ].join("\n\n"),
        backgroundAr: [
            "مخيم المغازي هو مخيم للاجئين الفلسطينيين يقع وسط قطاع غزة، ضمن محافظة دير البلح، جنوب مخيم البريج.",
            "أُنشئ المخيم عام 1949، وأصبح موطنًا للعائلات الفلسطينية التي هُجّرت من قرى وسط وجنوب فلسطين خلال النكبة. وتبلغ مساحته نحو 0.6 كيلومتر مربع، مما يجعله واحدًا من أصغر مخيمات اللاجئين في قطاع غزة.",
            "وفقًا للأونروا، بلغ عدد اللاجئين الفلسطينيين المسجلين في المخيم 33,154 لاجئًا قبل أكتوبر 2023، وكان يضم خمسة مبانٍ مدرسية ومركزًا صحيًا واحدًا. ولا يمثل هذا الرقم التاريخي عدد السكان المقيمين حاليًا.",
            "تسببت الهجمات العسكرية المتكررة منذ أكتوبر 2023 في أضرار واسعة للمباني السكنية والبنية التحتية الأساسية، مما أدى إلى استمرار النزوح وتدهور الأوضاع الإنسانية.",
        ].join("\n\n"),
        sources: [
            {
                labelEn: "UNRWA",
                labelAr: "الأونروا",
                url: "https://www.unrwa.org/where-we-work/our-locations/gaza-strip/maghazi-camp",
            },
        ],
        locationMap: {
            titleEn: "Al-Maghazi Refugee Camp",
            titleAr: "مخيم المغازي للاجئين",
            captionEn: "Al-Maghazi Refugee Camp",
            captionAr: "مخيم المغازي للاجئين",
            buttonLabelEn: "Open larger map of Al-Maghazi Refugee Camp",
            buttonLabelAr: "افتح خريطة أكبر لمخيم المغازي للاجئين",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.37641%2C31.41522%2C34.39641%2C31.43022&layer=mapnik&marker=31.42272%2C34.38641",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.42272&mlon=34.38641#map=15/31.42272/34.38641",
        },
        weeklyRecap: {
            date: "2026-12-18",
            dateLabelEn: "December 18, 2026",
            dateLabelAr: "١٨ ديسمبر ٢٠٢٦",
            paragraphs: true,
            textEn: [
                "Remembering Mousa and Mohammed, Palestinian Sporting Heritage and Civilian Protection",
                "On December 11, Palestinian basketball player Mousa Khaled Omar Mousa, 39, was killed in an Israeli strike near Mekki Intersection in Maghazi Refugee Camp.",
                "Mohammed Taleb Mohammed Abu Zaid, 51, was seriously injured in the same attack and died on December 12.",
                "Mousa was a basketball player with Al-Maghazi Service Club. His death represents a loss to the Palestinian sporting community.",
                "Protection of Palestinian lives, emergency medical treatment, secure winter accommodation, restoration of community facilities and assistance for bereaved and displaced families remain urgent humanitarian priorities."
            ].join("\n\n"),
            textAr: [
                "في ذكرى موسى ومحمد، والتراث الرياضي الفلسطيني وحماية المدنيين",
                "في ١١ ديسمبر، قُتل لاعب كرة السلة الفلسطيني موسى خالد عمر موسى، ٣٩ عامًا، في غارة إسرائيلية قرب مفترق مكي في مخيم المغازي.",
                "أُصيب محمد طالب محمد أبو زيد، ٥١ عامًا، بجروح خطيرة في الهجوم نفسه وتوفي في ١٢ ديسمبر.",
                "كان موسى لاعب كرة سلة في نادي خدمات المغازي. ويشكّل رحيله خسارة للأسرة الرياضية الفلسطينية.",
                "تظل حماية أرواح الفلسطينيين وتوفير العلاج الطبي الطارئ والمأوى الشتوي الآمن وإعادة تأهيل المرافق المجتمعية ومساعدة الأسر المكلومة والنازحة من الأولويات الإنسانية العاجلة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Centre for Human Rights",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان",
                    url: "https://pchrgaza.org/eisenkots-government-continues-genocidal-policy-israel-kills-16-palestinians-including-a-couple-and-two-children-in-gaza/",
                    publicationDate: "2026-12-12"
                },
                {
                    labelEn: "UNICEF — Winter Situation Update",
                    labelAr: "اليونيسف — تحديث الوضع الشتوي",
                    url: "https://www.unicef.org/sop/reports/gaza-strip-and-west-bank-winter-situation-update-and-humanitarian-response-0",
                    publicationDate: "2026-12-12"
                }
            ],
        },
    },
    // Khan Younis
    {
        id: "khan-younis", nameEn: "Khan Younis", nameAr: "خان يونس",
        governorateId: "khan-younis", governorateEn: "Khan Younis", governorateAr: "خان يونس",
        backgroundEn: [
            "Khan Younis is a historic Palestinian city and an important commercial, agricultural and administrative center in the southern Gaza Strip.",
            "The city developed around a fortified caravanserai constructed in 1387 by Emir Yunus al-Nawruzi during the Mamluk period. Known as Barquq Castle, the historic landmark provided accommodation and protection for merchants, pilgrims and travelers journeying between Egypt and the Levant.",
            "Following the Nakba of 1948, Palestinian refugees settled in Khan Younis, and a refugee camp was established northwest of the city.",
            "The city's historic markets, agricultural heritage and architectural landmarks reflect centuries of Palestinian community life. Military operations since October 2023 have caused extensive damage to residential neighborhoods, commercial districts, essential infrastructure and cultural heritage sites.",
        ].join("\n\n"),
        backgroundAr: [
            "خان يونس مدينة فلسطينية تاريخية ومركز تجاري وزراعي وإداري مهم في جنوب قطاع غزة.",
            "نشأت المدينة حول خان محصن بناه الأمير يونس النوروزي عام 1387 خلال العصر المملوكي. وعُرف هذا المعلم التاريخي باسم قلعة برقوق، وكان يوفر المأوى والحماية للتجار والحجاج والمسافرين بين مصر وبلاد الشام.",
            "عقب نكبة عام 1948، استقر اللاجئون الفلسطينيون في خان يونس، وأُنشئ مخيم للاجئين شمال غرب المدينة.",
            "تعكس الأسواق التاريخية والتراث الزراعي والمعالم المعمارية للمدينة قرونًا من الحياة المجتمعية الفلسطينية. وتسببت العمليات العسكرية منذ أكتوبر 2023 في أضرار واسعة للأحياء السكنية والمناطق التجارية والبنية التحتية الأساسية ومواقع التراث الثقافي.",
        ].join("\n\n"),
        sources: [
            {
                labelEn: "UN-Habitat",
                labelAr: "برنامج الأمم المتحدة للمستوطنات البشرية",
                url: "https://unhabitat.org/sites/default/files/2021/07/khan_younis_city-wide_public_space_assessment_report-_english.pdf",
            },
            {
                labelEn: "Palestinian cultural heritage assessment — Khan of Amir Younis Al-Nawrizi",
                labelAr: "تقييم التراث الثقافي الفلسطيني — خان الأمير يونس النوروزي",
                url: "https://etourism.ps/mihan/share/DReport.pdf#page=216",
            },
        ],
        locationMap: {
            titleEn: "Khan Younis — Historic City Center",
            titleAr: "خان يونس — مركز المدينة التاريخي",
            captionEn: "Khan Younis — Historic City Center",
            captionAr: "خان يونس — مركز المدينة التاريخي",
            buttonLabelEn: "Open larger map of Khan Younis",
            buttonLabelAr: "افتح خريطة أكبر لخان يونس",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.283347%2C31.328276%2C34.323347%2C31.358276&layer=mapnik&marker=31.343276%2C34.303347",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.343276&mlon=34.303347#map=14/31.343276/34.303347",
        },
        weeklyRecap: {
            date: "2026-12-18",
            dateLabelEn: "December 18, 2026",
            dateLabelAr: "١٨ ديسمبر ٢٠٢٦",
            paragraphs: true,
            textEn: [
                "Remembering Abbas and Salam, Continued Attacks and Emergency Medical Assistance",
                "On December 11, Abbas Mahmoud Masoud al-Aqqad, 45, was killed in an Israeli strike near his temporary shelter in northern Khan Younis. His wife was seriously injured, and his cousin was also wounded.",
                "On December 13, Salam Mahmoud Yousif al-Hallaq, 35, died from injuries sustained in an Israeli attack in Khan Younis Refugee Camp. Two other Palestinians were seriously injured.",
                "Nasser Medical Complex continues to provide emergency treatment amid shortages of medical equipment, supplies and intensive-care capacity.",
                "Protection of Palestinian lives, emergency medical assistance, maternal and neonatal healthcare, secure winter accommodation and assistance for bereaved and displaced families remain urgent priorities."
            ].join("\n\n"),
            textAr: [
                "في ذكرى عباس وسلام، واستمرار الهجمات والمساعدة الطبية الطارئة",
                "في ١١ ديسمبر، قُتل عباس محمود مسعود العقاد، ٤٥ عامًا، في غارة إسرائيلية قرب مأواه المؤقت شمال خان يونس. وأُصيبت زوجته بجروح خطيرة، كما أُصيب أحد أقاربه من أبناء عمومته.",
                "في ١٣ ديسمبر، توفي سلام محمود يوسف الحلاق، ٣٥ عامًا، متأثرًا بجروح أُصيب بها في هجوم إسرائيلي في مخيم خان يونس. وأُصيب فلسطينيان آخران بجروح خطيرة.",
                "يواصل مجمع ناصر الطبي تقديم العلاج الطارئ في ظل نقص المعدات والمستلزمات الطبية ومحدودية القدرة الاستيعابية للعناية المركزة.",
                "تظل حماية أرواح الفلسطينيين وتقديم المساعدة الطبية الطارئة والرعاية الصحية للأمهات وحديثي الولادة وتوفير المأوى الشتوي الآمن ومساعدة الأسر المكلومة والنازحة من الأولويات العاجلة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Centre for Human Rights",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان",
                    url: "https://pchrgaza.org/eisenkots-government-continues-genocidal-policy-israel-kills-16-palestinians-including-a-couple-and-two-children-in-gaza/",
                    publicationDate: "2026-12-12"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان",
                    url: "https://pchrgaza.org/israel-kills-18-palestinians-including-a-woman-a-girl-and-a-person-with-a-disability-in-gaza-continuing-its-genocidal-campaign/",
                    publicationDate: "2026-12-17"
                },
                {
                    labelEn: "UNICEF — Winter Situation Update",
                    labelAr: "اليونيسف — تحديث الوضع الشتوي",
                    url: "https://www.unicef.org/sop/reports/gaza-strip-and-west-bank-winter-situation-update-and-humanitarian-response-0",
                    publicationDate: "2026-12-12"
                },
                {
                    labelEn: "Associated Press — Emergency neonatal treatment at Nasser Hospital",
                    labelAr: "أسوشيتد برس — العلاج الطارئ لحديثي الولادة في مستشفى ناصر",
                    url: "https://apnews.com/article/6bdfbc70bacaa5632eebc0f22beaee94"
                }
            ],
        },
    },
    {
        id: "bani-suheila", nameEn: "Bani Suheila", nameAr: "بني سهيلا",
        governorateId: "khan-younis", governorateEn: "Khan Younis", governorateAr: "خان يونس",
        backgroundEn: [
            "Bani Suheila is a Palestinian community located east of Khan Younis in the southern Gaza Strip.",
            "Its location along Salah al-Din Road connects the community with neighboring municipalities and other parts of the Gaza Strip.",
            "Bani Suheila established its first village council in 1967, attained city status in 1996 and held its first municipal elections in 2005. The municipality has focused on developing local commerce, industry and sustainable public services.",
        ].join("\n\n"),
        backgroundAr: [
            "بني سهيلا مدينة فلسطينية تقع شرق خان يونس في جنوب قطاع غزة.",
            "ويربط موقعها على شارع صلاح الدين المدينة بالبلديات المجاورة ومناطق أخرى من قطاع غزة.",
            "تأسس أول مجلس قروي في بني سهيلا عام 1967، وأصبحت مدينة عام 1996، وأُجريت أول انتخابات بلدية فيها عام 2005. وركزت البلدية على تطوير التجارة والصناعة المحلية والخدمات العامة المستدامة.",
        ].join("\n\n"),
        sources: [
            {
                labelEn: "Joint Service Council",
                labelAr: "مجلس الخدمات المشترك",
                url: "https://jsc-krm.ps/en/Home/MunicipalitiesDetails/1031/بلدية-بني-سهيلا",
            },
        ],
        locationMap: {
            titleEn: "Bani Suheila",
            titleAr: "بني سهيلا",
            captionEn: "Bani Suheila",
            captionAr: "بني سهيلا",
            buttonLabelEn: "Open larger map of Bani Suheila",
            buttonLabelAr: "افتح خريطة أكبر لبني سهيلا",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.31337%2C31.33587%2C34.33337%2C31.35087&layer=mapnik&marker=31.34337%2C34.32337",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.34337&mlon=34.32337#map=15/31.34337/34.32337",
        },
        weeklyRecap: {
            date: "2026-12-18",
            dateLabelEn: "December 18, 2026",
            dateLabelAr: "١٨ ديسمبر ٢٠٢٦",
            paragraphs: true,
            textEn: [
                "Remembering Karam, Disability Rights and Civilian Protection",
                "On December 12, the body of Karam Dawi Ali al-Ashqar, 30, arrived at Nasser Medical Complex.",
                "Karam had hearing and speech disabilities. His family identified him after searching for him since December 11.",
                "PCHR attributed his death to an Israeli drone attack near Al-Fajm Street in Bani Suheila.",
                "Protection of Palestinian lives, accessible emergency evacuation, humanitarian assistance for people with disabilities, secure accommodation and support for bereaved and displaced families remain urgent priorities."
            ].join("\n\n"),
            textAr: [
                "في ذكرى كرم، وحقوق الأشخاص ذوي الإعاقة وحماية المدنيين",
                "في ١٢ ديسمبر، وصل جثمان كرم ضاوي علي الأشقر، ٣٠ عامًا، إلى مجمع ناصر الطبي.",
                "كان كرم من ذوي الإعاقة السمعية والنطقية. وتعرّفت أسرته على جثمانه بعد أن بحثت عنه منذ ١١ ديسمبر.",
                "عزا المركز الفلسطيني لحقوق الإنسان مقتله إلى هجوم بطائرة مسيّرة إسرائيلية قرب شارع الفجم في بني سهيلا.",
                "تظل حماية أرواح الفلسطينيين وتوفير سبل إخلاء طارئ ميسّرة للجميع وتقديم المساعدة الإنسانية للأشخاص ذوي الإعاقة وتوفير المأوى الآمن ودعم الأسر المكلومة والنازحة من الأولويات العاجلة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Centre for Human Rights",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان",
                    url: "https://pchrgaza.org/israel-kills-18-palestinians-including-a-woman-a-girl-and-a-person-with-a-disability-in-gaza-continuing-its-genocidal-campaign/",
                    publicationDate: "2026-12-17"
                },
                {
                    labelEn: "UNICEF — Winter Situation Update",
                    labelAr: "اليونيسف — تحديث الوضع الشتوي",
                    url: "https://www.unicef.org/sop/reports/gaza-strip-and-west-bank-winter-situation-update-and-humanitarian-response-0",
                    publicationDate: "2026-12-12"
                }
            ],
        },
    },
    {
        id: "abasan-al-kabira", nameEn: "Abasan al-Kabira", nameAr: "عبسان الكبيرة",
        governorateId: "khan-younis", governorateEn: "Khan Younis", governorateAr: "خان يونس",
        backgroundEn: [
            "Abasan al-Kabira is a historic Palestinian agricultural community located east of Khan Younis in the southern Gaza Strip.",
            "According to the Joint Service Council, the community's history extends back to the early Islamic period and earlier. Its name is associated with the Bani Abbas branch of the Lakhm tribe.",
            "The community established its first village council in 1968, became a municipality in 1996 and held its first municipal elections on May 1, 2005.",
            "The municipality's vision emphasizes environmental sustainability, green spaces and the development of public services.",
        ].join("\n\n"),
        backgroundAr: [
            "عبسان الكبيرة مدينة فلسطينية زراعية تاريخية تقع شرق خان يونس في جنوب قطاع غزة.",
            "وفقًا لمجلس الخدمات المشترك، يعود تاريخ المدينة إلى بدايات العصر الإسلامي وما قبله، ويرتبط اسمها ببني عباس من قبيلة لخم.",
            "تأسس أول مجلس قروي في عبسان الكبيرة عام 1968، وأصبحت بلدية عام 1996، وأُجريت أول انتخابات بلدية فيها في 1 مايو 2005.",
            "تركز رؤية البلدية على الاستدامة البيئية والمساحات الخضراء وتطوير الخدمات العامة.",
        ].join("\n\n"),
        sources: [
            {
                labelEn: "Joint Service Council",
                labelAr: "مجلس الخدمات المشترك",
                url: "https://www.jsc-krm.ps/en/Home/MunicipalitiesDetails/1030/بلدية-عبسان-الكبيرة",
            },
        ],
        locationUrl: "https://www.geonames.org/281165/",
        locationMap: {
            titleEn: "Abasan al-Kabira",
            titleAr: "عبسان الكبيرة",
            captionEn: "Abasan al-Kabira",
            captionAr: "عبسان الكبيرة",
            buttonLabelEn: "Open larger map of Abasan al-Kabira",
            buttonLabelAr: "افتح خريطة أكبر لعبسان الكبيرة",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.33005%2C31.31163%2C34.35005%2C31.32663&layer=mapnik&marker=31.31913%2C34.34005",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.31913&mlon=34.34005#map=15/31.31913/34.34005",
        },
        weeklyRecap: {
            date: "2026-12-18",
            dateLabelEn: "December 18, 2026",
            dateLabelAr: "١٨ ديسمبر ٢٠٢٦",
            paragraphs: true,
            textEn: [
                "Remembering Hamza, Pediatric Healthcare and Civilian Protection",
                "Historical background: On December 7, Palestinian child Hamza Sami Tabash, from Abasan al-Kabira, died while receiving medical treatment in Jordan for injuries sustained in an Israeli bombardment, according to Gaza News Live.",
                "During the current reporting period, neighboring communities in Khan Younis experienced further Israeli attacks resulting in Palestinian deaths and injuries.",
                "UNICEF documented continuing winter shelter shortages, flood risks and interruptions to essential services across Gaza.",
                "Protection of Palestinian lives, medical evacuation, specialized pediatric treatment, secure winter accommodation and assistance for bereaved and displaced families remain urgent humanitarian priorities."
            ].join("\n\n"),
            textAr: [
                "في ذكرى حمزة، والرعاية الصحية للأطفال وحماية المدنيين",
                "خلفية تاريخية: في ٧ ديسمبر، توفي الطفل الفلسطيني حمزة سامي طبش، من عبسان الكبيرة، أثناء تلقّيه العلاج في الأردن من إصابات لحقت به في قصف إسرائيلي، وفقًا لغزة نيوز لايف.",
                "خلال فترة التقرير الحالية، شهدت تجمعات مجاورة في خان يونس هجمات إسرائيلية أخرى أسفرت عن مقتل وإصابة فلسطينيين.",
                "وثّقت اليونيسف استمرار النقص في المآوي الشتوية ومخاطر الفيضانات وانقطاع الخدمات الأساسية في أنحاء قطاع غزة.",
                "تظل حماية أرواح الفلسطينيين والإجلاء الطبي وتوفير العلاج المتخصص للأطفال والمأوى الشتوي الآمن ومساعدة الأسر المكلومة والنازحة من الأولويات الإنسانية العاجلة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Gaza News Live — Historical background",
                    labelAr: "غزة نيوز لايف — خلفية تاريخية",
                    url: "https://gazanews.live/en/day/2026-12-07",
                    publicationDate: "2026-12-07"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان",
                    url: "https://pchrgaza.org/israel-kills-18-palestinians-including-a-woman-a-girl-and-a-person-with-a-disability-in-gaza-continuing-its-genocidal-campaign/",
                    publicationDate: "2026-12-17"
                },
                {
                    labelEn: "UNICEF — Winter Situation Update",
                    labelAr: "اليونيسف — تحديث الوضع الشتوي",
                    url: "https://www.unicef.org/sop/reports/gaza-strip-and-west-bank-winter-situation-update-and-humanitarian-response-0",
                    publicationDate: "2026-12-12"
                }
            ],
        },
    },
    {
        id: "al-mawasi", nameEn: "Al-Mawasi", nameAr: "المواصي",
        governorateId: "khan-younis", governorateEn: "Khan Younis", governorateAr: "خان يونس",
        backgroundEn: [
            "Al-Mawasi is a Palestinian coastal region extending along the Mediterranean Sea in the southern Gaza Strip. Historically, its fertile agricultural land and coastal location supported farming and fishing communities.",
            "Since October 2023, Al-Mawasi has become a major refuge for displaced Palestinian families seeking shelter. Overcrowding, inadequate sanitation, limited infrastructure and exposure to coastal weather conditions have created significant humanitarian challenges.",
        ].join("\n\n"),
        backgroundAr: [
            "المواصي منطقة ساحلية فلسطينية تمتد على طول البحر الأبيض المتوسط في جنوب قطاع غزة. وقد ساهمت أراضيها الزراعية الخصبة وموقعها الساحلي تاريخيًا في دعم المجتمعات التي تعتمد على الزراعة وصيد الأسماك.",
            "منذ أكتوبر 2023، أصبحت المواصي ملاذًا رئيسيًا للعائلات الفلسطينية النازحة الباحثة عن مأوى. وقد أدى الاكتظاظ وضعف خدمات الصرف الصحي ومحدودية البنية التحتية والتعرض للظروف الجوية الساحلية إلى تحديات إنسانية كبيرة.",
        ].join("\n\n"),
        locationMap: {
            titleEn: "Al-Mawasi — Khan Younis Coastal Area",
            titleAr: "المواصي — المنطقة الساحلية لخان يونس",
            captionEn: "Al-Mawasi — Khan Younis Coastal Area",
            captionAr: "المواصي — المنطقة الساحلية لخان يونس",
            buttonLabelEn: "Open larger map of Al-Mawasi",
            buttonLabelAr: "افتح خريطة أكبر للمواصي",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.251507%2C31.345821%2C34.291507%2C31.375821&layer=mapnik&marker=31.360821%2C34.271507",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.360821&mlon=34.271507#map=14/31.360821/34.271507",
        },
        weeklyRecap: {
            date: "2026-12-18",
            dateLabelEn: "December 18, 2026",
            dateLabelAr: "١٨ ديسمبر ٢٠٢٦",
            paragraphs: true,
            textEn: [
                "Palestinian Lives Lost, Emergency Neonatal Care and Winter Shelter",
                "On December 11, Mira Yahia Zuwayed Abdel Hadi, 6, died from injuries sustained in an Israeli attack on a displacement tent. Other Palestinians, including women and children, were injured.",
                "On December 12, Tawfiq Menwer Atiyah Abu Mousa, 38, and his pregnant wife, Rawiyah Abed Raboh Abu Mousa, 37, were killed in an Israeli attack, according to PCHR.",
                "Medical personnel delivered their baby alive. The newborn sustained shrapnel injuries and required intensive neonatal treatment at Nasser Medical Complex. Associated Press reported that the baby's condition was critical.",
                "On December 13, Mohammed Atta Issa Jarbou'a, 35, died from injuries sustained in a separate December 11 attack on a displacement tent. Six other Palestinians were wounded in that attack.",
                "On December 14, WAFA reported another fatal attack on a family's displacement tent in the Al-Mawasi area of Al-Qarara, north of Khan Younis.",
                "Across Gaza, UNICEF documented extensive winter shelter shortages and continuing flood risks.",
                "Protection of Palestinian lives, maternal and neonatal healthcare, secure winter accommodation, drainage equipment, clean drinking water and medical assistance remain urgent priorities."
            ].join("\n\n"),
            textAr: [
                "فقدان أرواح فلسطينية والرعاية الطارئة لحديثي الولادة والمأوى الشتوي",
                "في ١١ ديسمبر، توفيت ميرا يحيى زويد عبد الهادي، البالغة من العمر ٦ سنوات، متأثرة بجروح أُصيبت بها في هجوم إسرائيلي على خيمة للنازحين. وأُصيب فلسطينيون آخرون، بينهم نساء وأطفال.",
                "في ١٢ ديسمبر، قُتل توفيق منور عطية أبو موسى، ٣٨ عامًا، وزوجته الحامل راوية عبد ربه أبو موسى، ٣٧ عامًا، في هجوم إسرائيلي، وفقًا للمركز الفلسطيني لحقوق الإنسان.",
                "تمكّنت الطواقم الطبية من توليد طفلهما حيًا. وأُصيب المولود بشظايا واحتاج إلى علاج مكثّف في قسم حديثي الولادة بمجمع ناصر الطبي. وأفادت وكالة أسوشيتد برس بأن حالته كانت حرجة.",
                "في ١٣ ديسمبر، توفي محمد عطا عيسى جربوع، ٣٥ عامًا، متأثرًا بجروح أُصيب بها في هجوم منفصل على خيمة للنازحين في ١١ ديسمبر. وأُصيب ستة فلسطينيين آخرين في ذلك الهجوم.",
                "في ١٤ ديسمبر، أفادت وكالة وفا بوقوع هجوم مميت آخر على خيمة أسرة نازحة في منطقة مواصي القرارة شمال خان يونس.",
                "وثّقت اليونيسف نقصًا واسع النطاق في المآوي الشتوية واستمرار مخاطر الفيضانات في أنحاء قطاع غزة.",
                "تظل حماية أرواح الفلسطينيين وتوفير الرعاية الصحية للأمهات وحديثي الولادة والمأوى الشتوي الآمن ومعدات تصريف المياه ومياه الشرب النظيفة والمساعدة الطبية من الأولويات العاجلة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Centre for Human Rights",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان",
                    url: "https://pchrgaza.org/eisenkots-government-continues-genocidal-policy-israel-kills-16-palestinians-including-a-couple-and-two-children-in-gaza/",
                    publicationDate: "2026-12-12"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان",
                    url: "https://pchrgaza.org/israel-kills-18-palestinians-including-a-woman-a-girl-and-a-person-with-a-disability-in-gaza-continuing-its-genocidal-campaign/",
                    publicationDate: "2026-12-17"
                },
                {
                    labelEn: "UNICEF — Winter Situation Update",
                    labelAr: "اليونيسف — تحديث الوضع الشتوي",
                    url: "https://www.unicef.org/sop/reports/gaza-strip-and-west-bank-winter-situation-update-and-humanitarian-response-0",
                    publicationDate: "2026-12-12"
                },
                {
                    labelEn: "Associated Press — Emergency neonatal treatment at Nasser Hospital",
                    labelAr: "أسوشيتد برس — العلاج الطارئ لحديثي الولادة في مستشفى ناصر",
                    url: "https://apnews.com/article/6bdfbc70bacaa5632eebc0f22beaee94"
                },
                {
                    labelEn: "WAFA — Khan Younis and Rafah attacks",
                    labelAr: "وفا — الهجمات على خان يونس ورفح",
                    url: "https://english.wafa.ps/Pages/Details/177836",
                    publicationDate: "2026-12-14"
                }
            ],
        },
    },
    // Rafah
    {
        id: "rafah", nameEn: "Rafah", nameAr: "رفح",
        governorateId: "rafah", governorateEn: "Rafah", governorateAr: "رفح",
        backgroundEn: [
            "Rafah is a historic Palestinian city located at the southern end of the Gaza Strip, along the border with Egypt. Its geographical location has historically made it an important connection between Palestine and Egypt for commerce and travel.",
            "Following the Nakba of 1948, Rafah became home to thousands of displaced Palestinian families. The city developed residential neighborhoods, markets, agricultural communities and a refugee camp.",
            "Rafah's border location remains significant for humanitarian assistance, medical evacuations and civilian movement.",
        ].join("\n\n"),
        backgroundAr: [
            "رفح مدينة فلسطينية تاريخية تقع في أقصى جنوب قطاع غزة، على الحدود مع مصر. وقد جعلها موقعها الجغرافي تاريخيًا نقطة اتصال مهمة بين فلسطين ومصر للتجارة والسفر.",
            "عقب نكبة عام 1948، أصبحت رفح موطنًا لآلاف العائلات الفلسطينية المهجرة. وتطورت فيها الأحياء السكنية والأسواق والمجتمعات الزراعية ومخيم للاجئين.",
            "ولا يزال موقع رفح الحدودي ذا أهمية كبيرة لوصول المساعدات الإنسانية والإجلاء الطبي وتنقل المدنيين.",
        ].join("\n\n"),
        sources: [
            {
                labelEn: "UNRWA",
                labelAr: "الأونروا",
                url: "https://www.unrwa.org/where-we-work/gaza-strip/rafah-camp",
            },
        ],
        locationMap: {
            titleEn: "Rafah City",
            titleAr: "مدينة رفح",
            captionEn: "Rafah City",
            captionAr: "مدينة رفح",
            buttonLabelEn: "Open larger map of Rafah City",
            buttonLabelAr: "افتح خريطة أكبر لمدينة رفح",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.22550%2C31.28190%2C34.26550%2C31.31190&layer=mapnik&marker=31.29690%2C34.24550",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.29690&mlon=34.24550#map=14/31.29690/34.24550",
        },
        weeklyRecap: {
            date: "2026-12-18",
            dateLabelEn: "December 18, 2026",
            dateLabelAr: "١٨ ديسمبر ٢٠٢٦",
            paragraphs: true,
            textEn: [
                "Palestinian Lives Lost, Border Crossing Detentions and Humanitarian Access",
                "On December 12, Hazem Abdel Hay Falah Musleh, 39, was killed by Israeli naval gunfire off Rafah, according to PCHR. Further injuries were documented among displaced Palestinians in western Rafah.",
                "On December 13, Israeli forces detained Hasan Mohammed Hasan Moqat, 65, from Gaza City, and Hammad Soliman Hammad Abu Thaher, 48, from Deir al-Balah, while they were returning from Egypt through Rafah Crossing. PCHR reported that they were taken to an unknown destination.",
                "On December 14, an Israeli strike in western Al-Mawasi, Rafah, killed Hasan Mohammed Hasan Arram, identified by PCHR as 22 years old. WAFA reported the victim's age as 23. Five other Palestinians were wounded.",
                "UNICEF documented flooding that obstructed roads and delayed ambulances in Rafah.",
                "Protection of Palestinian lives, safe passage through border crossings, medical evacuation, legal assistance for detainees, emergency shelter and support for bereaved and displaced families remain urgent priorities."
            ].join("\n\n"),
            textAr: [
                "فقدان أرواح فلسطينية والاحتجاز عند المعبر الحدودي والوصول الإنساني",
                "في ١٢ ديسمبر، قُتل حازم عبد الحي فلاح مصلح، ٣٩ عامًا، بنيران البحرية الإسرائيلية قبالة سواحل رفح، وفقًا للمركز الفلسطيني لحقوق الإنسان. ووُثّقت إصابات أخرى في صفوف النازحين الفلسطينيين غرب رفح.",
                "في ١٣ ديسمبر، احتجزت القوات الإسرائيلية حسن محمد حسن مقط، ٦٥ عامًا، من مدينة غزة، وحماد سليمان حماد أبو ظاهر، ٤٨ عامًا، من دير البلح، أثناء عودتهما من مصر عبر معبر رفح. وأفاد المركز الفلسطيني لحقوق الإنسان بأنهما نُقلا إلى جهة مجهولة.",
                "في ١٤ ديسمبر، قُتل حسن محمد حسن عرّام في غارة إسرائيلية غربي منطقة المواصي برفح. وذكر المركز الفلسطيني لحقوق الإنسان أن عمره ٢٢ عامًا، فيما أفادت وكالة وفا بأن عمره ٢٣ عامًا. وأُصيب خمسة فلسطينيين آخرين.",
                "وثّقت اليونيسف فيضانات أعاقت حركة المرور على الطرق وأخّرت وصول سيارات الإسعاف في رفح.",
                "تظل حماية أرواح الفلسطينيين وضمان المرور الآمن عبر المعابر الحدودية والإجلاء الطبي وتقديم المساعدة القانونية للمحتجزين وتوفير المأوى الطارئ ودعم الأسر المكلومة والنازحة من الأولويات العاجلة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Centre for Human Rights",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان",
                    url: "https://pchrgaza.org/israel-kills-18-palestinians-including-a-woman-a-girl-and-a-person-with-a-disability-in-gaza-continuing-its-genocidal-campaign/",
                    publicationDate: "2026-12-17"
                },
                {
                    labelEn: "UNICEF — Winter Situation Update",
                    labelAr: "اليونيسف — تحديث الوضع الشتوي",
                    url: "https://www.unicef.org/sop/reports/gaza-strip-and-west-bank-winter-situation-update-and-humanitarian-response-0",
                    publicationDate: "2026-12-12"
                },
                {
                    labelEn: "WAFA — Rafah attack and death of Palestinian paramedic",
                    labelAr: "وفا — الهجوم على رفح ووفاة مسعف فلسطيني",
                    url: "https://english.wafa.ps/pages/details/177832",
                    publicationDate: "2026-12-14"
                }
            ],
        },
    },
    {
        id: "tal-al-sultan", nameEn: "Tal al-Sultan", nameAr: "تل السلطان",
        governorateId: "rafah", governorateEn: "Rafah", governorateAr: "رفح",
        backgroundEn: [
            "Tal al-Sultan is a Palestinian residential neighborhood located in western Rafah in the southern Gaza Strip. Its development is closely connected to the displacement of Palestinian families following the Nakba of 1948.",
            "Thousands of Palestinian refugees relocated from Rafah Refugee Camp to a nearby housing project in Tal al-Sultan. The neighborhood developed into a residential community supported by municipal infrastructure, educational facilities and humanitarian services.",
            "Municipal services have historically been supported by Rafah Municipality and UNRWA.",
        ].join("\n\n"),
        backgroundAr: [
            "تل السلطان حي سكني فلسطيني يقع غرب مدينة رفح في جنوب قطاع غزة. ويرتبط تطوره ارتباطًا وثيقًا بتهجير العائلات الفلسطينية عقب نكبة عام 1948.",
            "انتقل آلاف اللاجئين الفلسطينيين من مخيم رفح للاجئين إلى مشروع إسكان قريب في تل السلطان. وتطور الحي ليصبح مجتمعًا سكنيًا تدعمه البنية التحتية البلدية والمرافق التعليمية والخدمات الإنسانية.",
            "وقد ساهمت بلدية رفح ووكالة الأونروا تاريخيًا في دعم الخدمات البلدية في الحي.",
        ].join("\n\n"),
        sources: [
            {
                labelEn: "UNRWA",
                labelAr: "الأونروا",
                url: "https://www.unrwa.org/where-we-work/our-locations/gaza-strip/rafah-camp",
            },
            {
                labelEn: "Palestinian Central Bureau of Statistics",
                labelAr: "الجهاز المركزي للإحصاء الفلسطيني",
                url: "https://www.pcbs.gov.ps/Downloads/book478.pdf#page=5",
            },
            {
                labelEn: "World Bank",
                labelAr: "البنك الدولي",
                url: "https://documents1.worldbank.org/curated/en/365191468329968693/pdf/E29440V10SF0MN000PUBLIC00Box379794B.pdf#page=74",
            },
        ],
        locationMap: {
            titleEn: "Tal al-Sultan",
            titleAr: "تل السلطان",
            captionEn: "Tal al-Sultan",
            captionAr: "تل السلطان",
            buttonLabelEn: "Open larger map of Tal al-Sultan",
            buttonLabelAr: "افتح خريطة أكبر لتل السلطان",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.23310%2C31.30148%2C34.25310%2C31.31648&layer=mapnik&marker=31.30898%2C34.24310",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.30898&mlon=34.24310#map=15/31.30898/34.24310",
        },
        weeklyRecap: {
            date: "2026-12-18",
            dateLabelEn: "December 18, 2026",
            dateLabelAr: "١٨ ديسمبر ٢٠٢٦",
            paragraphs: true,
            textEn: [
                "Residential Security, Displacement and Emergency Medical Access",
                "Palestinian families from Tal al-Sultan continue to face humanitarian concerns surrounding displacement, residential security and access to essential services.",
                "During the reporting period, Israeli attacks in western Rafah resulted in Palestinian deaths and injuries, including among displaced residents.",
                "UNICEF's December 12 humanitarian update documented flooded roads in Rafah that were delaying ambulances.",
                "The wider winter emergency continues to threaten displaced families through inadequate accommodation and shortages of essential supplies.",
                "Protection of Palestinian lives, safe return for displaced residents, emergency medical access, drainage repairs, secure winter shelter and residential reconstruction remain urgent humanitarian priorities."
            ].join("\n\n"),
            textAr: [
                "الأمن السكني والنزوح والوصول إلى الرعاية الطبية الطارئة",
                "لا تزال الأسر الفلسطينية من تل السلطان تواجه تحديات إنسانية تتعلق بالنزوح والأمن السكني والوصول إلى الخدمات الأساسية.",
                "خلال فترة التقرير، أسفرت هجمات إسرائيلية غرب رفح عن مقتل وإصابة فلسطينيين، بينهم نازحون.",
                "وثّق التحديث الإنساني لليونيسف الصادر في ١٢ ديسمبر غمر المياه طرقًا في رفح، ما أخّر وصول سيارات الإسعاف.",
                "لا تزال أزمة الشتاء الأوسع تهدد الأسر النازحة بسبب عدم كفاية المأوى ونقص الإمدادات الأساسية.",
                "تظل حماية أرواح الفلسطينيين وضمان العودة الآمنة للنازحين والوصول إلى الرعاية الطبية الطارئة وإصلاح شبكات تصريف المياه وتوفير المأوى الشتوي الآمن وإعادة إعمار المساكن من الأولويات الإنسانية العاجلة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Centre for Human Rights",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان",
                    url: "https://pchrgaza.org/israel-kills-18-palestinians-including-a-woman-a-girl-and-a-person-with-a-disability-in-gaza-continuing-its-genocidal-campaign/",
                    publicationDate: "2026-12-17"
                },
                {
                    labelEn: "UNICEF — Winter Situation Update",
                    labelAr: "اليونيسف — تحديث الوضع الشتوي",
                    url: "https://www.unicef.org/sop/reports/gaza-strip-and-west-bank-winter-situation-update-and-humanitarian-response-0",
                    publicationDate: "2026-12-12"
                },
                {
                    labelEn: "WAFA — Rafah attack and death of Palestinian paramedic",
                    labelAr: "وفا — الهجوم على رفح ووفاة مسعف فلسطيني",
                    url: "https://english.wafa.ps/pages/details/177832",
                    publicationDate: "2026-12-14"
                }
            ],
        },
    },
    {
        id: "al-shaboura", nameEn: "Al-Shaboura", nameAr: "الشابورة",
        governorateId: "rafah", governorateEn: "Rafah", governorateAr: "رفح",
        backgroundEn: [
            "Al-Shaboura is a Palestinian residential neighborhood within the historic Rafah Refugee Camp community in the southern Gaza Strip.",
            "Rafah Refugee Camp was established in 1949 to accommodate Palestinians displaced during the Nakba. As the refugee population grew, the camp developed into interconnected residential neighborhoods, including Al-Shaboura and Yibna.",
            "Before October 2023, the wider refugee camp was supported by schools, healthcare facilities and humanitarian services operated by UNRWA. Much of Rafah's residential and public infrastructure has since been devastated during the war.",
        ].join("\n\n"),
        backgroundAr: [
            "الشابورة حي سكني فلسطيني يقع ضمن مجتمع مخيم رفح التاريخي للاجئين في جنوب قطاع غزة.",
            "أُنشئ مخيم رفح للاجئين عام 1949 لإيواء الفلسطينيين الذين هُجّروا خلال النكبة. ومع تزايد أعداد اللاجئين، تطور المخيم ليضم أحياء سكنية مترابطة، من بينها الشابورة ويبنا.",
            "قبل أكتوبر 2023، كان المخيم يستفيد من المدارس والمرافق الصحية والخدمات الإنسانية التي تديرها وكالة الأونروا. ومنذ ذلك الحين، تعرض جزء كبير من البنية التحتية السكنية والعامة في رفح للدمار خلال الحرب.",
        ].join("\n\n"),
        sources: [
            {
                labelEn: "UNRWA",
                labelAr: "الأونروا",
                url: "https://www.unrwa.org/where-we-work/our-locations/gaza-strip/rafah-camp",
            },
            {
                labelEn: "Our Palestine",
                labelAr: "فلسطيننا",
                url: "https://pal48.ps/en/article/809/rafah-refugee-camp",
            },
        ],
        locationMap: {
            titleEn: "Al-Shaboura",
            titleAr: "الشابورة",
            captionEn: "Al-Shaboura",
            captionAr: "الشابورة",
            buttonLabelEn: "Open larger map of Al-Shaboura",
            buttonLabelAr: "افتح خريطة أكبر للشابورة",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.248333%2C31.276667%2C34.268333%2C31.291667&layer=mapnik&marker=31.284167%2C34.258333",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.284167&mlon=34.258333#map=15/31.284167/34.258333",
        },
        weeklyRecap: {
            date: "2026-12-18",
            dateLabelEn: "December 18, 2026",
            dateLabelAr: "١٨ ديسمبر ٢٠٢٦",
            paragraphs: true,
            textEn: [
                "Displaced Families, Winter Shelter and Residential Reconstruction",
                "Palestinian families displaced from Al-Shaboura Refugee Camp continue to face humanitarian challenges surrounding residential security, essential services and safe accommodation.",
                "During the reporting period, further Israeli attacks in the Rafah governorate resulted in Palestinian fatalities and injuries.",
                "UNICEF documented emergency medical access difficulties caused by flooded roads in Rafah.",
                "Across Gaza, approximately 295,000 households required winter shelter assistance as of December 12, with only 10 percent of minimum shelter requirements met.",
                "Protection of Palestinian lives, safe return for displaced families, residential reconstruction, emergency winter accommodation, clean drinking water, sanitation infrastructure and humanitarian access remain urgent priorities."
            ].join("\n\n"),
            textAr: [
                "الأسر النازحة والمأوى الشتوي وإعادة إعمار المساكن",
                "لا تزال الأسر الفلسطينية النازحة من مخيم الشابورة تواجه تحديات إنسانية تتعلق بالأمن السكني والخدمات الأساسية وتوفير مأوى آمن.",
                "خلال فترة التقرير، أسفرت هجمات إسرائيلية أخرى في محافظة رفح عن مقتل وإصابة فلسطينيين.",
                "وثّقت اليونيسف صعوبات في الوصول إلى الرعاية الطبية الطارئة بسبب غمر المياه طرقًا في رفح.",
                "حتى ١٢ ديسمبر، كانت نحو ٢٩٥٬٠٠٠ أسرة في أنحاء قطاع غزة بحاجة إلى مساعدات للإيواء الشتوي، ولم يُلبَّ سوى ١٠ في المئة من الحد الأدنى لاحتياجات الإيواء.",
                "تظل حماية أرواح الفلسطينيين وضمان العودة الآمنة للأسر النازحة وإعادة إعمار المساكن وتوفير المأوى الشتوي الطارئ ومياه الشرب النظيفة والبنية التحتية للصرف الصحي وضمان الوصول الإنساني من الأولويات العاجلة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Centre for Human Rights",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان",
                    url: "https://pchrgaza.org/israel-kills-18-palestinians-including-a-woman-a-girl-and-a-person-with-a-disability-in-gaza-continuing-its-genocidal-campaign/",
                    publicationDate: "2026-12-17"
                },
                {
                    labelEn: "UNICEF — Winter Situation Update",
                    labelAr: "اليونيسف — تحديث الوضع الشتوي",
                    url: "https://www.unicef.org/sop/reports/gaza-strip-and-west-bank-winter-situation-update-and-humanitarian-response-0",
                    publicationDate: "2026-12-12"
                },
                {
                    labelEn: "WAFA — Rafah attack and death of Palestinian paramedic",
                    labelAr: "وفا — الهجوم على رفح ووفاة مسعف فلسطيني",
                    url: "https://english.wafa.ps/pages/details/177832",
                    publicationDate: "2026-12-14"
                }
            ],
        },
    },
].map(community => ({
    regionId: community.governorateId,
    descriptionEn: null,
    descriptionAr: null,
    backgroundEn: null,
    backgroundAr: null,
    concernsEn: null,
    concernsAr: null,
    sourceUrl: null,
    sourcePublicationDate: null,
    lastVerifiedDate: null,
    sources: [],
    imagePath: null,
    locationUrl: null,
    locationMap: null,
    reportingStart: null,
    pendingReport: null,
    weeklyRecap: null,
    previousReports: [],
    ...community,
}));
