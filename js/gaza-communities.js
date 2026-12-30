"use strict";
//Author: Leslie Brockman
//Date: 12-11-2026
// Preliminary directory in north-to-south governorate order.
// Add researched fields and dated sources to the relevant record when verified.
// Keep the current recap separate from the dated archive.
// Date Modified: 12-30-2026
//does it make me weak I can't make it through this without getting sick and crying each time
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
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "An AFP photograph taken in Jabalia on December 25 showed rubble from a strike on a Nazla Sports Club building.",
                "On December 26, Israeli drones fired on homes and tents sheltering displaced families in al-Fakhourah, according to the Palestinian Centre for Human Rights (PCHR). Ahmed Fadi Hussein Abu Amirah, 11, died after a fragment struck his head. He was dead on arrival at al-Shifa Medical Complex in Gaza City. Palestine Media Agency also reported heavy Israeli gunfire east of Jabalia refugee camp that day.",
                "PCHR also documented Israeli demolitions in al-Juron and along Mas’oud Street that evening. On December 27, an Israeli drone struck a group outside Shadia Abu Ghazalah Girls’ High School in al-Faloujah, Jabalia refugee camp. Three people were injured, one critically.",
                "On December 29, the Libyan News Agency reported that Israeli forces blew up homes and residential buildings in two operations in Jabalia al-Balad.",
                "On December 30, a medical source at al-Shifa told Anadolu Agency that Ahmed Suheil Muhanna, 39, died of injuries from an earlier Israeli strike in al-Faloujah.",
                "Gaza Strip-wide flood relief",
                "On December 30, WAFA reported that UN humanitarian partners recorded flooding at 16 displacement sites across Gaza. It affected 586 families, more than 3,100 people, and damaged at least 67 tents. These figures cover the Gaza Strip as a whole.",
                "Crews cleared drains, pumped out water and reinforced shelters with more than 10,000 sandbags. OCHA reported that shortages of fuel, pumps, heavy equipment and spare parts limited the response."
            ].join("\n\n"),
            textAr: [
                "أظهرت صورة التقطتها وكالة فرانس برس في جباليا يوم 25 ديسمبر ركام أحد مباني نادي النزلة الرياضي بعد قصفه.",
                "وثّق المركز الفلسطيني لحقوق الإنسان إطلاق مسيّرات إسرائيلية النار على منازل وخيام تؤوي نازحين في منطقة الفاخورة بجباليا يوم 26 ديسمبر. واستشهد الطفل أحمد فادي حسين أبو عميرة، 11 عاماً، إثر إصابته بشظية في الرأس، ووصل إلى مجمع الشفاء الطبي في مدينة غزة وقد فارق الحياة. وأفادت وكالة فلسطين الإعلامية أيضاً بإطلاق القوات الإسرائيلية النار بكثافة شرق مخيم جباليا في ذلك اليوم.",
                "ووثّق المركز مساء ذلك اليوم عمليات نسف إسرائيلية في حي الجرن وشارع مسعود. وفي 27 ديسمبر استهدفت مسيّرة إسرائيلية تجمعاً أمام مدرسة شادية أبو غزالة الثانوية للبنات في منطقة الفالوجة بمخيم جباليا، فأصيب ثلاثة أشخاص، أحدهم في حالة حرجة.",
                "وفي 29 ديسمبر أفادت وكالة الأنباء الليبية بأن القوات الإسرائيلية نفذت عمليتي نسف لمنازل ومنشآت سكنية في جباليا البلد.",
                "وفي 30 ديسمبر نقلت وكالة الأناضول عن مصدر طبي في مجمع الشفاء أن أحمد سهيل مهنا، 39 عاماً، استشهد متأثراً بجراحه في قصف إسرائيلي سابق في الفالوجة.",
                "الإغاثة من الفيضانات على مستوى قطاع غزة",
                "نقلت وفا في 30 ديسمبر عن شركاء الأمم المتحدة في العمل الإنساني أن الفيضانات طالت 16 موقعاً للنزوح في قطاع غزة، وتضررت منها 586 أسرة تضم أكثر من 3100 شخص، ولحقت أضرار بما لا يقل عن 67 خيمة. وتشمل هذه الأرقام القطاع بأكمله.",
                "نظفت فرق الإغاثة قنوات التصريف وضخت المياه المتجمعة وعززت مواقع النزوح بأكثر من 10 آلاف كيس رمل. وأفاد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية بأن نقص الوقود والمضخات والآليات الثقيلة وقطع الغيار حدّ من قدرة الفرق على الاستجابة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "AFP via L’Orient Today — Nazla Sports Club photograph",
                    labelAr: "فرانس برس عبر لوريان توداي — صورة نادي النزلة الرياضي",
                    url: "https://today.lorientlejour.com/article/1558869/israeli-forces-kill-four.html",
                    publicationDate: "2026-12-26"
                },
                {
                    labelEn: "Palestine Media Agency — Tal al-Dhahab and eastern Jabalia",
                    labelAr: "وكالة فلسطين الإعلامية — تل الذهب وشرق جباليا",
                    url: "https://pmedia.ps/2026/12/26/two-palestinians-martyred-in-israeli-army-shelling-north-of-gaza-strip/?lang=en",
                    publicationDate: "2026-12-26"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights — attacks in northern Gaza",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — الاعتداءات في شمال غزة",
                    url: "https://pchrgaza.org/ongoing-genocide-israel-kills-16-palestinians-and-continues-destruction-and-forcible-displacement-in-gaza-strip/",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Libyan News Agency — Jabalia al-Balad demolitions",
                    labelAr: "وكالة الأنباء الليبية — نسف منازل في جباليا البلد",
                    url: "https://lana.gov.ly/post.php?id=373180&lang=ar",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Anadolu Agency — death of Ahmed Suheil Muhanna",
                    labelAr: "وكالة الأناضول — استشهاد أحمد سهيل مهنا",
                    url: "https://aa.com.tr/en/middle-east/israeli-fire-kills-palestinian-injures-another-in-latest-gaza-ceasefire-violations/4175861",
                    publicationDate: "2026-12-30"
                },
                {
                    labelEn: "WAFA — OCHA flood response across Gaza",
                    labelAr: "وفا — استجابة مكتب تنسيق الشؤون الإنسانية للفيضانات في قطاع غزة",
                    url: "https://english.wafa.ps/Pages/Details/178254",
                    publicationDate: "2026-12-30"
                }
            ]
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
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "On the morning of December 26, Israeli forces north of Beit Lahia fired toward homes and tents in Tal al-Dhahab and al-Ghaboun, according to the Palestinian Centre for Human Rights. Allam Ra’fat Mustafa Ghaben, 22, and Mojahed Rajab Jom’ah Ghaben, 17, died of gunshot wounds. Their bodies were taken to al-Shifa Medical Complex in Gaza City.",
                "Palestine Media Agency reported that a girl sustained moderate gunshot wounds in Tal al-Dhahab that day. Its account attributed two deaths to shelling. It remains unclear whether both accounts refer to the same two people.",
                "On December 28, Israeli gunfire wounded ten-year-old Rawan Yousef al-Marnakh in al-Salatin. She died hours later that night, according to accounts published on December 29 by WAFA and Anadolu Agency.",
                "Gaza Strip-wide flood relief",
                "On December 30, WAFA reported that UN humanitarian partners recorded flooding at 16 displacement sites across Gaza. It affected 586 families, more than 3,100 people, and damaged at least 67 tents. These figures cover the Gaza Strip as a whole.",
                "Crews cleared drains, pumped out water and reinforced shelters with more than 10,000 sandbags. OCHA reported that shortages of fuel, pumps, heavy equipment and spare parts limited the response."
            ].join("\n\n"),
            textAr: [
                "أفاد المركز الفلسطيني لحقوق الإنسان بأن القوات الإسرائيلية المتمركزة شمال بيت لاهيا أطلقت النار صباح 26 ديسمبر، وطالت الأعيرة النارية منازل وخياماً في منطقتي تل الذهب والغبون. واستشهد علام رأفت مصطفى غبن، 22 عاماً، ومجاهد رجب جمعة غبن، 17 عاماً، إثر إصابتهما بالرصاص، ونُقل جثماناهما إلى مجمع الشفاء الطبي في مدينة غزة.",
                "وأفادت وكالة فلسطين الإعلامية بأن طفلة أصيبت بجروح متوسطة برصاص القوات الإسرائيلية في تل الذهب في اليوم نفسه. وعزت الوكالة استشهاد شخصين إلى القصف، ولم يتضح ما إذا كان التقريران يشيران إلى الشخصين نفسيهما.",
                "وفي 28 ديسمبر أصيبت الطفلة روان يوسف المرنخ، 10 أعوام، برصاص القوات الإسرائيلية في منطقة السلاطين. واستشهدت متأثرة بجراحها بعد ساعات تلك الليلة، وفق ما أوردته وكالتا وفا والأناضول في 29 ديسمبر.",
                "الإغاثة من الفيضانات على مستوى قطاع غزة",
                "نقلت وفا في 30 ديسمبر عن شركاء الأمم المتحدة في العمل الإنساني أن الفيضانات طالت 16 موقعاً للنزوح في قطاع غزة، وتضررت منها 586 أسرة تضم أكثر من 3100 شخص، ولحقت أضرار بما لا يقل عن 67 خيمة. وتشمل هذه الأرقام القطاع بأكمله.",
                "نظفت فرق الإغاثة قنوات التصريف وضخت المياه المتجمعة وعززت مواقع النزوح بأكثر من 10 آلاف كيس رمل. وأفاد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية بأن نقص الوقود والمضخات والآليات الثقيلة وقطع الغيار حدّ من قدرة الفرق على الاستجابة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Centre for Human Rights — attacks in northern Gaza",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — الاعتداءات في شمال غزة",
                    url: "https://pchrgaza.org/ongoing-genocide-israel-kills-16-palestinians-and-continues-destruction-and-forcible-displacement-in-gaza-strip/",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Palestine Media Agency — Tal al-Dhahab and eastern Jabalia",
                    labelAr: "وكالة فلسطين الإعلامية — تل الذهب وشرق جباليا",
                    url: "https://pmedia.ps/2026/12/26/two-palestinians-martyred-in-israeli-army-shelling-north-of-gaza-strip/?lang=en",
                    publicationDate: "2026-12-26"
                },
                {
                    labelEn: "WAFA — death of Rawan al-Marnakh",
                    labelAr: "وفا — استشهاد روان المرنخ",
                    url: "https://english.wafa.ps/Pages/Details/178239",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Anadolu Agency — shooting in al-Salatin",
                    labelAr: "وكالة الأناضول — إطلاق النار في السلاطين",
                    url: "https://haberintelifi.aa.com.tr/ar/%D8%A7%D9%84%D8%AF%D9%88%D9%84-%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9/%D8%A7%D9%84%D8%AC%D9%8A%D8%B4-%D8%A7%D9%84%D8%A5%D8%B3%D8%B1%D8%A7%D8%A6%D9%8A%D9%84%D9%8A-%D9%8A%D9%82%D8%AA%D9%84-%D8%B7%D9%81%D9%84%D8%A9-%D9%81%D9%84%D8%B3%D8%B7%D9%8A%D9%86%D9%8A%D8%A9-%D9%88%D9%8A%D9%86%D8%B3%D9%81-%D9%85%D8%A8%D8%A7%D9%86%D9%8D-%D8%B4%D9%85%D8%A7%D9%84%D9%8A-%D8%BA%D8%B2%D8%A9/4174168",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "WAFA — OCHA flood response across Gaza",
                    labelAr: "وفا — استجابة مكتب تنسيق الشؤون الإنسانية للفيضانات في قطاع غزة",
                    url: "https://english.wafa.ps/Pages/Details/178254",
                    publicationDate: "2026-12-30"
                }
            ]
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
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "From December 25 through 27, Israeli forces continued incursions and held positions in Beit Hanoun and Beit Lahia in the northern and eastern parts of North Gaza Governorate, according to daily reports from the Palestinian Negotiations Affairs Department.",
                "The department recorded the Beit Hanoun (Erez) crossing as closed on each of those three days. Civilians could not use the crossing, and it remained unavailable as a route for humanitarian deliveries.",
                "Gaza Strip-wide flood relief",
                "On December 30, WAFA reported that UN humanitarian partners recorded flooding at 16 displacement sites across Gaza. It affected 586 families, more than 3,100 people, and damaged at least 67 tents. These figures cover the Gaza Strip as a whole.",
                "Crews cleared drains, pumped out water and reinforced shelters with more than 10,000 sandbags. OCHA reported that shortages of fuel, pumps, heavy equipment and spare parts limited the response."
            ].join("\n\n"),
            textAr: [
                "أفادت دائرة شؤون المفاوضات الفلسطينية في تقاريرها اليومية بأن القوات الإسرائيلية واصلت توغلها وتمركزها في بلدتي بيت حانون وبيت لاهيا شمال محافظة شمال غزة وشرقها من 25 إلى 27 ديسمبر.",
                "وسجّلت الدائرة إغلاق معبر بيت حانون (إيريز) في كل يوم من الأيام الثلاثة، ما حال دون استخدام المدنيين للمعبر ودخول المساعدات الإنسانية عبره.",
                "الإغاثة من الفيضانات على مستوى قطاع غزة",
                "نقلت وفا في 30 ديسمبر عن شركاء الأمم المتحدة في العمل الإنساني أن الفيضانات طالت 16 موقعاً للنزوح في قطاع غزة، وتضررت منها 586 أسرة تضم أكثر من 3100 شخص، ولحقت أضرار بما لا يقل عن 67 خيمة. وتشمل هذه الأرقام القطاع بأكمله.",
                "نظفت فرق الإغاثة قنوات التصريف وضخت المياه المتجمعة وعززت مواقع النزوح بأكثر من 10 آلاف كيس رمل. وأفاد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية بأن نقص الوقود والمضخات والآليات الثقيلة وقطع الغيار حدّ من قدرة الفرق على الاستجابة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Negotiations Affairs Department — daily report",
                    labelAr: "دائرة شؤون المفاوضات الفلسطينية — التقرير اليومي",
                    url: "https://www.nad.ps/ar/violations-reports/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9-%D9%83%D8%A7%D9%86%D9%88%D9%86-%D8%A7%D9%84%D8%A3%D9%88%D9%84-26-2026",
                    publicationDate: "2026-12-26"
                },
                {
                    labelEn: "Palestinian Negotiations Affairs Department — daily report",
                    labelAr: "دائرة شؤون المفاوضات الفلسطينية — التقرير اليومي",
                    url: "https://www.nad.ps/ar/violations-reports/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9-%D9%83%D8%A7%D9%86%D9%88%D9%86-%D8%A7%D9%84%D8%A3%D9%88%D9%84-27-2026",
                    publicationDate: "2026-12-27"
                },
                {
                    labelEn: "Palestinian Negotiations Affairs Department — daily report",
                    labelAr: "دائرة شؤون المفاوضات الفلسطينية — التقرير اليومي",
                    url: "https://www.nad.ps/ar/violations-reports/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9-%D9%83%D8%A7%D9%86%D9%88%D9%86-%D8%A7%D9%84%D8%A3%D9%88%D9%84-28-2026",
                    publicationDate: "2026-12-28"
                },
                {
                    labelEn: "WAFA — OCHA flood response across Gaza",
                    labelAr: "وفا — استجابة مكتب تنسيق الشؤون الإنسانية للفيضانات في قطاع غزة",
                    url: "https://english.wafa.ps/Pages/Details/178254",
                    publicationDate: "2026-12-30"
                }
            ]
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
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "On December 25, an Israeli drone attack near Darabeh roundabout in Al-Naser, northern Gaza City, critically injured a Palestinian, according to the Palestinian Centre for Human Rights (PCHR).",
                "That morning, Israeli forces continued demolishing homes and civilian facilities in eastern Gaza City. PCHR documented the destruction in Shuja’iyya and Al-Tuffah. Families who had fled lost more places to return to, and damage to neighbourhood infrastructure made restoring services harder.",
                "On December 26, brothers Kamal Taysir Mohammed Ba’aloushah, 34, and Ra’fat Taysir Mohammed Ba’aloushah, 41, were clearing rubble from their destroyed home with their cousin Issam Mahmoud Mohammed Ba’aloushah, 42. They planned to pitch tents there for their families. PCHR reported that an Israeli drone strike near Al-Rantisi Mosque in Al-Saftawi killed Issam and Kamal. Ra’fat died of his injuries about an hour later.",
                "On December 27, Israeli forces shot Lana Fo’ad Jameel al-Najjar, 11, as she returned from school near Al-Qastal Towers in eastern Gaza City, according to PCHR. Displaced from Jabalia refugee camp, she had been living near the towers. She died shortly after reaching Al-Aqsa Martyrs Hospital in Deir al-Balah.",
                "On December 28, Anadolu Agency reported the death of nurse Anwar Nahed Abu Riala, 42. A medical source at al-Shifa Hospital said he had been shot by Israeli forces in Al-Sudaniya, northwest of Gaza City.",
                "Gaza Strip-wide relief and healthcare, December 28",
                "OCHA reported that flooding and cold threatened families living in tents and makeshift shelters. UNRWA equipped 18 health centres and medical points with infant warmers and helped caregivers protect newborns from the cold. Across the Strip, it provided care through 13 health centres, 24 medical points and 54 mobile medical teams.",
                "The UN Development Programme delivered more than 700 truckloads of crushed concrete to over 500 sites across Gaza. Crews raised the ground around shelters and hospitals to reduce flood risk and rebuilt coastal roads to keep aid routes open. During 2026, the programme collected and managed 830,000 tonnes of solid waste across the Strip.",
                "The World Food Programme warned that funding shortages were forcing it to cut food rations."
            ].join("\n\n"),
            textAr: [
                "في 25 ديسمبر، أصيب فلسطيني بجروح حرجة إثر استهدافه بمسيّرة إسرائيلية قرب دوار درابيه في حي النصر شمال مدينة غزة، وفقاً للمركز الفلسطيني لحقوق الإنسان.",
                "وفجر ذلك اليوم، واصلت القوات الإسرائيلية نسف المنازل والمنشآت المدنية شرق مدينة غزة. ووثّق المركز الدمار في حيي الشجاعية والتفاح. وقلّص تدمير المنازل فرص عودة الأسر النازحة، فيما زاد تضرر البنية التحتية من صعوبة إعادة الخدمات إلى الحيين.",
                "في 26 ديسمبر، كان الشقيقان كمال تيسير محمد بعلوشة، 34 عاماً، ورأفت تيسير محمد بعلوشة، 41 عاماً، يزيلان ركام منزلهما المدمّر مع ابن عمهما عصام محمود محمد بعلوشة، 42 عاماً، تمهيداً لنصب خيام تؤوي أسرهم. وأفاد المركز بأن قصفاً بمسيّرة إسرائيلية قرب مسجد الرنتيسي في حي الصفطاوي أسفر عن استشهاد عصام وكمال. وبعد نحو ساعة استشهد رأفت متأثراً بجراحه.",
                "في 27 ديسمبر، أطلقت القوات الإسرائيلية النار على الطفلة لانا فؤاد جميل النجار، 11 عاماً، أثناء عودتها من المدرسة قرب أبراج القسطل شرق مدينة غزة، وفقاً للمركز. وكانت لانا قد نزحت من مخيم جباليا إلى محيط الأبراج. واستشهدت بعد وقت قصير من وصولها إلى مستشفى شهداء الأقصى في دير البلح.",
                "في 28 ديسمبر، أفادت وكالة الأناضول باستشهاد الممرض أنور ناهض أبو ريالة، 42 عاماً. ونقلت عن مصدر طبي في مستشفى الشفاء أنه أصيب برصاص القوات الإسرائيلية في منطقة السودانية شمال غربي مدينة غزة.",
                "الإغاثة والرعاية الصحية على مستوى قطاع غزة في 28 ديسمبر",
                "أفاد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية بأن الفيضانات والبرد يهددان الأسر المقيمة في الخيام والمآوي المؤقتة. وجهّزت الأونروا 18 مركزاً ونقطة صحية بأجهزة لتدفئة الرضّع، وساعدت الأهالي على حماية حديثي الولادة من البرد. وقدّمت الرعاية في أنحاء القطاع عبر 13 مركزاً صحياً و24 نقطة طبية و54 فريقاً طبياً متنقلاً.",
                "نقل برنامج الأمم المتحدة الإنمائي أكثر من 700 حمولة شاحنة من الخرسانة المكسّرة إلى أكثر من 500 موقع في أنحاء القطاع. ورفعت الفرق منسوب الأرض حول المآوي والمستشفيات للحد من خطر الفيضانات وأعادت تأهيل الطرق الساحلية لضمان وصول المساعدات. وخلال عام 2026، جمع البرنامج 830 ألف طن من النفايات الصلبة في القطاع وتولّى إدارتها.",
                "وحذّر برنامج الأغذية العالمي من أن نقص التمويل يضطره إلى تقليص الحصص الغذائية."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Centre for Human Rights — Gaza attacks, English edition",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — الاعتداءات على غزة، النسخة الإنجليزية",
                    url: "https://pchrgaza.org/ongoing-genocide-israel-kills-16-palestinians-and-continues-destruction-and-forcible-displacement-in-gaza-strip/",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights — Gaza attacks, Arabic edition",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — الاعتداءات على غزة، النسخة العربية",
                    url: "https://pchrgaza.org/ar/%D8%A7%D9%84%D8%A5%D8%A8%D8%A7%D8%AF%D8%A9-%D8%A7%D9%84%D8%AC%D9%85%D8%A7%D8%B9%D9%8A%D8%A9-%D9%85%D8%B3%D8%AA%D9%85%D8%B1%D8%A9-%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D9%84%D8%A7%D9%84-%D9%8A%D9%82%D8%AA/",
                    publicationDate: "2026-12-28"
                },
                {
                    labelEn: "Anadolu Agency — death of nurse Anwar Abu Riala",
                    labelAr: "وكالة الأناضول — استشهاد الممرض أنور أبو ريالة",
                    url: "https://m.aa.com.tr/ar/%D9%81%D9%84%D8%B3%D8%B7%D9%8A%D9%86/%D8%BA%D8%B2%D8%A9-%D8%AD%D8%B5%D9%8A%D9%84%D8%A9-%D9%82%D8%AA%D9%84%D9%89-%D8%A7%D9%84%D8%A5%D8%A8%D8%A7%D8%AF%D8%A9-%D8%A7%D9%84%D8%A5%D8%B3%D8%B1%D8%A7%D8%A6%D9%8A%D9%84%D9%8A%D8%A9-%D8%AA%D8%B1%D8%AA%D9%81%D8%B9-%D8%A5%D9%84%D9%89-75-%D8%A3%D9%84%D9%81%D8%A7/4173569",
                    publicationDate: "2026-12-28"
                },
                {
                    labelEn: "OCHA — humanitarian response across Gaza",
                    labelAr: "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — الاستجابة الإنسانية في قطاع غزة",
                    url: "https://www.unocha.org/news/todays-top-news-sudan-ukraine-yemen-occupied-palestinian-territory",
                    publicationDate: "2026-12-28"
                }
            ]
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
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "Israeli forces continued demolishing homes and civilian infrastructure in Shuja’iyya and neighbouring Al-Tuffah early on December 25. The Palestinian Centre for Human Rights documented at least four demolition operations across the two neighbourhoods between the evening of December 24 and early December 25.",
                "Each demolition leaves displaced families with fewer homes to return to. Damage to neighbourhood facilities also makes it harder to restore basic services, prolonging families’ reliance on tents and temporary shelters.",
                "On December 28, Israeli forces remained in parts of Shuja’iyya, according to the Palestinian Negotiations Affairs Department’s December 29 report.",
                "Gaza Strip-wide assistance reported by OCHA on December 28",
                "As winter rains flooded displacement sites, the UN Development Programme delivered more than 700 truckloads of crushed concrete to over 500 locations across Gaza. Crews raised ground levels at shelters and hospitals and restored coastal roads to keep routes open for aid. The programme also collected and managed 830,000 tonnes of solid waste in Gaza in 2026.",
                "The World Food Programme warned that funding shortages were forcing it to reduce food rations for families already facing flooding and cold in inadequate shelters.",
                "Across the Gaza Strip, UNRWA equipped 18 health centres and medical points with infant warmers. It continued to provide care through 13 health centres, 24 medical points and 54 mobile medical teams. Cold nights put newborns at particular risk in makeshift shelters."
            ].join("\n\n"),
            textAr: [
                "واصلت القوات الإسرائيلية فجر 25 ديسمبر نسف منازل ومنشآت مدنية في حيي الشجاعية والتفاح المتجاورين. ووثّق المركز الفلسطيني لحقوق الإنسان أربع عمليات نسف على الأقل في الحيين بين مساء 24 ديسمبر وفجر اليوم التالي.",
                "تقلّص عمليات النسف عدد المنازل التي يمكن للأسر النازحة العودة إليها. كما يعرقل تضرر مرافق الحي استعادة الخدمات الأساسية ويطيل أمد إقامة الأسر في الخيام والمآوي المؤقتة.",
                "أفادت دائرة شؤون المفاوضات الفلسطينية في تقريرها الصادر في 29 ديسمبر بأن القوات الإسرائيلية واصلت تمركزها في أجزاء من حي الشجاعية يوم 28 ديسمبر.",
                "المساعدات على مستوى قطاع غزة بحسب تقرير مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية في 28 ديسمبر",
                "مع غمر أمطار الشتاء مواقع النزوح، نقل برنامج الأمم المتحدة الإنمائي أكثر من 700 حمولة شاحنة من الخرسانة المكسّرة إلى أكثر من 500 موقع في القطاع. ورفعت الفرق منسوب الأرض عند المآوي والمستشفيات وأعادت تأهيل الطرق الساحلية لتسهيل وصول المساعدات. كما جمع البرنامج وعالج 830 ألف طن من النفايات الصلبة في القطاع خلال عام 2026.",
                "حذّر برنامج الأغذية العالمي من أن نقص التمويل اضطره إلى تقليص الحصص الغذائية للأسر التي تواجه الفيضانات والبرد في مآوٍ لا توفر لها الحماية الكافية.",
                "جهّزت الأونروا 18 مركزاً ونقطة صحية في قطاع غزة بأجهزة لتدفئة الرضّع. وواصلت تقديم الرعاية عبر 13 مركزاً صحياً و24 نقطة طبية و54 فريقاً طبياً متنقلاً. ويشتد خطر البرد ليلاً على حديثي الولادة في المآوي المؤقتة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Centre for Human Rights — Gaza attacks, English edition",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — الاعتداءات على غزة، النسخة الإنجليزية",
                    url: "https://pchrgaza.org/ongoing-genocide-israel-kills-16-palestinians-and-continues-destruction-and-forcible-displacement-in-gaza-strip/",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Palestinian Negotiations Affairs Department — daily report",
                    labelAr: "دائرة شؤون المفاوضات الفلسطينية — التقرير اليومي",
                    url: "https://www.nad.ps/ar/violations-reports/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9-%D9%83%D8%A7%D9%86%D9%88%D9%86-%D8%A7%D9%84%D8%A3%D9%88%D9%84-29-2026",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "OCHA — humanitarian response across Gaza",
                    labelAr: "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — الاستجابة الإنسانية في قطاع غزة",
                    url: "https://www.unocha.org/news/todays-top-news-sudan-ukraine-yemen-occupied-palestinian-territory",
                    publicationDate: "2026-12-28"
                }
            ]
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
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "On December 28, Israeli forces remained in parts of Zeitoun, according to the Palestinian Negotiations Affairs Department’s December 29 report.",
                "On December 29, Gaza News Live reported that heavy artillery shells fell in the eastern part of Zeitoun in Gaza City.",
                "Gaza Strip-wide assistance reported by OCHA on December 28",
                "The World Food Programme warned that funding shortages were forcing it to reduce food rations for families already facing flooding and cold in inadequate shelters.",
                "Across the Gaza Strip, UNRWA equipped 18 health centres and medical points with infant warmers. It continued to provide care through 13 health centres, 24 medical points and 54 mobile medical teams. Cold nights put newborns at particular risk in makeshift shelters.",
                "As winter rains flooded displacement sites, the UN Development Programme delivered more than 700 truckloads of crushed concrete to over 500 locations across Gaza. Crews raised ground levels at shelters and hospitals and restored coastal roads to keep routes open for aid. The programme also collected and managed 830,000 tonnes of solid waste in Gaza in 2026."
            ].join("\n\n"),
            textAr: [
                "أفادت دائرة شؤون المفاوضات الفلسطينية في تقريرها الصادر في 29 ديسمبر بأن القوات الإسرائيلية واصلت تمركزها في أجزاء من حي الزيتون يوم 28 ديسمبر.",
                "وفي 29 ديسمبر أفاد موقع غزة نيوز لايف بسقوط قذائف مدفعية ثقيلة في المناطق الشرقية من حي الزيتون بمدينة غزة.",
                "المساعدات على مستوى قطاع غزة بحسب تقرير مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية في 28 ديسمبر",
                "حذّر برنامج الأغذية العالمي من أن نقص التمويل اضطره إلى تقليص الحصص الغذائية للأسر التي تواجه الفيضانات والبرد في مآوٍ لا توفر لها الحماية الكافية.",
                "جهّزت الأونروا 18 مركزاً ونقطة صحية في قطاع غزة بأجهزة لتدفئة الرضّع. وواصلت تقديم الرعاية عبر 13 مركزاً صحياً و24 نقطة طبية و54 فريقاً طبياً متنقلاً. ويشتد خطر البرد ليلاً على حديثي الولادة في المآوي المؤقتة.",
                "مع غمر أمطار الشتاء مواقع النزوح، نقل برنامج الأمم المتحدة الإنمائي أكثر من 700 حمولة شاحنة من الخرسانة المكسّرة إلى أكثر من 500 موقع في القطاع. ورفعت الفرق منسوب الأرض عند المآوي والمستشفيات وأعادت تأهيل الطرق الساحلية لتسهيل وصول المساعدات. كما جمع البرنامج وعالج 830 ألف طن من النفايات الصلبة في القطاع خلال عام 2026."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Negotiations Affairs Department — daily report",
                    labelAr: "دائرة شؤون المفاوضات الفلسطينية — التقرير اليومي",
                    url: "https://www.nad.ps/ar/violations-reports/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9-%D9%83%D8%A7%D9%86%D9%88%D9%86-%D8%A7%D9%84%D8%A3%D9%88%D9%84-29-2026",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Gaza News Live — artillery fire in eastern Zeitoun",
                    labelAr: "غزة نيوز لايف — قصف مدفعي شرق الزيتون",
                    url: "https://gazanews.live/en/news/9476",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "OCHA — humanitarian response across Gaza",
                    labelAr: "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — الاستجابة الإنسانية في قطاع غزة",
                    url: "https://www.unocha.org/news/todays-top-news-sudan-ukraine-yemen-occupied-palestinian-territory",
                    publicationDate: "2026-12-28"
                }
            ]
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
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "On December 26, an Israeli drone struck the roof of the Abdel Bari family’s home near Shuhaibar School in Al-Shati refugee camp, according to the Palestinian Centre for Human Rights. The strike killed Ahmed Abdel Kareem Jom’ah al-Ju’eiber, 35, and his nephew Ibrahim Mos’ab Adel Kareem al-Ju’eiber, 26.",
                "A medical source at al-Shifa Medical Complex told WAFA that the hospital received the bodies of both men and several people wounded in the strike.",
                "Gaza Strip-wide assistance reported by OCHA on December 28",
                "Across the Gaza Strip, UNRWA equipped 18 health centres and medical points with infant warmers. It continued to provide care through 13 health centres, 24 medical points and 54 mobile medical teams. Cold nights put newborns at particular risk in makeshift shelters.",
                "The World Food Programme warned that funding shortages were forcing it to reduce food rations for families already facing flooding and cold in inadequate shelters.",
                "As winter rains flooded displacement sites, the UN Development Programme delivered more than 700 truckloads of crushed concrete to over 500 locations across Gaza. Crews raised ground levels at shelters and hospitals and restored coastal roads to keep routes open for aid. The programme also collected and managed 830,000 tonnes of solid waste in Gaza in 2026."
            ].join("\n\n"),
            textAr: [
                "وثّق المركز الفلسطيني لحقوق الإنسان استهداف مسيّرة إسرائيلية سطح منزل لعائلة عبد الباري قرب مدرسة شحيبر في مخيم الشاطئ يوم 26 ديسمبر. واستشهد في القصف أحمد عبد الكريم جمعة الجعبير، 35 عاماً، وابن شقيقه إبراهيم مصعب عبد الكريم الجعبير، 26 عاماً.",
                "ونقلت وكالة وفا عن مصدر طبي في مجمع الشفاء الطبي أن المجمع استقبل جثماني الشهيدين وعدداً من الجرحى إثر القصف.",
                "المساعدات على مستوى قطاع غزة بحسب تقرير مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية في 28 ديسمبر",
                "جهّزت الأونروا 18 مركزاً ونقطة صحية في قطاع غزة بأجهزة لتدفئة الرضّع. وواصلت تقديم الرعاية عبر 13 مركزاً صحياً و24 نقطة طبية و54 فريقاً طبياً متنقلاً. ويشتد خطر البرد ليلاً على حديثي الولادة في المآوي المؤقتة.",
                "حذّر برنامج الأغذية العالمي من أن نقص التمويل اضطره إلى تقليص الحصص الغذائية للأسر التي تواجه الفيضانات والبرد في مآوٍ لا توفر لها الحماية الكافية.",
                "مع غمر أمطار الشتاء مواقع النزوح، نقل برنامج الأمم المتحدة الإنمائي أكثر من 700 حمولة شاحنة من الخرسانة المكسّرة إلى أكثر من 500 موقع في القطاع. ورفعت الفرق منسوب الأرض عند المآوي والمستشفيات وأعادت تأهيل الطرق الساحلية لتسهيل وصول المساعدات. كما جمع البرنامج وعالج 830 ألف طن من النفايات الصلبة في القطاع خلال عام 2026."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "WAFA — drone strike in Al-Shati camp",
                    labelAr: "وفا — قصف بمسيّرة في مخيم الشاطئ",
                    url: "https://english.wafa.ps/Pages/Details/178125",
                    publicationDate: "2026-12-26"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights — Gaza attacks, Arabic edition",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — الاعتداءات على غزة، النسخة العربية",
                    url: "https://pchrgaza.org/ar/%D8%A7%D9%84%D8%A5%D8%A8%D8%A7%D8%AF%D8%A9-%D8%A7%D9%84%D8%AC%D9%85%D8%A7%D8%B9%D9%8A%D8%A9-%D9%85%D8%B3%D8%AA%D9%85%D8%B1%D8%A9-%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D9%84%D8%A7%D9%84-%D9%8A%D9%82%D8%AA/",
                    publicationDate: "2026-12-28"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights — Gaza attacks, English edition",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — الاعتداءات على غزة، النسخة الإنجليزية",
                    url: "https://pchrgaza.org/ongoing-genocide-israel-kills-16-palestinians-and-continues-destruction-and-forcible-displacement-in-gaza-strip/",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "OCHA — humanitarian response across Gaza",
                    labelAr: "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — الاستجابة الإنسانية في قطاع غزة",
                    url: "https://www.unocha.org/news/todays-top-news-sudan-ukraine-yemen-occupied-palestinian-territory",
                    publicationDate: "2026-12-28"
                }
            ]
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
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "Gaza News Live reported that Israeli naval vessels fired toward Palestinian fishing boats off Deir al-Balah on December 26. On December 27, Israeli military vehicles fired heavily along Kissufim Street east of the city.",
                "On December 29, Gaza News Live reported that a young man seriously wounded by Israeli sniper fire in Wadi al-Salqa reached Al-Aqsa Martyrs Hospital. That evening, Israeli tank fire reached homes on Abu Oraif Street.",
                "On December 30, Sawa News Agency reported that Al-Aqsa Martyrs Hospital had received a person wounded by Israeli gunfire east of Deir al-Balah.",
                "Deir al-Balah Municipality warned that flooding threatened displacement camps. With machinery and pumping equipment out of service, municipal crews struggled to remove standing water and answer emergency calls. Damaged tents offered little protection from the rain.",
                "Across Gaza, sewage from damaged pipes mixed with floodwater, making safe water harder to obtain. WAFA reported on December 30 that relief teams were clearing drains and pumping out water. Shortages of pumps, fuel, heavy machinery and spare parts limited their reach, while restrictions on supplies hindered shelter repairs."
            ].join("\n\n"),
            textAr: [
                "أفاد موقع غزة نيوز لايف بأن الزوارق الإسرائيلية أطلقت النار باتجاه مراكب الصيادين الفلسطينيين قبالة ساحل دير البلح في 26 ديسمبر. وفي 27 ديسمبر أطلقت آليات عسكرية إسرائيلية النار بكثافة في شارع كيسوفيم شرق المدينة.",
                "وفي 29 ديسمبر أفاد الموقع بوصول شاب إلى مستشفى شهداء الأقصى مصاباً بجروح خطرة برصاص قناصة إسرائيليين في وادي السلقا. وفي المساء طالت نيران الدبابات الإسرائيلية منازل في شارع أبو عريف.",
                "وفي 30 ديسمبر نقلت وكالة سوا الإخبارية عن مستشفى شهداء الأقصى أنه استقبل مصاباً برصاص القوات الإسرائيلية شرق دير البلح.",
                "حذّرت بلدية دير البلح من خطر السيول على مخيمات النزوح. وأعاق تعطّل آليات ومعدات لشفط المياه جهود طواقم البلدية لإزالة المياه المتجمعة والاستجابة لنداءات الطوارئ. ولم توفر الخيام المتضررة حماية كافية من المطر.",
                "وعلى مستوى قطاع غزة، اختلطت مياه الصرف المتسربة من الشبكات المتضررة بمياه السيول، ما زاد صعوبة الحصول على مياه نظيفة. وأفادت وفا في 30 ديسمبر بأن فرق الإغاثة كانت تنظف قنوات التصريف وتشفط المياه. وحدّ نقص المضخات والوقود والآليات الثقيلة وقطع الغيار من قدرتها على الاستجابة، فيما أعاقت القيود على دخول الإمدادات إصلاح المآوي."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Gaza News Live — fire on fishing boats",
                    labelAr: "غزة نيوز لايف — إطلاق النار على مراكب الصيادين",
                    url: "https://gazanews.live/news/8957",
                    publicationDate: "2026-12-26"
                },
                {
                    labelEn: "Gaza News Live — gunfire east of Deir al-Balah",
                    labelAr: "غزة نيوز لايف — إطلاق نار شرق دير البلح",
                    url: "https://gazanews.live/en/news/9170",
                    publicationDate: "2026-12-27"
                },
                {
                    labelEn: "Gaza News Live — serious injury in Wadi al-Salqa",
                    labelAr: "غزة نيوز لايف — إصابة خطرة في وادي السلقا",
                    url: "https://gazanews.live/news/9415",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Gaza News Live — December 29 dispatches",
                    labelAr: "غزة نيوز لايف — أخبار 29 ديسمبر",
                    url: "https://gazanews.live/en/day/2026-12-29",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Sawa News Agency — Bureij and Deir al-Balah",
                    labelAr: "وكالة سوا الإخبارية — البريج ودير البلح",
                    url: "https://palsawa.com/en/palestinian-news/2026/12/30/gaza-one-killed-and-tents-targeted-amid-ongoing-ceasefire-violations",
                    publicationDate: "2026-12-30"
                },
                {
                    labelEn: "Youm7 — Deir al-Balah municipal flood warning",
                    labelAr: "اليوم السابع — تحذير بلدية دير البلح من السيول",
                    url: "https://www.youm7.com/story/2026/12/29/%D8%BA%D8%B2%D8%A9-%D8%AA%D8%B9%D8%A7%D9%86%D9%8A-%D9%85%D8%B9-%D9%85%D9%86%D8%AE%D9%81%D8%B6-%D8%AC%D9%88%D9%8A-%D8%AC%D8%AF%D9%8A%D8%AF-180-%D9%85%D8%AE%D9%8A%D9%85%D8%A7-%D9%84%D9%84%D9%86%D8%A7%D8%B2%D8%AD%D9%8A%D9%86-%D9%85%D9%87%D8%AF%D8%AF%D8%A9/7672284",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Palestine Media Agency — attacks and winter storm response",
                    labelAr: "وكالة فلسطين الإعلامية — الاعتداءات والاستجابة للمنخفض الجوي",
                    url: "https://pmedia.ps/2026/12/29/new-weather-front-worsens-plight-of-displaced-in-gaza-amid-acute-shortages-threatening-flooding-and-collapses/?lang=en",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "WAFA — OCHA flood response across Gaza",
                    labelAr: "وفا — استجابة مكتب تنسيق الشؤون الإنسانية للفيضانات في قطاع غزة",
                    url: "https://english.wafa.ps/Pages/Details/178254",
                    publicationDate: "2026-12-30"
                }
            ]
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
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "On December 29, medical sources told WAFA that a Palestinian had died of injuries from Israeli shelling of Nuseirat refugee camp. Sawa News Agency and Safa identified him as Ibrahim al-Ghandour and reported that he was wounded three days earlier in the Egyptian camp northwest of Nuseirat.",
                "Palestine Media Agency also reported shelling of a tent sheltering displaced people in Nuseirat. The account did not establish whether the tent strike was connected to al-Ghandour’s injuries.",
                "Across Gaza, families in storm-damaged tents struggled to keep bedding dry and children warm. Restrictions on bringing in replacement shelters left families exposed to further rain. On December 28, the UN humanitarian office reported that funding shortages were forcing the World Food Programme to cut food rations."
            ].join("\n\n"),
            textAr: [
                "أفادت مصادر طبية لوكالة وفا في 29 ديسمبر باستشهاد فلسطيني متأثراً بجراحه في قصف إسرائيلي على مخيم النصيرات. وذكرت وكالتا سوا وصفا أن الشهيد هو إبراهيم الغندور، وأنه أصيب قبل ثلاثة أيام في المخيم المصري شمال غربي النصيرات.",
                "وأفادت وكالة فلسطين الإعلامية أيضاً بقصف خيمة تؤوي نازحين في النصيرات. ولم يتضح ما إذا كان قصف الخيمة مرتبطاً بإصابة الغندور.",
                "وفي أنحاء قطاع غزة، واجهت الأسر في الخيام المتضررة صعوبة في إبقاء الأغطية جافة وتدفئة الأطفال. وأبقت القيود على إدخال مآوٍ بديلة الأسر عرضة للأمطار. وفي 28 ديسمبر أفاد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية بأن نقص التمويل اضطر برنامج الأغذية العالمي إلى تقليص الحصص الغذائية."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "WAFA — Nuseirat and Maghazi",
                    labelAr: "وفا — النصيرات والمغازي",
                    url: "https://english.wafa.ps/Pages/Details/178243",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Sawa News Agency — Al-Aqsa Martyrs Hospital reports",
                    labelAr: "وكالة سوا الإخبارية — إفادات مستشفى شهداء الأقصى",
                    url: "https://palsawa.com/local/2026/12/29/%D8%A7%D8%B3%D8%AA%D8%B4%D9%87%D8%A7%D8%AF-%D9%85%D9%88%D8%A7%D8%B7%D9%86-%D9%85%D8%AA%D8%A3%D8%AB%D8%B1%D8%A7-%D8%A8%D8%AC%D8%B1%D8%A7%D8%AD%D9%87",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Safa — death following the Egyptian camp strike",
                    labelAr: "وكالة صفا — استشهاد مواطن متأثراً بإصابته في المخيم المصري",
                    url: "https://safa.ps/post/427911/%D8%B4%D9%87%D9%8A%D8%AF-%D9%85%D8%AA%D8%A3%D8%AB%D8%B1-%D8%A7-%D8%A8%D8%AC%D8%B1%D9%88%D8%AD%D9%87-%D9%88%D9%85%D8%B5%D8%A7%D8%A8%D9%88%D9%86-%D8%A8%D9%86%D9%8A%D8%B1%D8%A7%D9%86-%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D9%84%D8%A7%D9%84-%D9%88%D8%B9%D9%85%D9%84%D9%8A%D8%A7%D8%AA-%D9%86%D8%B3%D9%81-%D9%85%D8%B9-%D8%AA%D9%88%D8%A7%D8%B5%D9%84-%D8%AE%D8%B1%D9%88%D9%82%D8%A7%D8%AA%D9%87-%D9%81%D9%8A-%D8%A7%D9%84%D9%82%D8%B7%D8%A7%D8%B9",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Palestine Media Agency — attacks and winter storm response",
                    labelAr: "وكالة فلسطين الإعلامية — الاعتداءات والاستجابة للمنخفض الجوي",
                    url: "https://pmedia.ps/2026/12/29/new-weather-front-worsens-plight-of-displaced-in-gaza-amid-acute-shortages-threatening-flooding-and-collapses/?lang=en",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "OCHA — humanitarian response across Gaza",
                    labelAr: "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — الاستجابة الإنسانية في قطاع غزة",
                    url: "https://www.unocha.org/news/todays-top-news-sudan-ukraine-yemen-occupied-palestinian-territory",
                    publicationDate: "2026-12-28"
                }
            ]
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
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "On December 29, Gaza News Live reported Israeli artillery shelling in northern Bureij refugee camp, accompanied by gunfire from military vehicles and drones.",
                "December 30 — Fatal attack on a residential property: An Israeli airstrike struck a residential property belonging to the Salah family in Bureij refugee camp, killing two Palestinians and injuring nine others, according to medical sources cited by WAFA.",
                "The deceased were identified as Baraa Hassan Taha and Bilal Radwan al-Sharif. Casualties were transported to Al-Awda Hospital and Al-Aqsa Martyrs Hospital.",
                "Palestine Media Agency reported home demolitions in Bureij, leaving displaced families with fewer places to shelter. Across Gaza, winter flooding damaged tents and sewage overflows threatened families’ health. Relief teams reinforced displacement sites with sandbags, but equipment and fuel shortages slowed drainage work."
            ].join("\n\n"),
            textAr: [
                "أفاد موقع غزة نيوز لايف في 29 ديسمبر بأن المدفعية الإسرائيلية قصفت شمال مخيم البريج بالتزامن مع إطلاق نار من آليات عسكرية وطائرات مسيّرة.",
                "30 ديسمبر — قصف دامٍ لمنزل سكني: استهدف قصف جوي إسرائيلي منزلاً سكنياً يعود لعائلة صلاح في مخيم البريج، ما أسفر عن استشهاد مواطنين فلسطينيين وإصابة تسعة آخرين، وفقاً لمصادر طبية نقلت عنها وكالة وفا.",
                "والشهيدان هما براء حسن طه وبلال رضوان الشريف. ونُقل الضحايا والمصابون إلى مستشفى العودة ومستشفى شهداء الأقصى.",
                "وأفادت وكالة فلسطين الإعلامية بنسف منازل في البريج، ما قلّص خيارات الإيواء أمام الأسر النازحة. وفي أنحاء القطاع أضرّت السيول بالخيام وهدد طفح مياه الصرف الصحي صحة الأسر. وعزّزت فرق الإغاثة مواقع النزوح بأكياس الرمل، لكن نقص المعدات والوقود أبطأ تصريف المياه."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Gaza News Live — December 29 dispatches",
                    labelAr: "غزة نيوز لايف — أخبار 29 ديسمبر",
                    url: "https://gazanews.live/en/day/2026-12-29",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "WAFA — Bureij casualty figures",
                    labelAr: "وفا — حصيلة قصف البريج",
                    url: "https://english.wafa.ps/Pages/Details/178268",
                    publicationDate: "2026-12-30"
                },
                {
                    labelEn: "Sanad News Agency — victims of the Salah family home strike",
                    labelAr: "وكالة سند للأنباء — شهيدا قصف منزل عائلة صلاح",
                    url: "https://snd.ps/post/300490/",
                    publicationDate: "2026-12-30"
                },
                {
                    labelEn: "Anadolu Agency — hospital transfers",
                    labelAr: "وكالة الأناضول — نقل الضحايا إلى المستشفيات",
                    url: "https://h.aa.com.tr/en/middle-east/3-palestinians-killed-11-injured-in-israeli-attacks-in-gaza-despite-ceasefire/4176171",
                    publicationDate: "2026-12-30"
                },
                {
                    labelEn: "Palestine Media Agency — attacks and winter storm response",
                    labelAr: "وكالة فلسطين الإعلامية — الاعتداءات والاستجابة للمنخفض الجوي",
                    url: "https://pmedia.ps/2026/12/29/new-weather-front-worsens-plight-of-displaced-in-gaza-amid-acute-shortages-threatening-flooding-and-collapses/?lang=en",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "WAFA — OCHA flood response across Gaza",
                    labelAr: "وفا — استجابة مكتب تنسيق الشؤون الإنسانية للفيضانات في قطاع غزة",
                    url: "https://english.wafa.ps/Pages/Details/178254",
                    publicationDate: "2026-12-30"
                }
            ]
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
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "On December 29, WAFA reported that Israeli gunfire wounded Palestinians east of Maghazi refugee camp. Sawa News Agency reported that Al-Aqsa Martyrs Hospital received wounded people from the area. Palestine Media Agency described two people wounded in Israeli strikes there, one critically. These accounts may refer to the same patients.",
                "Residents appealed on December 29 for an ambulance station in Maghazi so that emergency crews could reach patients more quickly, according to Gaza News Live.",
                "Palestine Media Agency reported further home demolitions in Maghazi. Families forced to move need shelter within reach of emergency care. Across Gaza, damaged tents, flooding and shortages of functioning equipment have strained municipal emergency services."
            ].join("\n\n"),
            textAr: [
                "أفادت وكالة وفا في 29 ديسمبر بإصابة فلسطينيين برصاص القوات الإسرائيلية شرق مخيم المغازي. ونقلت وكالة سوا الإخبارية أن مستشفى شهداء الأقصى استقبل جرحى من المنطقة. وذكرت وكالة فلسطين الإعلامية أن شخصين أصيبا في قصف إسرائيلي هناك، أحدهما في حالة حرجة. وقد تتناول هذه التقارير المصابين أنفسهم.",
                "وفي 29 ديسمبر نقل موقع غزة نيوز لايف مناشدات محلية لإنشاء نقطة إسعاف في المغازي لتسريع وصول طواقم الطوارئ إلى المرضى والمصابين.",
                "وأفادت وكالة فلسطين الإعلامية باستمرار نسف المنازل في المغازي. وتحتاج الأسر المضطرة للنزوح إلى مآوٍ يسهل منها الوصول إلى الرعاية الطبية الطارئة. وعلى مستوى القطاع، زادت أضرار الخيام والفيضانات ونقص المعدات الصالحة للعمل الضغط على خدمات الطوارئ البلدية."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "WAFA — Nuseirat and Maghazi",
                    labelAr: "وفا — النصيرات والمغازي",
                    url: "https://english.wafa.ps/Pages/Details/178243",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Sawa News Agency — Al-Aqsa Martyrs Hospital reports",
                    labelAr: "وكالة سوا الإخبارية — إفادات مستشفى شهداء الأقصى",
                    url: "https://palsawa.com/local/2026/12/29/%D8%A7%D8%B3%D8%AA%D8%B4%D9%87%D8%A7%D8%AF-%D9%85%D9%88%D8%A7%D8%B7%D9%86-%D9%85%D8%AA%D8%A3%D8%AB%D8%B1%D8%A7-%D8%A8%D8%AC%D8%B1%D8%A7%D8%AD%D9%87",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Palestine Media Agency — attacks and winter storm response",
                    labelAr: "وكالة فلسطين الإعلامية — الاعتداءات والاستجابة للمنخفض الجوي",
                    url: "https://pmedia.ps/2026/12/29/new-weather-front-worsens-plight-of-displaced-in-gaza-amid-acute-shortages-threatening-flooding-and-collapses/?lang=en",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Gaza News Live — Maghazi ambulance station appeal",
                    labelAr: "غزة نيوز لايف — مناشدة لإنشاء نقطة إسعاف في المغازي",
                    url: "https://gazanews.live/en/news/9397",
                    publicationDate: "2026-12-29"
                }
            ]
        },
    },
    {
        id: "zawaida", nameEn: "Zawaida", nameAr: "الزوايدة",
        governorateId: "deir-al-balah", governorateEn: "Deir al-Balah", governorateAr: "دير البلح",
        backgroundEn: [
            "Zawaida, also spelled Al-Zawayda or Az-Zawayda, is a Palestinian municipality in the Deir al-Balah Governorate of the central Gaza Strip. It lies northeast of Deir al-Balah city and southwest of Nuseirat.",
            "Zawaida has its own municipal council and residential neighbourhoods. Agriculture, local trade and community services have long supported livelihoods here. The Palestinian Central Bureau of Statistics lists the locality as Az Zawayda under code 653180.",
        ].join("\n\n"),
        backgroundAr: [
            "الزوايدة بلدية فلسطينية في محافظة دير البلح وسط قطاع غزة، تقع شمال شرق مدينة دير البلح وجنوب غرب النصيرات.",
            "للزوايدة مجلسها البلدي وأحياؤها السكنية، وقد أسهمت الزراعة والتجارة المحلية والخدمات المجتمعية على مر السنين في توفير سبل العيش لسكانها. ويدرج الجهاز المركزي للإحصاء الفلسطيني الزوايدة ضمن تجمعات المحافظة بالرمز 653180.",
        ].join("\n\n"),
        sources: [
            {
                labelEn: "Zawaida Municipality — municipal services",
                labelAr: "بلدية الزوايدة — الخدمات البلدية",
                url: "https://www.zawaida.ps/",
            },
            {
                labelEn: "Palestinian Central Bureau of Statistics — Deir al-Balah localities, 2017–2026",
                labelAr: "الجهاز المركزي للإحصاء الفلسطيني — تجمعات محافظة دير البلح، 2017–2026",
                url: "https://microdata.pcbs.gov.ps/statisticsIndicatorsTables.aspx?lang=en&table_id=709",
            },
        ],
        locationMap: {
            titleEn: "Zawaida", titleAr: "الزوايدة",
            captionEn: "Approximate location of Zawaida", captionAr: "الموقع التقريبي للزوايدة",
            buttonLabelEn: "Open larger map of Zawaida", buttonLabelAr: "افتح خريطة أكبر للزوايدة",
            embedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=34.36074%2C31.42226%2C34.38074%2C31.43726&layer=mapnik&marker=31.42976%2C34.37074",
            largerMapUrl: "https://www.openstreetmap.org/?mlat=31.42976&mlon=34.37074#map=15/31.42976/34.37074",
        },
        weeklyRecap: {
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "On December 27, Gaza News Live reported that Zawaida municipal crews cleaned and serviced a sewage pump west of Al-Sawarha ahead of an approaching winter storm.",
                "On December 29, the Palestinian Information Center described a literacy class in a tent in Zawaida. A retired teacher was helping older residents and mothers learn to read and write despite the disruption of schooling and displacement.",
                "On December 30, Safa reported that the Ministry of Agriculture held a workshop for displaced women in Nablus camp in Zawaida. Participants learned how to grow leafy vegetables and basil in small spaces and turn household and plant waste into compost.",
                "Winter conditions in Deir al-Balah Governorate",
                "In nearby Deir al-Balah city, the municipality warned that flooding threatened displacement camps. A shortage of working pumps and machinery limited crews’ ability to clear standing water. Across the Gaza Strip, damaged tents left families exposed to rain, and sewage leaking from broken pipes contaminated floodwater.",
            ].join("\n\n"),
            textAr: [
                "في 27 ديسمبر، أفاد موقع غزة نيوز لايف بأن طواقم بلدية الزوايدة نظّفت مضخة الصرف الصحي غرب السوارحة وأجرت أعمال صيانة لها استعداداً للمنخفض الجوي المقبل.",
                "وفي 29 ديسمبر، نقل المركز الفلسطيني للإعلام مشاهد من درس لمحو الأمية في خيمة بالزوايدة، حيث يساعد معلّم متقاعد كبار السن وأمهات على تعلّم القراءة والكتابة في ظل النزوح وانقطاع التعليم.",
                "وفي 30 ديسمبر، أفادت وكالة صفا بأن وزارة الزراعة نظّمت لقاءً إرشادياً للنساء النازحات في مخيم نابلس بالزوايدة. وتعرّفت المشاركات إلى طرق زراعة الخضراوات الورقية والريحان في مساحات محدودة وتحويل المخلفات المنزلية والنباتية إلى سماد عضوي.",
                "أحوال الشتاء في محافظة دير البلح",
                "في مدينة دير البلح المجاورة، حذّرت البلدية من خطر السيول على مخيمات النزوح. وحدّ نقص المضخات والآليات الصالحة للعمل من قدرة الطواقم على شفط المياه المتجمعة. وعلى مستوى قطاع غزة، تركت الخيام المتضررة الأسر عرضة للأمطار، واختلطت مياه السيول بمياه الصرف الصحي المتسربة من الشبكات المتضررة.",
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Gaza News Live — Zawaida sewage pump maintenance",
                    labelAr: "غزة نيوز لايف — صيانة مضخة الصرف الصحي في الزوايدة",
                    url: "https://gazanews.live/news/9210",
                    publicationDate: "2026-12-27"
                },
                {
                    labelEn: "Palestinian Information Center — literacy classes in Zawaida",
                    labelAr: "المركز الفلسطيني للإعلام — دروس محو الأمية في الزوايدة",
                    url: "https://palinfo.com/news/2026/12/29/1127577/",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Safa — urban agriculture in Nablus camp",
                    labelAr: "وكالة صفا — الزراعة الحضرية في مخيم نابلس",
                    url: "https://safa.ps/post/427985/%D9%88%D8%B2%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D8%B2%D8%B1%D8%A7%D8%B9%D8%A9-%D8%AA%D9%86%D8%B8%D9%85-%D9%84%D9%82%D8%A7%D8%A1-%D8%AD%D9%88%D9%84-%D8%A7%D9%84%D8%B2%D8%B1%D8%A7%D8%B9%D8%A9-%D8%A7%D9%84%D8%AD%D8%B6%D8%B1%D9%8A%D8%A9-%D9%81%D9%8A-%D8%A7%D9%84%D8%B2%D9%88%D8%A7%D9%8A%D8%AF%D8%A9",
                    publicationDate: "2026-12-30"
                },
                {
                    labelEn: "Youm7 — Deir al-Balah municipal flood warning",
                    labelAr: "اليوم السابع — تحذير بلدية دير البلح من السيول",
                    url: "https://www.youm7.com/story/2026/12/29/%D8%BA%D8%B2%D8%A9-%D8%AA%D8%B9%D8%A7%D9%86%D9%8A-%D9%85%D8%B9-%D9%85%D9%86%D8%AE%D9%81%D8%B6-%D8%AC%D9%88%D9%8A-%D8%AC%D8%AF%D9%8A%D8%AF-180-%D9%85%D8%AE%D9%8A%D9%85%D8%A7-%D9%84%D9%84%D9%86%D8%A7%D8%B2%D8%AD%D9%8A%D9%86-%D9%85%D9%87%D8%AF%D8%AF%D8%A9/7672284",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Palestine Media Agency — attacks and winter storm response",
                    labelAr: "وكالة فلسطين الإعلامية — الاعتداءات والاستجابة للمنخفض الجوي",
                    url: "https://pmedia.ps/2026/12/29/new-weather-front-worsens-plight-of-displaced-in-gaza-amid-acute-shortages-threatening-flooding-and-collapses/?lang=en",
                    publicationDate: "2026-12-29"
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
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "On December 25, Palestine Media Agency reported that Israeli forces had demolished homes east of Khan Younis.",
                "On December 27, an Israeli drone strike killed Majed Ahmed Hamed Sadeq, 39, outside his tent on Jalal Street in central Khan Younis. His mother, sister and son were injured, according to the Palestinian Centre for Human Rights (PCHR).",
                "That morning, Nasser Medical Complex announced the death of Monther Mohammed Ahmed al-Bayouk, 41. PCHR reported that Israeli forces had shot him on December 16 when they fired toward tents near the Turkish Well in Batn al-Sameen.",
                "On December 28, witnesses told Anadolu that Israeli military vehicles fired toward tents in central and southern Khan Younis. On December 29, WAFA reported heavy fire toward tents east of Batn al-Sameen. Gaza News Live also reported helicopter fire south of the city.",
                "On December 30, Sawa News Agency reported that an Israeli drone strike wounded two Palestinians in Batn al-Sameen. Gunfire also reached the area around Al-Tina Street, close to tents sheltering displaced families.",
                "Humanitarian needs and assistance",
                "OCHA’s 2027 response plan estimates that 709,697 people need assistance across Khan Younis Governorate. The estimate covers the whole governorate and does not count aid recipients.",
                "Across the Gaza Strip, the Palestinian Housing Council distributed shelter kits, hygiene supplies and kitchen utensils to displaced families, Gaza News Live reported on December 29. The outlet also reported that the World Food Programme had reduced flour supplies to bakeries, according to the head of the bakery owners’ association. The cuts threaten families’ access to bread."
            ].join("\n\n"),
            textAr: [
                "أفادت وكالة فلسطين الإعلامية في 25 ديسمبر بأن القوات الإسرائيلية نسفت منازل شرق خان يونس.",
                "وفي 27 ديسمبر، استشهد ماجد أحمد حامد صادق، 39 عاماً، في قصف بمسيّرة إسرائيلية أمام خيمته في شارع جلال وسط خان يونس. وأصيبت والدته وشقيقته وابنه، وفقاً للمركز الفلسطيني لحقوق الإنسان.",
                "وصباح ذلك اليوم، أعلن مجمع ناصر الطبي وفاة منذر محمد أحمد البيوك، 41 عاماً، متأثراً بجراحه. ووثّق المركز إصابته في 16 ديسمبر عندما أطلقت القوات الإسرائيلية النار باتجاه الخيام قرب البئر التركي في منطقة بطن السمين.",
                "وفي 28 ديسمبر نقلت الأناضول عن شهود أن آليات إسرائيلية أطلقت النار باتجاه خيام في وسط خان يونس وجنوبها. وفي 29 ديسمبر أفادت وفا بإطلاق نار كثيف باتجاه خيام شرق بطن السمين، كما أفاد موقع غزة نيوز لايف بإطلاق مروحيات إسرائيلية النار جنوب المدينة.",
                "وفي 30 ديسمبر أفادت وكالة سوا الإخبارية بإصابة فلسطينيين اثنين في قصف بمسيّرة إسرائيلية في بطن السمين. وطال إطلاق النار أيضاً محيط شارع التينة قرب خيام تؤوي أسرًا نازحة.",
                "الاحتياجات والمساعدات الإنسانية",
                "يقدّر مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية في خطة الاستجابة لعام 2027 أن 709,697 شخصاً يحتاجون إلى المساعدة في محافظة خان يونس بأكملها. ويعبّر الرقم عن حجم الاحتياج ولا يحصي من تلقوا المساعدة.",
                "وعلى مستوى قطاع غزة، أفاد موقع غزة نيوز لايف في 29 ديسمبر بأن مجلس الإسكان الفلسطيني وزّع مستلزمات إيواء ومواد نظافة وأدوات مطبخ على أسر نازحة. ونقل الموقع عن رئيس جمعية أصحاب المخابز أن برنامج الأغذية العالمي خفّض كميات الدقيق المورّدة للمخابز، ما يهدد حصول الأسر على الخبز."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestine Media Agency — house demolitions",
                    labelAr: "وكالة فلسطين الإعلامية — نسف منازل",
                    url: "https://pmedia.ps/2026/12/25/three-palestinians-martyred-in-new-violations-of-ceasefire-in-gaza/?lang=en",
                    publicationDate: "2026-12-25"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights — Gaza attacks, English edition",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — الاعتداءات على غزة، النسخة الإنجليزية",
                    url: "https://pchrgaza.org/ongoing-genocide-israel-kills-16-palestinians-and-continues-destruction-and-forcible-displacement-in-gaza-strip/",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights — Gaza attacks, Arabic edition",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — الاعتداءات على غزة، النسخة العربية",
                    url: "https://pchrgaza.org/ar/%D8%A7%D9%84%D8%A5%D8%A8%D8%A7%D8%AF%D8%A9-%D8%A7%D9%84%D8%AC%D9%85%D8%A7%D8%B9%D9%8A%D8%A9-%D9%85%D8%B3%D8%AA%D9%85%D8%B1%D8%A9-%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D9%84%D8%A7%D9%84-%D9%8A%D9%82%D8%AA/",
                    publicationDate: "2026-12-28"
                },
                {
                    labelEn: "Anadolu Agency — gunfire toward tents",
                    labelAr: "وكالة الأناضول — إطلاق النار باتجاه الخيام",
                    url: "https://mobil.aa.com.tr/en/middle-east/israeli-attacks-kill-1-palestinian-injure-2-in-gaza-despite-ceasefire/4173231",
                    publicationDate: "2026-12-28"
                },
                {
                    labelEn: "WAFA — gunfire east of Batn al-Sameen",
                    labelAr: "وفا — إطلاق نار شرق بطن السمين",
                    url: "https://english.wafa.ps/Pages/Details/178243",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Gaza News Live — southern Khan Younis",
                    labelAr: "غزة نيوز لايف — جنوب خان يونس",
                    url: "https://gazanews.live/en/day/2026-12-29",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Sawa News Agency — Batn al-Sameen drone strike",
                    labelAr: "وكالة سوا الإخبارية — قصف بمسيّرة في بطن السمين",
                    url: "https://palsawa.com/en/palestinian-news/2026/12/30/gaza-one-killed-and-tents-targeted-amid-ongoing-ceasefire-violations",
                    publicationDate: "2026-12-30"
                },
                {
                    labelEn: "OCHA — 2027 Humanitarian Needs and Response Plan, p. 13",
                    labelAr: "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — خطة الاحتياجات والاستجابة الإنسانية لعام 2027، ص 13",
                    url: "https://www.ochaopt.org/sites/default/files/OPT_HNRP_2027.pdf#page=13",
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "Gaza News Live — Palestinian Housing Council distributions",
                    labelAr: "غزة نيوز لايف — توزيعات مجلس الإسكان الفلسطيني",
                    url: "https://gazanews.live/en/news/9407",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Gaza News Live — flour supplies to bakeries",
                    labelAr: "غزة نيوز لايف — إمدادات الدقيق للمخابز",
                    url: "https://gazanews.live/en/news/9434",
                    publicationDate: "2026-12-29"
                }
            ]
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
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "Bani Suheila and eastern Khan Younis",
                "OCHA’s 2027 response plan identifies eastern Khan Younis as an area where services fall short of displaced families’ needs. Across the governorate, overcrowding leaves families in deteriorating shelters with limited access to safe water and sanitation.",
                "Some displacement sites lie in natural depressions where rainwater collects. Poor drainage puts temporary shelters at risk of flooding and can force families to move again.",
                "Across Gaza, relief teams cleared drains and pumped out floodwater, according to WAFA’s December 30 account of the UN response. Shortages of fuel, machinery and spare parts limited the work. Families in damaged tents also needed warm bedding and heating supplies."
            ].join("\n\n"),
            textAr: [
                "بني سهيلا وشرق خان يونس",
                "تحدّد خطة الاستجابة الإنسانية لعام 2027 الصادرة عن مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية شرق خان يونس ضمن المناطق التي لا تكفي خدماتها لتلبية احتياجات النازحين. وفي أنحاء المحافظة، تعيش أسر في مآوٍ متداعية ومكتظة مع صعوبة الحصول على المياه المأمونة وخدمات الصرف الصحي.",
                "وتقع بعض مواقع النزوح في منخفضات طبيعية تتجمع فيها مياه الأمطار. ويعرّض ضعف التصريف المآوي المؤقتة للغرق وقد يضطر الأسر إلى النزوح مجدداً.",
                "وعلى مستوى قطاع غزة، أفادت وفا في 30 ديسمبر في تغطيتها للاستجابة الأممية بأن فرق الإغاثة نظّفت قنوات التصريف وشفطت المياه المتجمعة. وأعاق نقص الوقود والآليات وقطع الغيار هذه الأعمال. واحتاجت الأسر في الخيام المتضررة أيضاً إلى أغطية دافئة ومستلزمات للتدفئة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "OCHA — 2027 Humanitarian Needs and Response Plan, p. 13",
                    labelAr: "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — خطة الاحتياجات والاستجابة الإنسانية لعام 2027، ص 13",
                    url: "https://www.ochaopt.org/sites/default/files/OPT_HNRP_2027.pdf#page=13",
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "Palestine Media Agency — attacks and winter storm response",
                    labelAr: "وكالة فلسطين الإعلامية — الاعتداءات والاستجابة للمنخفض الجوي",
                    url: "https://pmedia.ps/2026/12/29/new-weather-front-worsens-plight-of-displaced-in-gaza-amid-acute-shortages-threatening-flooding-and-collapses/?lang=en",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "WAFA — OCHA flood response across Gaza",
                    labelAr: "وفا — استجابة مكتب تنسيق الشؤون الإنسانية للفيضانات في قطاع غزة",
                    url: "https://english.wafa.ps/Pages/Details/178254",
                    publicationDate: "2026-12-30"
                }
            ]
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
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "Abasan al-Kabira and eastern Khan Younis",
                "In its 2027 assessment, OCHA identified gaps in services for displaced families in eastern Khan Younis. In low-lying sites across the governorate, winter rain collects around worn temporary shelters. Limited drainage, water and sanitation infrastructure makes it harder to keep shelters dry and secure safe drinking water.",
                "Across Gaza, leaks from damaged sewage networks contaminated floodwater, according to Palestine Media Agency. Families need safe water, functioning sanitation facilities and materials to repair shelters.",
                "On December 29, Gaza News Live reported that the Palestinian Housing Council distributed shelter kits, hygiene supplies and kitchen utensils to displaced families across the Gaza Strip. The report did not identify individual recipient communities."
            ].join("\n\n"),
            textAr: [
                "عبسان الكبيرة وشرق خان يونس",
                "رصد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية في تقييمه لعام 2027 نقصاً في الخدمات المقدّمة للأسر النازحة شرق خان يونس. وفي المواقع المنخفضة بالمحافظة، تتجمّع أمطار الشتاء حول المآوي المؤقتة المتهالكة. ويصعّب ضعف شبكات التصريف والمياه والصرف الصحي إبقاء المآوي جافة وتأمين مياه شرب مأمونة.",
                "وعلى مستوى قطاع غزة، أفادت وكالة فلسطين الإعلامية بأن تسرّب مياه الصرف الصحي من الشبكات المتضررة أدّى إلى تلوث مياه السيول. وتحتاج الأسر إلى مياه مأمونة ومرافق صحية صالحة للاستخدام ومواد لإصلاح المآوي.",
                "وفي 29 ديسمبر أفاد موقع غزة نيوز لايف بأن مجلس الإسكان الفلسطيني وزّع مستلزمات إيواء ومواد نظافة وأدوات مطبخ على أسر نازحة في أنحاء قطاع غزة، دون تحديد البلدات المستفيدة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "OCHA — 2027 Humanitarian Needs and Response Plan, p. 13",
                    labelAr: "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — خطة الاحتياجات والاستجابة الإنسانية لعام 2027، ص 13",
                    url: "https://www.ochaopt.org/sites/default/files/OPT_HNRP_2027.pdf#page=13",
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "Palestine Media Agency — attacks and winter storm response",
                    labelAr: "وكالة فلسطين الإعلامية — الاعتداءات والاستجابة للمنخفض الجوي",
                    url: "https://pmedia.ps/2026/12/29/new-weather-front-worsens-plight-of-displaced-in-gaza-amid-acute-shortages-threatening-flooding-and-collapses/?lang=en",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Gaza News Live — Palestinian Housing Council distributions",
                    labelAr: "غزة نيوز لايف — توزيعات مجلس الإسكان الفلسطيني",
                    url: "https://gazanews.live/en/news/9407",
                    publicationDate: "2026-12-29"
                }
            ]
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
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "On December 26, Israeli forces fired toward tents at Al-Majd 2 camp near Al-Iqlimi Park in Al-Mawasi, southwest of Khan Younis. Shadi Mohareb Salman al-Lolahi, 36, was shot and killed inside his tent, according to the Palestinian Centre for Human Rights.",
                "On December 27, Nasser Medical Complex announced the death of Mohammed Jalaa Isma’il Khalaf, 29. He had been wounded in an Israeli drone strike on December 12 near Al-Ard al-Tayebah displacement camp in Al-Mawasi, west of Khan Younis.",
                "On December 29, Gaza’s Winter Emergency Committee told Al Jazeera that displacement camps in Al-Mawasi in Khan Younis Governorate were among those flooded by the storm. Strong winds swept away tents across Gaza.",
                "OCHA identified severe overcrowding in Al-Mawasi. Across Khan Younis Governorate, worn shelters, poor drainage and limited access to clean water and sanitation left families exposed to winter flooding.",
                "Across Gaza, sewage mixed with floodwater, increasing health risks. Relief teams needed fuel and working pumps to drain sites. Families whose tents were damaged needed emergency shelter materials, blankets and heating supplies."
            ].join("\n\n"),
            textAr: [
                "في 26 ديسمبر أطلقت القوات الإسرائيلية النار باتجاه خيام النازحين في مخيم المجد 2 قرب المنتزه الإقليمي في المواصي جنوب غربي خان يونس. واستشهد شادي محارب سلمان اللولحي، 36 عاماً، برصاصة أصابته داخل خيمته، وفقاً للمركز الفلسطيني لحقوق الإنسان.",
                "وفي 27 ديسمبر أعلن مجمع ناصر الطبي وفاة محمد جلاء إسماعيل خلف، 29 عاماً، متأثراً بجراحه في قصف بمسيّرة إسرائيلية يوم 12 ديسمبر قرب مخيم الأرض الطيبة للنازحين في المواصي غرب خان يونس.",
                "وفي 29 ديسمبر أفادت لجنة الطوارئ الشتوية في غزة للجزيرة بأن مخيمات نزوح في مواصي محافظة خان يونس كانت بين المواقع التي غمرتها المياه خلال المنخفض الجوي. واقتلعت الرياح الشديدة خياماً في أنحاء القطاع.",
                "ورصد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية اكتظاظاً شديداً في المواصي. وفي أنحاء محافظة خان يونس، زاد تهالك المآوي وضعف التصريف ومحدودية الوصول إلى المياه النظيفة وخدمات الصرف الصحي من تعرّض الأسر لخطر السيول شتاءً.",
                "وعلى مستوى القطاع، اختلطت مياه الصرف الصحي بمياه السيول، ما زاد المخاطر الصحية. واحتاجت فرق الإغاثة إلى الوقود ومضخات صالحة للعمل لتصريف المياه، فيما احتاجت الأسر التي تضررت خيامها إلى مواد إيواء طارئة وبطانيات ومستلزمات للتدفئة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Centre for Human Rights — Gaza attacks, English edition",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — الاعتداءات على غزة، النسخة الإنجليزية",
                    url: "https://pchrgaza.org/ongoing-genocide-israel-kills-16-palestinians-and-continues-destruction-and-forcible-displacement-in-gaza-strip/",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Palestinian Centre for Human Rights — Gaza attacks, Arabic edition",
                    labelAr: "المركز الفلسطيني لحقوق الإنسان — الاعتداءات على غزة، النسخة العربية",
                    url: "https://pchrgaza.org/ar/%D8%A7%D9%84%D8%A5%D8%A8%D8%A7%D8%AF%D8%A9-%D8%A7%D9%84%D8%AC%D9%85%D8%A7%D8%B9%D9%8A%D8%A9-%D9%85%D8%B3%D8%AA%D9%85%D8%B1%D8%A9-%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D9%84%D8%A7%D9%84-%D9%8A%D9%82%D8%AA/",
                    publicationDate: "2026-12-28"
                },
                {
                    labelEn: "Al Jazeera — winter flooding in displacement camps",
                    labelAr: "الجزيرة — السيول في مخيمات النزوح",
                    url: "https://www.aljazeera.com/news/2026/12/29/gaza-tents-flooded-as-officials-warn-storm-poses-extreme-danger",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "OCHA — 2027 Humanitarian Needs and Response Plan, p. 13",
                    labelAr: "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — خطة الاحتياجات والاستجابة الإنسانية لعام 2027، ص 13",
                    url: "https://www.ochaopt.org/sites/default/files/OPT_HNRP_2027.pdf#page=13",
                    publicationDate: "2026-12-22"
                },
                {
                    labelEn: "Palestine Media Agency — attacks and winter storm response",
                    labelAr: "وكالة فلسطين الإعلامية — الاعتداءات والاستجابة للمنخفض الجوي",
                    url: "https://pmedia.ps/2026/12/29/new-weather-front-worsens-plight-of-displaced-in-gaza-amid-acute-shortages-threatening-flooding-and-collapses/?lang=en",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "WAFA — OCHA flood response across Gaza",
                    labelAr: "وفا — استجابة مكتب تنسيق الشؤون الإنسانية للفيضانات في قطاع غزة",
                    url: "https://english.wafa.ps/Pages/Details/178254",
                    publicationDate: "2026-12-30"
                }
            ]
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
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "On December 28, Anadolu Agency reported that Israeli gunfire wounded a Palestinian in the Al-Mawasi area northwest of Rafah, citing a medical source.",
                "The Palestinian Negotiations Affairs Department reported that on December 25 and again on December 28, Israeli forces continued military operations and maintained positions in Rafah city, along the Morag corridor and along the Philadelphi corridor at the Egyptian border.",
                "On each of those two dates, the department recorded the Rafah crossing as closed and Kerem Shalom as partially open to trucks carrying humanitarian and medical supplies, food and fuel.",
                "Rainfall assessments in Rafah Governorate",
                "Humanitarian partners made 12 field visits across Rafah Governorate to assess rain damage, check how well flood protections worked and identify where more emergency support was needed. The UN humanitarian office (OCHA) reported the visits on December 29. WAFA and Shehab covered the findings on December 30.",
                "Flood damage across the Gaza Strip",
                "Flooding affected 586 families comprising more than 3,100 people at 16 displacement sites across Gaza. At least 169 rooms and 67 tents sustained damage. Seventeen families may need to move elsewhere within their current sites."
            ].join("\n\n"),
            textAr: [
                "في 28 ديسمبر نقلت وكالة الأناضول عن مصدر طبي أن فلسطينياً أصيب برصاص القوات الإسرائيلية في منطقة المواصي شمال غربي رفح.",
                "وأفادت دائرة شؤون المفاوضات الفلسطينية بأن القوات الإسرائيلية واصلت عملياتها العسكرية وتمركزها في مدينة رفح ومحور موراج وعلى امتداد محور فيلادلفيا على الحدود المصرية، وذلك في 25 ديسمبر ومجدداً في 28 ديسمبر.",
                "وفي كل من هذين اليومين، سجّلت الدائرة إغلاق معبر رفح وفتح معبر كرم أبو سالم جزئياً لدخول شاحنات محمّلة بالمساعدات الإنسانية والطبية والمواد الغذائية والوقود.",
                "تقييم آثار الأمطار في محافظة رفح",
                "نفّذ الشركاء الإنسانيون 12 زيارة ميدانية في محافظة رفح لتقييم أضرار الأمطار والتحقق من فعالية تدابير الوقاية من السيول وتحديد المواقع التي تحتاج إلى استجابة طارئة إضافية. وأورد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية هذه الزيارات في تحديثه الصادر في 29 ديسمبر، ونقلت وكالتا وفا وشهاب النتائج في 30 ديسمبر.",
                "أضرار السيول على مستوى قطاع غزة",
                "تضررت 586 أسرة تضم أكثر من 3100 شخص في 16 موقعاً للنزوح في أنحاء القطاع. ولحقت أضرار بما لا يقل عن 169 غرفة و67 خيمة. وقد تضطر 17 أسرة إلى الانتقال إلى أماكن أخرى داخل مواقع نزوحها الحالية."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Anadolu Agency — injury northwest of Rafah",
                    labelAr: "وكالة الأناضول — إصابة شمال غربي رفح",
                    url: "https://mobil.aa.com.tr/en/middle-east/israeli-attacks-kill-1-palestinian-injure-2-in-gaza-despite-ceasefire/4173231",
                    publicationDate: "2026-12-28"
                },
                {
                    labelEn: "Palestinian Negotiations Affairs Department — December 25 crossing status and military activity",
                    labelAr: "دائرة شؤون المفاوضات الفلسطينية — وضع المعابر والتحركات العسكرية في 25 ديسمبر",
                    url: "https://www.nad.ps/ar/violations-reports/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9-%D9%83%D8%A7%D9%86%D9%88%D9%86-%D8%A7%D9%84%D8%A3%D9%88%D9%84-26-2026",
                    publicationDate: "2026-12-26"
                },
                {
                    labelEn: "Palestinian Negotiations Affairs Department — December 28 crossing status and military activity",
                    labelAr: "دائرة شؤون المفاوضات الفلسطينية — وضع المعابر والتحركات العسكرية في 28 ديسمبر",
                    url: "https://www.nad.ps/ar/violations-reports/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9-%D9%83%D8%A7%D9%86%D9%88%D9%86-%D8%A7%D9%84%D8%A3%D9%88%D9%84-29-2026",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "OCHA — rainfall damage and field assessments in Rafah",
                    labelAr: "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — أضرار الأمطار والتقييمات الميدانية في رفح",
                    url: "https://www.unocha.org/news/todays-top-news-sudan-ethiopia-occupied-palestinian-territory-yemen",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "WAFA — Rafah assessments and Gaza flood response",
                    labelAr: "وفا — الزيارات الميدانية في رفح والاستجابة للسيول في قطاع غزة",
                    url: "https://english.wafa.ps/Pages/Details/178254",
                    publicationDate: "2026-12-30"
                },
                {
                    labelEn: "Shehab News Agency — rainfall and displacement sites",
                    labelAr: "وكالة شهاب للأنباء — الأمطار ومواقع النزوح",
                    url: "https://shehabnews.net/en/post?id=174595&slug=ocha-warns-floods-and-rain-deepen-humanitarian-crisis-for-displaced-families-in-gaza",
                    publicationDate: "2026-12-30"
                },
                {
                    labelEn: "Al Jazeera — flooding at displacement sites across Gaza",
                    labelAr: "الجزيرة — غرق مواقع نزوح في قطاع غزة",
                    url: "https://www.aljazeera.com/news/2026/12/30/un-warns-heavy-rain-worsening-gaza-crisis-as-tents-flood-for-second-day",
                    publicationDate: "2026-12-30"
                }
            ]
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
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "Movement and humanitarian access in Rafah Governorate",
                "For displaced families from Tal al-Sultan, options for travel and access to supplies depend in part on conditions at Rafah’s crossings. On December 25 and December 28, the Palestinian Negotiations Affairs Department reported continued Israeli military operations in Rafah, closure of the Rafah crossing and limited entry of relief supplies through Kerem Shalom.",
                "Humanitarian teams conducted 12 assessment visits in Rafah Governorate. They checked how rainfall affected displacement sites, whether existing measures kept floodwater out and where emergency crews needed more support.",
                "Winter shelter across Gaza",
                "Rainwater entered damaged buildings and seeped beneath tents, leaving displaced families struggling to keep sleeping areas dry. Shortages of fuel, pumps, heavy machinery and spare parts limited the ability of emergency teams to remove standing water and protect shelters."
            ].join("\n\n"),
            textAr: [
                "الحركة ووصول المساعدات في محافظة رفح",
                "تتأثر قدرة الأسر النازحة من تل السلطان على السفر والحصول على الإمدادات بأوضاع المعابر في رفح. وفي يومي 25 و28 ديسمبر، أفادت دائرة شؤون المفاوضات الفلسطينية باستمرار العمليات العسكرية الإسرائيلية في رفح وإغلاق معبر رفح والسماح بدخول محدود لإمدادات الإغاثة عبر معبر كرم أبو سالم.",
                "وأجرت الفرق الإنسانية 12 زيارة تقييمية في محافظة رفح لدراسة أثر الأمطار على مواقع النزوح والتحقق من مدى فعالية التدابير القائمة في منع دخول المياه وتحديد المواقع التي تحتاج فيها فرق الطوارئ إلى دعم إضافي.",
                "الإيواء شتاءً في أنحاء قطاع غزة",
                "غمرت مياه الأمطار مباني متضررة وتسرّبت تحت الخيام، فواجهت الأسر النازحة صعوبة في الحفاظ على جفاف أماكن النوم. وحدّ نقص الوقود والمضخات والآليات الثقيلة وقطع الغيار من قدرة فرق الطوارئ على شفط المياه المتجمعة وحماية المآوي."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Negotiations Affairs Department — December 25 crossing status and military activity",
                    labelAr: "دائرة شؤون المفاوضات الفلسطينية — وضع المعابر والتحركات العسكرية في 25 ديسمبر",
                    url: "https://www.nad.ps/ar/violations-reports/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9-%D9%83%D8%A7%D9%86%D9%88%D9%86-%D8%A7%D9%84%D8%A3%D9%88%D9%84-26-2026",
                    publicationDate: "2026-12-26"
                },
                {
                    labelEn: "Palestinian Negotiations Affairs Department — December 28 crossing status and military activity",
                    labelAr: "دائرة شؤون المفاوضات الفلسطينية — وضع المعابر والتحركات العسكرية في 28 ديسمبر",
                    url: "https://www.nad.ps/ar/violations-reports/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9-%D9%83%D8%A7%D9%86%D9%88%D9%86-%D8%A7%D9%84%D8%A3%D9%88%D9%84-29-2026",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "OCHA — rainfall damage and field assessments in Rafah",
                    labelAr: "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — أضرار الأمطار والتقييمات الميدانية في رفح",
                    url: "https://www.unocha.org/news/todays-top-news-sudan-ethiopia-occupied-palestinian-territory-yemen",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "WAFA — Rafah assessments and Gaza flood response",
                    labelAr: "وفا — الزيارات الميدانية في رفح والاستجابة للسيول في قطاع غزة",
                    url: "https://english.wafa.ps/Pages/Details/178254",
                    publicationDate: "2026-12-30"
                },
                {
                    labelEn: "Al Jazeera — flooding at displacement sites across Gaza",
                    labelAr: "الجزيرة — غرق مواقع نزوح في قطاع غزة",
                    url: "https://www.aljazeera.com/news/2026/12/30/un-warns-heavy-rain-worsening-gaza-crisis-as-tents-flood-for-second-day",
                    publicationDate: "2026-12-30"
                }
            ]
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
            date: "2026-12-30",
            dateLabelEn: "December 30, 2026",
            dateLabelAr: "30 ديسمبر 2026",
            paragraphs: true,
            textEn: [
                "Access and winter conditions in Rafah Governorate",
                "On December 28, Israeli forces remained in Rafah city and along the Egyptian border, according to the Palestinian Negotiations Affairs Department. The Rafah crossing was closed that day, while Kerem Shalom admitted limited shipments of food, fuel and relief supplies.",
                "In Rafah Governorate, humanitarian partners made 12 field visits to assess rain damage and identify gaps in flood protection. The teams examined where further emergency work was needed to protect displaced families’ shelters.",
                "Drainage and sanitation across the Gaza Strip",
                "As rain seeped beneath tents, water and sanitation teams cleared drainage channels, pumped out floodwater and reinforced displacement sites. Site management teams used more than 10,000 sandbags across Gaza. Sewage overflows contaminated floodwater, increasing health risks for families sheltering in crowded sites."
            ].join("\n\n"),
            textAr: [
                "وصول الإمدادات وأحوال الشتاء في محافظة رفح",
                "أفادت دائرة شؤون المفاوضات الفلسطينية بأن القوات الإسرائيلية بقيت متمركزة في مدينة رفح وعلى الحدود المصرية في 28 ديسمبر. وكان معبر رفح مغلقاً في ذلك اليوم، فيما سمح معبر كرم أبو سالم بدخول شحنات محدودة من الأغذية والوقود ومواد الإغاثة.",
                "وفي محافظة رفح، أجرى الشركاء الإنسانيون 12 زيارة ميدانية لتقييم أضرار الأمطار وتحديد أوجه القصور في تدابير الوقاية من السيول. وبحثت الفرق المواقع التي تحتاج إلى أعمال طارئة إضافية لحماية مآوي الأسر النازحة.",
                "تصريف المياه والصرف الصحي في أنحاء قطاع غزة",
                "مع تسرّب مياه الأمطار تحت الخيام، نظّفت فرق المياه والصرف الصحي قنوات التصريف وشفطت مياه السيول وعزّزت مواقع النزوح. واستخدمت فرق إدارة المواقع أكثر من 10 آلاف كيس رمل في أنحاء القطاع. ولوّثت مياه الصرف الصحي الطافحة مياه السيول، مما زاد المخاطر الصحية على الأسر في مواقع النزوح المكتظة."
            ].join("\n\n"),
            sources: [
                {
                    labelEn: "Palestinian Negotiations Affairs Department — December 28 crossing status and military activity",
                    labelAr: "دائرة شؤون المفاوضات الفلسطينية — وضع المعابر والتحركات العسكرية في 28 ديسمبر",
                    url: "https://www.nad.ps/ar/violations-reports/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9/%D8%A7%D9%84%D8%AA%D9%82%D8%A7%D8%B1%D9%8A%D8%B1-%D8%A7%D9%84%D9%8A%D9%88%D9%85%D9%8A%D8%A9-%D9%83%D8%A7%D9%86%D9%88%D9%86-%D8%A7%D9%84%D8%A3%D9%88%D9%84-29-2026",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "OCHA — rainfall damage and field assessments in Rafah",
                    labelAr: "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — أضرار الأمطار والتقييمات الميدانية في رفح",
                    url: "https://www.unocha.org/news/todays-top-news-sudan-ethiopia-occupied-palestinian-territory-yemen",
                    publicationDate: "2026-12-29"
                },
                {
                    labelEn: "Shehab News Agency — rainfall and displacement sites",
                    labelAr: "وكالة شهاب للأنباء — الأمطار ومواقع النزوح",
                    url: "https://shehabnews.net/en/post?id=174595&slug=ocha-warns-floods-and-rain-deepen-humanitarian-crisis-for-displaced-families-in-gaza",
                    publicationDate: "2026-12-30"
                },
                {
                    labelEn: "WAFA — Rafah assessments and Gaza flood response",
                    labelAr: "وفا — الزيارات الميدانية في رفح والاستجابة للسيول في قطاع غزة",
                    url: "https://english.wafa.ps/Pages/Details/178254",
                    publicationDate: "2026-12-30"
                }
            ]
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
