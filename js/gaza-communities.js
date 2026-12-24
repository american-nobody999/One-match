"use strict";
//Author: Leslie Brockman
//Date: 12-11-2026
// Preliminary directory in north-to-south governorate order.
// Add researched fields and dated sources to the relevant record when verified.
// Keep the current recap separate from the dated archive.
// Date Modified: 12-24-2026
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
            date: "2026-12-24",
            dateLabelEn: "December 24, 2026",
            dateLabelAr: "24 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "Continuing military attacks: Palestinian news reporting described continuing Israeli military attacks in Jabalia, including artillery shelling, heavy gunfire and explosive demolition operations affecting residential areas.",
                "December 19 — Military attacks: Palestinian news reporting documented heavy Israeli military gunfire affecting residential buildings and areas sheltering displaced Palestinians in Jabalia.",
                "December 20 — Critical civilian injury: WAFA reportedly documented a Palestinian man critically wounded by Israeli gunfire in Jabalia.",
                "December 22 — Civilian fatality and military escalation: Sabrin Abdul Hadi al-Najjar reportedly died from gunshot wounds sustained at the Halawa displacement camp in Jabalia al-Balad. Further artillery shelling, heavy gunfire and demolition operations were reported in eastern Jabalia and its refugee camp.",
                "December 23 — Continuing civilian injuries: Palestine Media Agency reported additional Palestinian injuries from Israeli gunfire near the Halawa displacement camp east of Jabalia.",
                "December 23 — Death of a displaced resident: Atiya Salem Yassin Abu Awwad, aged 59 and reportedly displaced from Jabalia Refugee Camp, was killed in an Israeli drone strike in Al-Zawayda in central Gaza. His reported connection to Jabalia comes from secondary local reporting.",
                "Flooding and wastewater infrastructure: UN OCHA's December 17 humanitarian assessment reportedly identified serious flooding risks at Jabalia's Abu Rashed stormwater lagoon. As of December 15, the lagoon had reached approximately 94% of its capacity, with less than half a metre remaining before overflow.",
                "Military access restrictions have hindered pumping operations. Sewage contamination increases the potential public health consequences of flooding.",
                "Earlier humanitarian intervention at Al-Saftawi lagoon included the installation of a UNICEF-supplied drainage pump on December 9, reportedly reducing water levels by approximately 1.5 metres within one day.",
                "Humanitarian access: Human Rights Watch's December 15 investigation documented restrictions affecting humanitarian operations, medical access and civilian movement near the Yellow Line in Gaza.",
                "Winter humanitarian emergency: UNICEF's December 21 assessment reportedly identified widespread shelter damage across Gaza, affecting approximately 48,000 households at 510 displacement sites. Approximately 956,000 people were living at sites considered vulnerable to flooding.",
                "Children with disabilities face additional difficulties accessing healthcare, rehabilitation services, mobility equipment and safe shelter.",
                "Gaza's Winter Emergency Committee separately reported on December 18 that recent storms had damaged 206 sites, including flooding involving rainwater contaminated by sewage. Its broader assessment reportedly identified approximately 160,000 flooded or damaged tents, affecting around 500,000 displaced people.",
                "These assessments cover Gaza as a whole and use different reporting periods and measurement categories. They must not be combined into a single total.",
                "The continuing military attacks, destruction of residential infrastructure, displacement, damaged sanitation systems and inadequate winter shelter threaten the safety, health and dignity of Jabalia's residents.",
                "Remembering the Martyrs",
                "Sabrin Abdul Hadi al-Najjar — صابرين عبد الهادي النجار",
                "December 22, 2026. Reportedly died from gunshot wounds sustained at Halawa displacement camp in Jabalia al-Balad.",
                "Atiya Salem Yassin Abu Awwad — عطية سالم ياسين أبو عواد",
                "Age 59. December 23, 2026. Reportedly displaced from Jabalia Refugee Camp and killed in an Israeli drone strike in Al-Zawayda, central Gaza.",
                "Zainab Hosni al-Ajrami — زينب حسني العجرمي",
                "Age 36. December 17, 2026. A Palestinian woman from Jabalia whose death was reported again on December 18. Sources differ concerning the precise location of the shooting.",
                "Her death occurred immediately before the current reporting period and is remembered without counting it as a new weekly fatality.",
            ].join("\n\n"),
            textAr: [
                "استمرار الاعتداءات العسكرية: وثقت تقارير إخبارية فلسطينية استمرار الاعتداءات العسكرية الإسرائيلية في جباليا، بما في ذلك القصف المدفعي وإطلاق النار المكثف وعمليات نسف المباني التي طالت المناطق السكنية.",
                "19 ديسمبر — الاعتداءات العسكرية: وثقت تقارير إخبارية فلسطينية إطلاق نار إسرائيلياً مكثفاً طال المباني السكنية والمناطق التي تؤوي النازحين في جباليا.",
                "20 ديسمبر — إصابة مدني بجروح خطيرة: أفادت تقارير منسوبة إلى وكالة وفا بإصابة مواطن فلسطيني بجروح خطيرة جراء إطلاق القوات الإسرائيلية النار في جباليا.",
                "22 ديسمبر — استشهاد مدنية وتصاعد الاعتداءات العسكرية: أفادت التقارير باستشهاد المواطنة صابرين عبد الهادي النجار متأثرة بجروح أصيبت بها برصاص القوات الإسرائيلية في مخيم حلاوة للنازحين في جباليا البلد. كما وردت تقارير عن استمرار القصف المدفعي وإطلاق النار المكثف وعمليات نسف المباني شرق جباليا ومخيمها.",
                "23 ديسمبر — استمرار إصابات المدنيين: أفادت وكالة فلسطين الإعلامية بوقوع إصابات إضافية في صفوف الفلسطينيين جراء إطلاق القوات الإسرائيلية النار بالقرب من مخيم حلاوة للنازحين شرق جباليا.",
                "23 ديسمبر — استشهاد مواطن نازح: استشهد المواطن عطية سالم ياسين أبو عواد، البالغ من العمر 59 عاماً، والذي أفادت التقارير بأنه من النازحين من مخيم جباليا، جراء استهداف طائرة مسيرة إسرائيلية في بلدة الزوايدة وسط قطاع غزة. وتستند المعلومات المتعلقة بنزوحه من جباليا إلى تقارير محلية ثانوية.",
                "الفيضانات والبنية التحتية للصرف الصحي: أفادت التقارير المتعلقة بالتقييم الإنساني الصادر عن مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية في 17 ديسمبر بوجود مخاطر كبيرة للفيضانات في بركة أبو راشد لتجميع مياه الأمطار في جباليا. وبلغ مستوى المياه في البركة نحو 94% من سعتها في 15 ديسمبر، مع بقاء أقل من نصف متر قبل الفيضان.",
                "وأعاقت القيود العسكرية المفروضة على الوصول عمليات ضخ المياه، فيما يزيد تلوث المياه بمياه الصرف الصحي من المخاطر المحتملة على الصحة العامة.",
                "وشملت التدخلات الإنسانية السابقة في بركة الصفطاوي تركيب مضخة لتصريف المياه قدمتها اليونيسف في 9 ديسمبر، مما أدى، وفقاً للتقارير، إلى انخفاض مستوى المياه بنحو متر ونصف خلال يوم واحد.",
                "الوصول الإنساني: وثق تحقيق صادر عن منظمة هيومن رايتس ووتش في 15 ديسمبر القيود التي تؤثر على العمليات الإنسانية والوصول إلى الخدمات الطبية وحركة المدنيين بالقرب من الخط الأصفر في قطاع غزة.",
                "حالة الطوارئ الإنسانية الشتوية: أفادت التقارير المتعلقة بتقييم اليونيسف الصادر في 21 ديسمبر بوقوع أضرار واسعة النطاق في المآوي بقطاع غزة، أثرت على نحو 48,000 أسرة في 510 مواقع للنزوح. كما يعيش نحو 956,000 شخص في مواقع معرضة لخطر الفيضانات.",
                "ويواجه الأطفال ذوو الإعاقة صعوبات إضافية في الوصول إلى الرعاية الصحية وخدمات إعادة التأهيل وأجهزة المساعدة على الحركة والمأوى الآمن.",
                "وأفادت لجنة الطوارئ الشتوية في غزة في 18 ديسمبر بتضرر 206 مواقع جراء المنخفضات الجوية الأخيرة، بما في ذلك الفيضانات الناجمة عن اختلاط مياه الأمطار بمياه الصرف الصحي. وأشارت تقديراتها الأوسع إلى تعرض نحو 160,000 خيمة للغرق أو الضرر، مما أثر على نحو 500,000 نازح.",
                "وتشمل هذه التقييمات قطاع غزة بأكمله، وتستند إلى فترات زمنية وفئات قياس مختلفة، ولا ينبغي جمعها في حصيلة واحدة.",
                "ويهدد استمرار الاعتداءات العسكرية وتدمير البنية التحتية السكنية والنزوح وتضرر أنظمة الصرف الصحي وعدم كفاية المآوي الشتوية سلامة سكان جباليا وصحتهم وكرامتهم.",
                "في ذكرى الشهداء",
                "الشهيدة صابرين عبد الهادي النجار",
                "22 ديسمبر 2026. أفادت التقارير باستشهادها متأثرة بجروح أصيبت بها برصاص القوات الإسرائيلية في مخيم حلاوة للنازحين في جباليا البلد.",
                "الشهيد عطية سالم ياسين أبو عواد",
                "59 عاماً. 23 ديسمبر 2026. أفادت التقارير بأنه من النازحين من مخيم جباليا، واستشهد جراء استهداف طائرة مسيرة إسرائيلية في بلدة الزوايدة وسط قطاع غزة.",
                "الشهيدة زينب حسني العجرمي",
                "36 عاماً. 17 ديسمبر 2026. مواطنة فلسطينية من جباليا، أعيد نشر خبر استشهادها في 18 ديسمبر. واختلفت المصادر بشأن الموقع الدقيق لإطلاق النار.",
                "وقد استشهدت قبل بداية فترة التقرير الحالية، ونستذكرها هنا دون احتساب استشهادها ضمن الحصيلة الجديدة لهذا الأسبوع.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Information Center — military attacks affecting Jabalia",
                    labelAr: "المركز الفلسطيني للإعلام — اعتداءات عسكرية في جباليا",
                    url: "https://english.palinfo.com/news/2026/12/19/375731/",
                    publicationDate: "2026-12-19"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights — military attacks and intensified residential demolitions",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — اعتداءات عسكرية وتكثيف هدم المنازل",
                    url: "https://pchrgaza.org/israel-kills-11-palestinians-including-3-women-and-3-children-in-gaza-and-intensifies-demolitions-in-the-yellow-zone/",
                    publicationDate: "2026-12-20"
                },
                {
                    labelEn: "WAFA — critical civilian injury in Jabalia",
                    labelAr: "وفا — إصابة مدني بجروح حرجة في جباليا",
                    url: null,
                    publicationDate: "2026-12-20"
                },
                {
                    labelEn: "WAFA — fatal attacks across Gaza",
                    labelAr: "وفا — اعتداءات أسفرت عن شهداء في أنحاء غزة",
                    url: "https://english.wafa.ps/Pages/Details/178063",
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "Al Shorouk — Jabalia fatality, shelling and demolitions",
                    labelAr: "الشروق — استشهاد مدنية وقصف وعمليات هدم في جباليا",
                    url: null,
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "Sanad News Agency — continuing military attacks",
                    labelAr: "وكالة سند للأنباء — استمرار الاعتداءات العسكرية",
                    url: null,
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "Palestine Media Agency — injuries near Halawa displacement camp",
                    labelAr: "وكالة فلسطين للإعلام — إصابات قرب مخيم حلاوة للنازحين",
                    url: null,
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "Palestinian Information Center — named fatalities",
                    labelAr: "المركز الفلسطيني للإعلام — أسماء الشهداء",
                    url: null,
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "Gaza News Live — reported connection of Abu Awwad to Jabalia",
                    labelAr: "غزة نيوز لايف — تقارير عن صلة أبو عواد بجباليا",
                    url: null,
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "Safa — Zainab Hosni al-Ajrami",
                    labelAr: "صفا — زينب حسني العجرمي",
                    url: null,
                    publicationDate: "2026-12-17"
                },
                {
                    labelEn: "Palestine Media Agency — military attacks and winter emergency",
                    labelAr: "وكالة فلسطين للإعلام — الاعتداءات العسكرية وحالة الطوارئ الشتوية",
                    url: null,
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "UN OCHA — Humanitarian Situation Report",
                    labelAr: "أوتشا — تقرير الوضع الإنساني",
                    url: "https://www.ochaopt.org/content/humanitarian-situation-report-17-december-2026",
                    publicationDate: "2026-12-17"
                },
                {
                    labelEn: "UNICEF — Winter Situation Update",
                    labelAr: "اليونيسف — مستجدات الأوضاع الشتوية",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "Human Rights Watch — restrictions on humanitarian access",
                    labelAr: "هيومن رايتس ووتش — القيود على الوصول الإنساني",
                    url: null,
                    publicationDate: "2026-12-15"
                },
                {
                    labelEn: "Gaza Winter Emergency Committee — storm damage assessment",
                    labelAr: "لجنة الطوارئ الشتوية في غزة — تقييم أضرار العواصف",
                    url: null,
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "WAFA — Palestinian Government weekly situation report",
                    labelAr: "وفا — تقرير الحكومة الفلسطينية الأسبوعي عن الأوضاع",
                    url: "https://english.wafa.ps/Pages/Details/178050",
                    publicationDate: "2026-12-22"
                },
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
            date: "2026-12-24",
            dateLabelEn: "December 24, 2026",
            dateLabelAr: "24 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "December 18 — Civilian injury: WAFA and Anadolu Agency reported that a Palestinian was wounded by Israeli gunfire in Beit Lahia. Reports differed concerning the victim's age, and the available information does not establish whether they describe separate incidents.",
                "December 19 — Fatal artillery attack: The Palestinian Centre for Human Rights reportedly documented Israeli artillery shelling in western Beit Lahia that killed Sa'ad Abd Rabbo Ahmad al-Attar, aged 25, and wounded three other Palestinians. WAFA separately reported al-Attar's death, identifying him as Saadi al-Attar.",
                "December 23–24 — Continuing military violence: Palestinian news reporting documented another civilian injury from Israeli gunfire in the Beit Lahia housing project.",
                "Continuing humanitarian restrictions: The Palestinian Government Communications Center's December 22 weekly assessment documented continuing airstrikes, artillery shelling and gunfire throughout Gaza, alongside restrictions on humanitarian assistance and disruptions to essential services.",
                "Healthcare emergency: Reporting published December 24 warned that Al-Rantisi Children's Hospital could suspend operations within 24 hours because of shortages of essential supplies and the potential failure of its electrical generators.",
                "The continuing deterioration of healthcare services threatens access to medical treatment for families throughout North Gaza. This is a regional healthcare development rather than an incident occurring inside Beit Lahia.",
                "Winter humanitarian conditions: Displaced families face continuing concerns about adequate shelter, sanitation, clean drinking water, food security and protection from cold weather.",
                "UNICEF's December 21 winter assessment identified extensive damage to displacement shelters across Gaza and continuing risks to children, including children with disabilities.",
                "The combination of military violence, damaged infrastructure and restrictions on humanitarian assistance increases the vulnerability of Beit Lahia's residents.",
                "A comprehensive Beit Lahia-specific casualty count, updated local displacement figures, direct winter storm damage assessments and new humanitarian aid distribution totals were not established in the available reporting.",
                "Remembering the Martyrs",
                "Sa'ad Abd Rabbo Ahmad al-Attar — سعد عبد ربه أحمد العطار",
                "Age 25. December 19, 2026.",
                "Reportedly killed by Israeli artillery shelling in western Beit Lahia. The Palestinian Centre for Human Rights identified his full name and reported that three other Palestinians were wounded.",
                "WAFA also identified him as Saadi al-Attar (سعدي العطار). These names refer to the same reported fatality.",
            ].join("\n\n"),
            textAr: [
                "18 ديسمبر — إصابة مدني: أفادت وكالتا وفا والأناضول بإصابة مواطن فلسطيني جراء إطلاق القوات الإسرائيلية النار في بيت لاهيا. واختلفت التقارير بشأن عمر المصاب، ولم تحدد المعلومات المتاحة ما إذا كانت التقارير تشير إلى حادثتين منفصلتين.",
                "19 ديسمبر — قصف مدفعي أسفر عن استشهاد مواطن: أفادت التقارير المتعلقة بتحقيق المركز الفلسطيني لحقوق الإنسان بأن قصفاً مدفعياً إسرائيلياً غرب بيت لاهيا أدى إلى استشهاد المواطن سعد عبد ربه أحمد العطار، البالغ من العمر 25 عاماً، وإصابة ثلاثة مواطنين آخرين. كما أفادت وكالة وفا باستشهاده، وذكرت اسمه بصيغة سعدي العطار.",
                "23–24 ديسمبر — استمرار الاعتداءات العسكرية: وثقت تقارير إخبارية فلسطينية إصابة مواطن آخر جراء إطلاق القوات الإسرائيلية النار في مشروع بيت لاهيا.",
                "استمرار القيود على المساعدات الإنسانية: وثق التقرير الأسبوعي الصادر عن مركز الاتصال الحكومي الفلسطيني في 22 ديسمبر استمرار الغارات الجوية والقصف المدفعي وإطلاق النار في مختلف أنحاء قطاع غزة، إلى جانب القيود المفروضة على المساعدات الإنسانية وتعطيل الخدمات الأساسية.",
                "حالة الطوارئ الصحية: حذرت تقارير نُشرت في 24 ديسمبر من احتمال توقف مستشفى الرنتيسي للأطفال عن العمل خلال 24 ساعة بسبب نقص المستلزمات الأساسية واحتمال توقف مولدات الكهرباء.",
                "ويهدد استمرار تدهور الخدمات الصحية قدرة العائلات في شمال قطاع غزة على الوصول إلى العلاج الطبي. ويمثل ذلك تطوراً صحياً إقليمياً، وليس حادثة وقعت داخل بيت لاهيا نفسها.",
                "الأوضاع الإنسانية والشتوية: تواجه العائلات النازحة مخاوف مستمرة بشأن توفير المأوى الملائم والصرف الصحي ومياه الشرب النظيفة والأمن الغذائي والحماية من البرد.",
                "وأشار التقييم الشتوي الصادر عن اليونيسف في 21 ديسمبر إلى وقوع أضرار واسعة في مآوي النازحين في قطاع غزة، واستمرار المخاطر التي تواجه الأطفال، بمن فيهم الأطفال ذوو الإعاقة.",
                "ويزيد استمرار الاعتداءات العسكرية وتضرر البنية التحتية والقيود المفروضة على المساعدات الإنسانية من هشاشة أوضاع سكان بيت لاهيا.",
                "ولم تحدد التقارير المتاحة حصيلة شاملة للضحايا في بيت لاهيا تحديداً، أو أعداداً محدثة للنازحين، أو تقييماً محلياً مباشراً لأضرار العواصف الشتوية، أو أعداد المستفيدين من توزيعات المساعدات الإنسانية الجديدة.",
                "في ذكرى الشهداء",
                "الشهيد سعد عبد ربه أحمد العطار",
                "25 عاماً. 19 ديسمبر 2026.",
                "أفادت التقارير باستشهاده جراء قصف مدفعي إسرائيلي غرب بيت لاهيا. وحدد المركز الفلسطيني لحقوق الإنسان اسمه الكامل، وأفاد بإصابة ثلاثة مواطنين آخرين.",
                "كما ورد اسمه في تقارير وكالة وفا بصيغة سعدي العطار، ويشير الاسمان إلى الشهيد نفسه.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "WAFA — civilian injuries in Gaza",
                    labelAr: "وفا — إصابات مدنيين في غزة",
                    url: null,
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "Anadolu Agency — Beit Lahia civilian injury",
                    labelAr: "وكالة الأناضول — إصابة مدني في بيت لاهيا",
                    url: null,
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "WAFA English — fatal artillery shelling",
                    labelAr: "وفا بالإنجليزية — قصف مدفعي أسفر عن استشهاد مواطن",
                    url: null,
                    publicationDate: "2026-12-19"
                },
                {
                    labelEn: "WAFA Arabic — death of al-Attar",
                    labelAr: "وفا بالعربية — استشهاد العطار",
                    url: null,
                    publicationDate: "2026-12-19"
                },
                {
                    labelEn: "Qatar News Agency — northern Gaza shelling",
                    labelAr: "وكالة الأنباء القطرية — قصف شمال غزة",
                    url: null,
                    publicationDate: "2026-12-19"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights — military attacks",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — اعتداءات عسكرية",
                    url: "https://pchrgaza.org/israel-kills-11-palestinians-including-3-women-and-3-children-in-gaza-and-intensifies-demolitions-in-the-yellow-zone/",
                    publicationDate: "2026-12-20"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights — Arabic investigation and full names",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — التحقيق بالعربية والأسماء الكاملة",
                    url: null,
                    publicationDate: "2026-12-20"
                },
                {
                    labelEn: "Palestine Now — named martyrs",
                    labelAr: "فلسطين الآن — أسماء الشهداء",
                    url: null,
                    publicationDate: "2026-12-20"
                },
                {
                    labelEn: "WAFA — Palestinian Government weekly situation report",
                    labelAr: "وفا — تقرير الحكومة الفلسطينية الأسبوعي عن الأوضاع",
                    url: "https://english.wafa.ps/Pages/Details/178050",
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "Gaza News Live — Beit Lahia injury",
                    labelAr: "غزة نيوز لايف — إصابة في بيت لاهيا",
                    url: null,
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "JINHA — continuing attacks and healthcare emergency",
                    labelAr: "وكالة أنباء المرأة JINHA — استمرار الاعتداءات والطوارئ الصحية",
                    url: null,
                    publicationDate: "2026-12-24"
                },
                {
                    labelEn: "UNICEF — Winter Situation Update",
                    labelAr: "اليونيسف — مستجدات الأوضاع الشتوية",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "UN OCHA — Humanitarian Situation Report",
                    labelAr: "أوتشا — تقرير الوضع الإنساني",
                    url: "https://www.ochaopt.org/content/humanitarian-situation-report-17-december-2026",
                    publicationDate: "2026-12-17"
                },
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
            date: "2026-12-24",
            dateLabelEn: "December 24, 2026",
            dateLabelAr: "24 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "December 18–22 — Continuing military operations: Daily monitoring reports attributed to the Palestinian Negotiations Affairs Department documented continuing Israeli military operations affecting Beit Hanoun and neighboring Beit Lahia despite the ceasefire agreement.",
                "Crossing closure and movement restrictions: The Beit Hanoun/Erez crossing reportedly remained closed on multiple documented days during the reporting period.",
                "Continuing military restrictions raise concerns about civilian movement, humanitarian access and the ability of displaced residents to return to their community.",
                "December 22 — Death of a displaced resident: WAFA reportedly confirmed the death of Mohammad Hassan Abu Odeh, a young Palestinian displaced from Beit Hanoun. He succumbed to injuries sustained approximately one week earlier during an Israeli attack near Palestine Stadium in Gaza City.",
                "His death is recorded in remembrance of Beit Hanoun's displaced residents, while the location of the original attack remains attributed to Gaza City.",
                "Regional military escalation and residential destruction: The Palestinian Centre for Human Rights documented continuing airstrikes, artillery shelling, gunfire and residential demolition operations across Gaza in its December 20 investigation.",
                "The investigation covers December 15–19, partially overlapping the current reporting period.",
                "WAFA's December 22 assessment also reported continuing destruction of homes, property and essential infrastructure.",
                "Humanitarian and winter conditions: Displaced Palestinian families continue to face inadequate shelter, deteriorating living conditions and shortages of essential services.",
                "Continuing military restrictions and the destruction of residential infrastructure compound concerns about safe accommodation, healthcare, sanitation and protection from winter weather.",
                "UNICEF's December 21 assessment identified extensive shelter damage and flooding risks across Gaza. These regional humanitarian findings remain relevant to displaced Beit Hanoun residents but do not establish the extent of storm damage inside Beit Hanoun itself.",
                "Limited community-specific reporting does not establish an absence of casualties or destruction.",
                "Remembering the Martyrs",
                "Mohammad Hassan Abu Odeh — محمد حسن أبو عودة",
                "December 22, 2026.",
                "A young Palestinian displaced from Beit Hanoun who reportedly died from injuries sustained approximately one week earlier during an Israeli attack near Palestine Stadium in Gaza City.",
                "His age was not specified in the available reporting.",
            ].join("\n\n"),
            textAr: [
                "18–22 ديسمبر — استمرار العمليات العسكرية: وثقت التقارير اليومية المنسوبة إلى دائرة شؤون المفاوضات الفلسطينية استمرار العمليات العسكرية الإسرائيلية التي تؤثر على بيت حانون وبلدة بيت لاهيا المجاورة، رغم اتفاق وقف إطلاق النار.",
                "إغلاق المعبر والقيود على الحركة: أفادت التقارير باستمرار إغلاق معبر بيت حانون «إيريز» خلال عدة أيام موثقة من فترة التقرير.",
                "وتثير القيود العسكرية المستمرة مخاوف بشأن حركة المدنيين والوصول الإنساني وقدرة السكان النازحين على العودة إلى بلدتهم.",
                "22 ديسمبر — استشهاد مواطن نازح: أفادت تقارير منسوبة إلى وكالة وفا باستشهاد الشاب الفلسطيني محمد حسن أبو عودة، وهو من نازحي بيت حانون، متأثراً بجروح أصيب بها قبل نحو أسبوع إثر استهداف إسرائيلي بالقرب من ملعب فلسطين في مدينة غزة.",
                "ويُوثق استشهاده ضمن ذكرى شهداء بيت حانون من النازحين، مع الإشارة إلى أن موقع الاستهداف الأصلي كان في مدينة غزة.",
                "التصعيد العسكري الإقليمي وتدمير المساكن: وثق المركز الفلسطيني لحقوق الإنسان في تحقيقه الصادر في 20 ديسمبر استمرار الغارات الجوية والقصف المدفعي وإطلاق النار وعمليات هدم ونسف المباني السكنية في قطاع غزة.",
                "ويغطي التحقيق الفترة من 15 إلى 19 ديسمبر، والتي تتداخل جزئياً مع فترة التقرير الحالية.",
                "كما أفادت وكالة وفا في تقريرها الصادر في 22 ديسمبر باستمرار تدمير المنازل والممتلكات والبنية التحتية الأساسية.",
                "الأوضاع الإنسانية والشتوية: لا تزال العائلات الفلسطينية النازحة تواجه نقصاً في المآوي الملائمة وتدهوراً في الظروف المعيشية ونقصاً في الخدمات الأساسية.",
                "وتزيد القيود العسكرية المستمرة وتدمير البنية التحتية السكنية من المخاوف بشأن توفير المأوى الآمن والرعاية الصحية والصرف الصحي والحماية من الظروف الجوية الشتوية.",
                "وأشار تقييم اليونيسف الصادر في 21 ديسمبر إلى وقوع أضرار واسعة في المآوي واستمرار مخاطر الفيضانات في قطاع غزة. وتظل هذه النتائج الإنسانية الإقليمية ذات صلة بسكان بيت حانون النازحين، لكنها لا تحدد حجم الأضرار الناجمة عن العواصف داخل بيت حانون نفسها.",
                "ولا يعني نقص التقارير المحلية عدم وقوع ضحايا أو أضرار.",
                "في ذكرى الشهداء",
                "الشهيد محمد حسن أبو عودة",
                "22 ديسمبر 2026.",
                "شاب فلسطيني من نازحي بيت حانون، أفادت التقارير باستشهاده متأثراً بجروح أصيب بها قبل نحو أسبوع إثر استهداف إسرائيلي بالقرب من ملعب فلسطين في مدينة غزة.",
                "ولم تحدد التقارير المتاحة عمره.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Negotiations Affairs Department — monitoring report covering December 18",
                    labelAr: "دائرة شؤون المفاوضات الفلسطينية — تقرير الرصد ليوم 18 ديسمبر",
                    url: null,
                    publicationDate: "2026-12-19"
                },
                {
                    labelEn: "Palestinian Negotiations Affairs Department — monitoring report covering December 19",
                    labelAr: "دائرة شؤون المفاوضات الفلسطينية — تقرير الرصد ليوم 19 ديسمبر",
                    url: null,
                    publicationDate: "2026-12-20"
                },
                {
                    labelEn: "Palestinian Negotiations Affairs Department — monitoring report covering December 20",
                    labelAr: "دائرة شؤون المفاوضات الفلسطينية — تقرير الرصد ليوم 20 ديسمبر",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "Palestinian Negotiations Affairs Department — monitoring report covering December 22",
                    labelAr: "دائرة شؤون المفاوضات الفلسطينية — تقرير الرصد ليوم 22 ديسمبر",
                    url: null,
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights — military attacks and intensified residential demolitions",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — اعتداءات عسكرية وتكثيف هدم المنازل",
                    url: "https://pchrgaza.org/israel-kills-11-palestinians-including-3-women-and-3-children-in-gaza-and-intensifies-demolitions-in-the-yellow-zone/",
                    publicationDate: "2026-12-20"
                },
                {
                    labelEn: "WAFA English — death of Mohammad Hassan Abu Odeh",
                    labelAr: "وفا بالإنجليزية — استشهاد محمد حسن أبو عودة",
                    url: "https://english.wafa.ps/Pages/Details/178063",
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "WAFA Arabic — named martyrs and continuing infrastructure destruction",
                    labelAr: "وفا بالعربية — أسماء الشهداء واستمرار تدمير البنية التحتية",
                    url: null,
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "WAFA — Palestinian Government weekly situation report",
                    labelAr: "وفا — تقرير الحكومة الفلسطينية الأسبوعي عن الأوضاع",
                    url: "https://english.wafa.ps/Pages/Details/178050",
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "UNICEF — Winter Situation Update",
                    labelAr: "اليونيسف — مستجدات الأوضاع الشتوية",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "UN OCHA — Humanitarian Situation Report",
                    labelAr: "أوتشا — تقرير الوضع الإنساني",
                    url: "https://www.ochaopt.org/content/humanitarian-situation-report-17-december-2026",
                    publicationDate: "2026-12-17"
                },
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
            date: "2026-12-24",
            dateLabelEn: "December 24, 2026",
            dateLabelAr: "24 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "Continuing military escalation: Palestinian news reporting described further Israeli military attacks throughout Gaza City during the reporting period, affecting residential neighborhoods, civilian gatherings, healthcare personnel and humanitarian infrastructure.",
                "December 18 — Death from earlier injuries: Hamoudah Ahmed Abdel Rahman Tafesh, aged 25, reportedly died from injuries sustained during a December 11 Israeli attack near a water distribution station in central Gaza City.",
                "December 18 — Children killed in Shuja'iyya: Two Palestinian children were reportedly killed and several other Palestinians wounded during an Israeli strike in eastern Gaza City. Their names and additional incident details are included in the separate Shuja'iyya community report.",
                "December 21 — Attacks across residential neighborhoods: Palestinian news reporting documented fatalities and injuries in Zeitoun, Al-Rimal and Al-Tuffah.",
                "An attack on a United Nations building in Al-Tuffah reportedly killed three Palestinians:",
                "- Imran Yasser Subaih, aged 22.",
                "- Mohammad Tamer Doghmush, aged 5.",
                "- Salsabil Sami Doghmush, aged 25.",
                "Three additional fatalities were reported in Zeitoun. Their names and incident details are included in the separate Zeitoun community report.",
                "December 22 — Residential attacks and healthcare worker fatalities: Ayed Mansour Abed, aged 39, was reportedly killed in an Israeli attack on a residential apartment in the Al-Rimal neighborhood.",
                "Another attack on a vehicle along Al-Jalaa Street reportedly killed three Palestinians, including nurse Hiyam Ahmad Zamlut and Moamen Abu Mahadi. The identity of the third deceased individual was not established in the available reporting.",
                "Hiyam Ahmad Zamlut worked at Sheikh Radwan Health Centre and was reportedly returning home from work. Four healthcare colleagues were also wounded.",
                "Mohammad Hassan Abu Odeh, a Palestinian displaced from Beit Hanoun, reportedly died from injuries sustained approximately one week earlier during an Israeli attack near Palestine Stadium in Gaza City.",
                "December 23 — Loss of medical engineering personnel: The Palestinian Ministry of Health reportedly announced the death of engineer Atiya Salem Yassin Abu Awwad, aged 59, who was killed in central Gaza while travelling to perform his duties at Al-Shifa Medical Complex.",
                "The ministry identified him as its second staff member killed within 24 hours, following the death of nurse Hiyam Ahmad Zamlut.",
                "Abu Awwad was reportedly displaced from Jabalia Refugee Camp. His death is also remembered in the Jabalia community report. The location of the fatal attack remains attributed to Al-Zawayda in central Gaza.",
                "December 24 — Continuing attacks and residential destruction: Palestinian and international news reporting described further Israeli military attacks, including six reported injuries near Gaza City's port and continuing destruction of residential buildings in eastern Gaza City.",
                "Healthcare emergency: Both main electrical generators at Al-Rantisi Children's Hospital reportedly failed amid shortages of essential maintenance supplies.",
                "UNICEF's December 21 assessment reportedly warned of imminent fuel shortages affecting Al-Shifa, Al-Rantisi, Nasser and Al-Aqsa hospitals. Twenty of the Ministry of Health's 47 generators were reportedly overdue for maintenance.",
                "These shortages threaten neonatal care, intensive care and emergency medical services.",
                "Winter humanitarian conditions: UNICEF's December 21 assessment reportedly identified shelter damage affecting approximately 48,000 households across 510 displacement sites in Gaza.",
                "Ten children reportedly died from winter-related incidents since November. Approximately 10,000 children were estimated to have sustained life-altering injuries since October 2023.",
                "Children with disabilities face additional barriers to healthcare, mobility equipment, rehabilitation services and safe accommodation.",
                "Humanitarian pumping operations reportedly reduced water levels at the Sheikh Radwan stormwater basin, providing some relief from flooding risks. Significant sanitation and flooding concerns remain.",
                "The humanitarian statistics above cover Gaza as a whole and must not be presented as Gaza City-specific totals.",
                "Continuing military attacks, damaged residential infrastructure, healthcare shortages and inadequate winter shelter threaten the safety, health and dignity of Gaza City's residents.",
                "A comprehensive city-specific weekly casualty count and updated local humanitarian aid distribution totals remain unavailable.",
                "Remembering the Martyrs",
                "Hamoudah Ahmed Abdel Rahman Tafesh — حمودة أحمد عبد الرحمن طفش",
                "Age 25. December 18, 2026. Reportedly died from injuries sustained during a December 11 attack near a water distribution station.",
                "Imran Yasser Subaih — عمران ياسر صبيح",
                "Age 22. December 21, 2026. Reportedly killed in the attack on a UN building in Al-Tuffah.",
                "Mohammad Tamer Doghmush — محمد تامر دغمش",
                "Age 5. December 21, 2026. Reportedly killed in the same attack in Al-Tuffah.",
                "Salsabil Sami Doghmush — سلسبيل سامي دغمش",
                "Age 25. December 21, 2026. Reportedly killed in the same attack in Al-Tuffah.",
                "Ayed Mansour Abed — عائد منصور عابد",
                "Age 39. December 22, 2026. Reportedly killed in an attack on a residential apartment in Al-Rimal.",
                "Nurse Hiyam Ahmad Zamlut — الممرضة هيام أحمد زملط",
                "December 22, 2026. Healthcare worker at Sheikh Radwan Health Centre, reportedly killed while returning home from work.",
                "Moamen Abu Mahadi — مؤمن أبو مهادي",
                "December 22, 2026. Reportedly killed in the same attack as nurse Hiyam Ahmad Zamlut.",
                "Mohammad Hassan Abu Odeh — محمد حسن أبو عودة",
                "December 22, 2026. Displaced from Beit Hanoun. Reportedly died from previously sustained injuries in Gaza City.",
                "Engineer Atiya Salem Yassin Abu Awwad — المهندس عطية سالم ياسين أبو عواد",
                "Age 59. December 23, 2026. Medical engineering personnel associated with Al-Shifa Medical Complex. Reportedly killed in Al-Zawayda while travelling to work.",
                "The memorial list includes individuals connected to Gaza City through residence, the location of their injuries or their humanitarian and medical service. It is not a city-specific casualty total.",
            ].join("\n\n"),
            textAr: [
                "استمرار التصعيد العسكري: أفادت تقارير إخبارية فلسطينية باستمرار الاعتداءات العسكرية الإسرائيلية في مدينة غزة خلال فترة التقرير، والتي طالت الأحياء السكنية والتجمعات المدنية والعاملين في القطاع الصحي والبنية التحتية الإنسانية.",
                "18 ديسمبر — استشهاد متأثراً بجروح سابقة: أفادت التقارير باستشهاد المواطن حمودة أحمد عبد الرحمن طفش، البالغ من العمر 25 عاماً، متأثراً بجروح أصيب بها خلال استهداف إسرائيلي في 11 ديسمبر بالقرب من محطة لتوزيع المياه وسط مدينة غزة.",
                "18 ديسمبر — استشهاد طفلين في الشجاعية: أفادت التقارير باستشهاد طفلين فلسطينيين وإصابة عدد من المواطنين جراء استهداف إسرائيلي شرق مدينة غزة. وترد أسماء الطفلين والتفاصيل الإضافية للحادثة في التقرير الخاص بحي الشجاعية.",
                "21 ديسمبر — اعتداءات على الأحياء السكنية: وثقت التقارير الإخبارية الفلسطينية وقوع شهداء ومصابين في أحياء الزيتون والرمال والتفاح.",
                "وأفادت التقارير بأن استهداف مبنى تابع للأمم المتحدة في حي التفاح أدى إلى استشهاد ثلاثة فلسطينيين:",
                "- عمران ياسر صبيح، 22 عاماً.",
                "- محمد تامر دغمش، 5 أعوام.",
                "- سلسبيل سامي دغمش، 25 عاماً.",
                "كما أفادت التقارير باستشهاد ثلاثة فلسطينيين آخرين في حي الزيتون، وترد أسماؤهم وتفاصيل الحادثة في التقرير الخاص بالحي.",
                "22 ديسمبر — استهداف المساكن واستشهاد عاملة في القطاع الصحي: أفادت التقارير باستشهاد المواطن عائد منصور عابد، البالغ من العمر 39 عاماً، جراء استهداف إسرائيلي لشقة سكنية في حي الرمال.",
                "كما أفادت التقارير بأن استهداف مركبة في شارع الجلاء أدى إلى استشهاد ثلاثة فلسطينيين، بينهم الممرضة هيام أحمد زملط والمواطن مؤمن أبو مهادي. ولم تحدد التقارير المتاحة هوية الشهيد الثالث.",
                "وكانت الممرضة هيام أحمد زملط تعمل في مركز الشيخ رضوان الصحي، وأفادت التقارير باستشهادها أثناء عودتها إلى منزلها بعد العمل، وإصابة أربعة من زملائها في الطواقم الصحية.",
                "كما استشهد الشاب محمد حسن أبو عودة، وهو من نازحي بيت حانون، متأثراً بجروح أصيب بها قبل نحو أسبوع إثر استهداف إسرائيلي بالقرب من ملعب فلسطين في مدينة غزة، وفقاً للتقارير.",
                "23 ديسمبر — استشهاد أحد الكوادر الهندسية الطبية: أفادت التقارير بأن وزارة الصحة الفلسطينية أعلنت استشهاد المهندس عطية سالم ياسين أبو عواد، البالغ من العمر 59 عاماً، والذي استشهد وسط قطاع غزة أثناء توجهه لأداء عمله في مجمع الشفاء الطبي.",
                "وأشارت الوزارة إلى أنه ثاني العاملين لديها الذين استشهدوا خلال 24 ساعة، بعد استشهاد الممرضة هيام أحمد زملط.",
                "وأفادت التقارير بأنه من النازحين من مخيم جباليا، ويُستذكر أيضاً في تقرير جباليا، مع الإشارة إلى أن موقع الاستهداف الذي أدى إلى استشهاده كان في بلدة الزوايدة وسط قطاع غزة.",
                "24 ديسمبر — استمرار الاعتداءات وتدمير المساكن: أفادت تقارير إخبارية فلسطينية ودولية باستمرار الاعتداءات العسكرية الإسرائيلية، بما في ذلك إصابة ستة فلسطينيين بالقرب من ميناء غزة واستمرار عمليات تدمير المباني السكنية شرق المدينة.",
                "حالة الطوارئ الصحية: أفادت التقارير بتوقف المولدين الكهربائيين الرئيسيين في مستشفى الرنتيسي للأطفال في ظل نقص مستلزمات الصيانة الأساسية.",
                "وأشارت التقارير المتعلقة بتقييم اليونيسف الصادر في 21 ديسمبر إلى تحذيرات من نقص وشيك في الوقود في مستشفيات الشفاء والرنتيسي وناصر والأقصى، وإلى تأخر صيانة 20 مولداً من أصل 47 مولداً تابعاً لوزارة الصحة.",
                "ويهدد هذا النقص خدمات رعاية حديثي الولادة والعناية المركزة والطوارئ الطبية.",
                "الأوضاع الإنسانية والشتوية: أشارت التقارير المتعلقة بتقييم اليونيسف الصادر في 21 ديسمبر إلى تضرر مآوي نحو 48,000 أسرة في 510 مواقع للنزوح في قطاع غزة.",
                "كما أفادت التقارير بوفاة عشرة أطفال جراء حوادث مرتبطة بالظروف الشتوية منذ نوفمبر، وبأن نحو 10,000 طفل تعرضوا لإصابات غيرت مجرى حياتهم منذ أكتوبر 2023.",
                "ويواجه الأطفال ذوو الإعاقة صعوبات إضافية في الوصول إلى الرعاية الصحية وأجهزة المساعدة على الحركة وخدمات إعادة التأهيل والمأوى الآمن.",
                "وأفادت التقارير بأن عمليات ضخ المياه ساهمت في خفض مستوى المياه في بركة الشيخ رضوان لتجميع مياه الأمطار، مما خفف بعض مخاطر الفيضانات، فيما لا تزال المخاوف المتعلقة بالصرف الصحي والفيضانات قائمة.",
                "وتشمل الإحصاءات الإنسانية المذكورة قطاع غزة بأكمله، ولا تمثل حصيلة خاصة بمدينة غزة.",
                "ويهدد استمرار الاعتداءات العسكرية وتضرر البنية التحتية السكنية ونقص الخدمات الصحية وعدم كفاية المآوي الشتوية سلامة سكان مدينة غزة وصحتهم وكرامتهم.",
                "ولا تزال الحصيلة الأسبوعية الشاملة للضحايا في مدينة غزة تحديداً والأرقام المحدثة لتوزيع المساعدات الإنسانية المحلية غير متوفرة.",
                "في ذكرى الشهداء",
                "الشهيد حمودة أحمد عبد الرحمن طفش",
                "25 عاماً. 18 ديسمبر 2026. أفادت التقارير باستشهاده متأثراً بجروح أصيب بها خلال استهداف بالقرب من محطة لتوزيع المياه في 11 ديسمبر.",
                "الشهيد عمران ياسر صبيح",
                "22 عاماً. 21 ديسمبر 2026. أفادت التقارير باستشهاده جراء استهداف مبنى تابع للأمم المتحدة في حي التفاح.",
                "الشهيد الطفل محمد تامر دغمش",
                "5 أعوام. 21 ديسمبر 2026. أفادت التقارير باستشهاده في الاستهداف نفسه بحي التفاح.",
                "الشهيدة سلسبيل سامي دغمش",
                "25 عاماً. 21 ديسمبر 2026. أفادت التقارير باستشهادها في الاستهداف نفسه بحي التفاح.",
                "الشهيد عائد منصور عابد",
                "39 عاماً. 22 ديسمبر 2026. أفادت التقارير باستشهاده جراء استهداف شقة سكنية في حي الرمال.",
                "الشهيدة الممرضة هيام أحمد زملط",
                "22 ديسمبر 2026. من العاملين في مركز الشيخ رضوان الصحي، وأفادت التقارير باستشهادها أثناء عودتها إلى منزلها بعد العمل.",
                "الشهيد مؤمن أبو مهادي",
                "22 ديسمبر 2026. أفادت التقارير باستشهاده في الاستهداف نفسه الذي أدى إلى استشهاد الممرضة هيام أحمد زملط.",
                "الشهيد محمد حسن أبو عودة",
                "22 ديسمبر 2026. من نازحي بيت حانون، وأفادت التقارير باستشهاده متأثراً بجروح سابقة أصيب بها في مدينة غزة.",
                "الشهيد المهندس عطية سالم ياسين أبو عواد",
                "59 عاماً. 23 ديسمبر 2026. من الكوادر الهندسية الطبية المرتبطة بمجمع الشفاء الطبي، وأفادت التقارير باستشهاده في الزوايدة أثناء توجهه إلى عمله.",
                "وتشمل قائمة الشهداء أشخاصاً تربطهم بمدينة غزة صلات تتعلق بالإقامة أو مكان الإصابة أو العمل الإنساني والطبي، ولا تمثل حصيلة خاصة بضحايا المدينة.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Centre for Human Rights — field investigation and named fatalities.",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — تحقيق ميداني وأسماء الشهداء",
                    url: null,
                    publicationDate: "2026-12-20"
                },
                {
                    labelEn: "WAFA — Gaza City fatalities and injuries.",
                    labelAr: "وفا — شهداء وجرحى في مدينة غزة",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "WAFA Arabic — names of the three Palestinians killed in Al-Tuffah.",
                    labelAr: "وفا بالعربية — أسماء الشهداء الثلاثة في التفاح",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "UNICEF — Winter Situation Update and Humanitarian Response.",
                    labelAr: "اليونيسف — مستجدات الأوضاع الشتوية والاستجابة الإنسانية",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "Palestinian Government Communications Center — weekly situation report.",
                    labelAr: "مركز الاتصال الحكومي الفلسطيني — التقرير الأسبوعي عن الأوضاع",
                    url: null,
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "WAFA — named martyrs and residential attacks.",
                    labelAr: "وفا — أسماء الشهداء والاعتداءات على المنازل",
                    url: null,
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "Palestine Now — nurse Hiyam Ahmad Zamlut.",
                    labelAr: "فلسطين الآن — الممرضة هيام أحمد زملط",
                    url: null,
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "Palestinian Ministry of Health — death of engineer Abu Awwad.",
                    labelAr: "وزارة الصحة الفلسطينية — استشهاد المهندس أبو عواد",
                    url: null,
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "WAFA — injuries near Gaza City port.",
                    labelAr: "وفا — إصابات قرب ميناء مدينة غزة",
                    url: null,
                    publicationDate: "2026-12-24"
                },
                {
                    labelEn: "Al Jazeera — military attacks and hospital generator failures.",
                    labelAr: "الجزيرة — الاعتداءات العسكرية وتعطل مولدات المستشفيات",
                    url: null,
                    publicationDate: "2026-12-24"
                },
                {
                    labelEn: "Anadolu Agency — civilian injuries and residential destruction.",
                    labelAr: "وكالة الأناضول — إصابات مدنية وتدمير المنازل",
                    url: null,
                    publicationDate: "2026-12-24"
                },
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
            date: "2026-12-24",
            dateLabelEn: "December 24, 2026",
            dateLabelAr: "24 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "December 18 — Two children killed: Palestinian medical sources, WAFA and the Palestinian Centre for Human Rights reportedly documented an Israeli strike in Shuja'iyya, eastern Gaza City, that killed two Palestinian boys and wounded several others, including people with serious injuries.",
                "The children were identified as Siraj Mahmoud Jamal Abu Beid and Ziad Khaled Masoud Jendiyah, aged 13.",
                "The Palestinian Centre for Human Rights identified Siraj as 14 years old. WAFA reportedly identified him as Siraj Hamada Abu Beid, aged 15. These reports appear to describe the same child.",
                "The Israeli military claimed that those targeted had crossed the Yellow Line and posed a threat. Palestinian medical sources and human rights investigators identified the deceased as children. The military's allegation was not independently established in the available reporting.",
                "Continuing residential destruction: Palestinian Information Center reporting on December 18 described further demolition operations in eastern Gaza City.",
                "A December 20 investigation by the Palestinian Centre for Human Rights also reportedly documented extensive destruction of residential buildings in Shuja'iyya, Al-Tuffah and Zeitoun between December 14 and 17.",
                "These earlier operations predate the current reporting period and provide context for continuing residential destruction.",
                "Displacement and civilian protection: Continuing military operations and the destruction of residential infrastructure raise serious concerns regarding the safety of displaced families, access to residential areas and the ability of residents to return to their homes.",
                "Winter humanitarian conditions: Families displaced from damaged neighborhoods remain vulnerable to cold weather, inadequate shelter, flooding, sanitation problems and shortages of essential supplies.",
                "These are continuing regional humanitarian concerns rather than newly established Shuja'iyya-specific measurements.",
                "The reported deaths of Siraj and Ziad underscore the continuing risks faced by Palestinian children despite the ceasefire agreement.",
                "Remembering the Martyrs",
                "Siraj Mahmoud Jamal Abu Beid — سراج محمود جمال أبو بيض",
                "Age 14–15. December 18, 2026.",
                "Reportedly killed in an Israeli strike in Shuja'iyya.",
                "WAFA also identified him as Siraj Hamada Abu Beid (سراج حمادة أبو بيض). Preserve the discrepancy in his reported name and age without treating these as separate fatalities.",
                "Ziad Khaled Masoud Jendiyah — زياد خالد مسعود جندية",
                "Age 13. December 18, 2026.",
                "Reportedly killed in the same attack in Shuja'iyya.",
            ].join("\n\n"),
            textAr: [
                "18 ديسمبر — استشهاد طفلين: أفادت التقارير بأن مصادر طبية فلسطينية ووكالة وفا والمركز الفلسطيني لحقوق الإنسان وثقت استهدافاً إسرائيلياً في حي الشجاعية شرق مدينة غزة، أدى إلى استشهاد طفلين فلسطينيين وإصابة عدد من المواطنين، بعضهم بجروح خطيرة.",
                "وتم التعرف على الطفلين وهما سراج محمود جمال أبو بيض وزياد خالد مسعود جندية، البالغ من العمر 13 عاماً.",
                "وحدد المركز الفلسطيني لحقوق الإنسان عمر الطفل سراج بـ14 عاماً، فيما أفادت التقارير بأن وكالة وفا ذكرت اسمه بصيغة سراج حمادة أبو بيض، وحددت عمره بـ15 عاماً. ويبدو أن التقارير تشير إلى الطفل نفسه.",
                "وادعى الجيش الإسرائيلي أن المستهدفين تجاوزوا الخط الأصفر وشكلوا تهديداً، فيما حددت المصادر الطبية الفلسطينية والمحققون الحقوقيون هوية الشهيدين باعتبارهما طفلين. ولم تثبت التقارير المتاحة صحة الادعاء العسكري بصورة مستقلة.",
                "استمرار تدمير المساكن: أفادت تقارير المركز الفلسطيني للإعلام في 18 ديسمبر بوقوع عمليات نسف إضافية للمباني شرق مدينة غزة.",
                "كما أفادت التقارير بأن تحقيقاً صادراً عن المركز الفلسطيني لحقوق الإنسان في 20 ديسمبر وثق عمليات تدمير واسعة للمباني السكنية في أحياء الشجاعية والتفاح والزيتون خلال الفترة من 14 إلى 17 ديسمبر.",
                "وتسبق هذه العمليات فترة التقرير الحالية، وتوفر سياقاً لفهم استمرار تدمير الأحياء السكنية.",
                "النزوح وحماية المدنيين: تثير العمليات العسكرية المستمرة وتدمير البنية التحتية السكنية مخاوف جدية بشأن سلامة العائلات النازحة والوصول إلى المناطق السكنية وقدرة السكان على العودة إلى منازلهم.",
                "الأوضاع الإنسانية والشتوية: لا تزال العائلات النازحة من الأحياء المتضررة عرضة للبرد ونقص المآوي الملائمة والفيضانات ومشكلات الصرف الصحي ونقص المستلزمات الأساسية.",
                "وتمثل هذه الظروف مخاوف إنسانية إقليمية مستمرة، وليست قياسات محلية جديدة خاصة بحي الشجاعية.",
                "ويؤكد استشهاد الطفلين سراج وزياد، وفقاً للتقارير، استمرار المخاطر التي يواجهها الأطفال الفلسطينيون رغم اتفاق وقف إطلاق النار.",
                "في ذكرى الشهداء",
                "الشهيد الطفل سراج محمود جمال أبو بيض",
                "14–15 عاماً. 18 ديسمبر 2026.",
                "أفادت التقارير باستشهاده جراء استهداف إسرائيلي في حي الشجاعية.",
                "كما ورد اسمه في تقارير وكالة وفا بصيغة سراج حمادة أبو بيض، مع وجود اختلاف في العمر المبلغ عنه. وتشير التقارير إلى الطفل نفسه.",
                "الشهيد الطفل زياد خالد مسعود جندية",
                "13 عاماً. 18 ديسمبر 2026.",
                "أفادت التقارير باستشهاده في الاستهداف نفسه بحي الشجاعية.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "WAFA Arabic — names of the two children.",
                    labelAr: "وفا بالعربية — اسما الطفلين",
                    url: null,
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "WAFA English — two children killed.",
                    labelAr: "وفا بالإنجليزية — استشهاد طفلين",
                    url: null,
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "Anadolu Agency — fatal attack and injuries.",
                    labelAr: "وكالة الأناضول — هجوم أسفر عن شهداء وجرحى",
                    url: null,
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "Palestinian Information Center — fatalities and demolitions.",
                    labelAr: "المركز الفلسطيني للإعلام — شهداء وعمليات هدم",
                    url: null,
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "Arabi21 — children's deaths.",
                    labelAr: "عربي21 — استشهاد الطفلين",
                    url: null,
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "Times of Israel — Israeli military statement.",
                    labelAr: "تايمز أوف إسرائيل — بيان الجيش الإسرائيلي",
                    url: null,
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights English — field investigation.",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان بالإنجليزية — تحقيق ميداني",
                    url: null,
                    publicationDate: "2026-12-20"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights Arabic — full names and residential destruction.",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان بالعربية — الأسماء الكاملة وتدمير المنازل",
                    url: null,
                    publicationDate: "2026-12-20"
                },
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
            date: "2026-12-24",
            dateLabelEn: "December 24, 2026",
            dateLabelAr: "24 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "December 21 — Fatal military attack: Palestinian medical sources and multiple news organizations reportedly documented an Israeli strike near Al-Shafi'i Mosque in the Zeitoun neighborhood that killed three Palestinians and wounded several others.",
                "The deceased were identified as Muayyad Abdul Muti al-Haddad, aged 23; Wissam Bassam Khudair, aged 35; and Husni Said al-Ajal, aged 30.",
                "At least one injured Palestinian was reportedly transferred to Al-Shifa Medical Complex in critical condition.",
                "The Israeli military stated that it had targeted an alleged militant in the area. The available reporting did not independently establish that allegation.",
                "December 21 — Agricultural land targeted: WAFA reportedly documented an Israeli airstrike on a site situated on agricultural land in southern Gaza City following a warning that the area would be targeted.",
                "The extent of agricultural damage, crop losses, damage to agricultural infrastructure and any resulting casualties remain unknown.",
                "December 22 — Residential destruction: An Israeli strike reportedly destroyed a residential building belonging to the Hassan family in Zeitoun, causing extensive damage to neighboring properties.",
                "WAFA reported the destruction, which was also reportedly documented photographically by Anadolu Agency and APA Images.",
                "Displacement and civilian protection: Continuing attacks on residential areas compound concerns about safe accommodation, civilian movement and the ability of displaced families to return to their homes.",
                "Humanitarian and winter conditions: Families affected by residential destruction face heightened vulnerability to inadequate shelter, cold weather, sanitation problems and shortages of essential supplies.",
                "These remain regional humanitarian concerns. Updated neighborhood-specific winter assessments were not established.",
                "Remembering the Martyrs",
                "Muayyad Abdul Muti al-Haddad — مؤيد عبد المعطي الحداد",
                "Age 23. December 21, 2026.",
                "Wissam Bassam Khudair — وسام بسام خضير",
                "Age 35. December 21, 2026.",
                "Husni Said al-Ajal — حسني سعيد العجل",
                "Age 30. December 21, 2026.",
                "All three were reportedly killed in the same Israeli strike near Al-Shafi'i Mosque in Zeitoun.",
            ].join("\n\n"),
            textAr: [
                "21 ديسمبر — اعتداء عسكري أسفر عن استشهاد ثلاثة مواطنين: أفادت مصادر طبية فلسطينية وعدة وسائل إعلام باستشهاد ثلاثة فلسطينيين وإصابة عدد آخر جراء استهداف إسرائيلي بالقرب من مسجد الشافعي في حي الزيتون جنوب شرقي مدينة غزة.",
                "وتم التعرف على الشهداء وهم مؤيد عبد المعطي الحداد، البالغ من العمر 23 عاماً، ووسام بسام خضير، البالغ من العمر 35 عاماً، وحسني سعيد العجل، البالغ من العمر 30 عاماً.",
                "وأفادت التقارير بنقل مصاب واحد على الأقل إلى مجمع الشفاء الطبي بحالة حرجة.",
                "وادعى الجيش الإسرائيلي أنه استهدف شخصاً وصفه بأنه مسلح في المنطقة، ولم تثبت التقارير المتاحة صحة هذا الادعاء بصورة مستقلة.",
                "21 ديسمبر — استهداف الأراضي الزراعية: أفادت تقارير منسوبة إلى وكالة وفا بشن غارة جوية إسرائيلية على موقع يقع ضمن أراضٍ زراعية جنوب مدينة غزة، بعد توجيه تحذير باستهداف المنطقة.",
                "ولا يزال حجم الأضرار الزراعية والخسائر في المحاصيل والبنية التحتية الزراعية وأي خسائر بشرية ناجمة عن القصف غير معروف.",
                "22 ديسمبر — تدمير المباني السكنية: أفادت التقارير بأن استهدافاً إسرائيلياً أدى إلى تدمير مبنى سكني يعود لعائلة حسن في حي الزيتون، وإلحاق أضرار واسعة بالمباني المجاورة.",
                "وأفادت وكالة وفا بوقوع التدمير، كما وردت تقارير عن توثيقه بالصور من قبل وكالة الأناضول ووكالة APA Images.",
                "النزوح وحماية المدنيين: يزيد استمرار الاعتداءات على المناطق السكنية من المخاوف بشأن توفير المأوى الآمن وحركة المدنيين وقدرة العائلات النازحة على العودة إلى منازلها.",
                "الأوضاع الإنسانية والشتوية: تواجه العائلات المتضررة من تدمير المساكن مخاطر متزايدة نتيجة نقص المآوي الملائمة والبرد ومشكلات الصرف الصحي ونقص المستلزمات الأساسية.",
                "وتمثل هذه الظروف مخاوف إنسانية إقليمية مستمرة، في ظل عدم توفر تقييمات شتوية محلية محدثة خاصة بحي الزيتون.",
                "في ذكرى الشهداء",
                "الشهيد مؤيد عبد المعطي الحداد",
                "23 عاماً. 21 ديسمبر 2026.",
                "الشهيد وسام بسام خضير",
                "35 عاماً. 21 ديسمبر 2026.",
                "الشهيد حسني سعيد العجل",
                "30 عاماً. 21 ديسمبر 2026.",
                "أفادت التقارير باستشهادهم جميعاً في الاستهداف الإسرائيلي نفسه بالقرب من مسجد الشافعي في حي الزيتون.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "WAFA — fatalities and injuries.",
                    labelAr: "وفا — شهداء وجرحى",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "Felesteen — Arabic names and ages of the martyrs.",
                    labelAr: "فلسطين — أسماء الشهداء بالعربية وأعمارهم",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "Akhbar Palestine — named martyrs.",
                    labelAr: "أخبار فلسطين — أسماء الشهداء",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "Qatar News Agency — fatal attack in Zeitoun.",
                    labelAr: "وكالة الأنباء القطرية — هجوم أسفر عن شهداء في الزيتون",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "Anadolu Agency — fatalities and hospital admissions.",
                    labelAr: "وكالة الأناضول — شهداء وحالات دخول المستشفى",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "Times of Israel — Israeli military statement.",
                    labelAr: "تايمز أوف إسرائيل — بيان الجيش الإسرائيلي",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "WAFA French — agricultural land targeted.",
                    labelAr: "وفا بالفرنسية — استهداف أراضٍ زراعية",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "WAFA — continuing attacks across Gaza.",
                    labelAr: "وفا — استمرار الاعتداءات في أنحاء غزة",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "Alaraby TV — Arabic field reporting.",
                    labelAr: "التلفزيون العربي — تغطية ميدانية بالعربية",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "Akhbar Palestine — additional names and family details.",
                    labelAr: "أخبار فلسطين — أسماء إضافية وتفاصيل عائلية",
                    url: null,
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "WAFA — Hassan family building destroyed.",
                    labelAr: "وفا — تدمير مبنى عائلة حسن",
                    url: null,
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "Anadolu Agency via Reuters Connect — photographic documentation.",
                    labelAr: "وكالة الأناضول عبر رويترز كونكت — توثيق بالصور",
                    url: null,
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "APA Images — residential destruction documentation.",
                    labelAr: "صور APA — توثيق تدمير المنازل",
                    url: null,
                    publicationDate: "2026-12-22"
                },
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
            date: "2026-12-24",
            dateLabelEn: "December 24, 2026",
            dateLabelAr: "24 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "December 18 — Military attack: Quds News Network reportedly documented an Israeli airstrike targeting Al-Shati Refugee Camp in western Gaza City.",
                "The available reporting did not establish casualty figures or the extent of residential damage.",
                "December 19 — Civil Defence emergency response: Palestinian Civil Defence teams reportedly extinguished a fire inside a residential apartment in Al-Shati Refugee Camp. No injuries were reported. The cause of the fire was not established.",
                "December 19 — Coastal military activity: Palestinian local reporting described Israeli naval gunfire along the northwestern Gaza City coastline.",
                "The available information did not establish casualties or damage inside Al-Shati resulting from this activity.",
                "December 21 — Attack on residential property: Palestinian local reporting described an Israeli strike on the Abu Salmiya family's home near the Shuhada al-Shati Mosque in northern Al-Shati Refugee Camp.",
                "Gaza News Live reported one Palestinian killed and three wounded. WAFA reported multiple injuries, including a serious injury, but did not confirm a fatality.",
                "Anadolu Agency reportedly documented injured Palestinians receiving treatment at Al-Shifa Hospital following the attack.",
                "The identity of the reported deceased Palestinian remains unconfirmed.",
                "Winter humanitarian emergency: Reporting published December 18 described widespread flooding and damage to displacement tents across Gaza.",
                "Strong winds, inadequate shelter and limited emergency response resources continue to threaten displaced families.",
                "These findings cover Gaza generally and do not establish the extent of coastal flooding or shelter damage specifically inside Al-Shati.",
                "Healthcare and essential services: The continuing deterioration of Gaza City's healthcare infrastructure, shortages of essential medical supplies and risks of electrical generator failure raise concerns about access to emergency medical treatment for Al-Shati residents.",
                "Continuing military attacks, coastal insecurity, damaged residential infrastructure and inadequate winter shelter compound the humanitarian challenges facing the refugee camp's residents.",
                "Remembering the Martyrs",
                "Local media reported one fatality on December 21, 2026, following the attack on the Abu Salmiya family home.",
                "The individual's name and death could not be independently confirmed through the other reported sources. WAFA confirmed injuries but did not confirm a fatality.",
                "Do not present this reported death as a confirmed fatality or assign an unverified name.",
            ].join("\n\n"),
            textAr: [
                "18 ديسمبر — اعتداء عسكري: أفادت تقارير منسوبة إلى شبكة قدس الإخبارية بشن غارة جوية إسرائيلية استهدفت مخيم الشاطئ للاجئين غرب مدينة غزة.",
                "ولم تحدد التقارير المتاحة حصيلة الضحايا أو حجم الأضرار التي لحقت بالمباني السكنية.",
                "19 ديسمبر — استجابة طارئة للدفاع المدني: أفادت التقارير بتمكن طواقم الدفاع المدني الفلسطيني من السيطرة على حريق اندلع داخل شقة سكنية في مخيم الشاطئ للاجئين، دون تسجيل إصابات. ولم يتم تحديد سبب الحريق.",
                "19 ديسمبر — نشاط عسكري قبالة الساحل: أفادت تقارير إعلامية فلسطينية محلية بإطلاق الزوارق الحربية الإسرائيلية النار باتجاه ساحل شمال غرب مدينة غزة.",
                "ولم تحدد المعلومات المتاحة وقوع إصابات أو أضرار داخل مخيم الشاطئ نتيجة هذا النشاط.",
                "21 ديسمبر — استهداف مبنى سكني: أفادت تقارير إعلامية فلسطينية محلية بوقوع استهداف إسرائيلي لمنزل عائلة أبو سلمية بالقرب من مسجد شهداء الشاطئ شمال مخيم الشاطئ للاجئين.",
                "وأفاد موقع غزة نيوز لايف باستشهاد مواطن وإصابة ثلاثة آخرين، فيما أفادت وكالة وفا بوقوع عدة إصابات، إحداها خطيرة، دون تأكيد وقوع شهيد.",
                "كما أفادت التقارير بأن وكالة الأناضول وثقت وصول مصابين فلسطينيين إلى مستشفى الشفاء لتلقي العلاج عقب الاستهداف.",
                "ولا تزال هوية المواطن الذي أفادت التقارير باستشهاده غير مؤكدة.",
                "حالة الطوارئ الإنسانية الشتوية: أفادت تقارير نُشرت في 18 ديسمبر بتعرض خيام النازحين في قطاع غزة لفيضانات وأضرار واسعة النطاق.",
                "ولا تزال الرياح القوية ونقص المآوي الملائمة ومحدودية موارد الاستجابة للطوارئ تهدد سلامة العائلات النازحة.",
                "وتشمل هذه النتائج قطاع غزة بصورة عامة، ولا تحدد حجم الفيضانات الساحلية أو الأضرار التي لحقت بالمآوي داخل مخيم الشاطئ تحديداً.",
                "الرعاية الصحية والخدمات الأساسية: يثير استمرار تدهور البنية التحتية الصحية في مدينة غزة ونقص المستلزمات الطبية الأساسية ومخاطر تعطل مولدات الكهرباء مخاوف بشأن قدرة سكان مخيم الشاطئ على الوصول إلى العلاج الطبي الطارئ.",
                "ويزيد استمرار الاعتداءات العسكرية وانعدام الأمن في المناطق الساحلية وتضرر البنية التحتية السكنية وعدم كفاية المآوي الشتوية من التحديات الإنسانية التي يواجهها سكان المخيم.",
                "في ذكرى الشهداء",
                "أفادت وسائل إعلام محلية باستشهاد مواطن في 21 ديسمبر 2026، عقب استهداف منزل عائلة أبو سلمية.",
                "ولم يتسن التأكد بصورة مستقلة من اسم المواطن أو استشهاده من خلال التقارير الأخرى. وأفادت وكالة وفا بوقوع إصابات دون تأكيد وقوع شهيد.",
                "ولا ينبغي إدراج هذه الحالة ضمن الحصيلة المؤكدة للشهداء أو نشر اسم غير موثق.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Quds News Network via WarHistory — reported airstrike on Al-Shati.",
                    labelAr: "شبكة قدس الإخبارية عبر WarHistory — تقارير عن غارة على الشاطئ",
                    url: null,
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "Asharq Al-Awsat — winter storms and flooded tents.",
                    labelAr: "الشرق الأوسط — العواصف الشتوية وغرق الخيام",
                    url: null,
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "Safa — Civil Defence residential fire response.",
                    labelAr: "صفا — استجابة الدفاع المدني لحريق في شقة سكنية",
                    url: null,
                    publicationDate: "2026-12-19"
                },
                {
                    labelEn: "Gaza News Live — daily incident reporting.",
                    labelAr: "غزة نيوز لايف — تغطية الأحداث اليومية",
                    url: null,
                    publicationDate: "2026-12-19"
                },
                {
                    labelEn: "Gaza News Live — Abu Salmiya family home attack.",
                    labelAr: "غزة نيوز لايف — الهجوم على منزل عائلة أبو سلمية",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "Quds News Network via WarHistory — reported fatality and injuries.",
                    labelAr: "شبكة قدس الإخبارية عبر WarHistory — تقارير عن شهيد وجرحى",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "WAFA Arabic — injuries in Al-Shati and fatalities across Gaza.",
                    labelAr: "وفا بالعربية — إصابات في الشاطئ وشهداء في أنحاء غزة",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "Anadolu Agency via Reuters Connect — hospital photographic documentation. Graphic-content warning.",
                    labelAr: "وكالة الأناضول عبر رويترز كونكت — توثيق بالصور في المستشفى. تحذير من محتوى صادم.",
                    url: null,
                    publicationDate: "2026-12-21"
                },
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
            date: "2026-12-24",
            dateLabelEn: "December 24, 2026",
            dateLabelAr: "24 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "December 19 — Fatal attack in Al-Baraka: Reporting attributed to WAFA described a fatal Israeli strike southwest of Deir al-Balah. Al-Aqsa Martyrs Hospital reportedly received the deceased Palestinian and several wounded individuals.",
                "December 20 — Continuing military attacks: Palestinian medical sources reportedly documented fatal shelling in the Abu Houli area.",
                "The deceased were identified as Muhannad Abdul Rahman Abdul Karim al-Satari, aged 25, and Ibrahim Suleiman Abu Nuseir, aged 20.",
                "Additional injuries were reported elsewhere in Deir al-Balah, including a woman wounded by Israeli gunfire in Al-Mazraa. An airstrike in the College Street area reportedly resulted in additional injuries, including a critical injury.",
                "Further fatal attacks were reported southeast of the city, including in Al-Batoun, although possible duplication between incident reports remains unresolved.",
                "December 21 — Death of a child and other Palestinians: Ramas Salman al-Louh, aged 14, and Hassan Samir Hassan al-Koumi, aged 30, were identified in reporting as Palestinians killed by Israeli gunfire east of Deir al-Balah.",
                "Hassan was reportedly originally from Al-Tawam in Gaza City.",
                "Mohammad Salah al-Ayadi was separately reported to have died from injuries sustained in an attack west of the city.",
                "Further wounded Palestinians were reportedly transferred to Al-Aqsa Martyrs Hospital following an attack in Al-Bassa.",
                "December 23 — Attack on displaced families: Yousef Abdul Rahman Tayeh, aged 36, was reportedly killed in an Israeli strike on a tent sheltering displaced Palestinians in Al-Baraka. Additional injuries were reported.",
                "Al-Aqsa Martyrs Hospital reportedly announced the death of Adham Jihad Abu Jayab from injuries sustained during the December 21 attack in Al-Bassa.",
                "December 24 — Continuing military violence: Reporting attributed to WAFA described another fatal Israeli strike in southern Deir al-Balah, in the Al-Hikr area. Felesteen identified the deceased Palestinian as Adel Khattab.",
                "Additional injuries were reported.",
                "Healthcare emergency: UNICEF's December 21 humanitarian assessment reportedly identified Al-Aqsa Martyrs Hospital among four major Gaza hospitals facing imminent fuel shortages without urgent replenishment.",
                "Across Gaza, 20 of the Ministry of Health's 47 generators were reportedly overdue for maintenance.",
                "Continuing hospital admissions following military attacks compound concerns about maintaining emergency, intensive and neonatal care.",
                "Winter humanitarian conditions: UNICEF's December 21 assessment reportedly documented shelter damage affecting approximately 48,000 households across 510 displacement sites throughout Gaza.",
                "Approximately 956,000 people were reported to be living at displacement sites vulnerable to flooding. Ten children reportedly died from winter-related incidents since November.",
                "UNICEF reportedly deployed 11 drainage pumps to mitigate flooding risks.",
                "These figures describe Gaza-wide humanitarian conditions and are not Deir al-Balah-specific statistics.",
                "Children, particularly those with disabilities and serious injuries, face increased risks from cold weather, contaminated water, inadequate sanitation and disrupted medical services.",
                "Continuing military attacks on populated areas and displacement shelters, alongside shortages of essential humanitarian supplies, threaten the safety, health and dignity of Deir al-Balah's residents.",
                "Eight individuals have been identified by name in the available reporting, pending full source confirmation. This does not constitute a comprehensive weekly casualty count.",
                "Updated local displacement figures, agricultural damage assessments, winter flooding measurements and humanitarian aid distribution totals remain unavailable.",
                "Remembering the Martyrs",
                "Muhannad Abdul Rahman Abdul Karim al-Satari — مهند عبد الرحمن عبد الكريم السطري",
                "Age 25. December 20, 2026. Reportedly killed in the Abu Houli area.",
                "Ibrahim Suleiman Abu Nuseir — إبراهيم سليمان أبو نصير",
                "Age 20. December 20, 2026. Reportedly killed in the Abu Houli area.",
                "Hassan Samir Hassan al-Koumi — حسن سمير حسن الكومي",
                "Age 30. December 21, 2026. Reportedly killed east of Deir al-Balah.",
                "Ramas Salman al-Louh — رماس سلمان اللوح",
                "Age 14. December 21, 2026. Reportedly killed by Israeli gunfire east of Deir al-Balah.",
                "Mohammad Salah al-Ayadi — محمد صلاح العايدي",
                "December 21, 2026. Reportedly died from injuries sustained in an attack west of Deir al-Balah.",
                "Yousef Abdul Rahman Tayeh — يوسف عبد الرحمن تايه",
                "Age 36. December 23, 2026. Reportedly killed in an attack on a displacement tent in Al-Baraka.",
                "Adham Jihad Abu Jayab — أدهم جهاد أبو جياب",
                "December 23, 2026. Reportedly died from injuries sustained on December 21 in Al-Bassa.",
                "Adel Khattab — عادل خطاب",
                "December 24, 2026. Reportedly killed in southern Deir al-Balah.",
            ].join("\n\n"),
            textAr: [
                "19 ديسمبر — اعتداء أسفر عن استشهاد مواطن في منطقة البركة: أفادت تقارير منسوبة إلى وكالة وفا بوقوع استهداف إسرائيلي جنوب غرب مدينة دير البلح، أدى إلى استشهاد مواطن وإصابة عدد آخر، ونُقل الشهيد والمصابون إلى مستشفى شهداء الأقصى.",
                "20 ديسمبر — استمرار الاعتداءات العسكرية: أفادت مصادر طبية فلسطينية بوقوع قصف أسفر عن استشهاد مواطنين في منطقة أبو هولي.",
                "وتم التعرف على الشهيدين وهما مهند عبد الرحمن عبد الكريم السطري، البالغ من العمر 25 عاماً، وإبراهيم سليمان أبو نصير، البالغ من العمر 20 عاماً.",
                "كما وردت تقارير عن وقوع إصابات إضافية في مناطق أخرى من دير البلح، بينها إصابة امرأة برصاص القوات الإسرائيلية في منطقة المزرعة. وأفادت التقارير بوقوع إصابات إضافية، بينها إصابة حرجة، جراء غارة في منطقة شارع الكلية.",
                "كما أفادت التقارير بوقوع اعتداءات إضافية أسفرت عن سقوط شهداء جنوب شرق المدينة، بما في ذلك منطقة البطون، مع استمرار احتمال التداخل بين بعض التقارير المتعلقة بهذه الحوادث.",
                "21 ديسمبر — استشهاد طفلة ومواطنين آخرين: أفادت التقارير باستشهاد الطفلة رماس سلمان اللوح، البالغة من العمر 14 عاماً، والمواطن حسن سمير حسن الكومي، البالغ من العمر 30 عاماً، جراء إطلاق القوات الإسرائيلية النار شرق دير البلح.",
                "وأفادت التقارير بأن الشهيد حسن من منطقة التوام في مدينة غزة.",
                "كما أفادت تقارير منفصلة باستشهاد المواطن محمد صلاح العايدي متأثراً بجروح أصيب بها جراء استهداف غرب المدينة.",
                "ونُقل مصابون آخرون إلى مستشفى شهداء الأقصى عقب استهداف منطقة البصة، وفقاً للتقارير.",
                "23 ديسمبر — استهداف العائلات النازحة: أفادت التقارير باستشهاد المواطن يوسف عبد الرحمن تايه، البالغ من العمر 36 عاماً، جراء استهداف إسرائيلي لخيمة تؤوي نازحين في منطقة البركة، كما وردت تقارير عن وقوع إصابات إضافية.",
                "وأفادت التقارير بأن مستشفى شهداء الأقصى أعلن استشهاد المواطن أدهم جهاد أبو جياب متأثراً بجروح أصيب بها خلال استهداف منطقة البصة في 21 ديسمبر.",
                "24 ديسمبر — استمرار الاعتداءات العسكرية: أفادت تقارير منسوبة إلى وكالة وفا بوقوع استهداف إسرائيلي جديد جنوب مدينة دير البلح في منطقة الحكر، أسفر عن استشهاد مواطن وإصابة آخرين.",
                "وحددت صحيفة فلسطين هوية الشهيد بأنه المواطن عادل خطاب.",
                "حالة الطوارئ الصحية: أشارت التقارير المتعلقة بتقييم اليونيسف الصادر في 21 ديسمبر إلى أن مستشفى شهداء الأقصى من بين أربعة مستشفيات رئيسية في قطاع غزة تواجه خطر نفاد الوقود ما لم يتم توفير إمدادات عاجلة.",
                "كما أفادت التقارير بتأخر صيانة 20 مولداً من أصل 47 مولداً تابعاً لوزارة الصحة في قطاع غزة.",
                "ويزيد استمرار وصول المصابين جراء الاعتداءات العسكرية من المخاوف بشأن استمرارية خدمات الطوارئ والعناية المركزة ورعاية حديثي الولادة.",
                "الأوضاع الإنسانية والشتوية: أشارت التقارير المتعلقة بتقييم اليونيسف الصادر في 21 ديسمبر إلى تضرر مآوي نحو 48,000 أسرة في 510 مواقع للنزوح في قطاع غزة.",
                "كما أفادت التقارير بأن نحو 956,000 شخص يعيشون في مواقع نزوح معرضة لخطر الفيضانات، وبوفاة عشرة أطفال جراء حوادث مرتبطة بالظروف الشتوية منذ نوفمبر.",
                "وأفادت التقارير بأن اليونيسف نشرت 11 مضخة لتصريف المياه بهدف الحد من مخاطر الفيضانات.",
                "وتشمل هذه الأرقام قطاع غزة بأكمله، ولا تمثل إحصاءات خاصة بمدينة دير البلح.",
                "ويواجه الأطفال، ولا سيما الأطفال ذوو الإعاقة والمصابون بجروح خطيرة، مخاطر متزايدة نتيجة البرد وتلوث المياه ونقص خدمات الصرف الصحي وتعطل الخدمات الطبية.",
                "ويهدد استمرار الاعتداءات العسكرية على المناطق المأهولة ومآوي النازحين، إلى جانب نقص الإمدادات الإنسانية الأساسية، سلامة سكان دير البلح وصحتهم وكرامتهم.",
                "وتم التعرف على أسماء ثمانية شهداء في التقارير المتاحة، مع استمرار الحاجة إلى استكمال التحقق من المصادر. ولا تمثل هذه الأسماء حصيلة أسبوعية شاملة للضحايا.",
                "ولا تزال أعداد النازحين المحدثة وتقييمات الأضرار الزراعية والفيضانات الشتوية المحلية وأعداد المستفيدين من المساعدات الإنسانية غير متوفرة.",
                "في ذكرى الشهداء",
                "الشهيد مهند عبد الرحمن عبد الكريم السطري",
                "25 عاماً. 20 ديسمبر 2026. أفادت التقارير باستشهاده في منطقة أبو هولي.",
                "الشهيد إبراهيم سليمان أبو نصير",
                "20 عاماً. 20 ديسمبر 2026. أفادت التقارير باستشهاده في منطقة أبو هولي.",
                "الشهيد حسن سمير حسن الكومي",
                "30 عاماً. 21 ديسمبر 2026. أفادت التقارير باستشهاده شرق دير البلح.",
                "الشهيدة الطفلة رماس سلمان اللوح",
                "14 عاماً. 21 ديسمبر 2026. أفادت التقارير باستشهادها برصاص القوات الإسرائيلية شرق دير البلح.",
                "الشهيد محمد صلاح العايدي",
                "21 ديسمبر 2026. أفادت التقارير باستشهاده متأثراً بجروح أصيب بها جراء استهداف غرب دير البلح.",
                "الشهيد يوسف عبد الرحمن تايه",
                "36 عاماً. 23 ديسمبر 2026. أفادت التقارير باستشهاده جراء استهداف خيمة للنازحين في منطقة البركة.",
                "الشهيد أدهم جهاد أبو جياب",
                "23 ديسمبر 2026. أفادت التقارير باستشهاده متأثراً بجروح أصيب بها في منطقة البصة في 21 ديسمبر.",
                "الشهيد عادل خطاب",
                "24 ديسمبر 2026. أفادت التقارير باستشهاده جنوب دير البلح.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "WAFA — fatal attack in Al-Baraka.",
                    labelAr: "وفا — هجوم أسفر عن استشهاد مواطن في البركة",
                    url: null,
                    publicationDate: "2026-12-19"
                },
                {
                    labelEn: "Khabar Press — names and ages of martyrs.",
                    labelAr: "خبر برس — أسماء الشهداء وأعمارهم",
                    url: null,
                    publicationDate: "2026-12-20"
                },
                {
                    labelEn: "Anadolu Agency — fatalities and injuries.",
                    labelAr: "وكالة الأناضول — شهداء وجرحى",
                    url: null,
                    publicationDate: "2026-12-20"
                },
                {
                    labelEn: "Gaza News Live — Al-Batoun attack.",
                    labelAr: "غزة نيوز لايف — الهجوم في الباطون",
                    url: null,
                    publicationDate: "2026-12-20"
                },
                {
                    labelEn: "WAFA — attacks across Gaza.",
                    labelAr: "وفا — اعتداءات في أنحاء غزة",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "WAFA Arabic — identification of Ramas Salman Khaled al-Louh.",
                    labelAr: "وفا بالعربية — تحديد هوية رماس سلمان خالد اللوح",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "Akhbar Palestine — identification of Hassan al-Koumi and Ramas al-Louh.",
                    labelAr: "أخبار فلسطين — تحديد هوية حسن الكومي ورماس اللوح",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "UNICEF — winter humanitarian assessment.",
                    labelAr: "اليونيسف — التقييم الإنساني الشتوي",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "UNICEF — full humanitarian situation report.",
                    labelAr: "اليونيسف — تقرير الوضع الإنساني الكامل",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "Safa — displacement tent attack.",
                    labelAr: "صفا — استهداف خيمة للنازحين",
                    url: null,
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "Al Shorouk — Yousef Tayeh and Adham Abu Jayab.",
                    labelAr: "الشروق — يوسف تايه وأدهم أبو جياب",
                    url: null,
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "Fateh Media — named martyrs.",
                    labelAr: "إعلام فتح — أسماء الشهداء",
                    url: null,
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "WAFA Arabic — continuing fatal attacks.",
                    labelAr: "وفا بالعربية — استمرار الاعتداءات التي أسفرت عن شهداء",
                    url: null,
                    publicationDate: "2026-12-24"
                },
                {
                    labelEn: "Felesteen — identification of Adel Khattab.",
                    labelAr: "فلسطين — تحديد هوية عادل خطاب",
                    url: null,
                    publicationDate: "2026-12-24"
                },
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
            date: "2026-12-24",
            dateLabelEn: "December 24, 2026",
            dateLabelAr: "24 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "December 19–20 — Residential destruction and renewed displacement: Israeli airstrikes reportedly struck a residential area in Nuseirat Refugee Camp following an evacuation warning.",
                "Subsequent reporting documented damage to homes and tents sheltering displaced Palestinians, leaving additional families without accommodation.",
                "Residents were reportedly documented searching through destroyed buildings for their belongings on December 20.",
                "December 21 — Fatal military attack: WAFA reportedly identified Ziad Issam al-Salhi, aged 34, as the Palestinian killed in an Israeli drone strike near Al-Qassam Mosque.",
                "Medical sources also reported several injuries following military attacks in Nuseirat.",
                "December 21 — Further residential attacks: Israeli aircraft reportedly targeted a home near Al-Izz School in northwestern Nuseirat.",
                "A separate strike reportedly caused extensive destruction to a residential block in northeastern Nuseirat following an evacuation warning.",
                "The complete casualty count and extent of damage resulting from these residential attacks remain unknown.",
                "December 23 — Continuing military violence: Mohammad Fathi Suleiman al-Hafi, aged 23 according to subsequent Arabic-language reporting, was reportedly killed in an Israeli strike in western Nuseirat.",
                "Two additional Palestinians were reportedly wounded.",
                "His funeral was announced for December 23 at Al-Qassam Mosque.",
                "According to Alaraby TV's Arabic reporting, Mohammad had been preparing for his wedding, scheduled for Friday, December 25.",
                "The Israeli military described its overnight operations in central Gaza as routine strikes and stated that reports of casualties were under review.",
                "December 24 — Additional attacks and injuries: Al-Awda Health and Community Association reportedly received four injured Palestinians following an Israeli attack north of Nuseirat.",
                "WAFA also reported another airstrike on the refugee camp.",
                "Healthcare and humanitarian conditions: Continuing military attacks and renewed displacement increase the need for emergency medical treatment, replacement shelter, food, clean drinking water and sanitation services.",
                "The destruction of both residential buildings and displacement tents during the winter compounds the humanitarian challenges facing Nuseirat's residents.",
                "Two Palestinians killed during the reporting period have been identified by name in the available reporting, pending full source confirmation.",
                "This does not represent a comprehensive weekly casualty count.",
                "Updated local displacement figures, residential damage totals, winter flooding assessments and humanitarian aid distribution figures remain unavailable.",
                "Remembering the Martyrs",
                "Ziad Issam al-Salhi — زياد عصام الصالحي",
                "Age 34. December 21, 2026.",
                "Reportedly killed near Al-Qassam Mosque in Nuseirat.",
                "Mohammad Fathi Suleiman al-Hafi — محمد فتحي سليمان الحافي",
                "Reported age 23. December 23, 2026.",
                "Reportedly killed in western Nuseirat, two days before his scheduled wedding.",
            ].join("\n\n"),
            textAr: [
                "19–20 ديسمبر — تدمير المساكن وتجدد النزوح: أفادت التقارير باستهداف غارات جوية إسرائيلية منطقة سكنية في مخيم النصيرات للاجئين عقب إنذار بالإخلاء.",
                "ووثقت التقارير اللاحقة أضراراً لحقت بالمنازل والخيام التي تؤوي النازحين، مما أدى إلى فقدان عائلات إضافية أماكن إيوائها.",
                "كما وثقت التقارير في 20 ديسمبر بحث المواطنين بين أنقاض المباني المدمرة عن مقتنياتهم.",
                "21 ديسمبر — اعتداء عسكري أسفر عن استشهاد مواطن: أفادت التقارير بأن وكالة وفا حددت هوية الشهيد زياد عصام الصالحي، البالغ من العمر 34 عاماً، الذي استشهد جراء استهداف طائرة مسيرة إسرائيلية بالقرب من مسجد القسام.",
                "كما أفادت مصادر طبية بوقوع عدة إصابات جراء الاعتداءات العسكرية في مخيم النصيرات.",
                "21 ديسمبر — اعتداءات إضافية على المناطق السكنية: أفادت التقارير باستهداف طائرات إسرائيلية منزلاً بالقرب من مدرسة العز شمال غرب مخيم النصيرات.",
                "كما أفادت التقارير بأن استهدافاً منفصلاً أدى إلى إلحاق أضرار واسعة بمربع سكني شمال شرق المخيم عقب إنذار بالإخلاء.",
                "ولا تزال الحصيلة الكاملة للضحايا وحجم الأضرار الناجمة عن هذه الاعتداءات على المناطق السكنية غير معروفة.",
                "23 ديسمبر — استمرار الاعتداءات العسكرية: أفادت التقارير باستشهاد المواطن محمد فتحي سليمان الحافي، البالغ من العمر 23 عاماً وفقاً لتقارير إعلامية عربية لاحقة، جراء استهداف إسرائيلي غرب مخيم النصيرات.",
                "كما أفادت التقارير بإصابة مواطنين آخرين.",
                "وأُعلن عن تشييع جثمانه في 23 ديسمبر من مسجد القسام.",
                "ووفقاً لتقارير التلفزيون العربي، كان محمد يستعد لحفل زفافه المقرر يوم الجمعة الموافق 25 ديسمبر.",
                "ووصف الجيش الإسرائيلي عملياته الليلية وسط قطاع غزة بأنها ضربات اعتيادية، وأشار إلى أن التقارير المتعلقة بسقوط ضحايا قيد المراجعة.",
                "24 ديسمبر — اعتداءات وإصابات إضافية: أفادت التقارير بأن جمعية العودة الصحية والمجتمعية استقبلت أربعة مصابين عقب استهداف إسرائيلي شمال مخيم النصيرات.",
                "كما أفادت وكالة وفا بشن غارة جوية إضافية على المخيم.",
                "الرعاية الصحية والأوضاع الإنسانية: يزيد استمرار الاعتداءات العسكرية وتجدد النزوح من الحاجة إلى العلاج الطبي الطارئ والمآوي البديلة والغذاء ومياه الشرب النظيفة وخدمات الصرف الصحي.",
                "ويفاقم تدمير المباني السكنية وخيام النازحين خلال فصل الشتاء التحديات الإنسانية التي يواجهها سكان مخيم النصيرات.",
                "وتم التعرف على اسمي شهيدين خلال فترة التقرير من خلال التقارير المتاحة، مع استمرار الحاجة إلى استكمال التحقق من المصادر.",
                "ولا يمثل ذلك حصيلة أسبوعية شاملة للضحايا.",
                "ولا تزال أعداد النازحين المحدثة وحصيلة الأضرار السكنية وتقييمات الفيضانات الشتوية المحلية وأعداد المستفيدين من المساعدات الإنسانية غير متوفرة.",
                "في ذكرى الشهداء",
                "الشهيد زياد عصام الصالحي",
                "34 عاماً. 21 ديسمبر 2026.",
                "أفادت التقارير باستشهاده بالقرب من مسجد القسام في مخيم النصيرات.",
                "الشهيد محمد فتحي سليمان الحافي",
                "23 عاماً وفقاً للتقارير. 23 ديسمبر 2026.",
                "أفادت التقارير باستشهاده غرب مخيم النصيرات، قبل يومين من موعد زفافه المقرر.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Centre for Human Rights — military attacks and residential demolitions.",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — الاعتداءات العسكرية وهدم المنازل",
                    url: null,
                    publicationDate: "2026-12-20"
                },
                {
                    labelEn: "WAFA Arabic — named martyrs, residential destruction and displacement.",
                    labelAr: "وفا بالعربية — أسماء الشهداء وتدمير المنازل والنزوح",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "WAFA English — Nuseirat fatalities and injuries.",
                    labelAr: "وفا بالإنجليزية — شهداء وجرحى في النصيرات",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "Qatar News Agency — Nuseirat casualties.",
                    labelAr: "وكالة الأنباء القطرية — ضحايا النصيرات",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "Alaraby TV — military attacks across Gaza.",
                    labelAr: "التلفزيون العربي — الاعتداءات العسكرية في أنحاء غزة",
                    url: null,
                    publicationDate: "2026-12-21"
                },
                {
                    labelEn: "WAFA — named fatalities in central Gaza.",
                    labelAr: "وفا — أسماء الشهداء في وسط غزة",
                    url: null,
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "Akhbar Palestine — Mohammad al-Hafi's funeral announcement.",
                    labelAr: "أخبار فلسطين — إعلان تشييع محمد الحافي",
                    url: null,
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "Times of Israel — casualty reporting and Israeli military response.",
                    labelAr: "تايمز أوف إسرائيل — تقارير الضحايا ورد الجيش الإسرائيلي",
                    url: null,
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "Alaraby TV Arabic — Mohammad al-Hafi's reported age and scheduled wedding.",
                    labelAr: "التلفزيون العربي بالعربية — عمر محمد الحافي وموعد زفافه المقرر بحسب التقارير",
                    url: null,
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "Al-Awda Health and Community Association — four injured Palestinians received.",
                    labelAr: "جمعية العودة الصحية والمجتمعية — استقبال أربعة جرحى فلسطينيين",
                    url: null,
                    publicationDate: "2026-12-24"
                },
                {
                    labelEn: "WAFA — military attacks",
                    labelAr: "وفا — اعتداءات عسكرية",
                    url: "https://english.wafa.ps/Pages/Details/178096",
                    publicationDate: "2026-12-24"
                },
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
            date: "2026-12-24",
            dateLabelEn: "December 24, 2026",
            dateLabelAr: "24 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "December 19 — Artillery shelling and military gunfire: Reporting attributed to WAFA described Israeli artillery shelling in northern Bureij Refugee Camp, accompanied by intense gunfire.",
                "The available reporting did not establish a local casualty count or the extent of residential damage.",
                "December 22 — Continuing military operations: Local incident reporting described Israeli military gunfire east of Bureij and continuing military drone activity over Bureij and neighboring Nuseirat.",
                "The Palestinian Government Communications Center's weekly assessment, published December 22, also reportedly documented the earlier artillery shelling of northern Bureij.",
                "This assessment describes the December 19 incident and must not be counted as a separate attack.",
                "December 24 — Continuing military violence and movement concerns: Local reporting described heavy Israeli military gunfire north of Bureij, raising concerns regarding civilian movement and access along Salah al-Din Road.",
                "The December 22 and 24 incident reports originate from Gaza News Live, which aggregates local reporting using automated methods. These reports should be distinguished from independently corroborated reporting.",
                "Humanitarian access: The Palestinian Government Communications Center reportedly documented continuing restrictions on humanitarian assistance and disruptions to essential services throughout Gaza.",
                "These restrictions compound concerns regarding access to food, clean drinking water, healthcare and adequate shelter.",
                "Winter humanitarian emergency: Reuters' December 23 reporting attributed five infant deaths from hypothermia and seven child deaths associated with severe weather and unsafe living conditions to UNICEF's winter reporting.",
                "These Gaza-wide figures highlight the vulnerability of displaced families, particularly children, living in inadequate shelters.",
                "Do not combine these figures with earlier UNICEF winter mortality figures without reconciling their reporting periods and definitions.",
                "Continuing military attacks, displacement, humanitarian restrictions and winter conditions threaten the safety, health and dignity of Bureij's residents.",
                "A comprehensive Bureij-specific weekly casualty count, names of those killed during the reporting period, updated residential damage assessments and new local humanitarian aid distribution figures could not be established.",
                "Limited community-specific reporting does not establish an absence of casualties or destruction.",
            ].join("\n\n"),
            textAr: [
                "19 ديسمبر — قصف مدفعي وإطلاق نار: أفادت تقارير منسوبة إلى وكالة وفا بتعرض المناطق الشمالية من مخيم البريج للاجئين لقصف مدفعي إسرائيلي، ترافق مع إطلاق نار مكثف.",
                "ولم تحدد التقارير المتاحة حصيلة الضحايا المحليين أو حجم الأضرار التي لحقت بالمباني السكنية.",
                "22 ديسمبر — استمرار العمليات العسكرية: أفادت تقارير محلية بإطلاق القوات الإسرائيلية النار شرق مخيم البريج، واستمرار نشاط الطائرات المسيرة العسكرية فوق مخيمي البريج والنصيرات المجاور.",
                "كما أفادت التقارير بأن التقييم الأسبوعي الصادر عن مركز الاتصال الحكومي الفلسطيني في 22 ديسمبر وثق القصف المدفعي السابق الذي استهدف شمال مخيم البريج.",
                "ويتعلق هذا التقييم بحادثة 19 ديسمبر، ولا يمثل اعتداءً منفصلاً.",
                "24 ديسمبر — استمرار الاعتداءات العسكرية والمخاوف المتعلقة بالحركة: أفادت تقارير محلية بإطلاق نار إسرائيلي مكثف شمال مخيم البريج، مما أثار مخاوف بشأن حركة المدنيين والوصول عبر شارع صلاح الدين.",
                "وتستند تقارير الحوادث المحلية في 22 و24 ديسمبر إلى موقع غزة نيوز لايف، الذي يجمع التقارير المحلية باستخدام وسائل آلية. وينبغي التمييز بين هذه التقارير والتقارير التي تم تأكيدها من مصادر مستقلة.",
                "الوصول الإنساني: أفادت التقارير بأن مركز الاتصال الحكومي الفلسطيني وثق استمرار القيود المفروضة على المساعدات الإنسانية وتعطيل الخدمات الأساسية في قطاع غزة.",
                "وتزيد هذه القيود من المخاوف المتعلقة بالحصول على الغذاء ومياه الشرب النظيفة والرعاية الصحية والمأوى الملائم.",
                "حالة الطوارئ الإنسانية الشتوية: أفادت تقارير منسوبة إلى وكالة رويترز في 23 ديسمبر بأن اليونيسف وثقت وفاة خمسة رضع نتيجة انخفاض حرارة الجسم، ووفاة سبعة أطفال لأسباب مرتبطة بالظروف الجوية القاسية والظروف المعيشية غير الآمنة خلال فصل الشتاء.",
                "وتشمل هذه النتائج قطاع غزة بأكمله، وتسلط الضوء على هشاشة أوضاع العائلات النازحة، ولا سيما الأطفال الذين يعيشون في مآوٍ غير ملائمة.",
                "ولا ينبغي جمع هذه الأرقام مع الإحصاءات الشتوية السابقة دون مطابقة الفترات الزمنية والتعريفات المستخدمة في التقارير.",
                "ويهدد استمرار الاعتداءات العسكرية والنزوح والقيود المفروضة على المساعدات الإنسانية والظروف الشتوية سلامة سكان مخيم البريج وصحتهم وكرامتهم.",
                "ولم يتسن تحديد حصيلة أسبوعية شاملة للضحايا في مخيم البريج تحديداً، أو أسماء الشهداء خلال فترة التقرير، أو تقييمات محدثة للأضرار السكنية، أو أعداد المستفيدين من توزيعات المساعدات الإنسانية المحلية الجديدة.",
                "ولا يعني نقص التقارير المحلية عدم وقوع ضحايا أو أضرار.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "WAFA — artillery shelling in northern Bureij",
                    labelAr: "وفا — قصف مدفعي شمال البريج",
                    url: "https://english.wafa.ps/Pages/Details/177942",
                    publicationDate: "2026-12-19"
                },
                {
                    labelEn: "Palestinian Government — weekly situation report",
                    labelAr: "الحكومة الفلسطينية — التقرير الأسبوعي عن الأوضاع",
                    url: "https://english.wafa.ps/Pages/Details/178050",
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "Gaza News Live — military gunfire east of Bureij",
                    labelAr: "غزة نيوز لايف — إطلاق نار عسكري شرق البريج",
                    url: "https://gazanews.live/en/news/8287",
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "Gaza News Live — daily incident reporting",
                    labelAr: "غزة نيوز لايف — تغطية الأحداث اليومية",
                    url: "https://gazanews.live/en/day/2026-12-22",
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "Reuters — continuing attacks and winter humanitarian emergency",
                    labelAr: "رويترز — استمرار الاعتداءات والطوارئ الإنسانية الشتوية",
                    url: "https://www.reuters.com/world/middle-east/israeli-strikes-kill-five-people-gaza-health-ministry-says-2026-12-23/",
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "Gaza News Live — military gunfire north of Bureij",
                    labelAr: "غزة نيوز لايف — إطلاق نار عسكري شمال البريج",
                    url: "https://gazanews.live/en/news/8645",
                    publicationDate: "2026-12-24"
                },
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
            date: "2026-12-24",
            dateLabelEn: "December 24, 2026",
            dateLabelAr: "24 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "December 19 — Fatal attack on a family home: Israeli forces reportedly struck a residential property belonging to the Abu Shawarib family in Maghazi Refugee Camp.",
                "The attack reportedly caused a fire and extensive residential destruction.",
                "Initial reporting identified two fatalities. Subsequent reporting attributed to Al-Aqsa Martyrs Hospital and Palestinian Civil Defence increased the death toll to three, with four additional people wounded, including a 12-year-old child.",
                "The deceased were identified across multiple reports as Suha Abu Shawarib, aged 43; Alma Ismail, aged 14; and Mohammad Adnan Abdul Rahman, aged 46.",
                "Reports differ regarding the precise family relationships between the victims.",
                "Al Jazeera reportedly documented that the family had celebrated a wedding shortly before the attack.",
                "The Israeli military stated that it had targeted an alleged militant. The available reporting did not independently establish this allegation.",
                "December 23 — Continuing military violence: An Israeli strike on another residential property in Maghazi reportedly killed Moamen Abu Abed and wounded additional Palestinians.",
                "WAFA reported two injuries.",
                "The deceased's surname appears differently in Arabic and English reporting. WAFA's English report reportedly identified him as Moumen Abu Aayed, while Safa's Arabic reporting identified him as Moamen Abu Abed.",
                "His age was not established. The two versions appear to describe the same individual.",
                "Residential destruction and displacement: The destruction of residential accommodation during continuing military operations increases concerns regarding renewed displacement, civilian protection and access to safe shelter.",
                "Winter humanitarian conditions: Humanitarian reporting documented widespread flooding, inadequate temporary accommodation and shortages of emergency response equipment throughout Gaza.",
                "UN OCHA's December 17 assessment, as reportedly cited by Al-Ghad on December 19, identified approximately 45,400 flood-affected households assessed since December 2.",
                "Approximately 10,800 of these households had reportedly received emergency assistance, representing approximately 24 percent of the assessed households.",
                "The assessment also reportedly identified approximately 1.4 million people living in tents and temporary shelters across Gaza.",
                "These figures cover the Gaza Strip as a whole and demonstrate the continuing gap between humanitarian needs and available assistance.",
                "The December 17 assessment predates the current reporting period and provides humanitarian context rather than a new Maghazi-specific assessment.",
                "Continuing military attacks on residential areas, displacement and inadequate winter shelter threaten the safety, health and dignity of Maghazi's residents.",
                "Four individuals killed during the reporting period have been identified by name across the available reporting, pending full source confirmation.",
                "This does not constitute a comprehensive weekly casualty count.",
                "Updated local displacement figures, residential damage totals, winter flooding assessments and humanitarian aid distribution figures remain unavailable.",
                "Remembering the Martyrs",
                "Suha Abu Shawarib — سهى أبو شوارب",
                "Age 43. December 19, 2026.",
                "Reportedly killed in the attack on the Abu Shawarib family home.",
                "Alma Ismail — ألما إسماعيل",
                "Age 14. December 19, 2026.",
                "Reportedly killed in the same residential attack.",
                "Mohammad Adnan Abdul Rahman — محمد عدنان عبد الرحمن",
                "Age 46. December 19, 2026.",
                "Reportedly identified by Al-Aqsa Martyrs Hospital as the third person killed in the residential attack.",
                "Moamen Abu Abed — مؤمن أبو عابد",
                "December 23, 2026.",
                "Reportedly killed in a separate residential attack in Maghazi.",
                "His name also appears as Moumen Abu Aayed in English-language reporting. His age remains unknown.",
            ].join("\n\n"),
            textAr: [
                "19 ديسمبر — استهداف منزل عائلة أسفر عن سقوط شهداء: أفادت التقارير باستهداف القوات الإسرائيلية منزلاً يعود لعائلة أبو شوارب في مخيم المغازي للاجئين.",
                "وأدى الاستهداف، وفقاً للتقارير، إلى اندلاع حريق وإلحاق أضرار واسعة بالمبنى السكني.",
                "وأشارت التقارير الأولية إلى استشهاد شخصين، فيما ارتفعت الحصيلة في التقارير اللاحقة المنسوبة إلى مستشفى شهداء الأقصى والدفاع المدني الفلسطيني إلى ثلاثة شهداء وأربعة مصابين، بينهم طفل يبلغ من العمر 12 عاماً.",
                "وتم التعرف على الشهداء من خلال عدة تقارير، وهم سهى أبو شوارب، البالغة من العمر 43 عاماً، وألما إسماعيل، البالغة من العمر 14 عاماً، ومحمد عدنان عبد الرحمن، البالغ من العمر 46 عاماً.",
                "واختلفت التقارير بشأن صلات القرابة الدقيقة بين الشهداء.",
                "وأفادت تقارير منسوبة إلى قناة الجزيرة بأن العائلة كانت قد احتفلت بحفل زفاف قبل الاستهداف بفترة قصيرة.",
                "وادعى الجيش الإسرائيلي أنه استهدف شخصاً وصفه بأنه مسلح، ولم تثبت التقارير المتاحة صحة هذا الادعاء بصورة مستقلة.",
                "23 ديسمبر — استمرار الاعتداءات العسكرية: أفادت التقارير بأن استهدافاً إسرائيلياً لمنزل آخر في مخيم المغازي أدى إلى استشهاد المواطن مؤمن أبو عابد وإصابة عدد من المواطنين.",
                "وأفادت وكالة وفا بإصابة مواطنين آخرين.",
                "وورد اسم عائلة الشهيد بصيغ مختلفة في التقارير العربية والإنجليزية. وذكرته تقارير وكالة صفا العربية باسم مؤمن أبو عابد، فيما ورد اسمه بصيغة مختلفة في تقارير وكالة وفا باللغة الإنجليزية.",
                "ولم يتم تحديد عمره، ويبدو أن التقارير تشير إلى المواطن نفسه.",
                "تدمير المساكن والنزوح: يزيد تدمير المباني السكنية خلال العمليات العسكرية المستمرة من المخاوف بشأن تجدد النزوح وحماية المدنيين والوصول إلى المآوي الآمنة.",
                "الأوضاع الإنسانية والشتوية: وثقت التقارير الإنسانية انتشار الفيضانات وعدم كفاية المآوي المؤقتة ونقص معدات الاستجابة للطوارئ في مختلف أنحاء قطاع غزة.",
                "وأشار تقييم مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية الصادر في 17 ديسمبر، وفقاً لما نقلته قناة الغد في 19 ديسمبر، إلى تقييم أوضاع نحو 45,400 أسرة تضررت من الفيضانات منذ 2 ديسمبر.",
                "وأفادت التقارير بأن نحو 10,800 أسرة تلقت مساعدات طارئة، أي ما يقارب 24 بالمئة من الأسر التي شملها التقييم.",
                "كما أفادت التقارير بأن نحو 1.4 مليون شخص يعيشون في خيام ومآوٍ مؤقتة في قطاع غزة.",
                "وتشمل هذه الأرقام قطاع غزة بأكمله، وتوضح استمرار الفجوة بين الاحتياجات الإنسانية والمساعدات المتاحة.",
                "ويسبق تقييم 17 ديسمبر فترة التقرير الحالية، ويوفر سياقاً إنسانياً عاماً، ولا يمثل تقييماً محلياً جديداً خاصاً بمخيم المغازي.",
                "ويهدد استمرار الاعتداءات العسكرية على المناطق السكنية والنزوح وعدم كفاية المآوي الشتوية سلامة سكان مخيم المغازي وصحتهم وكرامتهم.",
                "وتم التعرف على أسماء أربعة شهداء خلال فترة التقرير من خلال التقارير المتاحة، مع استمرار الحاجة إلى استكمال التحقق من المصادر.",
                "ولا يمثل ذلك حصيلة أسبوعية شاملة للضحايا.",
                "ولا تزال أعداد النازحين المحدثة وحصيلة الأضرار السكنية وتقييمات الفيضانات الشتوية المحلية وأعداد المستفيدين من المساعدات الإنسانية غير متوفرة.",
                "في ذكرى الشهداء",
                "الشهيدة سهى أبو شوارب",
                "43 عاماً. 19 ديسمبر 2026.",
                "أفادت التقارير باستشهادها جراء استهداف منزل عائلة أبو شوارب.",
                "الشهيدة الطفلة ألما إسماعيل",
                "14 عاماً. 19 ديسمبر 2026.",
                "أفادت التقارير باستشهادها في الاستهداف نفسه.",
                "الشهيد محمد عدنان عبد الرحمن",
                "46 عاماً. 19 ديسمبر 2026.",
                "أفادت التقارير بأن مستشفى شهداء الأقصى حدد هويته باعتباره الشهيد الثالث في استهداف المنزل.",
                "الشهيد مؤمن أبو عابد",
                "23 ديسمبر 2026.",
                "أفادت التقارير باستشهاده جراء استهداف منزل آخر في مخيم المغازي.",
                "وورد اسمه بصيغ مختلفة في التقارير العربية والإنجليزية، ولم يتم تحديد عمره.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "WAFA — initial casualty report.",
                    labelAr: "وفا — التقرير الأولي عن الضحايا",
                    url: null,
                    publicationDate: "2026-12-19"
                },
                {
                    labelEn: "Al Jazeera — family members killed in residential attack.",
                    labelAr: "الجزيرة — استشهاد أفراد من عائلة في هجوم على منزل",
                    url: null,
                    publicationDate: "2026-12-19"
                },
                {
                    labelEn: "AFP / Times of Israel — updated hospital casualty report.",
                    labelAr: "فرانس برس / تايمز أوف إسرائيل — حصيلة الضحايا المحدثة من المستشفى",
                    url: null,
                    publicationDate: "2026-12-19"
                },
                {
                    labelEn: "Al Shorouk — Arabic casualty identification.",
                    labelAr: "الشروق — تحديد هوية الضحايا بالعربية",
                    url: null,
                    publicationDate: "2026-12-19"
                },
                {
                    labelEn: "Al-Ghad — residential attack and humanitarian conditions.",
                    labelAr: "الغد — استهداف منزل والأوضاع الإنسانية",
                    url: null,
                    publicationDate: "2026-12-19"
                },
                {
                    labelEn: "UN OCHA — humanitarian assessment cited by Al-Ghad.",
                    labelAr: "أوتشا — تقييم إنساني نقلته الغد",
                    url: null,
                    publicationDate: "2026-12-17"
                },
                {
                    labelEn: "APA Images — funeral documentation.",
                    labelAr: "صور APA — توثيق الجنازة",
                    url: null,
                    publicationDate: "2026-12-19"
                },
                {
                    labelEn: "Times of Israel — Israeli military statement.",
                    labelAr: "تايمز أوف إسرائيل — بيان الجيش الإسرائيلي",
                    url: null,
                    publicationDate: "2026-12-19"
                },
                {
                    labelEn: "WAFA — fatal attacks across central Gaza.",
                    labelAr: "وفا — اعتداءات أسفرت عن شهداء في وسط غزة",
                    url: null,
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "Safa — Arabic identification of Moamen Abu Abed.",
                    labelAr: "صفا — تحديد هوية مؤمن أبو عابد بالعربية",
                    url: null,
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "Times of Israel — additional casualty reporting.",
                    labelAr: "تايمز أوف إسرائيل — تقارير إضافية عن الضحايا",
                    url: null,
                    publicationDate: "2026-12-23"
                },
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
            date: "2026-12-24",
            dateLabelEn: "December 24, 2026",
            dateLabelAr: "24 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "Israeli military attacks continued throughout Khan Younis despite the ceasefire agreement. On December 18, heavy gunfire targeted central and western areas of the city, with additional attacks reported near Batn al-Samin.",
                "Karim Faiz Mousa Abu Sinameh, 41, was killed by Israeli gunfire in the Al-Limoun area south of Khan Younis. On December 20, an Israeli strike in the Al-Buraq neighborhood killed another Palestinian and injured one person. Five demolition operations targeting residential blocks east of Khan Younis were also reported. On December 23, heavy Israeli gunfire again targeted the city center.",
                "Nasser Medical Complex continued receiving casualties from across southern Gaza as medical personnel worked under difficult humanitarian conditions.",
                "Across the wider Khan Younis region, displaced families continue to struggle with inadequate shelter, flooding, overcrowding and restricted access to clean water and sanitation. Humanitarian assessments published on December 18 documented injuries among children walking barefoot through flooded areas, while families unable to afford land rental payments faced threats of eviction.",
                "Restrictions on humanitarian supplies continue to undermine winter relief efforts, leaving displaced families vulnerable to cold, contaminated water and further displacement.",
                "Remembering the Martyrs",
                "Karim Faiz Mousa Abu Sinameh — كريم فايز موسى أبو سنيمة",
                "Age 41. December 19, 2026. Reportedly killed by Israeli gunfire in the Al-Limoun area south of Khan Younis.",
            ].join("\n\n"),
            textAr: [
                "تواصلت الاعتداءات العسكرية الإسرائيلية في خان يونس رغم اتفاق وقف إطلاق النار. وفي 18 ديسمبر، تعرضت المناطق الوسطى والغربية من المدينة لإطلاق نار كثيف، كما سُجلت اعتداءات إضافية بالقرب من منطقة بطن السمين.",
                "استشهد كريم فايز موسى أبو سنيمة، البالغ من العمر 41 عاماً، برصاص قوات الاحتلال الإسرائيلي في منطقة الليمون جنوب خان يونس. وفي 20 ديسمبر، أسفر قصف إسرائيلي في حي البراق عن استشهاد فلسطيني آخر وإصابة شخص. كما وردت تقارير عن خمس عمليات هدم استهدفت مربعات سكنية شرق خان يونس. وفي 23 ديسمبر، تعرض وسط المدينة مجدداً لإطلاق نار إسرائيلي كثيف.",
                "واصل مجمع ناصر الطبي استقبال ضحايا الاعتداءات من مختلف مناطق جنوب قطاع غزة، فيما تعمل الطواقم الطبية في ظروف إنسانية صعبة.",
                "وفي منطقة خان يونس الأوسع، تواصل العائلات النازحة معاناتها بسبب عدم ملاءمة المأوى والفيضانات والاكتظاظ وصعوبة الوصول إلى المياه النظيفة وخدمات الصرف الصحي. ووثقت التقييمات الإنسانية المنشورة في 18 ديسمبر إصابات بين الأطفال أثناء سيرهم حفاة في المناطق المغمورة بالمياه، فيما تواجه العائلات غير القادرة على دفع إيجار الأراضي تهديدات بالإخلاء.",
                "وتواصل القيود المفروضة على دخول الإمدادات الإنسانية عرقلة جهود الإغاثة الشتوية، مما يترك العائلات النازحة عرضة للبرد والمياه الملوثة والنزوح المتكرر.",
                "في ذكرى الشهداء",
                "كريم فايز موسى أبو سنيمة — Karim Faiz Mousa Abu Sinameh",
                "41 عاماً. 19 ديسمبر 2026. استشهد برصاص قوات الاحتلال الإسرائيلي في منطقة الليمون جنوب خان يونس، وفقاً للتقارير.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Petra",
                    labelAr: "وكالة بترا",
                    url: "https://www.petra.gov.jo/w/index.php/en/news/palestinian-killed-two-injured-in-israeli-attacks-across-gaza",
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "UN OCHA",
                    labelAr: "أوتشا",
                    url: "https://www.ochaopt.org/content/humanitarian-situation-report-17-december-2026",
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "Al Shorouk",
                    labelAr: "الشروق",
                    url: "https://alshorouk.ps/en/post?id=15605&slug=palestinian-killed-by-occupation-fire-in-khan-younis-as-escalation-continues-across-gaza-and-deir-al-balah",
                    publicationDate: "2026-12-19"
                },
                {
                    labelEn: "Palestine Media Agency",
                    labelAr: "وكالة فلسطين للإعلام",
                    url: "https://pmedia.ps/2026/12/20/ten-palestinians-martyred-in-ceasefire-violations-in-gaza/?lang=en",
                    publicationDate: "2026-12-20"
                },
                {
                    labelEn: "WAFA",
                    labelAr: "وفا",
                    url: "https://english.wafa.ps/Pages/Details/177967",
                    publicationDate: "2026-12-20"
                },
                {
                    labelEn: "WAFA",
                    labelAr: "وفا",
                    url: "https://english.wafa.ps/Pages/Details/178079",
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "APA Images",
                    labelAr: "صور APA",
                    url: "https://apaimages.com/video/APA-VD-2026-002560?album=two-palestinians-killed-in-separate-israeli-drone-strikes-in-southern-gaza-local-sources-say-yimf",
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "Sanad News Agency — December 19 fatalities, including Karim Abu Sinameh",
                    labelAr: "وكالة سند للأنباء — شهداء 19 ديسمبر ومنهم كريم أبو سنيمة",
                    url: "https://snd.ps/post/173155/10-%D8%B4%D9%87%D8%AF%D8%A7%D8%A1-%D9%88%D8%AC%D8%B1%D8%AD%D9%89-%D9%81%D9%8A-21-%D8%AE%D8%B1%D9%82%D8%A7-%D8%A5%D8%B3%D8%B1%D8%A7%D8%A6%D9%8A%D9%84%D9%8A%D8%A7-%D8%AC%D8%AF%D9%8A%D8%AF%D8%A7-%D9%84-%D9%87%D8%AF%D9%86%D8%A9-%D8%BA%D8%B2%D8%A9",
                    publicationDate: "2026-12-19"
                },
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
            date: "2026-12-24",
            dateLabelEn: "December 24, 2026",
            dateLabelAr: "24 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "Israeli military operations continued across eastern Khan Younis despite the ceasefire agreement. On December 18, heavy Israeli gunfire was reported throughout the eastern areas of Khan Younis.",
                "On December 20, the Palestinian Centre for Human Rights reported intensified demolition operations affecting remaining Palestinian homes and civilian property across eastern and northeastern Khan Younis, including areas near Salah al-Deen Road.",
                "Continued military activity and residential destruction threaten the safe return of displaced families from Bani Suheila and the restoration of essential community infrastructure.",
                "Damage to housing also hinders efforts to restore essential services and rebuild eastern communities.",
            ].join("\n\n"),
            textAr: [
                "تواصلت العمليات العسكرية الإسرائيلية شرق خان يونس رغم اتفاق وقف إطلاق النار. وفي 18 ديسمبر، وردت تقارير عن إطلاق نار إسرائيلي كثيف في المناطق الشرقية من خان يونس.",
                "وفي 20 ديسمبر، أفاد المركز الفلسطيني لحقوق الإنسان بتصعيد عمليات الهدم التي طالت المنازل الفلسطينية المتبقية والممتلكات المدنية في المناطق الشرقية والشمالية الشرقية من خان يونس، بما في ذلك المناطق القريبة من شارع صلاح الدين.",
                "ويهدد استمرار العمليات العسكرية وتدمير المباني السكنية العودة الآمنة للعائلات النازحة من بني سهيلا واستعادة البنية التحتية الأساسية للبلدة.",
                "كما يعيق تضرر المساكن جهود استعادة الخدمات الأساسية وإعادة إعمار المجتمعات الشرقية.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Petra — Israeli attacks across Gaza",
                    labelAr: "وكالة بترا — الاعتداءات الإسرائيلية في أنحاء غزة",
                    url: "https://www.petra.gov.jo/w/index.php/en/news/palestinian-killed-two-injured-in-israeli-attacks-across-gaza",
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights — Escalation of residential demolitions in eastern Khan Younis",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — تصاعد هدم المنازل شرق خان يونس",
                    url: "https://pchrgaza.org/israel-kills-11-palestinians-including-3-women-and-3-children-in-gaza-and-intensifies-demolitions-in-the-yellow-zone/",
                    publicationDate: "2026-12-20"
                },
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
            date: "2026-12-24",
            dateLabelEn: "December 24, 2026",
            dateLabelAr: "24 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "Abasan al-Kabira continues to face the consequences of displacement and residential destruction as Israeli military operations persist across eastern Khan Younis.",
                "On December 18, heavy Israeli gunfire was reported across eastern Khan Younis. On December 20, the Palestinian Centre for Human Rights documented intensified demolition operations affecting remaining Palestinian homes and civilian property across eastern and northeastern Khan Younis.",
                "Continued military activity threatens the recovery of agricultural communities, the restoration of livelihoods and the safe return of displaced families.",
                "Restrictions on humanitarian access across Gaza also delay reconstruction in agricultural communities such as Abasan al-Kabira.",
            ].join("\n\n"),
            textAr: [
                "تواصل بلدة عبسان الكبيرة مواجهة آثار النزوح وتدمير المباني السكنية في ظل استمرار العمليات العسكرية الإسرائيلية شرق خان يونس.",
                "وفي 18 ديسمبر، وردت تقارير عن إطلاق نار إسرائيلي كثيف في المناطق الشرقية من خان يونس. وفي 20 ديسمبر، وثق المركز الفلسطيني لحقوق الإنسان تصعيد عمليات الهدم التي طالت المنازل الفلسطينية المتبقية والممتلكات المدنية في المناطق الشرقية والشمالية الشرقية من خان يونس.",
                "ويهدد استمرار العمليات العسكرية تعافي المجتمعات الزراعية واستعادة سبل العيش والعودة الآمنة للعائلات النازحة.",
                "كما تؤخر القيود المفروضة على وصول المساعدات الإنسانية في قطاع غزة إعادة إعمار المجتمعات الزراعية مثل عبسان الكبيرة.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Petra — Israeli attacks across Gaza",
                    labelAr: "وكالة بترا — الاعتداءات الإسرائيلية في أنحاء غزة",
                    url: "https://www.petra.gov.jo/w/index.php/en/news/palestinian-killed-two-injured-in-israeli-attacks-across-gaza",
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "Anadolu — Continued Israeli military attacks",
                    labelAr: "وكالة الأناضول — استمرار الاعتداءات العسكرية الإسرائيلية",
                    url: "https://www.aa.com.tr/en/middle-east/israeli-forces-wound-2-palestinians-in-gaza-in-latest-ceasefire-violations/4163627",
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights — Escalation of residential demolitions",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — تصاعد هدم المنازل",
                    url: "https://pchrgaza.org/israel-kills-11-palestinians-including-3-women-and-3-children-in-gaza-and-intensifies-demolitions-in-the-yellow-zone/",
                    publicationDate: "2026-12-20"
                },
                {
                    labelEn: "Palestinian Government Communications Center / WAFA — Weekly situation report",
                    labelAr: "مركز الاتصال الحكومي الفلسطيني / وفا — التقرير الأسبوعي عن الأوضاع",
                    url: "https://english.wafa.ps/Pages/Details/178050",
                    publicationDate: "2026-12-22"
                },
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
            date: "2026-12-24",
            dateLabelEn: "December 24, 2026",
            dateLabelAr: "24 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "Displaced Palestinian families in Al-Mawasi continue to face military attacks, inadequate shelter and severe winter conditions despite the ceasefire agreement.",
                "On December 18, Israeli forces reportedly opened fire toward displacement tents in Al-Mawasi.",
                "On December 18, an Israeli strike in Mawasi al-Qarara, northwest of Khan Younis, reportedly killed Mohammed Adnan Mohammed Abu Haddaf, aged 42. Abdel Raouf Ali Jaber al-Smeiri, aged 29, reportedly died on December 19 from injuries sustained in the same attack.",
                "On December 19, an Israeli airstrike in the Al-Nuss area reportedly killed four Palestinians and injured several others, including people with serious injuries.",
                "On December 23, Yousef Saber Abu Abed was reportedly killed in an Israeli strike on a displacement tent in Al-Mawasi, Khan Younis.",
                "On December 23, an Israeli strike west of Al-Qadisiyah killed Mohammad Yousef Abu Hajras. Additional injuries were reported.",
                "Families continue to struggle with the consequences of severe flooding that inundated displacement camps, damaged belongings and affected medical facilities, including the Palestine Red Crescent Society field hospital and Mercy Indonesia Medical Center.",
                "The United Nations reported on December 18 that renewed displacement following flooding in Al-Mawasi and Rafah has increased the risk of children becoming separated from their families.",
                "Restrictions on humanitarian supplies, inadequate drainage infrastructure and shortages of durable shelter materials continue to leave displaced families vulnerable to contaminated water, extreme cold and repeated displacement.",
                "Remembering the Martyrs",
                "Mohammed Adnan Mohammed Abu Haddaf — محمد عدنان محمد أبو هداف",
                "Age 42. December 18, 2026. Reportedly killed in an Israeli strike in Mawasi al-Qarara, northwest of Khan Younis.",
                "Abdel Raouf Ali Jaber al-Smeiri — عبد الرؤوف علي جابر السميري",
                "Age 29. December 19, 2026. Reportedly died from injuries sustained in the December 18 attack in Mawasi al-Qarara.",
                "Mohammad Yousef Abu Hajras — محمد يوسف أبو حجرس",
                "December 23, 2026. Reportedly killed in an Israeli strike west of Al-Qadisiyah, Khan Younis.",
                "Yousef Saber Abu Abed — يوسف صابر أبو عابد",
                "December 23, 2026. Reportedly killed in an Israeli strike on a displacement tent in Al-Mawasi, Khan Younis.",
            ].join("\n\n"),
            textAr: [
                "تواصل العائلات الفلسطينية النازحة في منطقة المواصي مواجهة الاعتداءات العسكرية ونقص المأوى الملائم والظروف الشتوية القاسية رغم اتفاق وقف إطلاق النار.",
                "وفي 18 ديسمبر، أفادت تقارير بأن قوات الاحتلال الإسرائيلي أطلقت النار باتجاه خيام النازحين في المواصي.",
                "في 18 ديسمبر، أفادت تقارير باستشهاد محمد عدنان محمد أبو هداف، البالغ من العمر 42 عاماً، جراء قصف إسرائيلي في مواصي القرارة شمال غرب خان يونس. وفي 19 ديسمبر، استشهد عبد الرؤوف علي جابر السميري، البالغ من العمر 29 عاماً، متأثراً بجراحه التي أصيب بها في الاعتداء نفسه، وفقاً للتقارير.",
                "وفي 19 ديسمبر، أفادت تقارير بأن قصفاً جوياً إسرائيلياً في منطقة النص أسفر عن استشهاد أربعة فلسطينيين وإصابة عدد آخر، بعضهم بجروح خطيرة.",
                "وفي 23 ديسمبر، أفادت تقارير باستشهاد يوسف صابر أبو عابد جراء قصف إسرائيلي استهدف خيمة للنازحين في المواصي بخان يونس.",
                "وفي 23 ديسمبر، أسفر قصف إسرائيلي غرب منطقة القادسية عن استشهاد محمد يوسف أبو حجرس. كما وردت تقارير عن وقوع إصابات إضافية.",
                "وتواصل العائلات معاناتها من آثار الفيضانات الشديدة التي غمرت مخيمات النزوح وأتلفت ممتلكاتها وألحقت أضراراً بالمرافق الطبية، بما فيها المستشفى الميداني التابع لجمعية الهلال الأحمر الفلسطيني ومركز الرحمة الإندونيسي الطبي.",
                "وأفادت الأمم المتحدة في 18 ديسمبر بأن النزوح المتجدد نتيجة الفيضانات في المواصي ورفح أدى إلى زيادة خطر انفصال الأطفال عن عائلاتهم.",
                "وتواصل القيود المفروضة على دخول الإمدادات الإنسانية وضعف البنية التحتية لتصريف المياه ونقص مواد الإيواء المتينة تعريض العائلات النازحة للمياه الملوثة والبرد الشديد والنزوح المتكرر.",
                "في ذكرى الشهداء",
                "محمد عدنان محمد أبو هداف — Mohammed Adnan Mohammed Abu Haddaf",
                "42 عاماً. 18 ديسمبر 2026. استشهد جراء قصف إسرائيلي في مواصي القرارة شمال غرب خان يونس، وفقاً للتقارير.",
                "عبد الرؤوف علي جابر السميري — Abdel Raouf Ali Jaber al-Smeiri",
                "29 عاماً. 19 ديسمبر 2026. استشهد متأثراً بجراحه التي أصيب بها في اعتداء 18 ديسمبر في مواصي القرارة، وفقاً للتقارير.",
                "محمد يوسف أبو حجرس — Mohammad Yousef Abu Hajras",
                "23 ديسمبر 2026. استشهد جراء قصف إسرائيلي غرب منطقة القادسية في خان يونس، وفقاً للتقارير.",
                "يوسف صابر أبو عابد — Yousef Saber Abu Abed",
                "23 ديسمبر 2026. استشهد جراء قصف إسرائيلي استهدف خيمة للنازحين في المواصي بخان يونس، وفقاً للتقارير.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "WAFA — Flooding of displacement camps and field hospitals",
                    labelAr: "وفا — غرق مخيمات النازحين والمستشفيات الميدانية",
                    url: "https://english.wafa.ps/Pages/Details/177906",
                    publicationDate: "2026-12-17"
                },
                {
                    labelEn: "UN OCHA — Humanitarian Situation Report",
                    labelAr: "أوتشا — تقرير الوضع الإنساني",
                    url: "https://www.ochaopt.org/content/humanitarian-situation-report-17-december-2026",
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "WAFA — Fatal airstrike in Al-Nuss",
                    labelAr: "وفا — غارة جوية أسفرت عن شهداء في منطقة النص",
                    url: "https://english.wafa.ps/Pages/Details/177954",
                    publicationDate: "2026-12-19"
                },
                {
                    labelEn: "Palestinian Government Communications Center — Weekly Situation Report",
                    labelAr: "مركز الاتصال الحكومي الفلسطيني — التقرير الأسبوعي عن الأوضاع",
                    url: "https://english.wafa.ps/Pages/Details/178050",
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "WAFA — Fatal strike in Al-Qadisiyah",
                    labelAr: "وفا — استهداف أسفر عن استشهاد شخص في القادسية",
                    url: "https://english.wafa.ps/Pages/Details/178079",
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "APA Images — Identification of Mohammad Yousef Abu Hajras",
                    labelAr: "صور APA — تحديد هوية محمد يوسف أبو حجرس",
                    url: "https://apaimages.com/video/APA-VD-2026-002560?album=two-palestinians-killed-in-separate-israeli-drone-strikes-in-southern-gaza-local-sources-say-yimf",
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights — Mawasi al-Qarara strike and residential demolitions",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — قصف مواصي القرارة وهدم المنازل",
                    url: "https://pchrgaza.org/israel-kills-11-palestinians-including-3-women-and-3-children-in-gaza-and-intensifies-demolitions-in-the-yellow-zone/",
                    publicationDate: "2026-12-20"
                },
                {
                    labelEn: "Sanad News Agency — Al-Mawasi tent and Al-Qadisiyah vehicle strikes",
                    labelAr: "وكالة سند للأنباء — استهداف خيمة في المواصي ومركبة في القادسية",
                    url: "https://snd.ps/post/173401/%D8%BA%D8%B2%D8%A9-%D9%85%D8%A8%D8%A7%D8%B4%D8%B1-8-%D8%B4%D9%87%D8%AF%D8%A7%D8%A1-%D9%88%D8%A5%D8%B5%D8%A7%D8%A8%D8%A7%D8%AA-%D9%81%D9%8A-18-%D8%AE%D8%B1%D9%82%D8%A7-%D8%A5%D8%B3%D8%B1%D8%A7%D8%A6%D9%8A%D9%84%D9%8A%D8%A7-%D8%AC%D8%AF%D9%8A%D8%AF%D8%A7",
                    publicationDate: "2026-12-23"
                },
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
            date: "2026-12-24",
            dateLabelEn: "December 24, 2026",
            dateLabelAr: "24 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "Israeli military attacks continued across Rafah despite the ceasefire agreement. On December 18 and 20, Israeli gunfire targeted areas sheltering displaced Palestinian families in Al-Mawasi, west of Rafah.",
                "On December 22, ten Palestinians were reportedly wounded by Israeli gunfire directed toward displacement tents in Al-Mawasi. On December 23, an Israeli strike in the Al-Akwakh area, northwest of Rafah, reportedly killed Jihad Hisham Radwan, aged 38, and wounded another Palestinian.",
                "Displaced families throughout the region continue to face inadequate shelter, winter flooding and restricted access to essential humanitarian supplies.",
                "Humanitarian organizations have warned that restrictions on medical equipment, durable tents and machinery needed for flood prevention continue to obstruct emergency relief efforts, leaving vulnerable families exposed to severe winter conditions.",
                "Remembering the Martyrs",
                "Jihad Hisham Radwan — جهاد هشام رضوان",
                "Age 38. December 23, 2026. Reportedly killed in an Israeli strike in Al-Akwakh, northwest of Rafah.",
            ].join("\n\n"),
            textAr: [
                "تواصلت الاعتداءات العسكرية الإسرائيلية في رفح رغم اتفاق وقف إطلاق النار. وفي يومي 18 و20 ديسمبر، استهدف إطلاق النار الإسرائيلي مناطق تؤوي العائلات الفلسطينية النازحة في المواصي غرب رفح.",
                "وفي 22 ديسمبر، أفادت تقارير بإصابة عشرة فلسطينيين جراء إطلاق النار الإسرائيلي باتجاه خيام النازحين في المواصي. وفي 23 ديسمبر، أفادت تقارير باستشهاد جهاد هشام رضوان، البالغ من العمر 38 عاماً، وإصابة فلسطيني آخر جراء قصف إسرائيلي في منطقة الأكواخ شمال غرب رفح.",
                "وتواصل العائلات النازحة في مختلف أنحاء المنطقة مواجهة نقص المأوى الملائم والفيضانات الشتوية والقيود المفروضة على الوصول إلى الإمدادات الإنسانية الأساسية.",
                "وحذرت المنظمات الإنسانية من أن القيود المفروضة على دخول المعدات الطبية والخيام المتينة والآليات اللازمة للوقاية من الفيضانات تواصل عرقلة جهود الإغاثة الطارئة، مما يترك العائلات الأكثر ضعفاً عرضة للظروف الشتوية القاسية.",
                "في ذكرى الشهداء",
                "جهاد هشام رضوان — Jihad Hisham Radwan",
                "38 عاماً. 23 ديسمبر 2026. استشهد جراء قصف إسرائيلي في منطقة الأكواخ شمال غرب رفح، وفقاً للتقارير.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Reuters via The Times of Israel — Humanitarian aid restrictions",
                    labelAr: "رويترز عبر تايمز أوف إسرائيل — القيود على المساعدات الإنسانية",
                    url: "https://www.timesofisrael.com/liveblog_entry/aid-groups-say-gaza-aid-curbs-persist-under-new-israeli-government/",
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "WAFA — Palestinian Government weekly situation report",
                    labelAr: "وفا — تقرير الحكومة الفلسطينية الأسبوعي عن الأوضاع",
                    url: "https://english.wafa.ps/Pages/Details/178050",
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "UOL — WAFA reporting on civilian casualties",
                    labelAr: "يو أو إل — تقارير وفا عن الضحايا المدنيين",
                    url: "https://noticias.uol.com.br/internacional/ultimas-noticias/2026/12/23/ataques-em-gaza-deixam-seis-palestinos-mortos-desde-o-amanhecer.ghtm",
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "WAFA — Ten injured in southern Al-Mawasi",
                    labelAr: "وفا — إصابة عشرة فلسطينيين في المواصي جنوب القطاع",
                    url: "https://english.wafa.ps/Pages/Details/178045",
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "WAFA — Strikes in Khan Younis and Rafah",
                    labelAr: "وفا — غارات في خان يونس ورفح",
                    url: "https://english.wafa.ps/Pages/Details/178079",
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "UN OCHA — Humanitarian Situation Report",
                    labelAr: "أوتشا — تقرير الوضع الإنساني",
                    url: "https://www.ochaopt.org/content/humanitarian-situation-report-17-december-2026",
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "APA Images — Identification of Jihad Hisham Radwan",
                    labelAr: "صور APA — تحديد هوية جهاد هشام رضوان",
                    url: "https://apaimages.com/video/APA-VD-2026-002560?album=two-palestinians-killed-in-separate-israeli-drone-strikes-in-southern-gaza-local-sources-say-yimf",
                    publicationDate: "2026-12-23"
                },
                {
                    labelEn: "Ajyal Radio Network — Al-Akwakh strike and identification",
                    labelAr: "شبكة أجيال الإذاعية — غارة الأكواخ وتحديد هوية الشهيد",
                    url: "https://arn.ps/post/308278.html",
                    publicationDate: "2026-12-23"
                },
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
            date: "2026-12-24",
            dateLabelEn: "December 24, 2026",
            dateLabelAr: "24 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "Israeli military operations continued across the Rafah region despite the ceasefire agreement. On December 18 and 20, Israeli forces fired toward displacement shelters in Al-Mawasi, west of Rafah. Further attacks on December 22 and 23 resulted in Palestinian fatalities and injuries across the wider Rafah region.",
                "Tal al-Sultan remains under Israeli military control following extensive destruction of its residential neighborhoods and the displacement of its Palestinian residents.",
                "On December 18, reports emerged of Israeli approval for Egyptian construction workers and supervisors to enter Gaza to establish a United Arab Emirates-funded temporary housing development on the remains of Tal al-Sultan. The proposed development includes residential accommodation, schools and medical clinics.",
                "Palestinian officials expressed concerns regarding the location of the proposed development, calling for humanitarian housing and reconstruction projects to serve communities where displaced Palestinians currently reside.",
                "Humanitarian organizations continue emergency flood-response operations throughout southern Gaza as displaced families face inadequate shelter, damaged infrastructure and severe winter conditions.",
            ].join("\n\n"),
            textAr: [
                "تواصلت العمليات العسكرية الإسرائيلية في منطقة رفح رغم اتفاق وقف إطلاق النار. وفي يومي 18 و20 ديسمبر، أطلقت قوات الاحتلال الإسرائيلي النار باتجاه خيام النازحين في المواصي غرب رفح. وأسفرت اعتداءات إضافية يومي 22 و23 ديسمبر عن سقوط شهداء وجرحى فلسطينيين في منطقة رفح الأوسع.",
                "لا يزال حي تل السلطان خاضعاً للسيطرة العسكرية الإسرائيلية بعد الدمار الواسع الذي طال أحياءه السكنية وتهجير سكانه الفلسطينيين.",
                "وفي 18 ديسمبر، وردت تقارير عن موافقة إسرائيل على دخول عمال بناء ومشرفين مصريين إلى قطاع غزة لإنشاء مشروع إسكان مؤقت بتمويل من دولة الإمارات العربية المتحدة على أنقاض حي تل السلطان. ويشمل المشروع المقترح وحدات سكنية ومدارس وعيادات طبية.",
                "وأعرب مسؤولون فلسطينيون عن مخاوفهم بشأن موقع المشروع المقترح، داعين إلى تنفيذ مشاريع الإسكان الإنساني وإعادة الإعمار بما يخدم المجتمعات التي يقيم فيها الفلسطينيون النازحون حالياً.",
                "وتواصل المنظمات الإنسانية تنفيذ عمليات الاستجابة الطارئة للفيضانات في جنوب قطاع غزة، فيما تواجه العائلات النازحة نقص المأوى الملائم وتضرر البنية التحتية والظروف الشتوية القاسية.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "The Times of Israel — Proposed UAE-funded housing in Tal al-Sultan",
                    labelAr: "تايمز أوف إسرائيل — مشروع الإسكان المقترح بتمويل إماراتي في تل السلطان",
                    url: "https://www.timesofisrael.com/liveblog_entry/israel-reportedly-okays-gaza-entry-of-egyptians-tasked-with-building-uae-funded-pilot-housing-project/",
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "Al-Quds — Housing plans and Palestinian response",
                    labelAr: "القدس — خطط الإسكان والموقف الفلسطيني",
                    url: "https://alquds.com/en/posts/529406-eisenkot-confirms-continued-deployment-of-the-occupation-army-in-gaza-and-an",
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "Petra — Israeli attacks across Gaza",
                    labelAr: "وكالة بترا — الاعتداءات الإسرائيلية في أنحاء غزة",
                    url: "https://www.petra.gov.jo/w/index.php/en/news/palestinian-killed-two-injured-in-israeli-attacks-across-gaza",
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "UN OCHA — Humanitarian Situation Report",
                    labelAr: "أوتشا — تقرير الوضع الإنساني",
                    url: "https://www.ochaopt.org/content/humanitarian-situation-report-17-december-2026",
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "Sawa — Gunfire toward displacement tents in Rafah",
                    labelAr: "سوا — إطلاق النار باتجاه خيام النازحين في رفح",
                    url: "https://palsawa.com/en/palestinian-news/2026/12/20/two-killed-in-israeli-strike-on-deir-al-balah-as-displaced-persons-tents-targeted-in-gaza",
                    publicationDate: "2026-12-20"
                },
                {
                    labelEn: "WAFA — Palestinian Government weekly situation report",
                    labelAr: "وفا — تقرير الحكومة الفلسطينية الأسبوعي عن الأوضاع",
                    url: "https://english.wafa.ps/Pages/Details/178050",
                    publicationDate: "2026-12-22"
                },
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
            date: "2026-12-24",
            dateLabelEn: "December 24, 2026",
            dateLabelAr: "24 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "Al-Shaboura continues to face the consequences of extensive residential destruction and displacement as Israeli military attacks persist across the wider Rafah region.",
                "Between December 18 and 23, Israeli gunfire and strikes affected areas sheltering displaced Palestinians in western and northwestern Rafah, resulting in fatalities and injuries.",
                "On December 20, the Palestinian Centre for Human Rights reported intensified destruction of remaining Palestinian homes and civilian property within Israeli-controlled areas of Gaza.",
                "Previously documented damage includes family homes, educational facilities, Al-Awda Mosque and community recreational infrastructure.",
                "Across the wider Rafah region, winter flooding has forced renewed displacement, increasing the risk of children becoming separated from their families.",
                "The United Nations has identified a $143.7 million funding shortfall for Gaza's winter emergency shelter response. Restrictions on construction materials, including cement, timber and steel, continue to obstruct the provision of durable shelter and delay the reconstruction of devastated communities such as Al-Shaboura.",
            ].join("\n\n"),
            textAr: [
                "يواصل حي الشابورة مواجهة آثار الدمار السكني الواسع والنزوح، في ظل استمرار الاعتداءات العسكرية الإسرائيلية في منطقة رفح الأوسع.",
                "وخلال الفترة من 18 إلى 23 ديسمبر، تعرضت مناطق تؤوي الفلسطينيين النازحين غرب وشمال غرب رفح لإطلاق النار والقصف الإسرائيلي، مما أسفر عن سقوط شهداء وجرحى.",
                "وفي 20 ديسمبر، أفاد المركز الفلسطيني لحقوق الإنسان بتصعيد عمليات تدمير المنازل الفلسطينية المتبقية والممتلكات المدنية داخل المناطق الخاضعة للسيطرة الإسرائيلية في قطاع غزة.",
                "وتشمل الأضرار التي تم توثيقها سابقاً منازل العائلات والمرافق التعليمية ومسجد العودة والمرافق الترفيهية المجتمعية.",
                "وفي منطقة رفح الأوسع، تسببت الفيضانات الشتوية في موجات نزوح جديدة، مما زاد من خطر انفصال الأطفال عن عائلاتهم.",
                "وحددت الأمم المتحدة عجزاً تمويلياً قدره 143.7 مليون دولار في الاستجابة الطارئة لتوفير المأوى الشتوي في قطاع غزة. وتواصل القيود المفروضة على دخول مواد البناء، بما فيها الأسمنت والأخشاب والحديد، عرقلة توفير المأوى المتين وتأخير إعادة إعمار المجتمعات المدمرة مثل حي الشابورة.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Centre for Information Resilience — The destruction of Rafah (historical)",
                    labelAr: "مركز صمود المعلومات — تدمير رفح (توثيق سابق)",
                    url: "https://www.info-res.org/israel-gaza-war/reports/destruction-of-the-built-environment-in-rafah-gaza/",
                    publicationDate: null
                },
                {
                    labelEn: "UN OCHA — Humanitarian Situation Report",
                    labelAr: "أوتشا — تقرير الوضع الإنساني",
                    url: "https://www.ochaopt.org/content/humanitarian-situation-report-17-december-2026",
                    publicationDate: "2026-12-18"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights — Residential demolitions",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — هدم المنازل",
                    url: "https://pchrgaza.org/israel-kills-11-palestinians-including-3-women-and-3-children-in-gaza-and-intensifies-demolitions-in-the-yellow-zone/",
                    publicationDate: "2026-12-20"
                },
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
