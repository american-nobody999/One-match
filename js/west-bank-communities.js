"use strict";
//Author: Leslie Brockman
//Date:11-01-2026
//Date modified: 12-11-2026
//cannot believe I got this to work--
// regionId is navigation grouping; original IDs/governorates remain stable.
// Sources support only their listed fields. Dates are ISO; verification means source review, not field investigation.
// Legacy sourceUrl/sourcePublicationDate mirror the first source; unsupported fields remain null.
// weeklyRecap: null or { date: "YYYY-MM-DD", textEn, textAr, sources: [{ labelEn, labelAr, url }] }.
// Recaps are manually approved, dated summaries; never derive them from historical concerns.
window.WEST_BANK_COMMUNITIES = [
    {
        "id": "umm-al-khair",
        "nameEn": "Umm al-Khair",
        "nameAr": "أم الخير",
        "governorateId": "hebron",
        "governorateEn": "Hebron",
        "governorateAr": "الخليل",
        "descriptionEn": "Community overview: Umm al-Khair, Hebron. Community-specific reporting is being researched.",
        "descriptionAr": "نبذة عن المجتمع: أم الخير، الخليل. يجري البحث عن تغطية خاصة بهذا المجتمع.",
        "sourceUrl": "https://www.ochaopt.org/50Stories/Salem_Umm_al_Khair.html",
        "sourcePublicationDate": null,
        "lastVerifiedDate": "2026-11-01",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "hebron",
        "backgroundEn": "Umm al-Khair is a Palestinian village in the South Hebron Hills. Amnesty International’s 2022 account describes residents from the Hathaleen tribe whose families were displaced from Tel Arad in the Naqab in 1948 and subsequently bought the land of Umm al-Khair from residents of Yatta.",
        "backgroundAr": "أم الخير قرية فلسطينية في تلال جنوب الخليل. ويصف تقرير منظمة العفو الدولية لعام 2022 سكانًا من عشيرة الهذالين هُجّرت أسرهم من تل عراد في النقب عام 1948، ثم اشتروا أرض أم الخير من سكان يطا.",
        "concernsEn": "OCHA’s historical account documents Israeli authorities demolishing six homes in Umm al-Khair on 6 April 2016, displacing residents.",
        "concernsAr": "يوثّق سرد أوتشا التاريخي هدم السلطات الإسرائيلية ستة منازل في أم الخير في 6 أبريل 2016، مما أدّى إلى نزوح سكان.",
        "sources": [
            {
                "labelEn": "UN OCHA — Salem, Umm al-Khair (historical account; undated page)",
                "labelAr": "أوتشا — سالم، أم الخير (سرد تاريخي؛ صفحة دون تاريخ نشر)",
                "url": "https://www.ochaopt.org/50Stories/Salem_Umm_al_Khair.html",
                "reportDate": null,
                "publicationDate": null,
                "reviewedOn": "2026-11-01",
                "supports": [
                    "concerns"
                ],
                "supportEn": "6 April 2016 home demolitions",
                "supportAr": "هدم المنازل في 6 أبريل 2016"
            },
            {
                "labelEn": "Amnesty International — MDE 15/5141/2022, p. 159",
                "labelAr": "منظمة العفو الدولية — الوثيقة MDE 15/5141/2022، ص 159",
                "url": "https://www.amnesty.org/en/wp-content/uploads/2022/02/MDE1551412022ENGLISH.pdf",
                "reportDate": null,
                "publicationDate": "2022-02-01",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "background"
                ],
                "supportEn": "Village location and family displacement history",
                "supportAr": "موقع القرية وتاريخ تهجير الأسر"
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Umm al-Khair continues to face concerns surrounding settlement expansion, freedom of movement, access to essential services and the protection of Palestinian homes and livelihoods.\n\nOn November 16, WAFA reported that Israeli forces ordered the Hebron governor and a visiting European delegation to leave the village during a visit intended to assess conditions facing its residents.\n\nRegional humanitarian concerns remain significant. In its December 3 situation report, UN OCHA documented restrictions preventing emergency water deliveries to ten communities within the Israeli-designated Firing Zone 918 in Masafer Yatta. More than 1,500 Palestinians in those communities have depended on emergency water deliveries since late April.\n\nOn December 10, WAFA reported further damage to Palestinian agricultural livelihoods near Yatta, including the destruction of more than 60 fruit-bearing trees. The report also documented construction of water infrastructure serving a settlement outpost in Khirbet Aqawis.\n\nAlthough these recent incidents concern neighboring communities rather than Umm al-Khair itself, they provide important context for the continuing humanitarian pressures across southern Hebron.\n\nNo new incident specifically within Umm al-Khair was independently verified in the sources reviewed for the November 27–December 10 reporting period.\n\nProtection of civilian homes, agricultural land, water infrastructure and residents' access to essential services remains a priority.",
            "textAr": "لا تزال أم الخير تواجه تحديات تتعلق بالتوسع الاستيطاني وحرية التنقل والوصول إلى الخدمات الأساسية وحماية منازل الفلسطينيين وسبل عيشهم.\n\nفي ١٦ نوفمبر، أفادت وكالة «وفا» بأن القوات الإسرائيلية أمرت محافظ الخليل ووفدًا أوروبيًا زائرًا بمغادرة القرية خلال زيارة هدفت إلى الاطلاع على الأوضاع التي يواجهها سكانها.\n\nلا تزال المخاوف الإنسانية في المنطقة كبيرة. ففي تقريره عن الوضع الإنساني المؤرخ في ٣ ديسمبر، وثّق مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية (أوتشا) قيودًا منعت إيصال المياه الطارئة إلى عشرة تجمعات داخل منطقة إطلاق النار ٩١٨، التي حدّدتها إسرائيل في مسافر يطا. ويعتمد أكثر من ١٬٥٠٠ فلسطيني في تلك التجمعات على إمدادات المياه الطارئة منذ أواخر أبريل.\n\nفي ١٠ ديسمبر، أفادت وكالة «وفا» بوقوع أضرار إضافية طالت سبل العيش الزراعية للفلسطينيين قرب يطا، منها تدمير أكثر من ٦٠ شجرة مثمرة. كما وثّق التقرير أعمال إنشاء بنية تحتية للمياه تخدم بؤرة استيطانية في خربة أقواويس.\n\nومع أن هذه الوقائع الأخيرة تتعلق بتجمعات مجاورة، فإنها توفّر سياقًا مهمًا لفهم الضغوط الإنسانية المستمرة في جنوب الخليل.\n\nلم يُتحقق بصورة مستقلة من وقوع أي حادث جديد داخل أم الخير نفسها في المصادر التي جرت مراجعتها للفترة من ٢٧ نوفمبر إلى ١٠ ديسمبر.\n\nوتظل حماية منازل المدنيين والأراضي الزراعية والبنية التحتية للمياه وضمان وصول السكان إلى الخدمات الأساسية أولوية.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "WAFA — November 16, 2026: Hebron governor and European delegation visit to Umm al-Khair",
                    "labelAr": "وفا — ١٦ نوفمبر ٢٠٢٦: زيارة محافظ الخليل ووفد أوروبي إلى أم الخير",
                    "url": "https://english.wafa.ps/Pages/Details/176989"
                },
                {
                    "labelEn": "WAFA — November 25, 2026: Displacement pressures and geographic context",
                    "labelAr": "وفا — ٢٥ نوفمبر ٢٠٢٦: ضغوط التهجير والسياق الجغرافي",
                    "url": "https://english.wafa.ps/Pages/Details/177311"
                },
                {
                    "labelEn": "UN OCHA — December 3, 2026: Humanitarian situation report and regional water access restrictions",
                    "labelAr": "أوتشا — ٣ ديسمبر ٢٠٢٦: تقرير الوضع الإنساني والقيود على الوصول إلى المياه في المنطقة",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-3-december-2026"
                },
                {
                    "labelEn": "WAFA — December 10, 2026: Agricultural damage and settlement infrastructure near Yatta",
                    "labelAr": "وفا — ١٠ ديسمبر ٢٠٢٦: أضرار زراعية وبنية تحتية استيطانية قرب يطا",
                    "url": "https://english.wafa.ps/Pages/Details/177722"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.170164%2C31.422089%2C35.200164%2C31.442089&layer=mapnik&marker=31.432089%2C35.185164",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=31.432089&mlon=35.185164#map=15/31.432089/35.185164"
        },
        "previousReports": [
            {
                "date": "2026-11-26",
                "dateLabelEn": "November 26, 2026",
                "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "New reporting published on November 22 documents continued settlement expansion immediately east of Umm al-Khair. The Israeli-Palestinian activist organization Ta'ayush reported that heavy construction equipment arrived on November 17 to establish a new settlement outpost beside a critical access road used by Palestinian communities.\n\nTa'ayush identified Israeli settlers Yinon Levi and Yehoyariv Shevo as leading the construction convoy. The road provides access to employment, schools, shops and medical facilities for thousands of Palestinian residents across the surrounding area.\n\nIn separate interviews published by Socialist Worker on November 22, Eid and Mahmoud Hathaleen described Levi's return to the area and continued settlement expansion on village land. Levi was charged in August 2026 with reckless manslaughter, armed trespassing and property damage following the July 2025 killing of Palestinian activist Awdah Hathaleen.\n\nThe new construction raises further concerns about Umm al-Khair's territorial isolation, residents' freedom of movement and the community's ability to remain on its land.",
                "textAr": "وثّقت تقارير جديدة نُشرت في 22 نوفمبر استمرار التوسع الاستيطاني شرق قرية أم الخير مباشرة. وأفادت مجموعة تعايش، وهي مجموعة ناشطين فلسطينيين وإسرائيليين، بوصول آليات بناء ثقيلة في 17 نوفمبر لإقامة بؤرة استيطانية جديدة بجوار طريق حيوي تستخدمه المجتمعات الفلسطينية.\n\nوحددت مجموعة تعايش المستوطنين الإسرائيليين ينون ليفي ويهويريف شيفو باعتبارهما يقودان قافلة آليات البناء. ويتيح هذا الطريق لآلاف السكان الفلسطينيين في المنطقة المحيطة الوصول إلى أماكن العمل والمدارس والمتاجر والمرافق الطبية.\n\nوفي مقابلات منفصلة نشرتها صحيفة سوشاليست ووركر في 22 نوفمبر، تحدث عيد ومحمود الهذالين عن عودة ليفي إلى المنطقة واستمرار التوسع الاستيطاني على أراضي القرية. وفي أغسطس 2026، وُجهت إلى ليفي تهم القتل نتيجة التهور، والتعدي المسلح، والإضرار بالممتلكات، على خلفية مقتل الناشط الفلسطيني عودة الهذالين في يوليو 2025.\n\nوتثير أعمال البناء الجديدة المزيد من المخاوف بشأن عزل أم الخير جغرافياً، وحرية حركة السكان، وقدرة المجتمع على البقاء على أرضه.",
                "emphasizeFinalParagraph": true,
                "sources": [
                    {
                        "labelEn": "Ta'ayush — Weekly Field Report — November 22, 2026",
                        "labelAr": "تعايش — التقرير الميداني الأسبوعي — ٢٢ نوفمبر ٢٠٢٦",
                        "url": "https://taayush.org/?p=6746"
                    },
                    {
                        "labelEn": "Socialist Worker — Hathaleen Family Interviews — November 22, 2026",
                        "labelAr": "سوشاليست ووركر — مقابلات مع عائلة الهذالين — ٢٢ نوفمبر ٢٠٢٦",
                        "url": "https://socialistworker.co.uk/tag/view/537/"
                    }
                ]
            },
            {
                "date": "2026-11-19",
                "dateLabelEn": "November 19, 2026",
                "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
                "textEn": "On November 16, Israeli forces declared Umm al-Khair a closed military zone, forcing Hebron Governor Khaled Dudin and a visiting European delegation to leave. The delegation had arrived to assess conditions following repeated settler attacks and mounting displacement pressure.\n\nVillage council head Khalil al-Hathalin reported continued settler violence, property destruction, and restrictions on residents' movement. Israeli forces have blocked access roads with gates, earth mounds, and concrete barriers, disrupting access to healthcare, education, and essential supplies.\n\nOn November 18, reports indicated that settlers established another outpost between Umm al-Khair and Khashm al-Daraj, erecting tents and temporary structures on grazing land under Israeli military protection.\n\nThe community continues to face settlement expansion, restricted movement, and threats to its homes and agricultural land.\n\nThe immediate concern remains the safety of residents, access to essential services, and the growing threat of forced displacement.",
                "textAr": "في 16 نوفمبر، أعلنت القوات الإسرائيلية منطقة أم الخير منطقة عسكرية مغلقة، وأجبرت محافظ الخليل خالد دودين ووفدًا أوروبيًا زائرًا على المغادرة. وكان الوفد قد وصل لتقييم الأوضاع بعد اعتداءات متكررة من المستوطنين وتصاعد الضغوط التي تهدد بتهجير السكان.\n\nوأفاد رئيس مجلس القرية خليل الهذالين باستمرار اعتداءات المستوطنين وتدمير الممتلكات وفرض قيود على حركة السكان. كما أغلقت القوات الإسرائيلية طرق الوصول بالبوابات والسواتر الترابية والحواجز الخرسانية، مما أعاق الوصول إلى الرعاية الصحية والتعليم والإمدادات الأساسية.\n\nوفي 18 نوفمبر، أشارت تقارير إلى إقامة بؤرة استيطانية جديدة بين أم الخير وخشم الدرج، حيث نصب مستوطنون خيامًا ومنشآت مؤقتة على أراضي الرعي، وسط تقارير عن حماية من الجيش الإسرائيلي.\n\nولا يزال المجتمع المحلي يواجه التوسع الاستيطاني والقيود على الحركة والتهديدات التي تطال المنازل والأراضي الزراعية.\n\nوتبقى الأولوية العاجلة حماية السكان وضمان وصولهم إلى الخدمات الأساسية ومواجهة خطر التهجير القسري المتزايد.",
                "emphasizeFinalParagraph": true,
                "sources": [
                    {
                        "labelEn": "WAFA — November 16, 2026",
                        "labelAr": "وفا — ١٦ نوفمبر ٢٠٢٦",
                        "url": "https://english.wafa.ps/Pages/Details/176989"
                    },
                    {
                        "labelEn": "Anadolu coverage — November 16, 2026",
                        "labelAr": "تغطية الأناضول — ١٦ نوفمبر ٢٠٢٦",
                        "url": "https://www.anews.com.tr/world/2026/11/16/israel-declares-west-bank-village-closed-military-zone-forcing-european-delegation-to-leave"
                    },
                    {
                        "labelEn": "Saba — November 18, 2026 (reported outpost account)",
                        "labelAr": "سبأ — ١٨ نوفمبر ٢٠٢٦ (تقرير عن البؤرة الاستيطانية)",
                        "url": "https://saba.ye/en/news3837822.htm"
                    }
                ]
            },
            {
            "date": "2026-11-11",
            "dateLabelEn": "November 11, 2026",
            "dateLabelAr": "١١ نوفمبر ٢٠٢٦",
            "textEn": "Umm al-Khair continued facing concerns over settler violence and restrictions on movement during the first days of November. Reporting published on November 3 highlighted the assault on journalists and solidarity activists in the village in late October, alongside continuing restrictions affecting communities across Masafer Yatta. The attack raised further concerns about the safety of residents and people documenting conditions in the area. No separately verified new attack within Umm al-Khair between November 1 and 11 was established in the sources reviewed.",
            "textAr": "استمرت المخاوف بشأن اعتداءات المستوطنين والقيود المفروضة على الحركة في قرية أم الخير خلال الأيام الأولى من تشرين الثاني/نوفمبر. وسلّط تقرير نُشر في 3 تشرين الثاني/نوفمبر الضوء على الاعتداء الذي وقع أواخر تشرين الأول/أكتوبر على صحفيين ومتضامنين في القرية، إلى جانب استمرار القيود التي تؤثر على التجمعات الفلسطينية في مسافر يطا. وأثار الاعتداء مخاوف إضافية بشأن سلامة السكان والأشخاص الذين يوثّقون الأوضاع في المنطقة. ولم يتسنَّ التحقق من وقوع اعتداء جديد منفصل داخل أم الخير بين 1 و11 تشرين الثاني/نوفمبر من خلال المصادر التي جرت مراجعتها.",
            "sources": [
                {
                    "labelEn": "Al Jazeera — Palestine Weekly, November 3, 2026",
                    "labelAr": "الجزيرة — فلسطين الأسبوعي، 3 نوفمبر 2026",
                    "url": "https://www.aljazeera.com/news/2026/11/3/palestine-weekly-election-deadlock-meets-west-bank-sieges-gaza-killings"
                },
                {
                    "labelEn": "European Palestinian Council — November 1, 2026",
                    "labelAr": "المجلس الأوروبي الفلسطيني — 1 نوفمبر 2026",
                    "url": "https://www.eupac.org/2026/11/01/"
                }
            ]
        },
            {
                "date": "2026-11-01",
                "dateLabelEn": "November 1, 2026",
                "dateLabelAr": "١ نوفمبر ٢٠٢٦",
                "textEn": "Residents of Umm al-Khair and nearby Palestinian communities faced restrictions on movement and access to essential supplies following the closure of a road gate in late October. On October 28, journalists documenting the closure near Umm al-Khair were reportedly assaulted by Israeli settlers, and two were subsequently detained by Israeli police.",
                "textAr": "واجه سكان أم الخير والمجتمعات الفلسطينية المجاورة قيودًا على التنقل والوصول إلى الإمدادات الأساسية عقب إغلاق بوابة على أحد الطرق في أواخر أكتوبر. وفي 28 أكتوبر، أفادت تقارير بأن مستوطنين إسرائيليين اعتدوا على صحفيين كانوا يوثقون إغلاق البوابة بالقرب من أم الخير، واحتجزت الشرطة الإسرائيلية اثنين منهم لاحقًا.",
                "sources": [
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report, October 29, 2026",
                        "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026"
                    },
                    {
                        "labelEn": "Committee to Protect Journalists — October 29, 2026",
                        "labelAr": "لجنة حماية الصحفيين — 29 أكتوبر 2026",
                        "url": "https://cpj.org/2026/10/journalists-attacked-by-settlers-detained-by-police-after-incident/"
                    },
                    {
                        "labelEn": "Gutzy Asia — October 30, 2026",
                        "labelAr": "غوتزي آسيا — 30 أكتوبر 2026",
                        "url": "https://gutzy.asia/2026/10/30/journalists-arrested-after-settler-assault-near-closed-gate-in-west-bank-s-masafer-yatta"
                    }
                ]
            }
        ]
    },

    {
        "id": "masafer-yatta",
        "nameEn": "Masafer Yatta",
        "nameAr": "مسافر يطا",
        "governorateId": "hebron",
        "governorateEn": "Hebron",
        "governorateAr": "الخليل",
        "descriptionEn": "Community overview: Masafer Yatta, Hebron. Community-specific reporting is being researched.",
        "descriptionAr": "نبذة عن المجتمع: مسافر يطا، الخليل. يجري البحث عن تغطية خاصة بهذا المجتمع.",
        "sourceUrl": "https://www.ochaopt.org/content/humanitarian-situation-report-15-october-2026",
        "sourcePublicationDate": "2026-10-19",
        "lastVerifiedDate": "2026-11-01",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "hebron",
        "backgroundEn": "Masafer Yatta is an area in Hebron governorate. It includes Palestinian communities within the Israeli-designated Firing Zone 918, including Jinba.",
        "backgroundAr": "مسافر يطا منطقة في محافظة الخليل. وتضم مجتمعات فلسطينية داخل المنطقة التي تصنّفها إسرائيل «منطقة إطلاق النار 918»، ومنها جنبا.",
        "concernsEn": "OCHA reported that vehicle confiscations by Israeli forces and settler attacks disrupted school transport in October 2026; no injuries were reported in the attacks on 12–13 October.",
        "concernsAr": "أفادت أوتشا بأن مصادرة القوات الإسرائيلية مركبات واعتداءات المستوطنين عطّلت النقل المدرسي في أكتوبر 2026؛ ولم تُسجَّل إصابات في اعتداءات 12–13 أكتوبر.",
        "sources": [
            {
                "labelEn": "UN OCHA — Humanitarian Situation Report, 15 October 2026",
                "labelAr": "أوتشا — تقرير الحالة الإنسانية، 15 أكتوبر 2026",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-report-15-october-2026",
                "reportDate": "2026-10-15",
                "publicationDate": "2026-10-19",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "concerns"
                ],
                "supportEn": "School transport",
                "supportAr": "النقل المدرسي"
            },
            {
                "labelEn": "UN OCHA — Humanitarian Situation Report, 2 October 2026",
                "labelAr": "أوتشا — تقرير الحالة الإنسانية، 2 أكتوبر 2026",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-report-2-october-2026",
                "reportDate": "2026-10-02",
                "publicationDate": "2026-10-05",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "background"
                ],
                "supportEn": "Location and constituent communities",
                "supportAr": "الموقع والمجتمعات المكوّنة"
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Access to water, housing and agricultural land remains a serious humanitarian concern for Palestinian communities throughout Masafer Yatta.\n\nThe December 3 UN OCHA report documented the displacement of 50 Palestinians, including 34 children, following demolitions on November 24 and 25 in Khallet ath Thab'a, Mghayir al Abeed and Khirbet al Fakhit. These incidents preceded the current reporting period but were documented in the newly published report.\n\nAccording to OCHA, restrictions blocked emergency water trucks from reaching ten communities within Firing Zone 918 between November 24 and 30. More than 1,500 residents have relied on trucked water following damage to their supply network. Whether deliveries resumed after November 30 remains unconfirmed in the sources reviewed.\n\nUNICEF's December winter assessment also highlighted the increased vulnerability of displaced children and herding communities to cold weather, rainfall and disruptions to essential services.\n\nOn December 10, WAFA reported that Israeli settlers destroyed more than 60 fruit-bearing trees in Hawwara, east of Yatta. The same report described the installation of water pipes serving a settlement outpost in Khirbet Aqawis, within Masafer Yatta.\n\nOn December 9, WAFA reported, citing local activist Osama Makhamra, that Israeli forces searched several homes in Khirbet Hariba al-Nabi in Masafer Yatta and detained two residents.\n\nOn December 9, the Palestinian Prisoners’ Club reported that Israeli forces detained at least 50 Palestinians in a coordinated campaign across Ramallah and Al-Bireh, Nablus, Jenin and Hebron governorates.\n\nReliable water supplies, adequate winter shelter, access to education and healthcare, and the protection of agricultural livelihoods remain pressing humanitarian priorities.",
            "textAr": "لا يزال الوصول إلى المياه والسكن والأراضي الزراعية مصدر قلق إنساني بالغ للتجمعات الفلسطينية في أنحاء مسافر يطا.\n\nوثّق تقرير مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية (أوتشا) المؤرخ في ٣ ديسمبر نزوح ٥٠ فلسطينيًا، بينهم ٣٤ طفلًا، إثر عمليات هدم في ٢٤ و٢٥ نوفمبر في خلة الضبع ومغاير العبيد وخربة الفخيت. وسبقت هذه الوقائع فترة التقرير الحالي، لكن التقرير المنشور حديثًا وثّقها.\n\nبحسب أوتشا، منعت القيود صهاريج المياه المخصّصة للطوارئ من الوصول إلى عشرة تجمعات داخل منطقة إطلاق النار ٩١٨ بين ٢٤ و٣٠ نوفمبر. وقد اعتمد أكثر من ١٬٥٠٠ من السكان على المياه المنقولة بالصهاريج بعد تضرّر شبكة إمدادهم بالمياه. ولم تؤكّد المصادر التي جرت مراجعتها ما إذا كانت عمليات الإيصال قد استؤنفت بعد ٣٠ نوفمبر.\n\nوسلّط تقييم اليونيسف لأوضاع الشتاء في ديسمبر الضوء أيضًا على ازدياد تعرّض الأطفال النازحين وتجمّعات الرعاة لمخاطر البرد والأمطار وتعطّل الخدمات الأساسية.\n\nفي ١٠ ديسمبر، أفادت وكالة «وفا» بأن مستوطنين إسرائيليين دمّروا أكثر من ٦٠ شجرة مثمرة في هوّارة، شرق يطا. وتناول التقرير نفسه مدّ أنابيب مياه تخدم بؤرة استيطانية في خربة أقواويس داخل مسافر يطا.\n\nفي ٩ ديسمبر، أفادت وكالة «وفا»، نقلًا عن الناشط المحلي أسامة مخامرة، بأن القوات الإسرائيلية فتّشت عدة منازل في خربة حريبة النبي بمسافر يطا واحتجزت اثنين من سكانها.\n\nفي ٩ ديسمبر، أفاد نادي الأسير الفلسطيني بأن القوات الإسرائيلية احتجزت ما لا يقل عن ٥٠ فلسطينيًا خلال حملة منسّقة في محافظات رام الله والبيرة ونابلس وجنين والخليل.\n\nويظل توفير إمدادات مياه موثوقة ومأوى ملائم للشتاء، وضمان الوصول إلى التعليم والرعاية الصحية، وحماية سبل العيش الزراعية، من الأولويات الإنسانية الملحّة.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "UN OCHA — December 3, 2026: Humanitarian situation report on demolitions, displacement and emergency water access",
                    "labelAr": "أوتشا — ٣ ديسمبر ٢٠٢٦: تقرير الوضع الإنساني بشأن الهدم والنزوح والوصول إلى المياه الطارئة",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-3-december-2026"
                },
                {
                    "labelEn": "UNICEF — December 2026: Gaza Strip and West Bank Winter Situation Update and Humanitarian Response",
                    "labelAr": "اليونيسف — ديسمبر ٢٠٢٦: مستجدات أوضاع الشتاء والاستجابة الإنسانية في قطاع غزة والضفة الغربية",
                    "url": "https://www.unicef.org/sop/reports/gaza-strip-and-west-bank-winter-situation-update-and-humanitarian-response"
                },
                {
                    "labelEn": "WAFA — December 10, 2026: Agricultural damage near Yatta and settlement infrastructure in Khirbet Aqawis",
                    "labelAr": "وفا — ١٠ ديسمبر ٢٠٢٦: أضرار زراعية قرب يطا وبنية تحتية استيطانية في خربة أقواويس",
                    "url": "https://english.wafa.ps/Pages/Details/177722"
                },
                {
                    "labelEn": "Xinhua — December 10, 2026: Prisoners’ Club account of December 9 arrests",
                    "labelAr": "شينخوا — ١٠ ديسمبر ٢٠٢٦: إفادة نادي الأسير بشأن اعتقالات ٩ ديسمبر",
                    "url": "https://www.chinadailyasia.com/hk/article/644051"
                },
                {
                    "labelEn": "Ahram Online — December 9, 2026: West Bank arrest campaign",
                    "labelAr": "الأهرام أونلاين — ٩ ديسمبر ٢٠٢٦: حملة الاعتقالات في الضفة الغربية",
                    "url": "https://english.ahram.org.eg/NewsContentP/58/585494/War-on-Gaza/Israel-detains-dozens-of-Palestinians%2C-including-f.aspx"
                },
                {
                    "labelEn": "WAFA — December 9, 2026: Detentions in Khirbet Hariba al-Nabi",
                    "labelAr": "وفا — ٩ ديسمبر ٢٠٢٦: احتجاز فلسطينيين في خربة حريبة النبي",
                    "url": "https://english.wafa.ps/Pages/Details/177711"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.120833%2C31.34%2C35.240833%2C31.42&layer=mapnik",
            "largerMapUrl": "https://www.openstreetmap.org/#map=12/31.38/35.180833",
            "captionEn": "Approximate Masafer Yatta area, not an exact community location.",
            "captionAr": "منطقة مسافر يطا التقريبية، وليست موقعًا دقيقًا لتجمع سكاني محدد.",
            "titleEn": "Approximate Masafer Yatta area",
            "titleAr": "منطقة مسافر يطا التقريبية",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 31.38,
            "longitude": 35.180833,
            "geographicReferenceUrl": "https://www.wikidata.org/wiki/Q6782301"
        },
        "previousReports": [
            {
                "date": "2026-11-26",
                "dateLabelEn": "November 26, 2026",
                "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "On November 24, Khillet al-Daba experienced another round of demolitions, according to the Palestinian Wall and Settlement Resistance Commission. The commission had previously recorded eight separate demolition dates in the community since February 2025.\n\nOn November 25, another demolition operation was reported in Mughayir al-Abid. The commission was still assessing the extent of the destruction when its statement was published.\n\nUN OCHA reported on November 26 that water deliveries serving more than 1,500 Palestinians across ten communities within Firing Zone 918 remain severely constrained. Between October 1 and November 23, Israeli forces confiscated at least 18 Palestinian-owned vehicles, including agricultural tractors.\n\nOCHA documented the demolition of 97 Palestinian-owned structures within the designated firing zone during 2026, displacing 118 residents, including 58 children. Settler violence and related access restrictions displaced another 50 Palestinians, including 29 children, during the year.\n\nThe immediate concerns remain access to drinking water, protection of residential and agricultural structures, and the ability of families to remain in their communities.",
                "textAr": "في 24 نوفمبر، شهدت خلة الضبع موجة جديدة من عمليات الهدم، وفقاً لهيئة مقاومة الجدار والاستيطان الفلسطينية. وكانت الهيئة قد وثّقت سابقاً عمليات هدم في ثمانية تواريخ منفصلة في التجمع منذ فبراير 2025.\n\nوفي 25 نوفمبر، أُبلغ عن عملية هدم أخرى في مغير العبيد. وكانت الهيئة لا تزال تتابع حجم الأضرار عند نشر بيانها.\n\nوأفاد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية في 26 نوفمبر بأن عمليات إيصال المياه التي تخدم أكثر من 1500 فلسطيني في عشرة تجمعات داخل منطقة إطلاق النار 918 لا تزال تواجه قيوداً شديدة. وبين 1 أكتوبر و23 نوفمبر، صادرت القوات الإسرائيلية ما لا يقل عن 18 مركبة فلسطينية، من بينها جرارات زراعية.\n\nووثّق المكتب هدم 97 منشأة فلسطينية داخل منطقة إطلاق النار المحددة خلال عام 2026، مما أدى إلى تهجير 118 شخصاً، بينهم 58 طفلاً. كما أدى عنف المستوطنين والقيود المرتبطة به إلى تهجير 50 فلسطينياً آخرين، بينهم 29 طفلاً، خلال العام.\n\nوتظل المخاوف العاجلة تتمثل في ضمان الوصول إلى مياه الشرب، وحماية المنشآت السكنية والزراعية، وقدرة العائلات على البقاء في تجمعاتها.",
                "emphasizeFinalParagraph": true,
                "sources": [
                    {
                        "labelEn": "WAFA — Wall and Settlement Resistance Commission — November 25, 2026",
                        "labelAr": "وفا — هيئة مقاومة الجدار والاستيطان — ٢٥ نوفمبر ٢٠٢٦",
                        "url": "https://english.wafa.ps/Pages/Details/177311"
                    },
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report: Masafer Yatta — November 26, 2026",
                        "labelAr": "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — تقرير الحالة الإنسانية: مسافر يطا — ٢٦ نوفمبر ٢٠٢٦",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-26-november-2026"
                    }
                ]
            },
            {
                "date": "2026-11-19",
                "dateLabelEn": "November 19, 2026",
                "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "On November 16, Israeli forces detained seven Palestinians and seized a vehicle during a raid on Khirbet Khushm al-Karm in Masafer Yatta, according to WAFA. Anti-settlement activist Osama Makhamreh reported that five members of one family and two brothers staying at a guesthouse were detained.\n\nMakhamreh also reported that Israeli settlers assaulted international activists in Shaab al-Butum, stole a mobile phone, and seized Palestinian-owned water tanks and other property.\n\nThese incidents followed additional restrictions documented by UN OCHA. On November 5 and 7, Israeli forces confiscated four Palestinian vehicles, including two agricultural tractors, and detained nine residents in Halaweh and Khirbet al-Majaz. OCHA reported that all nine were released that day, while one vehicle remained confiscated as of November 13.\n\nResidents continue to face restrictions on movement, transportation, agricultural livelihoods, and access to essential services.",
                "textAr": "في 16 نوفمبر، احتجزت القوات الإسرائيلية سبعة فلسطينيين وصادرت مركبة خلال اقتحام خربة خشم الكرم في مسافر يطا، وفقًا لوكالة وفا. وأفاد الناشط المناهض للاستيطان أسامة مخامرة بأن المحتجزين شملوا خمسة أفراد من عائلة واحدة وشقيقين كانا في مضافة.\n\nوأفاد مخامرة أيضًا بأن مستوطنين اعتدوا على ناشطين دوليين في شعب البطم، وسرقوا هاتفًا محمولًا، واستولوا على خزانات مياه وممتلكات أخرى تعود لفلسطينيين.\n\nوجاءت هذه الحوادث بعد قيود إضافية وثقها مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية. ففي 5 و7 نوفمبر، صادرت القوات الإسرائيلية أربع مركبات فلسطينية، بينها جراران زراعيان، واحتجزت تسعة سكان في الحلاوة وخربة المجاز. وأفاد المكتب بالإفراج عن التسعة في اليوم نفسه، بينما ظلت إحدى المركبات مصادرة حتى 13 نوفمبر.\n\nولا يزال السكان يواجهون قيودًا على الحركة والنقل وسبل العيش الزراعية والوصول إلى الخدمات الأساسية.",
                "sources": [
                    {
                        "labelEn": "WAFA — November 16, 2026",
                        "labelAr": "وفا — ١٦ نوفمبر ٢٠٢٦",
                        "url": "https://english.wafa.ps/Pages/Details/177003"
                    },
                    {
                        "labelEn": "UN OCHA — November 13, 2026",
                        "labelAr": "أوتشا — ١٣ نوفمبر ٢٠٢٦",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-13-november-2026"
                    }
                ]
            },
            {
            "date": "2026-11-11",
            "dateLabelEn": "November 11, 2026",
            "dateLabelAr": "١١ نوفمبر ٢٠٢٦",
            "textEn": "Palestinian communities in Masafer Yatta continued facing restrictions on education, movement, and agricultural access. On November 1, Israeli forces detained ten teachers from Jinba Basic School for approximately five hours, according to UN OCHA. WAFA reported the detention of another teacher during a raid on Al-Fakhit School on November 8. On November 9, military exercises restricted access to Khirbet al-Fakhit, while settlers reportedly stole harvested olives near Yatta. On November 10, WAFA also reported that settlers forced a family from its olive groves in Wadi Ma'in and took harvested olives and farming equipment.",
            "textAr": "واصلت التجمعات الفلسطينية في مسافر يطا مواجهة القيود على التعليم والتنقل والوصول إلى الأراضي الزراعية. ففي 1 تشرين الثاني/نوفمبر، احتجزت القوات الإسرائيلية عشرة معلمين من مدرسة جنبا الأساسية لنحو خمس ساعات، وفقًا لمكتب الأمم المتحدة لتنسيق الشؤون الإنسانية. وأفادت وكالة وفا باحتجاز معلم آخر خلال اقتحام مدرسة الفخيت في 8 تشرين الثاني/نوفمبر. وفي 9 تشرين الثاني/نوفمبر، قيّدت تدريبات عسكرية الوصول إلى خربة الفخيت، فيما أفادت تقارير بسرقة مستوطنين لمحصول الزيتون قرب يطا. وفي 10 تشرين الثاني/نوفمبر، ذكرت وفا أيضًا أن مستوطنين أجبروا عائلة على مغادرة بساتين الزيتون التابعة لها في وادي معين واستولوا على محصول الزيتون ومعدات زراعية.",
            "sources": [
                {
                    "labelEn": "UN OCHA — Humanitarian Situation Report, November 5, 2026",
                    "labelAr": "أوتشا — تقرير الحالة الإنسانية، 5 نوفمبر 2026",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-5-november-2026"
                },
                {
                    "labelEn": "WAFA — Al-Fakhit School, November 8, 2026",
                    "labelAr": "وفا — مدرسة الفخيت، 8 نوفمبر 2026",
                    "url": "https://english.wafa.ps/Pages/Details/176735"
                },
                {
                    "labelEn": "WAFA — Yatta olive harvest and military exercises, November 9, 2026",
                    "labelAr": "وفا — قطاف الزيتون والتدريبات العسكرية في يطا، 9 نوفمبر 2026",
                    "url": "https://english.wafa.ps/Pages/Details/176788"
                },
                {
                    "labelEn": "WAFA — Olive harvest attacks, November 10, 2026",
                    "labelAr": "وفا — اعتداءات قطاف الزيتون، 10 نوفمبر 2026",
                    "url": "https://english.wafa.ps/Pages/Details/176840"
                }
            ]
        },
            {
                "date": "2026-11-01",
                "dateLabelEn": "November 1, 2026",
                "dateLabelAr": "١ نوفمبر ٢٠٢٦",
                "textEn": "On October 23, Israeli forces closed a road gate near the Carmel settlement, restricting access to Masafer Yatta and affecting at least 5,800 Palestinians. UN humanitarian partners also reported that emergency water deliveries remained suspended in four Masafer Yatta communities, affecting 975 people, while deliveries to six others continued at reduced frequency.",
                "textAr": "في 23 أكتوبر، أغلقت القوات الإسرائيلية بوابة طريق بالقرب من مستوطنة كرمل، مما قيّد الوصول إلى مسافر يطا وأثّر على ما لا يقل عن 5,800 فلسطيني. وأفاد شركاء الأمم المتحدة في المجال الإنساني أيضًا بأن توصيلات المياه الطارئة ظلت متوقفة في أربعة تجمعات سكانية في مسافر يطا، مما أثّر على 975 شخصًا، بينما استمرت التوصيلات إلى ستة تجمعات أخرى بوتيرة أقل.",
                "sources": [
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report, October 29, 2026",
                        "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026"
                    }
                ]
            }
        ]
    },
    {
        "id": "hebron-city",
        "nameEn": "Hebron City",
        "nameAr": "الخليل",
        "governorateId": "hebron",
        "governorateEn": "Hebron",
        "governorateAr": "الخليل",
        "descriptionEn": "Community overview: Hebron City, Hebron. Community-specific reporting is being researched.",
        "descriptionAr": "نبذة عن المجتمع: الخليل، الخليل. يجري البحث عن تغطية خاصة بهذا المجتمع.",
        "sourceUrl": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026",
        "sourcePublicationDate": "2026-10-31",
        "lastVerifiedDate": "2026-11-01",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "hebron",
        "backgroundEn": "Hebron includes an Israeli-controlled area known as H2. OCHA’s 2020 account describes Palestinian neighbourhoods such as Tel Rumeida alongside settlement compounds in this part of the city.",
        "backgroundAr": "تضمّ الخليل منطقة خاضعة للسيطرة الإسرائيلية تُعرف باسم H2. ويصف تقرير أوتشا لعام 2020 أحياء فلسطينية مثل تل الرميدة إلى جانب تجمّعات استيطانية في هذا الجزء من المدينة.",
        "concernsEn": "OCHA reported evacuation orders and disrupted essential services during the Israeli operation that began in Hebron on 23 October 2026.",
        "concernsAr": "أفادت أوتشا بأوامر إخلاء وتعطّل خدمات أساسية خلال العملية الإسرائيلية التي بدأت في الخليل في 23 أكتوبر 2026.",
        "sources": [
            {
                "labelEn": "UN OCHA — Humanitarian Situation Report, 29 October 2026",
                "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026",
                "reportDate": "2026-10-29",
                "publicationDate": "2026-10-31",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "concerns"
                ],
                "supportEn": "Hebron operation",
                "supportAr": "العملية في الخليل"
            },
            {
                "labelEn": "UN OCHA — Dignity denied: Hebron H2 (2020 bulletin)",
                "labelAr": "أوتشا — الكرامة المسلوبة: منطقة H2 في الخليل (نشرة 2020)",
                "url": "https://www.ochaopt.org/content/dignity-denied-life-settlement-area-hebron-city",
                "reportDate": null,
                "publicationDate": null,
                "reviewedOn": "2026-11-01",
                "supports": [
                    "background"
                ],
                "supportEn": "H2 neighbourhood and settlement context",
                "supportAr": "سياق الأحياء والتجمّعات الاستيطانية في H2",
                "publicationPeriod": "2020-01/2020-02"
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Palestinian residents of Hebron's Old City continue to experience movement restrictions affecting their access to homes, education, employment and essential services.\n\nOn December 8, WAFA reported that Israeli forces closed the Al-Shuhada Street checkpoint in central Hebron. The closure prevented students and teachers from reaching Cordoba Mixed Elementary School and obstructed residents' access to their homes in Tel Rumeida and along Al-Shuhada Street.\n\nThe checkpoint remained closed at the time of publication. Its subsequent reopening has not been confirmed in the sources reviewed.\n\nAl Shorouk also reported restrictions affecting movement throughout the Old City, including residential neighborhoods, commercial areas and access to schools.\n\nThe humanitarian consequences of earlier military operations remain important context. In its November 26 report, UN OCHA documented psychological first aid provided to approximately 5,000 students in displacement-affected communities in Hebron City between November 15 and 22.\n\nOCHA's December 3 situation report documented continued humanitarian shelter assistance across several West Bank governorates, including Hebron. These regional assistance figures should not be interpreted as specific to Hebron City.\n\nOn December 9, the Palestinian Prisoners’ Club reported that Israeli forces detained at least 50 Palestinians in a coordinated campaign across Ramallah and Al-Bireh, Nablus, Jenin and Hebron governorates. The sources reviewed give no separate count for Hebron City.\n\nSafe access to education, residential properties, healthcare and commercial areas remains an important concern for Palestinian residents.",
            "textAr": "لا يزال السكان الفلسطينيون في البلدة القديمة من الخليل يواجهون قيودًا على الحركة تؤثّر في وصولهم إلى منازلهم والتعليم والعمل والخدمات الأساسية.\n\nفي ٨ ديسمبر، أفادت وكالة «وفا» بأن القوات الإسرائيلية أغلقت حاجز شارع الشهداء وسط الخليل. ومنع الإغلاق الطلاب والمعلمين من الوصول إلى مدرسة قرطبة الأساسية المختلطة، وأعاق وصول السكان إلى منازلهم في تل الرميدة وعلى امتداد شارع الشهداء.\n\nظل الحاجز مغلقًا وقت نشر الخبر. ولم تؤكّد المصادر التي جرت مراجعتها إعادة فتحه لاحقًا.\n\nوأفادت «الشروق» أيضًا بوجود قيود على الحركة في أنحاء البلدة القديمة، شملت الأحياء السكنية والمناطق التجارية والوصول إلى المدارس.\n\nوتظل الآثار الإنسانية للعمليات العسكرية السابقة جزءًا مهمًا من السياق. ففي تقريره المؤرخ في ٢٦ نوفمبر، وثّق مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية (أوتشا) تقديم الإسعاف النفسي الأولي لنحو ٥٬٠٠٠ طالب في تجمعات متأثرة بالنزوح في مدينة الخليل بين ١٥ و٢٢ نوفمبر.\n\nووثّق تقرير أوتشا عن الوضع الإنساني المؤرخ في ٣ ديسمبر استمرار تقديم مساعدات الإيواء الإنسانية في عدة محافظات بالضفة الغربية، منها محافظة الخليل. وتتعلق هذه الأرقام بالمساعدات المقدّمة على مستوى المنطقة، ولا تخصّ مدينة الخليل وحدها.\n\nفي ٩ ديسمبر، أفاد نادي الأسير الفلسطيني بأن القوات الإسرائيلية احتجزت ما لا يقل عن ٥٠ فلسطينيًا خلال حملة منسّقة في محافظات رام الله والبيرة ونابلس وجنين والخليل. ولا تورد المصادر التي جرت مراجعتها حصيلة منفصلة لمدينة الخليل.\n\nولا يزال الوصول الآمن إلى مرافق التعليم والعقارات السكنية وخدمات الرعاية الصحية والمناطق التجارية يشكّل مصدر قلق مهم للسكان الفلسطينيين.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "WAFA — December 8, 2026: Al-Shuhada Street checkpoint closure and disruption to Cordoba School",
                    "labelAr": "وفا — ٨ ديسمبر ٢٠٢٦: إغلاق حاجز شارع الشهداء وتعطيل الوصول إلى مدرسة قرطبة",
                    "url": "https://english.wafa.ps/Pages/Details/177670"
                },
                {
                    "labelEn": "Al Shorouk — December 2026: Movement restrictions affecting Hebron’s Old City",
                    "labelAr": "الشروق — ديسمبر ٢٠٢٦: قيود على الحركة في البلدة القديمة من الخليل",
                    "url": "https://alshorouk.ps/en/post?id=14958&slug=occupation-closes-martyrs-street-in-hebron-and-presses-on-with-restrictions-on-old-city-residents"
                },
                {
                    "labelEn": "UN OCHA — December 3, 2026: Humanitarian situation report and regional assistance",
                    "labelAr": "أوتشا — ٣ ديسمبر ٢٠٢٦: تقرير الوضع الإنساني والمساعدات المقدّمة على مستوى المنطقة",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-3-december-2026"
                },
                {
                    "labelEn": "UN OCHA — November 26, 2026: Historical context on psychological support for students in Hebron City",
                    "labelAr": "أوتشا — ٢٦ نوفمبر ٢٠٢٦: سياق سابق عن الدعم النفسي للطلاب في مدينة الخليل",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-26-november-2026"
                },
                {
                    "labelEn": "Xinhua — December 10, 2026: Prisoners’ Club account of December 9 arrests",
                    "labelAr": "شينخوا — ١٠ ديسمبر ٢٠٢٦: إفادة نادي الأسير بشأن اعتقالات ٩ ديسمبر",
                    "url": "https://www.chinadailyasia.com/hk/article/644051"
                },
                {
                    "labelEn": "Ahram Online — December 9, 2026: West Bank arrest campaign",
                    "labelAr": "الأهرام أونلاين — ٩ ديسمبر ٢٠٢٦: حملة الاعتقالات في الضفة الغربية",
                    "url": "https://english.ahram.org.eg/NewsContentP/58/585494/War-on-Gaza/Israel-detains-dozens-of-Palestinians%2C-including-f.aspx"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.0638%2C31.50935%2C35.1238%2C31.54935&layer=mapnik&marker=31.52935%2C35.0938",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=31.52935&mlon=35.0938#map=13/31.52935/35.0938",
            "captionEn": "Approximate Hebron City location, not an exact residential address.",
            "captionAr": "الموقع التقريبي لمدينة الخليل، وليس عنوانًا سكنيًا دقيقًا.",
            "titleEn": "Approximate Hebron City location",
            "titleAr": "الموقع التقريبي لمدينة الخليل",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 31.52935,
            "longitude": 35.0938,
            "geographicReferenceUrl": "https://www.geonames.org/285066/hebron.html"
        },
        "previousReports": [
            {
                "date": "2026-11-26",
                "dateLabelEn": "November 26, 2026",
                "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "On November 22, Sawa News Agency published photographs and resident accounts documenting movement restrictions during a weekly Israeli settler tour through Hebron's Old City. Palestinian residents reported that Israeli forces escorted the groups while imposing restrictions that obstructed their movement through the narrow streets of the historic district.\n\nThe restrictions continue to affect everyday life for Palestinian residents living within the Old City.\n\nChildren affected by earlier displacement in Hebron City also continue to require humanitarian assistance. In its November 26 humanitarian report, UN OCHA documented that humanitarian partners provided psychological first aid to approximately 5,000 students in displacement-affected communities within the city between November 15 and 22.\n\nThese developments highlight the continuing humanitarian consequences of military operations and movement restrictions for Hebron's Palestinian residents.\n\nImmediate concerns include children's psychological well-being, reliable access to education, freedom of movement and the protection of families remaining in the Old City.",
                "textAr": "في 22 نوفمبر، نشرت وكالة سوا الإخبارية صوراً وشهادات لسكان توثق القيود المفروضة على الحركة خلال جولة أسبوعية للمستوطنين الإسرائيليين في البلدة القديمة بمدينة الخليل. وأفاد سكان فلسطينيون بأن القوات الإسرائيلية رافقت مجموعات المستوطنين وفرضت قيوداً أعاقت حركة السكان عبر الأزقة الضيقة في المنطقة التاريخية.\n\nوتواصل هذه القيود التأثير على الحياة اليومية للسكان الفلسطينيين المقيمين في البلدة القديمة.\n\nكما لا يزال الأطفال المتضررون من عمليات التهجير السابقة في مدينة الخليل بحاجة إلى المساعدة الإنسانية. وفي تقريره الإنساني الصادر في 26 نوفمبر، وثّق مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية تقديم الشركاء الإنسانيين الإسعافات النفسية الأولية لنحو 5000 طالب في المجتمعات المتضررة من التهجير داخل المدينة، خلال الفترة من 15 إلى 22 نوفمبر.\n\nوتسلط هذه التطورات الضوء على استمرار الآثار الإنسانية للعمليات العسكرية والقيود المفروضة على حركة السكان الفلسطينيين في الخليل.\n\nوتشمل المخاوف العاجلة الصحة النفسية للأطفال، وضمان الوصول إلى التعليم، وحرية الحركة، وحماية العائلات التي لا تزال تقيم في البلدة القديمة.",
                "emphasizeFinalParagraph": true,
                "sources": [
                    {
                        "labelEn": "Sawa News Agency — Weekly Settler Tour Restricts Palestinian Movement in Hebron — November 22, 2026",
                        "labelAr": "وكالة سوا الإخبارية — جولة أسبوعية للمستوطنين تعيق حركة الفلسطينيين في الخليل — ٢٢ نوفمبر ٢٠٢٦",
                        "url": "https://palsawa.com/en/gallery/2026/11/22/weekly-settler-tour-restricts-palestinian-movement-in-hebron"
                    },
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report: Child Protection in Hebron City — November 26, 2026",
                        "labelAr": "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — تقرير الحالة الإنسانية: حماية الأطفال في مدينة الخليل — ٢٦ نوفمبر ٢٠٢٦",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-26-november-2026"
                    }
                ]
            },
            {
                "date": "2026-11-19",
                "dateLabelEn": "November 19, 2026",
                "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "On November 16, a European Union delegation visited Hebron's Old City to review conditions facing Palestinian residents. The Hebron Rehabilitation Committee briefed the delegation on local challenges and accompanied representatives through the area.\n\nThe visit followed a ten-day Israeli military operation that ended November 2. UN OCHA reported that approximately 3,000 Palestinians had been displaced from the Jildah and Ein Deir Bahah neighborhoods, although the figure remained under verification.\n\nFamilies returning home reported damaged belongings and homes used as military positions. Humanitarian organizations continued assessing damage and arranging shelter repairs. OCHA reported that approximately 500 food parcels had been mobilized for distribution through municipal teams.\n\nIn the city's H2 area, residents also face longstanding checkpoint restrictions affecting access to homes, schools, healthcare, markets, and the Ibrahimi Mosque.\n\nThe immediate priorities remain safe movement, adequate shelter, and assistance for families recovering from the operation.",
                "textAr": "في 16 نوفمبر، زار وفد من الاتحاد الأوروبي البلدة القديمة في الخليل للاطلاع على الظروف التي يواجهها السكان الفلسطينيون. وقد أطلعت لجنة إعمار الخليل الوفد على التحديات المحلية، ورافقت ممثليه في جولة ميدانية بالمنطقة.\n\nوجاءت الزيارة عقب عملية عسكرية إسرائيلية استمرت عشرة أيام وانتهت في 2 نوفمبر. وأفاد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية بأن نحو 3,000 فلسطيني نزحوا من حيي جلدة وعين دير بحّة، مع الإشارة إلى أن أعداد النازحين لا تزال قيد التحقق.\n\nوأبلغت عائلات عادت إلى منازلها عن أضرار في ممتلكاتها ومنازل استُخدمت مواقع عسكرية. وواصلت المنظمات الإنسانية تقييم الأضرار وترتيب إصلاحات للمساكن. كما أفاد المكتب بتجهيز نحو 500 طرد غذائي لتوزيعها عبر فرق البلدية.\n\nوفي منطقة H2 من المدينة، يواجه السكان أيضًا قيودًا طويلة الأمد عند الحواجز، تؤثر في الوصول إلى المنازل والمدارس والرعاية الصحية والأسواق والمسجد الإبراهيمي.\n\nوتبقى الأولويات العاجلة ضمان حرية الحركة بأمان، وتوفير المأوى الملائم، ومساعدة العائلات المتضررة من العملية العسكرية.",
                "sources": [
                    {
                        "labelEn": "WAFA — November 16, 2026",
                        "labelAr": "وفا — ١٦ نوفمبر ٢٠٢٦",
                        "url": "https://english.wafa.ps/Pages/Details/176995"
                    },
                    {
                        "labelEn": "UN OCHA — November 13, 2026",
                        "labelAr": "أوتشا — ١٣ نوفمبر ٢٠٢٦",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-13-november-2026"
                    },
                    {
                        "labelEn": "UN OCHA — November 5, 2026",
                        "labelAr": "أوتشا — ٥ نوفمبر ٢٠٢٦",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-5-november-2026"
                    },
                    {
                        "labelEn": "UN OCHA — July 10, 2026 (historical H2 context)",
                        "labelAr": "أوتشا — ١٠ يوليو ٢٠٢٦ (السياق التاريخي لمنطقة H2)",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-10-july-2026"
                    }
                ]
            },
            {
            "date": "2026-11-11",
            "dateLabelEn": "November 11, 2026",
            "dateLabelAr": "١١ نوفمبر ٢٠٢٦",
            "textEn": "Following the end of a ten-day Israeli military operation on November 2, displaced Palestinian families began returning to their homes in Hebron's Jildah and Ein Deir Bahah neighborhoods. UN OCHA reported that more than 3,000 residents had reportedly been displaced, although the figure remained under verification. Families returned to damaged homes and belongings, while 11 schools serving approximately 4,450 students remained inaccessible on November 1–2. Humanitarian organizations continued assessing damage and providing emergency assistance to affected families.",
            "textAr": "بعد انتهاء عملية عسكرية إسرائيلية استمرت عشرة أيام في 2 تشرين الثاني/نوفمبر، بدأت العائلات الفلسطينية المهجّرة بالعودة إلى منازلها في حيَّي الجَلَدة وعين دير بَحَّة بمدينة الخليل. وذكر مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية أن التقارير أشارت إلى تهجير أكثر من 3,000 شخص، مع بقاء هذا العدد قيد التحقق. وعادت العائلات لتجد أضرارًا في المنازل والممتلكات، بينما تعذّر الوصول إلى 11 مدرسة تضم نحو 4,450 طالبًا يومي 1 و2 تشرين الثاني/نوفمبر. وواصلت المنظمات الإنسانية تقييم الأضرار وتقديم المساعدات الطارئة للأسر المتضررة.",
            "sources": [
                {
                    "labelEn": "UN OCHA — Humanitarian Situation Report, November 5, 2026",
                    "labelAr": "أوتشا — تقرير الحالة الإنسانية، 5 نوفمبر 2026",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-5-november-2026"
                },
                {
                    "labelEn": "WAFA — Hebron military withdrawal, November 2, 2026",
                    "labelAr": "وفا — الانسحاب العسكري من الخليل، 2 نوفمبر 2026",
                    "url": "https://english.wafa.ps/Pages/Details/176537"
                }
            ]
        },
            {
                "date": "2026-11-01",
                "dateLabelEn": "November 1, 2026",
                "dateLabelAr": "١ نوفمبر ٢٠٢٦",
                "textEn": "Following an October 23 shooting attack that killed two Israeli soldiers, Israeli forces launched a large-scale operation in Hebron City, imposing movement restrictions, conducting raids, and ordering residents to evacuate parts of the city. According to Hebron Municipality, approximately 3,000 Palestinians were displaced, although the UN reported that this figure was still being verified; the restrictions also disrupted access to schools, healthcare, and essential services.",
                "textAr": "عقب هجوم بإطلاق نار في 23 أكتوبر أسفر عن مقتل جنديين إسرائيليين، شنت القوات الإسرائيلية عملية واسعة النطاق في مدينة الخليل، وفرضت قيودًا على الحركة، ونفذت مداهمات، وأمرت السكان بإخلاء أجزاء من المدينة. ووفقًا لبلدية الخليل، نزح نحو 3,000 فلسطيني، إلا أن الأمم المتحدة أفادت بأن هذا الرقم لا يزال قيد التحقق؛ كما عطلت القيود الوصول إلى المدارس والرعاية الصحية والخدمات الأساسية.",
                "sources": [
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report, October 29, 2026",
                        "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026"
                    },
                    {
                        "labelEn": "WAFA — October 30, 2026",
                        "labelAr": "وفا — 30 أكتوبر 2026",
                        "url": "https://english.wafa.ps/Pages/Details/176455"
                    },
                    {
                        "labelEn": "Anadolu Agency — October 31, 2026",
                        "labelAr": "وكالة الأناضول — 31 أكتوبر 2026",
                        "url": "https://mobile.aa.com.tr/en/middle-east/israeli-army-tightens-restrictions-in-occupied-west-banks-hebron-as-offensive-enters-9th-day/4107145"
                    }
                ]
            }
        ]
    },
    {
        "id": "beit-ummar",
        "nameEn": "Beit Ummar",
        "nameAr": "بيت أمر",
        "governorateId": "hebron",
        "governorateEn": "Hebron",
        "governorateAr": "الخليل",
        "descriptionEn": "Beit Ummar is a Palestinian agricultural town located north of Hebron in the occupied West Bank.",
        "descriptionAr": "بيت أمر بلدة زراعية فلسطينية تقع شمال الخليل في الضفة الغربية المحتلة.",
        "sourceUrl": "https://www.palestineremembered.com/images/V2/Books/Arij/Hebron/Bayt-Ummar/en/Bayt-Ummar-en.pdf#page=5",
        "sourcePublicationDate": null,
        "lastVerifiedDate": "2026-12-10",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "hebron",
        "backgroundEn": "Beit Ummar is a Palestinian agricultural town located north of Hebron in the occupied West Bank. Agriculture, fruit cultivation, vineyards and olive groves form important parts of the community's economic and cultural heritage. The town is situated along the corridor connecting Bethlehem and Hebron, near several Israeli settlements. Residents face longstanding concerns regarding agricultural access, settlement expansion, movement restrictions, military incursions and arrests. Community solidarity, family traditions and the preservation of agricultural livelihoods remain important elements of Beit Ummar's identity. Community concerns include protection of civilian life, treatment of detainees and access to due process, independent investigations and accountability, protection of residential property, access to agricultural land, settlement expansion, freedom of movement, and access to education, healthcare and employment.",
        "backgroundAr": "بيت أمر بلدة زراعية فلسطينية تقع شمال الخليل في الضفة الغربية المحتلة. وتشكّل الزراعة وزراعة الأشجار المثمرة وكروم العنب وبساتين الزيتون جزءًا مهمًا من التراث الاقتصادي والثقافي للبلدة. وتقع البلدة على الطريق الواصل بين بيت لحم والخليل، بالقرب من عدة مستوطنات إسرائيلية. ويواجه السكان منذ سنوات تحديات تتعلق بالوصول إلى الأراضي الزراعية والتوسع الاستيطاني وقيود الحركة والاقتحامات العسكرية والاعتقالات. ويظلّ التضامن المجتمعي والتقاليد العائلية والحفاظ على سبل العيش الزراعية من العناصر المهمة في هوية بيت أمر. تشمل شواغل السكان حماية أرواح المدنيين، ومعاملة المعتقلين والحق في ضمانات الإجراءات القانونية الواجبة، والتحقيقات المستقلة والمساءلة، وحماية الممتلكات السكنية، والوصول إلى الأراضي الزراعية، والتوسع الاستيطاني، وحرية التنقّل، والوصول إلى التعليم والرعاية الصحية وفرص العمل.",
        "concernsEn": "Community concerns include protection of civilian life, treatment of detainees and access to due process, independent investigations and accountability, protection of residential property, access to agricultural land, settlement expansion, freedom of movement, and access to education, healthcare and employment.",
        "concernsAr": "تشمل شواغل السكان حماية أرواح المدنيين، ومعاملة المعتقلين والحق في ضمانات الإجراءات القانونية الواجبة، والتحقيقات المستقلة والمساءلة، وحماية الممتلكات السكنية، والوصول إلى الأراضي الزراعية، والتوسع الاستيطاني، وحرية التنقّل، والوصول إلى التعليم والرعاية الصحية وفرص العمل.",
        "sources": [
            {
                "labelEn": "ARIJ — Beit Ummar town profile",
                "labelAr": "معهد الأبحاث التطبيقية – القدس (أريج) — دليل بلدة بيت أمر",
                "url": "https://www.palestineremembered.com/images/V2/Books/Arij/Hebron/Bayt-Ummar/en/Bayt-Ummar-en.pdf#page=5",
                "publicationDate": null,
                "supportEn": "Town geography, agriculture and nearby settlements",
                "supportAr": "جغرافية البلدة والزراعة والمستوطنات المجاورة",
                "reviewedOn": "2026-12-10",
                "supports": [
                    "background",
                    "concerns"
                ]
            },
            {
                "labelEn": "Land Research Center — Bypass road and agricultural access east of Beit Ummar",
                "labelAr": "مركز أبحاث الأراضي — الطريق الالتفافي والوصول إلى الأراضي الزراعية شرق بيت أمر",
                "url": "https://www.lrcj.org/ar/article/3969/index.html",
                "publicationDate": "2023-07-30",
                "supportEn": "Restrictions on access to farmland and local fruit cultivation",
                "supportAr": "القيود على الوصول إلى الأراضي الزراعية وزراعة الأشجار المثمرة محليًا",
                "reviewedOn": "2026-12-10",
                "supports": [
                    "background",
                    "concerns"
                ]
            },
            {
                "labelEn": "UN OCHA — Hebron governorate movement restrictions, July 2016",
                "labelAr": "أوتشا — قيود الحركة في محافظة الخليل، يوليو ٢٠١٦",
                "url": "https://www.ochaopt.org/sites/default/files/hebron_governorate_movement_restrictions_as_of_5_july_2016.pdf#page=1",
                "publicationDate": null,
                "supportEn": "Historical documentation of the checkpoint at the town entrance",
                "supportAr": "توثيق تاريخي للحاجز عند مدخل البلدة",
                "reviewedOn": "2026-12-10",
                "supports": [
                    "background",
                    "concerns"
                ]
            },
            {
                "labelEn": "B’Tselem — No Minor Matter, July 2011",
                "labelAr": "بتسيلم — تقرير حول حقوق القاصرين الفلسطينيين المعتقلين، يوليو ٢٠١١",
                "url": "https://www.btselem.org/download/201107_no_minor_matter_eng.pdf#page=35",
                "publicationDate": null,
                "supportEn": "Historical documentation of a residential raid and arrest in Beit Ummar",
                "supportAr": "توثيق تاريخي لمداهمة منزل واعتقال في بيت أمر",
                "reviewedOn": "2026-12-10",
                "supports": [
                    "background",
                    "concerns"
                ]
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Residents of Beit Ummar observed a commercial strike on December 10 in mourning for Rani Yousef Ibrahim Shatat, a 33-year-old resident who was shot and killed the previous day near Efrat, south of Bethlehem.\n\nShatat was married and a father of three children.\n\nIsraeli forces had arrested him at his home in Beit Ummar on December 8.\n\nThe Palestinian Commission of Detainees' Affairs and Palestinian Prisoners' Club subsequently alleged that he had been severely beaten during his arrest and that the contents of his home had been damaged.\n\nOn December 9, the Palestinian Ministry of Health confirmed his death after receiving notification from the General Authority of Civil Affairs.\n\nPalestinian authorities identified the shooter as an Israeli settler.\n\nIsraeli military authorities subsequently identified the individual who shot Shatat as an inspector employed by the Civil Administration.\n\nIsraeli police stated that Shatat had been arrested on suspicion of weapons offenses and alleged that he attempted to assault a soldier and escape custody during his transfer.\n\nThe circumstances surrounding his death remain disputed.\n\nOn December 10, the Commission of Detainees' Affairs and Palestinian Prisoners' Club issued a joint statement calling for an independent investigation and accountability.\n\nThe Times of Israel reported that Israeli police and military police had opened investigations and that Shatat's body had been transferred for forensic examination.\n\nWAFA reported that his body had not been returned to his family as of December 10.\n\nCommercial establishments throughout Beit Ummar closed in mourning that day.\n\nThese developments raise serious concerns regarding the protection of detainees, the use of lethal force, access to independent investigations and the rights of bereaved families.",
            "textAr": "شهدت بلدة بيت أمر إضرابًا تجاريًا في 10 ديسمبر حدادًا على راني يوسف إبراهيم شتات، أحد سكان البلدة البالغ من العمر 33 عامًا، الذي قُتل بالرصاص في اليوم السابق قرب إفرات، جنوب بيت لحم.\n\nكان شتات متزوجًا وأبًا لثلاثة أطفال.\n\nوكانت القوات الإسرائيلية قد اعتقلته من منزله في بيت أمر في 8 ديسمبر.\n\nوقالت هيئة شؤون الأسرى والمحررين ونادي الأسير الفلسطيني لاحقًا إنه تعرّض للضرب المبرح أثناء اعتقاله وإن محتويات منزله تعرّضت للتخريب.\n\nوفي 9 ديسمبر، أكدت وزارة الصحة الفلسطينية وفاته بعد تلقيها بلاغًا من الهيئة العامة للشؤون المدنية.\n\nوقالت الجهات الفلسطينية إن مطلق النار مستوطن إسرائيلي.\n\nوأفادت السلطات العسكرية الإسرائيلية لاحقًا بأن من أطلق النار على شتات مفتّش يعمل لدى الإدارة المدنية.\n\nوقالت الشرطة الإسرائيلية إن شتات اعتُقل للاشتباه في ارتكابه مخالفات تتعلق بالأسلحة، وزعمت أنه حاول الاعتداء على جندي والفرار من الحجز أثناء نقله.\n\nولا تزال ملابسات مقتله موضع خلاف.\n\nوفي 10 ديسمبر، أصدرت هيئة شؤون الأسرى والمحررين ونادي الأسير الفلسطيني بيانًا مشتركًا طالبا فيه بإجراء تحقيق مستقل ومحاسبة المسؤولين.\n\nوأفادت صحيفة تايمز أوف إسرائيل بأن الشرطة الإسرائيلية والشرطة العسكرية فتحتا تحقيقين، وبأن جثمان شتات نُقل لإجراء فحص طبّي شرعي.\n\nوأفادت وكالة وفا بأن جثمانه لم يُسلّم إلى عائلته حتى 10 ديسمبر.\n\nوأغلقت المحال والمؤسسات التجارية في أنحاء بيت أمر أبوابها ذلك اليوم حدادًا عليه.\n\nوتثير هذه التطورات مخاوف جدّية بشأن حماية المعتقلين واستخدام القوة المميتة وإمكانية إجراء تحقيقات مستقلة وحقوق العائلات الثكلى.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "WAFA Arabic — December 9, 2026 — Death of Rani Shatat following his arrest",
                    "labelAr": "وفا بالعربية — ٩ ديسمبر ٢٠٢٦ — مقتل راني شتات بعد اعتقاله",
                    "url": "https://api.wafa.ps/news/2026/12/9/استشهاد-شاب-من-بيت-أمر-برصاص-مستعمر-قرب-بيت"
                },
                {
                    "labelEn": "WAFA Arabic — December 10, 2026 — Commercial strike and calls for an independent investigation",
                    "labelAr": "وفا بالعربية — ١٠ ديسمبر ٢٠٢٦ — الإضراب التجاري والمطالبة بتحقيق مستقل",
                    "url": "https://www.wafa.ps/news/2026/12/10/هيئة-الأسرى-ونادي-الأسير-يطالبان-بتحقيق"
                },
                {
                    "labelEn": "Commission of Detainees’ Affairs and Palestinian Prisoners’ Club — December 10, 2026 — Joint statement",
                    "labelAr": "هيئة شؤون الأسرى والمحررين ونادي الأسير الفلسطيني — ١٠ ديسمبر ٢٠٢٦ — البيان المشترك",
                    "url": "https://www.cda.gov.ps/index.php/ar/ar-news/hyyt-alasry-wnady-alasyr-yn-ayan-alshhyd-rany-ywsf-shtat-33-amaan-mn-bldt-byt-amr-alkhlyl-wytalban-bfth-thqyq-fy-zrwf-astshhadh"
                },
                {
                    "labelEn": "Times of Israel — December 10, 2026 — Israeli authorities’ accounts and reported investigations",
                    "labelAr": "تايمز أوف إسرائيل — ١٠ ديسمبر ٢٠٢٦ — روايات السلطات الإسرائيلية والتحقيقات المُبلّغ عنها",
                    "url": "https://www.timesofisrael.com/palestinian-detainee-escapes-idf-custody-is-shot-dead-by-civil-administration-member/amp/"
                },
                {
                    "labelEn": "Shireen Observatory — Memorial record for Rani Yousef Ibrahim Shatat",
                    "labelAr": "مرصد شيرين — صفحة توثيق راني يوسف إبراهيم شتات",
                    "url": "https://www.shireen.ps/en/martyrs/show/202608826/rani-yousef-ibrahim-shatat"
                },
                {
                    "labelEn": "Arab Organisation for Human Rights in the UK — December 10, 2026 — Human rights analysis",
                    "labelAr": "المنظمة العربية لحقوق الإنسان في بريطانيا — ١٠ ديسمبر ٢٠٢٦ — تحليل حقوقي",
                    "url": "https://aohr.org.uk/settler-kills-handcuffed-palestinian-detainee-in-army-custody-near-bethlehem/"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.08309%2C31.60601%2C35.12309%2C31.63601&layer=mapnik&marker=31.62101%2C35.10309",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=31.62101&mlon=35.10309#map=15/31.62101/35.10309",
            "captionEn": "Approximate town-center reference point for Beit Ummar.",
            "captionAr": "نقطة مرجعية تقريبية لوسط بلدة بيت أمر.",
            "titleEn": "Approximate Beit Ummar town center",
            "titleAr": "الموقع التقريبي لوسط بلدة بيت أمر",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 31.62101,
            "longitude": 35.10309,
            "geographicReferenceUrl": "https://mapcarta.com/12914336"
        },
        "previousReports": []
    },
    {
        "id": "jenin-refugee-camp",
        "nameEn": "Jenin Refugee Camp",
        "nameAr": "مخيم جنين",
        "governorateId": "jenin",
        "governorateEn": "Jenin",
        "governorateAr": "جنين",
        "descriptionEn": "Community overview: Jenin Refugee Camp, Jenin. Community-specific reporting is being researched.",
        "descriptionAr": "نبذة عن المجتمع: مخيم جنين، جنين. يجري البحث عن تغطية خاصة بهذا المجتمع.",
        "sourceUrl": "https://www.hrw.org/report/2025/11/20/all-my-dreams-have-been-erased/israels-forced-displacement-of-palestinians-in-the",
        "sourcePublicationDate": "2025-11-20",
        "lastVerifiedDate": "2026-11-01",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "jenin",
        "backgroundEn": "Jenin refugee camp was established in 1953 within Jenin city’s municipal boundaries. UNRWA España traces many residents’ origins to the Haifa and Carmel region.",
        "backgroundAr": "أُنشئ مخيم جنين عام 1953 داخل الحدود البلدية لمدينة جنين. وتربط الأونروا إسبانيا أصول كثير من سكانه بمنطقة حيفا والكرمل.",
        "concernsEn": "Human Rights Watch documented extensive building destruction in Jenin camp using satellite imagery from July 2025, following Israeli operations.",
        "concernsAr": "وثّقت هيومن رايتس ووتش دمارًا واسعًا للمباني في مخيم جنين باستخدام صور أقمار صناعية من يوليو 2025، عقب عمليات إسرائيلية.",
        "sources": [
            {
                "labelEn": "Human Rights Watch — All My Dreams Have Been Erased, 20 November 2025",
                "labelAr": "هيومن رايتس ووتش — مُحيت كل أحلامي، 20 نوفمبر 2025",
                "url": "https://www.hrw.org/report/2025/11/20/all-my-dreams-have-been-erased/israels-forced-displacement-of-palestinians-in-the",
                "reportDate": null,
                "publicationDate": "2025-11-20",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "concerns"
                ],
                "supportEn": "Jenin camp satellite assessment",
                "supportAr": "تقييم صور الأقمار الصناعية لمخيم جنين"
            },
            {
                "labelEn": "UNRWA España — Jenin camp background (undated)",
                "labelAr": "الأونروا إسبانيا — خلفية مخيم جنين (دون تاريخ نشر)",
                "url": "https://unrwa.es/campamento/jenin/",
                "reportDate": null,
                "publicationDate": null,
                "reviewedOn": "2026-11-01",
                "supports": [
                    "background"
                ],
                "supportEn": "Camp establishment and location",
                "supportAr": "تأسيس المخيم وموقعه"
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Displaced residents of Jenin Refugee Camp face a further extension of restrictions preventing their return home.\n\nOn November 29, Israeli forces announced that the closure of Jenin, Tulkarm and Nur Shams refugee camps would continue until the end of January 2027, according to the December 3 UN OCHA humanitarian situation report.\n\nThe announcement prolongs the displacement crisis that began with Israeli military operations in early 2025.\n\nUNRWA's 2026 humanitarian progress report documented more than 34,000 displaced Palestinian refugees from the three northern camps and surrounding areas as of late June. This figure represents the combined affected population, not Jenin Refugee Camp alone.\n\nAn OHCHR report published on September 4 documented extensive infrastructure destruction, estimating that approximately 52 percent of structures within Jenin Refugee Camp had been damaged or destroyed by October 2025.\n\nUNRWA has continued providing education and healthcare services to displaced camp residents at alternative locations. OCHA also reported recent shelter assistance across several governorates, including Jenin.\n\nOn December 9, the Palestinian Prisoners’ Club reported that Israeli forces detained at least 50 Palestinians in a coordinated campaign across Ramallah and Al-Bireh, Nablus, Jenin and Hebron governorates.\n\nOn December 10, WAFA reporting carried by Qatar News Agency recorded eight arrests in towns and villages across Jenin governorate and 14 in total across Jenin, Tubas and Nablus. Sanad News Agency reported 15 across the same three governorates. The overall count remains unsettled. The sources reviewed do not place these arrests inside Jenin Refugee Camp.\n\nWith winter approaching and the camp closure extended, access to adequate accommodation, healthcare, education and essential supplies remains an important humanitarian concern.",
            "textAr": "يواجه النازحون من مخيم جنين للاجئين تمديدًا جديدًا للقيود التي تحول دون عودتهم إلى منازلهم.\n\nفي ٢٩ نوفمبر، أعلنت القوات الإسرائيلية استمرار إغلاق مخيمات جنين وطولكرم ونور شمس للاجئين حتى نهاية يناير ٢٠٢٧، وفقًا لتقرير مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية (أوتشا) عن الوضع الإنساني المؤرخ في ٣ ديسمبر.\n\nويطيل هذا الإعلان أمد أزمة النزوح التي بدأت مع العمليات العسكرية الإسرائيلية في أوائل عام ٢٠٢٥.\n\nوثّق تقرير الأونروا عن التقدّم في الاستجابة الإنسانية لعام ٢٠٢٦ نزوح أكثر من ٣٤٬٠٠٠ لاجئ فلسطيني من المخيمات الشمالية الثلاثة والمناطق المحيطة بها حتى أواخر يونيو. ويمثّل هذا الرقم إجمالي السكان المتأثرين في تلك المناطق مجتمعة، ولا يقتصر على مخيم جنين للاجئين.\n\nووثّق تقرير نشرته مفوضية الأمم المتحدة السامية لحقوق الإنسان في ٤ سبتمبر دمارًا واسع النطاق في البنية التحتية، وقدّر أن نحو ٥٢ في المئة من المنشآت داخل مخيم جنين للاجئين كانت قد تضررت أو دُمّرت بحلول أكتوبر ٢٠٢٥.\n\nوواصلت الأونروا تقديم خدمات التعليم والرعاية الصحية لسكان المخيم النازحين في مواقع بديلة. كما أفادت أوتشا بتقديم مساعدات إيواء مؤخرًا في عدة محافظات، منها محافظة جنين.\n\nفي ٩ ديسمبر، أفاد نادي الأسير الفلسطيني بأن القوات الإسرائيلية احتجزت ما لا يقل عن ٥٠ فلسطينيًا خلال حملة منسّقة في محافظات رام الله والبيرة ونابلس وجنين والخليل.\n\nفي ١٠ ديسمبر، أفادت وكالة «وفا»، بحسب ما نقلت عنها وكالة الأنباء القطرية، بثمانية اعتقالات في بلدات وقرى بمحافظة جنين، وبـ١٤ اعتقالًا في محافظات جنين وطوباس ونابلس مجتمعة. وذكرت وكالة «سند» للأنباء أن الحصيلة في المحافظات الثلاث بلغت ١٥. ولا تزال الحصيلة الإجمالية غير محسومة. ولا تشير المصادر التي جرت مراجعتها إلى وقوع هذه الاعتقالات داخل مخيم جنين للاجئين.\n\nومع اقتراب الشتاء وتمديد إغلاق المخيم، يظل الوصول إلى سكن ملائم ورعاية صحية وتعليم وإمدادات أساسية مصدر قلق إنساني مهم.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "UN OCHA — December 3, 2026: Humanitarian situation report on the November 29 extension of refugee camp closures",
                    "labelAr": "أوتشا — ٣ ديسمبر ٢٠٢٦: تقرير الوضع الإنساني بشأن تمديد إغلاق مخيمات اللاجئين في ٢٩ نوفمبر",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-3-december-2026"
                },
                {
                    "labelEn": "UNRWA — October 19, 2026: Occupied Palestinian Territory Flash Appeal 2026 Progress Report",
                    "labelAr": "الأونروا — ١٩ أكتوبر ٢٠٢٦: تقرير التقدّم المحرز في تنفيذ النداء العاجل لعام ٢٠٢٦ للأرض الفلسطينية المحتلة",
                    "url": "https://www.unrwa.org/news-reports/reports/occupied-palestinian-territory-flash-appeal-2026-progress-report-back"
                },
                {
                    "labelEn": "OHCHR — September 4, 2026: Displacement and infrastructure destruction in northern West Bank refugee camps",
                    "labelAr": "مفوضية الأمم المتحدة السامية لحقوق الإنسان — ٤ سبتمبر ٢٠٢٦: النزوح ودمار البنية التحتية في مخيمات اللاجئين شمال الضفة الغربية",
                    "url": "https://palestine.un.org/en/322146-israeli-forces-expelled-palestinian-refugees-three-west-bank-camps-violation-international"
                },
                {
                    "labelEn": "UNRWA — Jenin Camp profile: Community background and humanitarian services",
                    "labelAr": "الأونروا — نبذة عن مخيم جنين: خلفية عن المجتمع المحلي والخدمات الإنسانية",
                    "url": "https://www.unrwa.org/where-we-work/our-locations/occupied-west-bank-including-east-jerusalem/jenin-camp"
                },
                {
                    "labelEn": "Xinhua — December 10, 2026: Prisoners’ Club account of December 9 arrests",
                    "labelAr": "شينخوا — ١٠ ديسمبر ٢٠٢٦: إفادة نادي الأسير بشأن اعتقالات ٩ ديسمبر",
                    "url": "https://www.chinadailyasia.com/hk/article/644051"
                },
                {
                    "labelEn": "Ahram Online — December 9, 2026: West Bank arrest campaign",
                    "labelAr": "الأهرام أونلاين — ٩ ديسمبر ٢٠٢٦: حملة الاعتقالات في الضفة الغربية",
                    "url": "https://english.ahram.org.eg/NewsContentP/58/585494/War-on-Gaza/Israel-detains-dozens-of-Palestinians%2C-including-f.aspx"
                },
                {
                    "labelEn": "Qatar News Agency citing WAFA — December 10, 2026: Eight arrests in Jenin governorate, 14 overall",
                    "labelAr": "وكالة الأنباء القطرية نقلًا عن وفا — ١٠ ديسمبر ٢٠٢٦: ثمانية اعتقالات في محافظة جنين و١٤ إجمالًا",
                    "url": "https://qna.org.qa/en/news/news-details?date=10%2F12%2F2026&id=israeli-occupation-forces-arrest-14-palestinians-in-raids-across-west-bank"
                },
                {
                    "labelEn": "Sanad News Agency — December 10, 2026: Separate count of 15 arrests",
                    "labelAr": "وكالة سند للأنباء — ١٠ ديسمبر ٢٠٢٦: حصيلة أخرى بلغت ١٥ اعتقالًا",
                    "url": "https://snd.ps/post/172630/الاحتلال-يعتقل-15-فلسطينيا-في-الضفة-الغربية"
                },
                {
                    "labelEn": "Vozia — December 10, 2026: Comparison of arrest totals",
                    "labelAr": "فوزيا — ١٠ ديسمبر ٢٠٢٦: مقارنة حصيلتي الاعتقالات",
                    "url": "https://vozia.africa/story/west-bank-raids-14-palestinians-arrested-jenin-tubas-nablus-wafa-reports/"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.27778%2C32.45033%2C35.29778%2C32.47033&layer=mapnik&marker=32.46033%2C35.28778",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=32.46033&mlon=35.28778#map=15/32.46033/35.28778",
            "captionEn": "Approximate Jenin Refugee Camp location, not an exact residential address.",
            "captionAr": "الموقع التقريبي لمخيم جنين للاجئين، وليس عنوانًا سكنيًا دقيقًا.",
            "titleEn": "Approximate Jenin Refugee Camp location",
            "titleAr": "الموقع التقريبي لمخيم جنين للاجئين",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 32.46033,
            "longitude": 35.28778
        },
        "previousReports": [
            {
                "date": "2026-11-26",
                "dateLabelEn": "November 26, 2026",
                "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "The ongoing Israeli military operation in Jenin refugee camp continues to affect Palestinian families living in surrounding residential neighborhoods.\n\nOn November 23, Israeli forces displaced eleven residents from three households in a residential building in Al Hadaf, citing the building's location within the military operation area associated with Jenin refugee camp.\n\nAccording to an affected resident interviewed by UN OCHA, the families received approximately ten minutes to leave their homes. They are temporarily sheltering with relatives.\n\nThis latest displacement follows extensive destruction inside the refugee camp itself. A UN Human Rights report published on September 4, 2026, documented that 52 percent of the camp's structures had been damaged or destroyed by October 2025. The report also documented restrictions preventing displaced residents from returning.\n\nThe immediate humanitarian concerns remain secure accommodation for displaced families, access to personal property and essential services, and the ability of refugee camp residents to return safely to their homes.",
                "textAr": "تواصل العملية العسكرية الإسرائيلية المستمرة في مخيم جنين للاجئين التأثير على العائلات الفلسطينية المقيمة في الأحياء السكنية المحيطة بالمخيم.\n\nوفي 23 نوفمبر، هجّرت القوات الإسرائيلية أحد عشر شخصاً من ثلاث أسر من مبنى سكني في حي الهدف، بحجة وقوع المبنى ضمن نطاق العملية العسكرية المرتبطة بمخيم جنين.\n\nووفقاً لأحد السكان المتضررين الذين قابلهم مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية، مُنحت العائلات نحو عشر دقائق لمغادرة منازلها. وتقيم هذه العائلات مؤقتاً لدى أقاربها.\n\nويأتي هذا التهجير الجديد في أعقاب الدمار الواسع داخل المخيم نفسه. وقد وثّق تقرير صادر عن مكتب الأمم المتحدة لحقوق الإنسان في 4 سبتمبر 2026 تضرر أو تدمير 52 بالمئة من منشآت المخيم بحلول أكتوبر 2025. كما وثّق التقرير القيود التي تمنع السكان المهجرين من العودة.\n\nوتظل المخاوف الإنسانية العاجلة تتمثل في توفير مأوى آمن للعائلات المهجرة، وضمان الوصول إلى الممتلكات الشخصية والخدمات الأساسية، وتمكين سكان المخيم من العودة الآمنة إلى منازلهم.",
                "emphasizeFinalParagraph": true,
                "sources": [
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report: Jenin Displacement — November 26, 2026",
                        "labelAr": "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — تقرير الحالة الإنسانية: التهجير في جنين — ٢٦ نوفمبر ٢٠٢٦",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-26-november-2026"
                    },
                    {
                        "labelEn": "UN Human Rights — Destruction and Displacement in West Bank Refugee Camps — September 4, 2026",
                        "labelAr": "الأمم المتحدة لحقوق الإنسان — الدمار والتهجير في مخيمات اللاجئين بالضفة الغربية — ٤ سبتمبر ٢٠٢٦",
                        "url": "https://palestine.un.org/en/322146-israeli-forces-expelled-palestinian-refugees-three-west-bank-camps-violation-international"
                    }
                ]
            },
            {
                "date": "2026-11-19",
                "dateLabelEn": "November 19, 2026",
                "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "Jenin Refugee Camp remains at the center of a prolonged displacement crisis following the Israeli military operation launched on January 21, 2025.\n\nUNRWA reports that the camp was emptied of its residents and that its four schools and health centre remain inaccessible. Education and healthcare services are being provided to displaced families at alternative locations.\n\nHuman Rights Watch documented widespread destruction and forced displacement in Jenin, Tulkarm, and Nur Shams refugee camps, finding that Israeli authorities had prevented displaced residents from returning to their homes.\n\nThe humanitarian consequences extend beyond damaged buildings. Families have lost access to their neighborhoods, schools, healthcare facilities, and established community networks.\n\nAs of this November 19 reporting update, no new camp-specific incident during November 12–18 has been independently confirmed from the sources reviewed.\n\nThe immediate priorities remain safe return, protection of displaced families, access to essential services, and reconstruction of damaged homes and infrastructure.",
                "textAr": "لا يزال مخيم جنين للاجئين يواجه أزمة نزوح طويلة الأمد منذ بدء العملية العسكرية الإسرائيلية في 21 يناير 2025.\n\nوتفيد وكالة الأونروا بأن المخيم أُفرغ من سكانه، وأن مدارسه الأربع ومركزه الصحي لا تزال غير متاحة. وتُقدَّم خدمات التعليم والرعاية الصحية للأسر النازحة في مواقع بديلة.\n\nووثقت منظمة هيومن رايتس ووتش دمارًا واسع النطاق وتهجيرًا قسريًا في مخيمات جنين وطولكرم ونور شمس، وخلصت إلى أن السلطات الإسرائيلية منعت السكان النازحين من العودة إلى منازلهم.\n\nولا تقتصر الآثار الإنسانية على المباني المتضررة، إذ فقدت العائلات إمكانية الوصول إلى أحيائها ومدارسها ومرافقها الصحية وشبكاتها المجتمعية.\n\nوحتى إعداد هذا التقرير بتاريخ 19 نوفمبر، لم يتأكد بشكل مستقل وقوع حادث جديد داخل المخيم تحديدًا خلال الفترة من 12 إلى 18 نوفمبر، استنادًا إلى المصادر التي جرت مراجعتها.\n\nوتبقى الأولويات العاجلة ضمان العودة الآمنة وحماية الأسر النازحة والوصول إلى الخدمات الأساسية وإعادة إعمار المنازل والبنية التحتية المتضررة.",
                "sources": [
                    {
                        "labelEn": "UNRWA — Jenin Camp, January 7, 2026 (historical and ongoing conditions)",
                        "labelAr": "الأونروا — مخيم جنين، ٧ يناير ٢٠٢٦ (الظروف التاريخية والمستمرة)",
                        "url": "https://www.unrwa.org/where-we-work/our-locations/occupied-west-bank-including-east-jerusalem/jenin-camp"
                    },
                    {
                        "labelEn": "Human Rights Watch — All My Dreams Have Been Erased, November 20, 2025 (historical and ongoing conditions)",
                        "labelAr": "هيومن رايتس ووتش — مُحيت كل أحلامي، ٢٠ نوفمبر ٢٠٢٥ (الظروف التاريخية والمستمرة)",
                        "url": "https://www.hrw.org/report/2025/11/20/all-my-dreams-have-been-erased/israels-forced-displacement-of-palestinians-in-the"
                    }
                ]
            },
            {
            "date": "2026-11-11",
            "dateLabelEn": "November 11, 2026",
            "dateLabelAr": "١١ نوفمبر ٢٠٢٦",
            "textEn": "Displacement and restrictions affecting Palestinian residents of Jenin Refugee Camp remain serious humanitarian concerns. During the November 1–11 reporting period, Israeli military operations continued in the wider Jenin area. On November 4, WAFA reported a six-hour Israeli raid in eastern Jenin involving detentions and field interrogations. This incident was reported in Jenin city, not specifically inside the refugee camp. Available reporting does not establish a separate new attack inside Jenin Refugee Camp during this reporting period.",
            "textAr": "لا يزال النزوح والقيود التي تؤثر على السكان الفلسطينيين في مخيم جنين للاجئين من القضايا الإنسانية الخطيرة. وخلال الفترة من 1 إلى 11 نوفمبر، استمرت العمليات العسكرية الإسرائيلية في منطقة جنين الأوسع. وفي 4 نوفمبر، أفادت وكالة وفا بتنفيذ اقتحام إسرائيلي استمر ست ساعات في شرق مدينة جنين، وشمل احتجاز أشخاص وإجراء تحقيقات ميدانية. وقد وقع الحادث المبلغ عنه في مدينة جنين، وليس داخل مخيم اللاجئين تحديدًا. ولا تثبت التقارير المتاحة وقوع هجوم جديد منفصل داخل مخيم جنين للاجئين خلال فترة التقرير.",
            "sources": [
                {
                    "labelEn": "WAFA — Eastern Jenin city six-hour raid, November 4, 2026",
                    "labelAr": "وفا — اقتحام شرق مدينة جنين لمدة ست ساعات، 4 نوفمبر 2026",
                    "url": "https://english.wafa.ps/Pages/Details/176641"
                },
                {
                    "labelEn": "UN OCHA — Humanitarian Situation Report, August 7, 2026 (historical displacement and access context)",
                    "labelAr": "أوتشا — تقرير الحالة الإنسانية، 7 أغسطس 2026 (سياق تاريخي للنزوح وقيود الوصول)",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-7-august-2026"
                }
            ]
        },
            {
                "date": "2026-11-01",
                "dateLabelEn": "November 1, 2026",
                "dateLabelAr": "١ نوفمبر ٢٠٢٦",
                "textEn": "As of late October, Palestinian refugees displaced from Jenin, Tulkarm, and Nur Shams camps remained unable to return to their homes following prolonged Israeli military operations and access restrictions. On October 28, UNRWA's West Bank director reiterated that more than 34,000 refugees from these three camps remained displaced, highlighting the continuing humanitarian consequences of the operations that began in 2025.",
                "textAr": "حتى أواخر أكتوبر، ظل اللاجئون الفلسطينيون النازحون من مخيمات جنين وطولكرم ونور شمس غير قادرين على العودة إلى منازلهم، في أعقاب العمليات العسكرية الإسرائيلية المطولة والقيود المفروضة على الوصول. وفي 28 أكتوبر، أكد مدير شؤون الأونروا في الضفة الغربية مجددًا أن أكثر من 34,000 لاجئ من هذه المخيمات الثلاثة ما زالوا نازحين، مسلطًا الضوء على استمرار التداعيات الإنسانية للعمليات التي بدأت في عام 2025.",
                "sources": [
                    {
                        "labelEn": "WAFA — October 27, 2026",
                        "labelAr": "وفا — 27 أكتوبر 2026",
                        "url": "https://english.wafa.ps/Pages/Details/176396"
                    },
                    {
                        "labelEn": "Arab News — October 28, 2026",
                        "labelAr": "عرب نيوز — 28 أكتوبر 2026",
                        "url": "https://www.arabnews.com/middle-east/unrwa-warns-of-worsening-humanitarian-situation-as-3000-displaced-in-hebron-3008671"
                    },
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report, August 7, 2026 (historical context)",
                        "labelAr": "أوتشا — تقرير الحالة الإنسانية، 7 أغسطس 2026 (سياق تاريخي)",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-7-august-2026"
                    }
                ]
            }
        ]
    },
    {
        "id": "yabad",
        "nameEn": "Ya'bad",
        "nameAr": "يعبد",
        "governorateId": "jenin",
        "governorateEn": "Jenin",
        "governorateAr": "جنين",
        "descriptionEn": "Community overview: Ya'bad, Jenin. Community-specific reporting is being researched.",
        "descriptionAr": "نبذة عن المجتمع: يعبد، جنين. يجري البحث عن تغطية خاصة بهذا المجتمع.",
        "sourceUrl": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026",
        "sourcePublicationDate": "2026-10-31",
        "lastVerifiedDate": "2026-11-01",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "jenin",
        "backgroundEn": "Ya'bad is a Palestinian town southwest of Jenin. A July 2026 Ministry of Agriculture account describes a local project to reclaim and build agricultural roads, illustrating the town’s farming infrastructure.",
        "backgroundAr": "يعبد بلدة فلسطينية جنوب غرب جنين. ويصف بيان لوزارة الزراعة في يوليو 2026 مشروعًا محليًا لاستصلاح طرق زراعية وإنشائها، بما يوضح جانبًا من بنيتها الزراعية.",
        "concernsEn": "OCHA reported that farmers in Ya'bad were denied access to land despite prior coordination during 20–26 October 2026.",
        "concernsAr": "أفادت أوتشا بمنع مزارعين في يعبد من الوصول إلى أراضيهم رغم التنسيق المسبق خلال 20–26 أكتوبر 2026.",
        "sources": [
            {
                "labelEn": "UN OCHA — Humanitarian Situation Report, 29 October 2026",
                "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026",
                "reportDate": "2026-10-29",
                "publicationDate": "2026-10-31",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "concerns"
                ],
                "supportEn": "Coordinated farmland access",
                "supportAr": "الوصول المنسّق إلى الأراضي الزراعية"
            },
            {
                "labelEn": "WAFA — Ya’bad road gates, 12 October 2026",
                "labelAr": "وفا — بوابات طرق يعبد، 12 أكتوبر 2026",
                "url": "https://english.wafa.ps/Pages/Details/175763",
                "reportDate": null,
                "publicationDate": "2026-10-12",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "background"
                ],
                "supportEn": "Town identity and location southwest of Jenin",
                "supportAr": "هوية البلدة وموقعها جنوب غرب جنين"
            },
            {
                "labelEn": "Palestinian Ministry of Agriculture — Jenin projects, 13 July 2026",
                "labelAr": "وزارة الزراعة الفلسطينية — مشاريع جنين، 13 يوليو 2026",
                "url": "https://www.moa.pna.ps/en/ozyr-alzraaa-yftth-oytfkd-msharyaa-tnmoy-oantagy-oyokaa-atfakytyn",
                "reportDate": null,
                "publicationDate": "2026-07-13",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "background"
                ],
                "supportEn": "Ya’bad agricultural roads project",
                "supportAr": "مشروع الطرق الزراعية في يعبد"
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Residents of Ya'bad continue to experience military incursions, detentions and uncertainty surrounding movement restrictions.\n\nOn December 2, WAFA and the Palestine Media Agency reported an Israeli military operation involving searches of residential properties and the detention of several Palestinian residents.\n\nAccording to local sources cited by both outlets, Israeli forces temporarily used a private residence to question detainees. Some residents were subsequently released, while others remained detained when the reports were published. Their subsequent status has not been confirmed.\n\nMovement restrictions remain an additional concern for the community.\n\nB'Tselem's checkpoint inventory documents the installation of three road gates on October 12, 2026, affecting Ya'bad's eastern entrance and connections to surrounding roads, including the route toward Jenin.\n\nAlthough B'Tselem lists these gates as open, WAFA previously documented temporary closures on October 25 that disrupted travel between Ya'bad and neighboring communities.\n\nThese historical incidents illustrate the uncertainty residents face when traveling between communities, accessing agricultural land and reaching essential services.\n\nUN OCHA's December 3 humanitarian situation report provides broader regional context, documenting continuing displacement, movement restrictions and humanitarian assistance across the West Bank.\n\nOn December 9, the Palestinian Prisoners’ Club reported that Israeli forces detained at least 50 Palestinians in a coordinated campaign across Ramallah and Al-Bireh, Nablus, Jenin and Hebron governorates.\n\nOn December 10, WAFA reporting carried by Qatar News Agency recorded eight arrests in towns and villages across Jenin governorate and 14 in total across Jenin, Tubas and Nablus. Sanad News Agency reported 15 across the same three governorates. The overall count remains unsettled. The sources reviewed do not establish any additional arrests in Ya’bad on December 9 or 10.\n\nThe protection of civilian residents, reliable access to essential services and freedom of movement remain important concerns for Ya'bad.",
            "textAr": "لا يزال سكان يعبد يواجهون اقتحامات عسكرية واحتجازات وحالة من عدم اليقين بشأن القيود المفروضة على الحركة.\n\nفي ٢ ديسمبر، أفادت وكالة «وفا» ووكالة فلسطين للإعلام بوقوع عملية عسكرية إسرائيلية شملت تفتيش منازل واحتجاز عدد من السكان الفلسطينيين.\n\nوبحسب مصادر محلية نقلت عنها الوكالتان، استخدمت القوات الإسرائيلية منزلًا خاصًا بصورة مؤقتة لاستجواب المحتجزين. وأُفرج لاحقًا عن بعض السكان، فيما ظل آخرون محتجزين وقت نشر التقريرين. ولم يتأكد وضعهم بعد ذلك.\n\nولا تزال القيود على الحركة مصدر قلق إضافي لسكان البلدة.\n\nوتوثّق قائمة الحواجز العسكرية التي أعدّتها «بتسيلم» تركيب ثلاث بوابات على الطرق في ١٢ أكتوبر ٢٠٢٦، تؤثّر في المدخل الشرقي ليعبد والطرق المتصلة بها، ومنها الطريق المؤدي إلى جنين.\n\nومع أن «بتسيلم» تُدرج هذه البوابات على أنها مفتوحة، فقد وثّقت وكالة «وفا» سابقًا إغلاقات مؤقتة في ٢٥ أكتوبر عطّلت التنقل بين يعبد والتجمعات المجاورة.\n\nوتوضح هذه الوقائع السابقة حالة عدم اليقين التي يواجهها السكان عند التنقل بين التجمعات، والوصول إلى الأراضي الزراعية، والحصول على الخدمات الأساسية.\n\nويقدّم تقرير مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية (أوتشا) عن الوضع الإنساني المؤرخ في ٣ ديسمبر سياقًا إقليميًا أوسع، إذ يوثّق استمرار النزوح والقيود على الحركة وتقديم المساعدات الإنسانية في أنحاء الضفة الغربية.\n\nفي ٩ ديسمبر، أفاد نادي الأسير الفلسطيني بأن القوات الإسرائيلية احتجزت ما لا يقل عن ٥٠ فلسطينيًا خلال حملة منسّقة في محافظات رام الله والبيرة ونابلس وجنين والخليل.\n\nفي ١٠ ديسمبر، أفادت وكالة «وفا»، بحسب ما نقلت عنها وكالة الأنباء القطرية، بثمانية اعتقالات في بلدات وقرى بمحافظة جنين، وبـ١٤ اعتقالًا في محافظات جنين وطوباس ونابلس مجتمعة. وذكرت وكالة «سند» للأنباء أن الحصيلة في المحافظات الثلاث بلغت ١٥. ولا تزال الحصيلة الإجمالية غير محسومة. ولم تثبت المصادر التي جرت مراجعتها وقوع اعتقالات إضافية في يعبد في ٩ أو ١٠ ديسمبر.\n\nوتظل حماية السكان المدنيين، وضمان الوصول إلى الخدمات الأساسية بصورة موثوقة، وحرية التنقل، من الشواغل المهمة في يعبد.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "WAFA — December 2, 2026: Military incursion and detention of residents in Ya’bad (French)",
                    "labelAr": "وفا — ٢ ديسمبر ٢٠٢٦: اقتحام عسكري واحتجاز سكان في يعبد (بالفرنسية)",
                    "url": "https://french.wafa.ps/Pages/Details/248768"
                },
                {
                    "labelEn": "Palestine Media Agency — December 2, 2026: Residential searches, detentions and field interrogations",
                    "labelAr": "وكالة فلسطين للإعلام — ٢ ديسمبر ٢٠٢٦: تفتيش منازل واحتجازات وتحقيقات ميدانية",
                    "url": "https://pmedia.ps/2026/12/02/occupation-forces-raid-yabad-town-conducting-arrests-and-field-interrogations/?lang=en"
                },
                {
                    "labelEn": "B’Tselem — Military Checkpoint Inventory: Road gates installed on October 12, 2026",
                    "labelAr": "بتسيلم — قائمة الحواجز العسكرية: بوابات على الطرق رُكّبت في ١٢ أكتوبر ٢٠٢٦",
                    "url": "https://www.btselem.org/node/211213?order=field_district_term&sort=asc"
                },
                {
                    "labelEn": "WAFA — October 25, 2026: Historical context on road gate closures affecting communities near Jenin",
                    "labelAr": "وفا — ٢٥ أكتوبر ٢٠٢٦: سياق سابق عن إغلاق بوابات الطرق وتأثيره في التجمعات قرب جنين",
                    "url": "https://english.wafa.ps/Pages/Details/176261"
                },
                {
                    "labelEn": "UN OCHA — December 3, 2026: Regional humanitarian situation report",
                    "labelAr": "أوتشا — ٣ ديسمبر ٢٠٢٦: تقرير الوضع الإنساني على مستوى المنطقة",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-3-december-2026"
                },
                {
                    "labelEn": "Xinhua — December 10, 2026: Prisoners’ Club account of December 9 arrests",
                    "labelAr": "شينخوا — ١٠ ديسمبر ٢٠٢٦: إفادة نادي الأسير بشأن اعتقالات ٩ ديسمبر",
                    "url": "https://www.chinadailyasia.com/hk/article/644051"
                },
                {
                    "labelEn": "Ahram Online — December 9, 2026: West Bank arrest campaign",
                    "labelAr": "الأهرام أونلاين — ٩ ديسمبر ٢٠٢٦: حملة الاعتقالات في الضفة الغربية",
                    "url": "https://english.ahram.org.eg/NewsContentP/58/585494/War-on-Gaza/Israel-detains-dozens-of-Palestinians%2C-including-f.aspx"
                },
                {
                    "labelEn": "Qatar News Agency citing WAFA — December 10, 2026: Eight arrests in Jenin governorate, 14 overall",
                    "labelAr": "وكالة الأنباء القطرية نقلًا عن وفا — ١٠ ديسمبر ٢٠٢٦: ثمانية اعتقالات في محافظة جنين و١٤ إجمالًا",
                    "url": "https://qna.org.qa/en/news/news-details?date=10%2F12%2F2026&id=israeli-occupation-forces-arrest-14-palestinians-in-raids-across-west-bank"
                },
                {
                    "labelEn": "Sanad News Agency — December 10, 2026: Separate count of 15 arrests",
                    "labelAr": "وكالة سند للأنباء — ١٠ ديسمبر ٢٠٢٦: حصيلة أخرى بلغت ١٥ اعتقالًا",
                    "url": "https://snd.ps/post/172630/الاحتلال-يعتقل-15-فلسطينيا-في-الضفة-الغربية"
                },
                {
                    "labelEn": "Vozia — December 10, 2026: Comparison of arrest totals",
                    "labelAr": "فوزيا — ١٠ ديسمبر ٢٠٢٦: مقارنة حصيلتي الاعتقالات",
                    "url": "https://vozia.africa/story/west-bank-raids-14-palestinians-arrested-jenin-tubas-nablus-wafa-reports/"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.15935%2C32.43634%2C35.17935%2C32.45634&layer=mapnik&marker=32.44634%2C35.16935",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=32.44634&mlon=35.16935#map=15/32.44634/35.16935",
            "captionEn": "Approximate Ya'bad town location, not an exact residential address.",
            "captionAr": "الموقع التقريبي لبلدة يعبد، وليس عنوانًا سكنيًا دقيقًا.",
            "titleEn": "Approximate Ya'bad town location",
            "titleAr": "الموقع التقريبي لبلدة يعبد",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 32.44634,
            "longitude": 35.16935,
            "geographicReferenceUrl": "https://mapcarta.com/28086798"
        },
        "previousReports": [
            {
                "date": "2026-11-26",
                "dateLabelEn": "November 26, 2026",
                "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "On November 22, Israeli forces entered Ya'bad and conducted searches of several Palestinian residential properties. According to local sources cited by WAFA and Safa Press Agency, soldiers restrained a Palestinian resident inside his home and subjected him to a severe beating before withdrawing from the town. The reports did not identify the resident or provide further medical information.\n\nThe incident follows earlier attacks affecting Ya'bad's agricultural community. On November 13, local sources reported that Israeli settlers attacked olive harvesters near Khirbet Srouj, west of Ya'bad, including members of the Houshiya family. Harvested olives and agricultural equipment were reportedly stolen.\n\nWAFA also reported that a settlement outpost had been established in Khirbet Srouj following the displacement of its Palestinian residents in preceding months.\n\nThese incidents illustrate the pressures facing Ya'bad's residents both within their homes and on surrounding agricultural land. Residential safety, access to farmland and the protection of agricultural livelihoods remain significant humanitarian concerns.",
                "textAr": "في 22 نوفمبر، اقتحمت القوات الإسرائيلية بلدة يعبد وفتشت عدداً من المنازل الفلسطينية. ووفقاً لمصادر محلية نقلت عنها وكالة وفا ووكالة صفا للأنباء، قيّد الجنود أحد المواطنين الفلسطينيين داخل منزله واعتدوا عليه بالضرب المبرح قبل انسحابهم من البلدة. ولم تحدد التقارير هوية المواطن أو تقدم معلومات طبية إضافية عن حالته.\n\nوتأتي هذه الحادثة في أعقاب اعتداءات سابقة طالت المجتمع الزراعي في يعبد. ففي 13 نوفمبر، أفادت مصادر محلية بأن مستوطنين إسرائيليين اعتدوا على قاطفي الزيتون بالقرب من خربة سروج، غرب يعبد، ومن بينهم أفراد من عائلة حوشية. كما أفادت المصادر بسرقة كميات من الزيتون الذي تم قطفه ومعدات زراعية.\n\nوأفادت وكالة وفا أيضاً بإقامة بؤرة استيطانية في خربة سروج عقب تهجير سكانها الفلسطينيين خلال الأشهر السابقة.\n\nوتوضح هذه الحوادث الضغوط التي يواجهها سكان يعبد داخل منازلهم وفي الأراضي الزراعية المحيطة بها. ولا تزال سلامة السكان والوصول إلى الأراضي الزراعية وحماية سبل العيش الزراعية من أبرز المخاوف الإنسانية.",
                "emphasizeFinalParagraph": true,
                "sources": [
                    {
                        "labelEn": "WAFA — Military Raids and Assault on Palestinian Resident in Ya'bad — November 22, 2026",
                        "labelAr": "وفا — اقتحام يعبد والاعتداء على مواطن فلسطيني — ٢٢ نوفمبر ٢٠٢٦",
                        "url": "https://english.wafa.ps/Pages/Details/177199"
                    },
                    {
                        "labelEn": "Safa Press Agency — Military Incursions and Assault in Ya'bad — November 22, 2026",
                        "labelAr": "صفا — قوات الاحتلال تقتحم مناطق جنوب جنين وتعتدي على مواطن — ٢٢ نوفمبر ٢٠٢٦",
                        "url": "https://safa.ps/post/424395/قوات-الاحتلال-تقتحم-مناطق-جنوب-جنين-وتعتدي-على-مواطن"
                    },
                    {
                        "labelEn": "WAFA — Settler Attacks Against Olive Harvesters in Ya'bad — November 13, 2026",
                        "labelAr": "وفا — اعتداء المستوطنين على قاطفي الزيتون في يعبد — ١٣ نوفمبر ٢٠٢٦",
                        "url": "https://english.wafa.ps/Pages/Details/176897"
                    }
                ]
            },
            {
                "date": "2026-11-19",
                "dateLabelEn": "November 19, 2026",
                "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "On November 13, Israeli settlers reportedly attacked Palestinian families harvesting olives near Khirbet Srouj, west of Ya'bad, according to local sources cited by Arab News. The families included relatives of brothers Wafiq and Muwafaq Houshiya. Settlers reportedly took harvested olives, agricultural tools, and equipment.\n\nOn November 14, Palestinian news outlets reported another Israeli military entry into Ya'bad. Available reports did not establish whether anyone was detained or injured during that entry.\n\nThe incidents followed earlier restrictions on movement. In October, WAFA reported that Israeli forces installed iron gates at entrances to Ya'bad and roads connecting neighboring villages. The municipality warned that these barriers obstruct travel to schools, workplaces, healthcare facilities, and emergency services.\n\nThe immediate concerns are residents' safety, protection of agricultural livelihoods, and reliable access to roads and essential services.",
                "textAr": "في 13 نوفمبر، أفادت مصادر محلية نقلت عنها صحيفة عرب نيوز بأن مستوطنين إسرائيليين اعتدوا على عائلات فلسطينية كانت تقطف الزيتون قرب خربة صروج غرب يعبد. وشملت العائلات أقارب الشقيقين وفيق وموفق حوشية. وبحسب التقارير، استولى المستوطنون على الزيتون المقطوف وأدوات ومعدات زراعية.\n\nوفي 14 نوفمبر، أفادت وسائل إعلام فلسطينية بدخول قوات إسرائيلية إلى يعبد مرة أخرى. ولم تؤكد التقارير المتاحة وقوع اعتقالات أو إصابات خلال هذا الدخول.\n\nوجاءت هذه الحوادث بعد قيود سابقة على الحركة. ففي أكتوبر، ذكرت وكالة وفا أن القوات الإسرائيلية نصبت بوابات حديدية عند مداخل يعبد وعلى الطرق التي تربط القرى المجاورة. وحذرت البلدية من أن هذه الحواجز تعيق الوصول إلى المدارس وأماكن العمل والمرافق الصحية وخدمات الطوارئ.\n\nوتتمثل المخاوف العاجلة في سلامة السكان وحماية سبل العيش الزراعية وضمان الوصول المنتظم إلى الطرق والخدمات الأساسية.",
                "sources": [
                    {
                        "labelEn": "Arab News — November 13, 2026",
                        "labelAr": "عرب نيوز — 13 نوفمبر 2026",
                        "url": "https://arabnews.maestronewsroom.com/middle-east/settlers-attack-palestinian-olive-harvesters-in-jenin-3011740"
                    },
                    {
                        "labelEn": "Palestine Post / Nabd — November 14, 2026",
                        "labelAr": "فلسطين بوست / نبض — 14 نوفمبر 2026",
                        "url": "https://nabd.com/s/180821407-ed3d25/"
                    },
                    {
                        "labelEn": "WAFA — October 12, 2026 (historical context)",
                        "labelAr": "وفا — 12 أكتوبر 2026 (سياق تاريخي)",
                        "url": "https://english.wafa.ps/Pages/Details/175763"
                    }
                ]
            },
            {
            "date": "2026-11-11",
            "dateLabelEn": "November 11, 2026",
            "dateLabelAr": "١١ نوفمبر ٢٠٢٦",
            "textEn": "On November 11, reports described Israeli forces entering Ya'bad, southwest of Jenin, raiding a Palestinian home and arresting a resident. The incident adds to concerns about military raids, arrests, and restrictions affecting Palestinian communities in the Jenin governorate.",
            "textAr": "في 11 نوفمبر، أفادت تقارير بدخول القوات الإسرائيلية إلى بلدة يعبد جنوب غرب جنين، ومداهمة منزل فلسطيني واعتقال أحد السكان. ويضاف هذا الحادث إلى المخاوف المتعلقة بالاقتحامات العسكرية والاعتقالات والقيود التي تؤثر على التجمعات الفلسطينية في محافظة جنين.",
            "sources": [
                {
                    "labelEn": "WAFA — Jenin governorate arrests, including Ya'bad, November 11, 2026 (Arabic)",
                    "labelAr": "وفا — الاحتلال يعتقل 5 مواطنين من جنين، بما يشمل يعبد، 11 نوفمبر 2026",
                    "url": "https://www.wafa.ps/news/2026/11/11/الاحتلال-يعتقل-5-مواطنين-من-جنين"
                }
            ]
            },
            {
                "date": "2026-11-01",
                "dateLabelEn": "November 1, 2026",
                "dateLabelAr": "١ نوفمبر ٢٠٢٦",
                "textEn": "On October 20, Israeli forces prevented Palestinian farmers in Ya'bad from accessing their agricultural land for the olive harvest, despite prior coordination, and reportedly detained several residents. On October 25, Israeli forces closed iron gates at the entrances to Ya'bad and neighboring towns, restricting residents' movement and access to surrounding agricultural land.",
                "textAr": "في 20 أكتوبر، منعت القوات الإسرائيلية المزارعين الفلسطينيين في يعبد من الوصول إلى أراضيهم الزراعية لقطف الزيتون، رغم التنسيق المسبق، وأفادت تقارير بأنها احتجزت عددًا من السكان. وفي 25 أكتوبر، أغلقت القوات الإسرائيلية بوابات حديدية عند مداخل يعبد وبلدات مجاورة، مما قيّد حركة السكان ووصولهم إلى الأراضي الزراعية المحيطة.",
                "sources": [
                    {
                        "labelEn": "WAFA — October 20, 2026",
                        "labelAr": "وفا — 20 أكتوبر 2026",
                        "url": "https://english.wafa.ps/Pages/Details/176103"
                    },
                    {
                        "labelEn": "WAFA — October 25, 2026",
                        "labelAr": "وفا — 25 أكتوبر 2026",
                        "url": "https://english.wafa.ps/Pages/Details/176261"
                    },
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report, October 29, 2026",
                        "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026"
                    }
                ]
            }
        ]
    },
    {
        "id": "tulkarm-refugee-camp",
        "nameEn": "Tulkarm Refugee Camp",
        "nameAr": "مخيم طولكرم",
        "governorateId": "tulkarm",
        "governorateEn": "Tulkarm",
        "governorateAr": "طولكرم",
        "descriptionEn": "Community overview: Tulkarm Refugee Camp, Tulkarm. Community-specific reporting is being researched.",
        "descriptionAr": "نبذة عن المجتمع: مخيم طولكرم، طولكرم. يجري البحث عن تغطية خاصة بهذا المجتمع.",
        "sourceUrl": "https://www.ochaopt.org/content/humanitarian-situation-update-295-west-bank",
        "sourcePublicationDate": "2025-06-05",
        "lastVerifiedDate": "2026-11-01",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "tulkarm",
        "backgroundEn": "Tulkarm refugee camp was established in 1950 within Tulkarm’s municipal boundaries in the West Bank. It is distinct from nearby Nur Shams refugee camp.",
        "backgroundAr": "أُنشئ مخيم طولكرم عام 1950 داخل الحدود البلدية لطولكرم في الضفة الغربية. وهو مخيم مختلف عن مخيم نور شمس المجاور.",
        "concernsEn": "OCHA reported that Tulkarm camp residents received a three-hour window on 29 May 2025 to retrieve belongings before planned demolitions.",
        "concernsAr": "أفادت أوتشا بأن سكان مخيم طولكرم مُنحوا مهلة ثلاث ساعات في 29 مايو 2025 لاستعادة متعلّقاتهم قبل أعمال هدم مقرّرة.",
        "sources": [
            {
                "labelEn": "UN OCHA — West Bank Update #295, 5 June 2025",
                "labelAr": "أوتشا — تحديث الضفة الغربية رقم 295، 5 يونيو 2025",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-update-295-west-bank",
                "reportDate": "2025-06-05",
                "publicationDate": "2025-06-05",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "concerns"
                ],
                "supportEn": "Tulkarm belongings-retrieval window",
                "supportAr": "مهلة استعادة المتعلّقات في مخيم طولكرم"
            },
            {
                "labelEn": "UNRWA España — Tulkarm camp background (undated)",
                "labelAr": "الأونروا إسبانيا — خلفية مخيم طولكرم (دون تاريخ نشر)",
                "url": "https://unrwa.es/campamento/tulkarm/",
                "reportDate": null,
                "publicationDate": null,
                "reviewedOn": "2026-11-01",
                "supports": [
                    "background"
                ],
                "supportEn": "Camp establishment and location",
                "supportAr": "تأسيس المخيم وموقعه"
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Displaced Palestinian families from Tulkarm Refugee Camp face a further extension of restrictions preventing their return home.\n\nOn November 29, WAFA reported that Israeli authorities had extended military restrictions affecting Tulkarm and Nur Shams refugee camps until January 31, 2027.\n\nThe Popular Committee for Services in Tulkarm Camp expressed concern that the decision would prolong displacement, economic hardship and uncertainty for affected families. The committee called for residents to be permitted to return safely to their homes.\n\nUN OCHA confirmed the extension in its humanitarian situation report dated December 3, noting that thousands of refugee families across Tulkarm, Nur Shams and Jenin remain displaced following military operations that began in early 2025.\n\nEarlier reporting on November 18 documented the closure of camp entrances and military land seizure orders affecting areas where homes had previously been demolished. These developments raised concerns regarding future reconstruction.\n\nUNRWA's camp profile records 28,673 registered Palestinian refugees in 2025. This registration figure does not represent the camp's current resident population or an independently verified displacement count.\n\nUNRWA also reports that the camp's four schools and primary healthcare centre are not operational, with services provided to displaced residents at alternative locations.\n\nAs winter approaches, adequate accommodation, uninterrupted education, healthcare access and the ability of displaced families to return safely remain important humanitarian concerns.",
            "textAr": "تواجه العائلات الفلسطينية النازحة من مخيم طولكرم للاجئين تمديدًا جديدًا للقيود التي تحول دون عودتها إلى منازلها.\n\nفي ٢٩ نوفمبر، أفادت وكالة «وفا» بأن السلطات الإسرائيلية مدّدت القيود العسكرية المفروضة على مخيمي طولكرم ونور شمس للاجئين حتى ٣١ يناير ٢٠٢٧.\n\nوأعربت اللجنة الشعبية لخدمات مخيم طولكرم عن قلقها من أن يطيل القرار أمد النزوح والضائقة الاقتصادية وحالة عدم اليقين لدى العائلات المتضررة. ودعت اللجنة إلى السماح للسكان بالعودة إلى منازلهم بأمان.\n\nوأكّد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية (أوتشا) هذا التمديد في تقريره عن الوضع الإنساني المؤرخ في ٣ ديسمبر، مشيرًا إلى أن آلاف العائلات اللاجئة من مخيمات طولكرم ونور شمس وجنين لا تزال نازحة إثر العمليات العسكرية التي بدأت في أوائل عام ٢٠٢٥.\n\nوكانت تقارير سابقة في ١٨ نوفمبر قد وثّقت إغلاق مداخل المخيم وصدور أوامر عسكرية بالاستيلاء على أراضٍ في مناطق هُدمت فيها منازل من قبل. وأثارت هذه التطورات مخاوف بشأن إمكانية إعادة الإعمار مستقبلًا.\n\nوتشير نبذة الأونروا عن المخيم إلى تسجيل ٢٨٬٦٧٣ لاجئًا فلسطينيًا في عام ٢٠٢٥. ولا يمثّل رقم التسجيل هذا عدد المقيمين حاليًا في المخيم أو إحصاءً للنازحين جرى التحقق منه بصورة مستقلة.\n\nوتفيد الأونروا أيضًا بأن مدارس المخيم الأربع ومركز الرعاية الصحية الأولية فيه متوقفة عن العمل، وأن الخدمات تُقدّم للسكان النازحين في مواقع بديلة.\n\nومع اقتراب الشتاء، يظل توفير سكن ملائم واستمرار التعليم وإتاحة الرعاية الصحية وتمكين العائلات النازحة من العودة بأمان من الشواغل الإنسانية المهمة.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "WAFA — November 29, 2026: Extension of military restrictions and response from the Tulkarm Camp Popular Committee",
                    "labelAr": "وفا — ٢٩ نوفمبر ٢٠٢٦: تمديد القيود العسكرية وردّ اللجنة الشعبية لخدمات مخيم طولكرم",
                    "url": "https://english.wafa.ps/Pages/Details/177405"
                },
                {
                    "labelEn": "UN OCHA — December 3, 2026: Humanitarian situation report confirming extended closures of northern refugee camps",
                    "labelAr": "أوتشا — ٣ ديسمبر ٢٠٢٦: تقرير الوضع الإنساني يؤكد تمديد إغلاق مخيمات اللاجئين في شمال الضفة الغربية",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-3-december-2026"
                },
                {
                    "labelEn": "WAFA — November 18, 2026: Historical context on camp entrance closures and military land seizure orders",
                    "labelAr": "وفا — ١٨ نوفمبر ٢٠٢٦: سياق سابق بشأن إغلاق مداخل المخيم وأوامر الاستيلاء العسكري على الأراضي",
                    "url": "https://english.wafa.ps/Pages/Details/177106"
                },
                {
                    "labelEn": "UNRWA — Tulkarm Camp profile: Registered refugees, infrastructure, education and healthcare services",
                    "labelAr": "الأونروا — نبذة عن مخيم طولكرم: اللاجئون المسجلون والبنية التحتية وخدمات التعليم والرعاية الصحية",
                    "url": "https://www.unrwa.org/where-we-work/our-locations/occupied-west-bank-including-east-jerusalem/tulkarm-camp"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.02532%2C32.30378%2C35.04532%2C32.32378&layer=mapnik&marker=32.31378%2C35.03532",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=32.31378&mlon=35.03532#map=15/32.31378/35.03532",
            "captionEn": "Approximate Tulkarm Refugee Camp location, not an exact residential address.",
            "captionAr": "الموقع التقريبي لمخيم طولكرم للاجئين، وليس عنوانًا سكنيًا دقيقًا.",
            "titleEn": "Approximate Tulkarm Refugee Camp location",
            "titleAr": "الموقع التقريبي لمخيم طولكرم للاجئين",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 32.31378,
            "longitude": 35.03532,
            "geographicReferenceUrl": "https://mapcarta.com/N920077429"
        },
        "previousReports": [
            {
                "date": "2026-11-26",
                "dateLabelEn": "November 26, 2026",
                "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "Concerns surrounding the return of displaced residents to Tulkarm refugee camp center on military land seizure order 123/26, which remains valid until December 31, 2028.\n\nIn its November 18 assessment, the Palestinian Wall and Settlement Resistance Commission explained that the designated routes intersect throughout densely populated sections of the camp. Military control of these corridors could obstruct rebuilding, infrastructure restoration and access to residential properties, including homes outside the designated seizure boundaries.\n\nThe Tulkarm Camp Popular Committee previously warned on November 17 that the order threatens displaced residents' ability to recover their property and reconstruct their homes.\n\nThe prospects for reconstruction are already complicated by extensive physical destruction. UN Human Rights reported in September 2026 that 36 percent of the camp's structures had sustained damage or been destroyed by October 2025.\n\nNo additional camp-specific incident was independently verified for this week's reporting period. The longer-term concerns remain housing restoration, civilian access and the safe return of displaced refugee families.",
                "textAr": "تتركز المخاوف المتعلقة بعودة السكان المهجرين إلى مخيم طولكرم للاجئين حول أمر الاستيلاء العسكري رقم 123/26، الذي يستمر سريانه حتى 31 ديسمبر 2028.\n\nوفي تقييمها الصادر في 18 نوفمبر، أوضحت هيئة مقاومة الجدار والاستيطان الفلسطينية أن المسارات المحددة تتقاطع في أجزاء مكتظة بالسكان داخل المخيم. وقد تعيق السيطرة العسكرية على هذه المسارات إعادة الإعمار وترميم البنية التحتية والوصول إلى الممتلكات السكنية، بما في ذلك المنازل الواقعة خارج حدود الأراضي المحددة للاستيلاء.\n\nوكانت اللجنة الشعبية لخدمات مخيم طولكرم قد حذرت في 17 نوفمبر من أن الأمر يهدد قدرة السكان المهجرين على استعادة ممتلكاتهم وإعادة بناء منازلهم.\n\nوتواجه جهود إعادة الإعمار بالفعل صعوبات نتيجة الدمار المادي الواسع. فقد أفاد مكتب الأمم المتحدة لحقوق الإنسان في سبتمبر 2026 بأن 36 بالمئة من منشآت المخيم قد تضررت أو دُمرت بحلول أكتوبر 2025.\n\nولم يتم التحقق بشكل مستقل من وقوع حادثة إضافية خاصة بالمخيم خلال فترة التقرير الأسبوعي الحالي. وتظل إعادة تأهيل المساكن وضمان وصول المدنيين والعودة الآمنة لعائلات اللاجئين المهجرة من أبرز المخاوف طويلة الأمد.",
                "emphasizeFinalParagraph": true,
                "sources": [
                    {
                        "labelEn": "WAFA — Wall and Settlement Resistance Commission: Tulkarm Land Seizure Order — November 18, 2026",
                        "labelAr": "وفا — هيئة مقاومة الجدار والاستيطان: أمر الاستيلاء على الأراضي في طولكرم — ١٨ نوفمبر ٢٠٢٦",
                        "url": "https://english.wafa.ps/Pages/Details/177112"
                    },
                    {
                        "labelEn": "WAFA — Tulkarm Camp Popular Committee Warns Against Military Land Seizure — November 17, 2026",
                        "labelAr": "وفا — اللجنة الشعبية لخدمات مخيم طولكرم تحذر من الاستيلاء العسكري على الأراضي — ١٧ نوفمبر ٢٠٢٦",
                        "url": "https://english.wafa.ps/Pages/Details/177089"
                    },
                    {
                        "labelEn": "UN Human Rights — Destruction and Displacement in Northern West Bank Refugee Camps — September 4, 2026",
                        "labelAr": "الأمم المتحدة لحقوق الإنسان — الدمار والتهجير في مخيمات اللاجئين شمال الضفة الغربية — ٤ سبتمبر ٢٠٢٦",
                        "url": "https://palestine.un.org/en/322146-israeli-forces-expelled-palestinian-refugees-three-west-bank-camps-violation-international"
                    }
                ]
            },
            {
                "date": "2026-11-19",
                "dateLabelEn": "November 19, 2026",
                "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "On November 17, Tulkarm Refugee Camp's Popular Committee warned that an Israeli military order would seize land in Tulkarm and Nur Shams camps for military purposes. The order covers roads cut through demolished homes, potentially preventing displaced residents from rebuilding on those sites.\n\nOn November 18, Israeli forces sealed the northern entrance to Tulkarm Refugee Camp with earth mounds, according to eyewitnesses cited by WAFA. Explosions were heard inside the camp, with smoke rising above the area. The cause and extent of the blasts were not immediately established.\n\nResidents remain barred from returning following the military operation that began in January 2025. UNRWA reports that the camp was emptied and its schools and health centre remain inaccessible, with services provided at alternative locations.\n\nThe immediate concerns are continued displacement, blocked access, property rights, and the growing obstacles to returning home and rebuilding.",
                "textAr": "في 17 نوفمبر، حذرت اللجنة الشعبية لخدمات مخيم طولكرم من أن أمرًا عسكريًا إسرائيليًا يقضي بالاستيلاء على أراضٍ داخل مخيمي طولكرم ونور شمس لأغراض عسكرية. ويشمل الأمر طرقًا شُقت عبر أنقاض منازل مهدمة، مما قد يمنع السكان النازحين من إعادة البناء في تلك المواقع.\n\nوفي 18 نوفمبر، أغلقت القوات الإسرائيلية المدخل الشمالي لمخيم طولكرم بسواتر ترابية، وفقًا لشهود عيان نقلت عنهم وكالة وفا. وسُمعت انفجارات داخل المخيم، وشوهد الدخان يتصاعد من المنطقة. ولم تتضح على الفور أسباب الانفجارات أو حجم آثارها.\n\nولا يزال السكان ممنوعين من العودة منذ العملية العسكرية التي بدأت في يناير 2025. وتفيد الأونروا بأن المخيم أُفرغ من سكانه، وأن مدارسه ومركزه الصحي لا تزال غير متاحة، بينما تُقدَّم الخدمات في مواقع بديلة.\n\nوتبقى المخاوف العاجلة استمرار النزوح وإغلاق طرق الوصول وحقوق الملكية وتزايد العقبات أمام العودة وإعادة الإعمار.",
                "sources": [
                    {
                        "labelEn": "WAFA — November 17, 2026",
                        "labelAr": "وفا — 17 نوفمبر 2026",
                        "url": "https://english.wafa.ps/Pages/Details/177089"
                    },
                    {
                        "labelEn": "WAFA — November 18, 2026",
                        "labelAr": "وفا — 18 نوفمبر 2026",
                        "url": "https://english.wafa.ps/Pages/Details/177106"
                    },
                    {
                        "labelEn": "UNRWA — Tulkarm Camp, January 3, 2026 (historical and ongoing conditions)",
                        "labelAr": "الأونروا — مخيم طولكرم، 3 يناير 2026 (الظروف التاريخية والمستمرة)",
                        "url": "https://www.unrwa.org/where-we-work/our-locations/occupied-west-bank-including-east-jerusalem/tulkarm-camp"
                    }
                ]
            },
            {
            "date": "2026-11-11",
            "dateLabelEn": "November 11, 2026",
            "dateLabelAr": "١١ نوفمبر ٢٠٢٦",
            "textEn": "On November 4, WAFA reported that Israeli forces ordered 25 families from homes in the western area near Tulkarm Refugee Camp and converted several houses into military positions. Forces also posted a warning at the entrance to the camp's al-Balawneh neighborhood, declaring the camp a closed military zone. The reported measures further restricted access to the camp and affected nearby residents.",
            "textAr": "في 4 نوفمبر، أفادت وكالة وفا بأن القوات الإسرائيلية أجبرت 25 عائلة على مغادرة منازلها في المنطقة الغربية القريبة من مخيم طولكرم للاجئين، وحوّلت عدة منازل إلى مواقع عسكرية. كما وضعت القوات لافتة تحذيرية عند مدخل حي البلاونة في المخيم، تعلن المخيم منطقة عسكرية مغلقة. وأدت الإجراءات المبلغ عنها إلى فرض مزيد من القيود على الوصول إلى المخيم والتأثير على السكان المجاورين.",
            "sources": [
                {
                    "labelEn": "WAFA — Tulkarm camp access restrictions and nearby displacement, November 4, 2026",
                    "labelAr": "وفا — قيود الوصول إلى مخيم طولكرم ونزوح السكان المجاورين، 4 نوفمبر 2026",
                    "url": "https://english.wafa.ps/Pages/Details/176659"
                }
            ]
            },
            {
                "date": "2026-11-01",
                "dateLabelEn": "November 1, 2026",
                "dateLabelAr": "١ نوفمبر ٢٠٢٦",
                "textEn": "As of late October, Palestinian refugees displaced from Tulkarm, Jenin, and Nur Shams camps remained unable to return to their homes following Israeli military operations that began in early 2025. On October 27, UNRWA's West Bank director, Roland Friedrich, stated that more than 34,000 refugees from the three camps combined remained displaced, underscoring the continuing humanitarian impact on these communities.",
                "textAr": "حتى أواخر أكتوبر، ظل اللاجئون الفلسطينيون النازحون من مخيمات طولكرم وجنين ونور شمس غير قادرين على العودة إلى منازلهم، في أعقاب العمليات العسكرية الإسرائيلية التي بدأت مطلع عام 2025. وفي 27 أكتوبر، صرّح مدير شؤون الأونروا في الضفة الغربية، رولاند فريدريش، بأن أكثر من 34,000 لاجئ من المخيمات الثلاثة مجتمعة ما زالوا نازحين، مما يسلط الضوء على استمرار التداعيات الإنسانية على هذه المجتمعات.",
                "sources": [
                    {
                        "labelEn": "WAFA — October 27, 2026",
                        "labelAr": "وفا — 27 أكتوبر 2026",
                        "url": "https://english.wafa.ps/Pages/Details/176396"
                    },
                    {
                        "labelEn": "WAFA — September 4, 2026, UN human-rights report (historical context)",
                        "labelAr": "وفا — 4 سبتمبر 2026، تقرير الأمم المتحدة لحقوق الإنسان (سياق تاريخي)",
                        "url": "https://english.wafa.ps/Pages/Details/174369"
                    }
                ]
            }
        ]
    },
    {
        "id": "nur-shams-refugee-camp",
        "nameEn": "Nur Shams Refugee Camp",
        "nameAr": "مخيم نور شمس",
        "governorateId": "tulkarm",
        "governorateEn": "Tulkarm",
        "governorateAr": "طولكرم",
        "descriptionEn": "Community overview: Nur Shams Refugee Camp, Tulkarm. Community-specific reporting is being researched.",
        "descriptionAr": "نبذة عن المجتمع: مخيم نور شمس، طولكرم. يجري البحث عن تغطية خاصة بهذا المجتمع.",
        "sourceUrl": "https://www.ochaopt.org/content/humanitarian-situation-update-295-west-bank",
        "sourcePublicationDate": "2025-06-05",
        "lastVerifiedDate": "2026-11-01",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "tulkarm",
        "backgroundEn": "Nur Shams refugee camp was established in 1952 east of Tulkarm. UNRWA España records that its original refugees came from villages around Haifa.",
        "backgroundAr": "أُنشئ مخيم نور شمس عام 1952 شرق طولكرم. وتذكر الأونروا إسبانيا أن لاجئيه الأصليين جاؤوا من قرى حول حيفا.",
        "concernsEn": "In June 2025, OCHA reported demolitions in Nur Shams camp and Israeli access restrictions preventing humanitarian assessments inside it.",
        "concernsAr": "في يونيو 2025، أفادت أوتشا بعمليات هدم في مخيم نور شمس وبقيود وصول إسرائيلية حالت دون إجراء تقييمات إنسانية داخله.",
        "sources": [
            {
                "labelEn": "UN OCHA — West Bank Update #295, 5 June 2025",
                "labelAr": "أوتشا — تحديث الضفة الغربية رقم 295، 5 يونيو 2025",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-update-295-west-bank",
                "reportDate": "2025-06-05",
                "publicationDate": "2025-06-05",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "concerns"
                ],
                "supportEn": "Nur Shams demolition and assessment access",
                "supportAr": "الهدم وإمكانية التقييم في مخيم نور شمس"
            },
            {
                "labelEn": "UNRWA España — Nur Shams camp background (undated)",
                "labelAr": "الأونروا إسبانيا — خلفية مخيم نور شمس (دون تاريخ نشر)",
                "url": "https://unrwa.es/campamento/nur-shams/",
                "reportDate": null,
                "publicationDate": null,
                "reviewedOn": "2026-11-01",
                "supports": [
                    "background"
                ],
                "supportEn": "Camp establishment and location",
                "supportAr": "تأسيس المخيم وموقعه"
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Displaced families from Nur Shams Refugee Camp continue to face restrictions on returning home, extensive infrastructure damage and uncertainty regarding reconstruction.\n\nOn December 8, WAFA reported the detention of 14 Palestinians across Ramallah, Nablus and Tulkarm governorates, according to a December 9 report published by IPAN. The available reporting does not establish whether any of these arrests occurred specifically within Nur Shams Refugee Camp.\n\nOn November 29, Israeli authorities extended military restrictions affecting Nur Shams and Tulkarm refugee camps until January 31, 2027.\n\nUN OCHA confirmed the extension in its December 3 humanitarian situation report. The closure prolongs the displacement of Palestinian refugee families following Israeli military operations that began in early 2025.\n\nEarlier reporting published by Qatar News Agency on November 24 documented the detention of five former Palestinian prisoners from Nur Shams and the neighboring Iktaba suburb combined. These arrests occurred before the current reporting period.\n\nOn November 17, WAFA reported concerns raised by the Tulkarm Camp Popular Committee regarding military land seizure orders covering areas of Nur Shams and Tulkarm camps where residential properties had previously been demolished. The committee warned that these orders could obstruct future reconstruction.\n\nA September 4 report from the UN Human Rights Office documented that approximately 48 percent of structures in Nur Shams Refugee Camp had been damaged or destroyed by October 2025.\n\nThe continued displacement of families during winter raises concerns regarding adequate shelter, financial hardship, access to essential services and the possibility of safely returning home.",
            "textAr": "لا تزال العائلات النازحة من مخيم نور شمس للاجئين تواجه قيودًا على العودة إلى منازلها، وأضرارًا واسعة في البنية التحتية، وحالة من عدم اليقين بشأن إعادة الإعمار.\n\nفي ٨ ديسمبر، أفادت وكالة «وفا» باحتجاز ١٤ فلسطينيًا في محافظات رام الله ونابلس وطولكرم، وفقًا لتقرير نشرته شبكة «آيبان» في ٩ ديسمبر. ولا تبيّن التقارير المتاحة ما إذا وقع أيّ من هذه الاعتقالات داخل مخيم نور شمس للاجئين تحديدًا.\n\nفي ٢٩ نوفمبر، مدّدت السلطات الإسرائيلية القيود العسكرية المفروضة على مخيمي نور شمس وطولكرم للاجئين حتى ٣١ يناير ٢٠٢٧.\n\nوأكّد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية (أوتشا) هذا التمديد في تقريره عن الوضع الإنساني المؤرخ في ٣ ديسمبر. ويطيل الإغلاق أمد نزوح العائلات الفلسطينية اللاجئة في أعقاب العمليات العسكرية الإسرائيلية التي بدأت في أوائل عام ٢٠٢٥.\n\nووثّقت تغطية سابقة نشرتها وكالة الأنباء القطرية في ٢٤ نوفمبر احتجاز خمسة أسرى فلسطينيين سابقين من مخيم نور شمس وضاحية اكتابا المجاورة مجتمعتين. وسبق وقوع هذه الاعتقالات فترة التقرير الحالي.\n\nوفي ١٧ نوفمبر، نقلت وكالة «وفا» مخاوف اللجنة الشعبية لخدمات مخيم طولكرم بشأن أوامر عسكرية بالاستيلاء على أراضٍ في مناطق من مخيمي نور شمس وطولكرم سبق أن هُدمت فيها عقارات سكنية. وحذّرت اللجنة من أن هذه الأوامر قد تعرقل إعادة الإعمار مستقبلًا.\n\nووثّق تقرير أصدرته مفوضية الأمم المتحدة السامية لحقوق الإنسان في ٤ سبتمبر أن نحو ٤٨ في المئة من المنشآت في مخيم نور شمس للاجئين كانت قد تضررت أو دُمّرت بحلول أكتوبر ٢٠٢٥.\n\nويثير استمرار نزوح العائلات خلال الشتاء مخاوف بشأن توافر المأوى الملائم، والضائقة المالية، والوصول إلى الخدمات الأساسية، وإمكانية العودة إلى المنازل بأمان.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "IPAN — December 9, 2026: Daily report summarizing December 8 arrests across several governorates",
                    "labelAr": "آيبان — ٩ ديسمبر ٢٠٢٦: تقرير يومي يلخّص اعتقالات ٨ ديسمبر في عدة محافظات",
                    "url": "https://ipan.au/storage/daily-news/2026-12-09/daily_report.pdf"
                },
                {
                    "labelEn": "UN OCHA — December 3, 2026: Humanitarian situation report confirming extended refugee camp closures",
                    "labelAr": "أوتشا — ٣ ديسمبر ٢٠٢٦: تقرير الوضع الإنساني يؤكد تمديد إغلاق مخيمات اللاجئين",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-3-december-2026"
                },
                {
                    "labelEn": "WAFA — November 29, 2026: Extension of military restrictions until January 31, 2027",
                    "labelAr": "وفا — ٢٩ نوفمبر ٢٠٢٦: تمديد القيود العسكرية حتى ٣١ يناير ٢٠٢٧",
                    "url": "https://english.wafa.ps/Pages/Details/177405"
                },
                {
                    "labelEn": "Qatar News Agency — November 24, 2026: Historical context on arrests affecting Nur Shams and Iktaba",
                    "labelAr": "وكالة الأنباء القطرية — ٢٤ نوفمبر ٢٠٢٦: سياق سابق بشأن اعتقالات في نور شمس واكتابا",
                    "url": "https://qna.org.qa/en/news/news-details?date=24%2F11%2F2026&id=israeli-occupation-forces-launch-widespread-arrest-campaign-detain-23-palestinians-in-west-bank"
                },
                {
                    "labelEn": "WAFA — November 17, 2026: Military land seizure orders and reconstruction concerns",
                    "labelAr": "وفا — ١٧ نوفمبر ٢٠٢٦: أوامر الاستيلاء العسكري على الأراضي ومخاوف بشأن إعادة الإعمار",
                    "url": "https://english.wafa.ps/Pages/Details/177089"
                },
                {
                    "labelEn": "OHCHR — September 4, 2026: Historical assessment of displacement and structural damage",
                    "labelAr": "مفوضية الأمم المتحدة السامية لحقوق الإنسان — ٤ سبتمبر ٢٠٢٦: تقييم سابق للنزوح والأضرار التي لحقت بالمنشآت",
                    "url": "https://palestine.un.org/en/322146-israeli-forces-expelled-palestinian-refugees-three-west-bank-camps-violation-international"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.04981%2C32.30804%2C35.06981%2C32.32804&layer=mapnik&marker=32.31804%2C35.05981",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=32.31804&mlon=35.05981#map=15/32.31804/35.05981",
            "captionEn": "Approximate Nur Shams Refugee Camp location, not an exact residential address.",
            "captionAr": "الموقع التقريبي لمخيم نور شمس للاجئين، وليس عنوانًا سكنيًا دقيقًا.",
            "titleEn": "Approximate Nur Shams Refugee Camp location",
            "titleAr": "الموقع التقريبي لمخيم نور شمس للاجئين",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 32.31804,
            "longitude": 35.05981
        },
        "previousReports": [
            {
                "date": "2026-11-26",
                "dateLabelEn": "November 26, 2026",
                "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "Updated displacement statistics published by UN OCHA in November record 9,207 Palestinians displaced from Nur Shams refugee camp during Israeli military operations in 2025, based on UNRWA data available in September 2026.\n\nOn November 24, the Palestinian Cabinet reported that residents of Nur Shams and Tulkarm refugee camps had endured 666 consecutive days of displacement. The Cabinet reaffirmed UNRWA's mandate and called for sustained funding for essential refugee services.\n\nThe prospects for returning home remain complicated by the military land seizure order reported on November 17. The order covers roads created through areas where residential buildings were demolished, raising concerns about future reconstruction.\n\nA September 2026 UN Human Rights assessment found that 48 percent of structures in Nur Shams had been damaged or destroyed by October 2025. OCHA also reported in September that both UNRWA school buildings inside the camp remained inaccessible.\n\nThe immediate humanitarian priorities remain secure accommodation, continuity of education and healthcare, restoration of infrastructure and safe return for displaced families.",
                "textAr": "تشير إحصاءات النزوح المحدثة التي نشرها مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية في نوفمبر إلى تهجير 9207 فلسطينيين من مخيم نور شمس للاجئين خلال العمليات العسكرية الإسرائيلية في عام 2025، استناداً إلى بيانات الأونروا المتاحة في سبتمبر 2026.\n\nوفي 24 نوفمبر، أفاد مجلس الوزراء الفلسطيني بأن سكان مخيمي نور شمس وطولكرم للاجئين أمضوا 666 يوماً متتالياً من التهجير. وأكد المجلس مجدداً ولاية الأونروا ودعا إلى توفير تمويل مستدام لخدمات اللاجئين الأساسية.\n\nولا تزال احتمالات العودة إلى المنازل تواجه صعوبات بسبب أمر الاستيلاء العسكري الذي أُعلن عنه في 17 نوفمبر. ويشمل الأمر طرقاً أُنشئت في مناطق هُدمت فيها مبانٍ سكنية، مما يثير مخاوف بشأن إعادة الإعمار مستقبلاً.\n\nوأظهر تقييم صادر عن مكتب الأمم المتحدة لحقوق الإنسان في سبتمبر 2026 أن 48 بالمئة من منشآت مخيم نور شمس قد تضررت أو دُمرت بحلول أكتوبر 2025. كما أفاد مكتب تنسيق الشؤون الإنسانية في سبتمبر باستمرار تعذر الوصول إلى مبنيي مدرستي الأونروا داخل المخيم.\n\nوتظل الأولويات الإنسانية العاجلة تتمثل في توفير مأوى آمن، واستمرار التعليم والرعاية الصحية، وإعادة تأهيل البنية التحتية، والعودة الآمنة للعائلات المهجرة.",
                "emphasizeFinalParagraph": true,
                "sources": [
                    {
                        "labelEn": "UN OCHA — West Bank Displacement Infographic — November 21, 2026",
                        "labelAr": "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — إحصاءات النزوح في الضفة الغربية — ٢١ نوفمبر ٢٠٢٦",
                        "url": "https://www.ochaopt.org/sites/default/files/West%20Bank_info-graphic_21_November_2026_version_3_Forreview.pdf"
                    },
                    {
                        "labelEn": "WAFA — Palestinian Cabinet Reaffirms UNRWA Mandate — November 24, 2026",
                        "labelAr": "وفا — مجلس الوزراء يؤكد مجدداً الولاية القانونية للأونروا — ٢٤ نوفمبر ٢٠٢٦",
                        "url": "https://english.wafa.ps/Pages/Details/177291"
                    },
                    {
                        "labelEn": "WAFA — Military Land Seizure Order in Tulkarm and Nur Shams — November 17, 2026",
                        "labelAr": "وفا — أمر الاستيلاء العسكري على الأراضي في مخيمي طولكرم ونور شمس — ١٧ نوفمبر ٢٠٢٦",
                        "url": "https://english.wafa.ps/Pages/Details/177089"
                    },
                    {
                        "labelEn": "UN Human Rights — Destruction and Displacement in Northern West Bank Refugee Camps — September 4, 2026",
                        "labelAr": "الأمم المتحدة لحقوق الإنسان — الدمار والتهجير في مخيمات اللاجئين شمال الضفة الغربية — ٤ سبتمبر ٢٠٢٦",
                        "url": "https://palestine.un.org/en/322146-israeli-forces-expelled-palestinian-refugees-three-west-bank-camps-violation-international"
                    },
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report: Educational Access — September 11, 2026",
                        "labelAr": "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — تقرير الحالة الإنسانية: الوصول إلى التعليم — ١١ سبتمبر ٢٠٢٦",
                        "url": "https://container.ochaopt.org/content/humanitarian-situation-report-11-september-2026"
                    }
                ]
            },
            {
                "date": "2026-11-19",
                "dateLabelEn": "November 19, 2026",
                "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "On November 17, Tulkarm Refugee Camp's Popular Committee warned that an Israeli military order targeted land and roads inside both Tulkarm and Nur Shams refugee camps. The roads were carved through areas where homes had been demolished. The committee warned that military control over these sites could prevent displaced families from rebuilding.\n\nOn November 18, WAFA reported explosions inside Nur Shams Refugee Camp, east of Tulkarm. Witnesses heard successive blasts and saw smoke rising from the camp. The full extent of the damage was not immediately established.\n\nThe developments follow prolonged military restrictions and displacement. A September United Nations human rights report documented the forced displacement of Nur Shams residents and extensive damage to homes and infrastructure.\n\nResidents continue to face barriers to returning, recovering property, and rebuilding their community.\n\nThe immediate concerns are civilian safety, the right of return, and protection of residents' homes and land.",
                "textAr": "في 17 نوفمبر، حذرت اللجنة الشعبية لخدمات مخيم طولكرم من أمر عسكري إسرائيلي يستهدف أراضي وطرقًا داخل مخيمي طولكرم ونور شمس. وقد شُقت هذه الطرق في مناطق هُدمت فيها منازل. وحذرت اللجنة من أن فرض السيطرة العسكرية على هذه المواقع قد يمنع العائلات النازحة من إعادة البناء.\n\nوفي 18 نوفمبر، أفادت وكالة وفا بوقوع تفجيرات داخل مخيم نور شمس للاجئين شرق طولكرم. وسمع شهود عيان انفجارات متتالية وشاهدوا الدخان يتصاعد من المخيم. ولم يتضح على الفور الحجم الكامل للأضرار.\n\nوتأتي هذه التطورات في ظل قيود عسكرية ونزوح مستمرين منذ فترة طويلة. وقد وثق تقرير للأمم المتحدة بشأن حقوق الإنسان، صدر في سبتمبر، التهجير القسري لسكان مخيم نور شمس والأضرار الواسعة التي لحقت بالمنازل والبنية التحتية.\n\nولا يزال السكان يواجهون عقبات أمام العودة واستعادة ممتلكاتهم وإعادة بناء مجتمعهم.\n\nوتبقى المخاوف العاجلة سلامة المدنيين والحق في العودة وحماية منازل السكان وأراضيهم.",
                "sources": [
                    {
                        "labelEn": "WAFA — November 17, 2026",
                        "labelAr": "وفا — 17 نوفمبر 2026",
                        "url": "https://english.wafa.ps/Pages/Details/177089"
                    },
                    {
                        "labelEn": "WAFA — November 18, 2026",
                        "labelAr": "وفا — 18 نوفمبر 2026",
                        "url": "https://french.wafa.ps/Pages/Details/248427"
                    },
                    {
                        "labelEn": "United Nations Human Rights — September 4, 2026 (historical context)",
                        "labelAr": "الأمم المتحدة لحقوق الإنسان — 4 سبتمبر 2026 (سياق تاريخي)",
                        "url": "https://palestine.un.org/en/322146-israeli-forces-expelled-palestinian-refugees-three-west-bank-camps-violation-international"
                    }
                ]
            },
            {
            "date": "2026-11-11",
            "dateLabelEn": "November 11, 2026",
            "dateLabelAr": "١١ نوفمبر ٢٠٢٦",
            "textEn": "On November 3, WAFA reported explosions near the western entrance of Nur Shams Refugee Camp, east of Tulkarm. Local sources described thick smoke rising from the area, but the precise nature of the explosions remained unclear because of restrictions on access. WAFA also reported continuing military restrictions, infrastructure destruction, and residents being prevented from returning to the camp.",
            "textAr": "في 3 نوفمبر، أفادت وكالة وفا بوقوع انفجارات قرب المدخل الغربي لمخيم نور شمس للاجئين، شرق طولكرم. ووصفت مصادر محلية تصاعد دخان كثيف من المنطقة، لكن طبيعة الانفجارات الدقيقة ظلت غير واضحة بسبب القيود المفروضة على الوصول. كما أفادت وفا باستمرار القيود العسكرية وتدمير البنية التحتية ومنع السكان من العودة إلى المخيم.",
            "sources": [
                {
                    "labelEn": "WAFA — Nur Shams camp explosions and access restrictions, November 3, 2026",
                    "labelAr": "وفا — انفجارات مخيم نور شمس وقيود الوصول، 3 نوفمبر 2026",
                    "url": "https://english.wafa.ps/Pages/Details/176631"
                }
            ]
            },
            {
                "date": "2026-11-01",
                "dateLabelEn": "November 1, 2026",
                "dateLabelAr": "١ نوفمبر ٢٠٢٦",
                "textEn": "As of late October, displacement from Nur Shams Refugee Camp continued following Israeli military operations that began in 2025. UNRWA reported that more than 34,000 refugees from Nur Shams, Tulkarm, and Jenin camps combined remained displaced. The disruption has also affected education: UN OCHA reported in September that two UNRWA school buildings in Nur Shams remained inaccessible, forcing students to continue their education through alternative arrangements.",
                "textAr": "حتى أواخر أكتوبر، استمر نزوح السكان من مخيم نور شمس للاجئين في أعقاب العمليات العسكرية الإسرائيلية التي بدأت عام 2025. وأفادت الأونروا بأن أكثر من 34,000 لاجئ من مخيمات نور شمس وطولكرم وجنين مجتمعة ما زالوا نازحين. كما أثرت هذه الأوضاع على التعليم؛ إذ أفاد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية في سبتمبر بأن مبنيين مدرسيين تابعين للأونروا في مخيم نور شمس ظلا غير متاحين، مما اضطر الطلاب إلى مواصلة تعليمهم من خلال ترتيبات بديلة.",
                "sources": [
                    {
                        "labelEn": "WAFA — October 27, 2026",
                        "labelAr": "وفا — 27 أكتوبر 2026",
                        "url": "https://english.wafa.ps/Pages/Details/176396"
                    },
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report, September 11, 2026",
                        "labelAr": "أوتشا — تقرير الحالة الإنسانية، 11 سبتمبر 2026",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-11-september-2026"
                    }
                ]
            }
        ]
    },
    {
        "id": "khirbet-ras-al-ahmar",
        "nameEn": "Khirbet Ras al-Ahmar",
        "nameAr": "خربة الرأس الأحمر",
        "governorateId": "tubas",
        "governorateEn": "Tubas",
        "governorateAr": "طوباس",
        "descriptionEn": "Community overview: Khirbet Ras al-Ahmar, Tubas. Community-specific reporting is being researched.",
        "descriptionAr": "نبذة عن المجتمع: خربة الرأس الأحمر، طوباس. يجري البحث عن تغطية خاصة بهذا المجتمع.",
        "sourceUrl": "https://www.ochaopt.org/content/humanitarian-situation-report-2-october-2026",
        "sourcePublicationDate": "2026-10-05",
        "lastVerifiedDate": "2026-11-01",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "tubas",
        "backgroundEn": "Khirbet Ras al-Ahmar is in Tubas governorate. OCHA describes a family temporarily relocating children to Khirbet Atuf for schooling in September 2026.",
        "backgroundAr": "تقع خربة الرأس الأحمر في محافظة طوباس. ويصف تقرير أوتشا نقل أسرة أطفالها مؤقتًا إلى خربة عاطوف لتمكينهم من الدراسة في سبتمبر 2026.",
        "concernsEn": "OCHA reported pipeline damage and blocked school access on 25 September 2026. Its late-October 2026 report documented displacement amid settler attacks and access restrictions.",
        "concernsAr": "أفادت أوتشا بتضرّر خط مياه وتعذّر الوصول إلى المدرسة في 25 سبتمبر 2026. ووثّق تقريرها أواخر أكتوبر نزوحًا وسط اعتداءات المستوطنين وقيود الوصول.",
        "sources": [
            {
                "labelEn": "UN OCHA — Humanitarian Situation Report, 2 October 2026",
                "labelAr": "أوتشا — تقرير الحالة الإنسانية، 2 أكتوبر 2026",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-report-2-october-2026",
                "reportDate": "2026-10-02",
                "publicationDate": "2026-10-05",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "background",
                    "concerns"
                ],
                "supportEn": "Location, schooling and water access",
                "supportAr": "الموقع والتعليم والوصول إلى المياه"
            },
            {
                "labelEn": "UN OCHA — Humanitarian Situation Report, 29 October 2026",
                "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026",
                "reportDate": "2026-10-29",
                "publicationDate": "2026-10-31",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "concerns"
                ],
                "supportEn": "Displacement",
                "supportAr": "النزوح"
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Palestinian families in Khirbet Ras al-Ahmar continue to face military restrictions, temporary evacuation orders, attacks on property and disruptions to essential services and agricultural livelihoods.\n\nOn November 30, Israeli authorities notified seven Palestinian families that they would be required to temporarily leave their residences for military training.\n\nOn December 1, the evacuation order was enforced for ten hours, from 5 a.m. until 3 p.m.\n\nOn December 3, WAFA reported that Israeli settlers targeted Palestinian property within the community.\n\nOn December 4, according to local settlement-monitoring activist Mutaz Basharat, settlers damaged an electrical distribution facility and severed a supply cable, interrupting electricity service for six households.\n\nOn December 5, Quds News published an account of severe restrictions affecting the community. The report described four closed access gates, with residents permitted to travel during two daily windows of 15 minutes each.\n\nQuds News also reported that 30 families had departed the community amid prolonged restrictions, alongside disruptions to children's education and livestock-based livelihoods. This is a cumulative figure rather than the number of families displaced during the current reporting period.\n\nOn December 9, WAFA reported that dozens of Israeli settlers pursued Palestinian livestock herders near their residences, interfering with their access to grazing areas.\n\nEarlier UN OCHA reporting dated October 2 documented damage to a water pipeline affecting approximately 47 households on September 25. Access restrictions also disrupted school attendance for ten children.\n\nThe combined effects of restricted movement, interruptions to electricity and water supplies, pressure on agricultural livelihoods and repeated temporary evacuations remain significant humanitarian concerns for the community.",
            "textAr": "لا تزال العائلات الفلسطينية في خربة الرأس الأحمر تواجه قيودًا عسكرية وأوامر إخلاء مؤقتة واعتداءات على الممتلكات، فضلًا عن تعطّل الخدمات الأساسية وتضرّر سبل العيش الزراعية.\n\nفي ٣٠ نوفمبر، أخطرت السلطات الإسرائيلية سبع عائلات فلسطينية بوجوب مغادرة مساكنها مؤقتًا لإجراء تدريبات عسكرية.\n\nوفي ١ ديسمبر، نُفّذ أمر الإخلاء لمدة عشر ساعات، من الخامسة صباحًا حتى الثالثة بعد الظهر.\n\nوفي ٣ ديسمبر، أفادت وكالة «وفا» بأن مستوطنين إسرائيليين استهدفوا ممتلكات فلسطينية داخل التجمع.\n\nوفي ٤ ديسمبر، أفاد الناشط المحلي معتز بشارات، الذي يرصد الأنشطة الاستيطانية، بأن مستوطنين ألحقوا أضرارًا بمنشأة لتوزيع الكهرباء وقطعوا كابل تغذية، مما أدى إلى انقطاع التيار الكهربائي عن ست أسر.\n\nوفي ٥ ديسمبر، نشرت شبكة «قدس الإخبارية» تقريرًا عن القيود الشديدة المفروضة على التجمع. ووصف التقرير إغلاق أربع بوابات تؤدي إليه، مع السماح للسكان بالتنقل خلال فترتين يوميًا مدة كل منهما ١٥ دقيقة.\n\nوأفادت شبكة «قدس الإخبارية» أيضًا بأن ٣٠ عائلة غادرت التجمع في ظل القيود المطوّلة، بالتزامن مع تعطّل تعليم الأطفال وتضرّر سبل العيش القائمة على تربية المواشي. وهذا رقم تراكمي ولا يمثّل عدد العائلات التي نزحت خلال فترة التقرير الحالي وحدها.\n\nوفي ٩ ديسمبر، أفادت وكالة «وفا» بأن عشرات المستوطنين الإسرائيليين لاحقوا رعاة مواشٍ فلسطينيين قرب مساكنهم، مما أعاق وصولهم إلى مناطق الرعي.\n\nووثّق تقرير سابق لمكتب الأمم المتحدة لتنسيق الشؤون الإنسانية (أوتشا)، مؤرخ في ٢ أكتوبر، تضرّر خط أنابيب مياه في ٢٥ سبتمبر، مما أثّر في نحو ٤٧ أسرة. كما عطّلت قيود الوصول انتظام عشرة أطفال في الدراسة.\n\nولا تزال الآثار المجتمعة لقيود التنقل وانقطاع إمدادات الكهرباء والمياه والضغوط على سبل العيش الزراعية وعمليات الإخلاء المؤقتة المتكررة تشكّل شواغل إنسانية كبيرة للتجمع.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "WAFA — November 30, 2026: Temporary evacuation orders affecting seven families",
                    "labelAr": "وفا — ٣٠ نوفمبر ٢٠٢٦: أوامر إخلاء مؤقتة طالت سبع عائلات",
                    "url": "https://english.wafa.ps/Pages/Details/177442"
                },
                {
                    "labelEn": "WAFA — December 1, 2026: Enforcement of temporary evacuations for military exercises",
                    "labelAr": "وفا — ١ ديسمبر ٢٠٢٦: تنفيذ أوامر الإخلاء المؤقت لإجراء تدريبات عسكرية",
                    "url": "https://english.wafa.ps/Pages/Details/177459"
                },
                {
                    "labelEn": "WAFA — December 3, 2026: Reported settler attacks on Palestinian property",
                    "labelAr": "وفا — ٣ ديسمبر ٢٠٢٦: اعتداءات مستوطنين على ممتلكات فلسطينية",
                    "url": "https://english.wafa.ps/Pages/Details/177553"
                },
                {
                    "labelEn": "WAFA — December 4, 2026: Damage to electricity infrastructure affecting six families",
                    "labelAr": "وفا — ٤ ديسمبر ٢٠٢٦: أضرار في البنية التحتية للكهرباء أثّرت في ست عائلات",
                    "url": "https://english.wafa.ps/Pages/Details/177568"
                },
                {
                    "labelEn": "Quds News — December 5, 2026: Movement restrictions, displacement and educational disruption",
                    "labelAr": "شبكة قدس الإخبارية — ٥ ديسمبر ٢٠٢٦: قيود التنقل والنزوح وتعطّل التعليم",
                    "url": "https://qudsn.co/public/post?id=219268&slug=%D8%AE%D8%A7%D8%B5%D8%B1%D8%A8%D8%B9-%D8%B3%D8%A7%D8%B9%D8%A9-%D9%84%D9%84%D8%AE%D8%B1%D9%88%D8%AC-%D9%88%D9%85%D8%AB%D9%84%D9%87%D8%A7-%D9%84%D9%84%D8%B9%D9%88%D8%AF%D8%A9-%D8%AD%D8%B5%D8%A7%D8%B1-%D8%AE%D8%A7%D9%86%D9%82-%D9%8A%D9%87%D8%AF%D8%AF-%D8%A8%D8%AA%D9%87%D8%AC%D9%8A%D8%B1-%D8%AE%D8%B1%D8%A8%D8%A9-%D8%A7%D9%84%D8%B1%D8%A3%D8%B3-%D8%A7%D9%84%D8%A3%D8%AD%D9%85%D8%B1"
                },
                {
                    "labelEn": "WAFA — December 9, 2026: Reported harassment of Palestinian livestock herders",
                    "labelAr": "وفا — ٩ ديسمبر ٢٠٢٦: ملاحقة رعاة المواشي الفلسطينيين",
                    "url": "https://english.wafa.ps/Pages/Details/177699"
                },
                {
                    "labelEn": "UN OCHA — October 2, 2026: Historical context on water infrastructure damage and access to education",
                    "labelAr": "أوتشا — ٢ أكتوبر ٢٠٢٦: سياق سابق بشأن أضرار البنية التحتية للمياه وقيود الوصول إلى التعليم",
                    "url": "https://container.ochaopt.org/content/humanitarian-situation-report-2-october-2026"
                }
            ]
        },
        "pendingReport": null,
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.44369%2C32.25600%2C35.46369%2C32.27600&layer=mapnik&marker=32.26600%2C35.45369",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=32.26600&mlon=35.45369#map=15/32.26600/35.45369",
            "captionEn": "Approximate Khirbet Ras al-Ahmar community location, not an exact residential address.",
            "captionAr": "الموقع التقريبي لتجمع خربة الرأس الأحمر، وليس عنوانًا سكنيًا دقيقًا.",
            "titleEn": "Approximate Khirbet Ras al-Ahmar community location",
            "titleAr": "الموقع التقريبي لتجمع خربة الرأس الأحمر",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 32.266,
            "longitude": 35.45369,
            "geographicReferenceUrl": "https://mapcarta.com/N8259280608"
        },
        "previousReports": [
            {
                "date": "2026-11-26",
                "dateLabelEn": "November 26, 2026",
                "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "On November 21, WAFA reported that Israeli settlers had vandalized livestock enclosures belonging to Thaer Abdullah Basharat the previous night. His family had already relocated following repeated settler attacks.\n\nOn November 23, local sources reported another attack on the vacant home of Izzat Saqr Bani Odeh, despite his efforts to repair damage from an earlier incident.\n\nReporting published by The Times of Israel on November 24 indicated that approximately 25 of the community's former 60 families remained. Resident Abdullah Basharat described women and children relocating to Tammun and Atuf, while residents and activists reported that vehicle access through one gate was limited to thirty minutes daily.\n\nThe Israeli military says its barrier project is intended to prevent weapons smuggling and attacks, and maintains that additional vehicle access can be coordinated. Residents dispute the practical availability of such access.\n\nRestricted water and livestock feed deliveries, property attacks and agricultural disruption continue to threaten the community's livelihoods and long-term survival.",
                "textAr": "في 21 نوفمبر، أفادت وكالة وفا بأن مستوطنين إسرائيليين خرّبوا في الليلة السابقة حظائر مواشٍ تعود للمواطن ثائر عبد الله بشارات. وكانت عائلته قد اضطرت إلى مغادرة التجمع عقب اعتداءات متكررة من المستوطنين.\n\nوفي 23 نوفمبر، أفادت مصادر محلية بوقوع اعتداء آخر على منزل المواطن عزت صقر بني عودة غير المأهول، رغم محاولاته إصلاح الأضرار الناجمة عن اعتداء سابق.\n\nوأشار تقرير نشرته صحيفة تايمز أوف إسرائيل في 24 نوفمبر إلى بقاء نحو 25 عائلة من أصل 60 عائلة كانت تقيم في التجمع. وأوضح المواطن عبد الله بشارات أن نساء وأطفالاً انتقلوا إلى طمون وعاطوف، فيما أفاد سكان وناشطون بأن مرور المركبات عبر إحدى البوابات يقتصر على ثلاثين دقيقة يومياً.\n\nويقول الجيش الإسرائيلي إن مشروع الحاجز يهدف إلى منع تهريب الأسلحة والهجمات، وإنه يمكن تنسيق مرور إضافي للمركبات. غير أن السكان يشككون في إمكانية الاستفادة من هذا التنسيق عملياً.\n\nولا تزال القيود المفروضة على إيصال المياه والأعلاف، والاعتداءات على الممتلكات، وتعطيل النشاط الزراعي تهدد سبل عيش السكان واستمرار وجود التجمع على المدى الطويل.",
                "emphasizeFinalParagraph": true,
                "sources": [
                    {
                        "labelEn": "WAFA — Settlers Vandalize Sheep Pens in Ras al-Ahmar — November 21, 2026",
                        "labelAr": "وفا — مستوطنون يخربون حظائر الأغنام في الرأس الأحمر — ٢١ نوفمبر ٢٠٢٦",
                        "url": "https://english.wafa.ps/Pages/Details/177166"
                    },
                    {
                        "labelEn": "WAFA — Second Attack on Uninhabited Home in Ras al-Ahmar — November 23, 2026",
                        "labelAr": "وفا — اعتداء للمرة الثانية على منزل غير مأهول في الرأس الأحمر — ٢٣ نوفمبر ٢٠٢٦",
                        "url": "https://english.wafa.ps/Pages/Details/177236"
                    },
                    {
                        "labelEn": "The Times of Israel — Ras al-Ahmar Displacement and Security Barrier — November 24, 2026",
                        "labelAr": "تايمز أوف إسرائيل — التهجير والحاجز الأمني في الرأس الأحمر — ٢٤ نوفمبر ٢٠٢٦",
                        "url": "https://www.timesofisrael.com/squeezed-by-idf-security-barrier-a-jordan-valley-hamlet-turns-into-a-ghost-town/"
                    }
                ]
            },
            {
            "date": "2026-11-11",
            "dateLabelEn": "November 11, 2026",
            "dateLabelAr": "١١ نوفمبر ٢٠٢٦",
            "textEn": "On November 5, WAFA reported that Israeli forces had maintained a blockade of the Ras al-Ahmar Bedouin community for 44 consecutive days. According to the local village council, 24 Palestinian families had been forced to leave, while 24 remained. Limited drinking water and animal fodder were permitted into the community. On November 9, WAFA reported that Israeli settlers attacked several uninhabited tents belonging to previously displaced residents.",
            "textAr": "في 5 نوفمبر، أفادت وكالة وفا بأن القوات الإسرائيلية واصلت حصار تجمع الرأس الأحمر البدوي لليوم الرابع والأربعين على التوالي. ووفقًا للمجلس القروي المحلي، اضطرت 24 عائلة فلسطينية إلى مغادرة التجمع، بينما بقيت 24 عائلة أخرى. وسُمح بإدخال كميات محدودة من مياه الشرب وأعلاف المواشي. وفي 9 نوفمبر، أفادت وفا بأن مستوطنين إسرائيليين اعتدوا على عدة خيام غير مأهولة تعود لسكان سبق أن نزحوا من التجمع.",
            "sources": [
                {
                    "labelEn": "WAFA — Ras al-Ahmar blockade, November 5, 2026",
                    "labelAr": "وفا — حصار الرأس الأحمر، 5 نوفمبر 2026",
                    "url": "https://english.wafa.ps/Pages/Details/176682"
                },
                {
                    "labelEn": "WAFA — Ras al-Ahmar tents attacked, November 9, 2026",
                    "labelAr": "وفا — الاعتداء على خيام الرأس الأحمر، 9 نوفمبر 2026",
                    "url": "https://english.wafa.ps/Pages/Details/176799"
                }
            ]
            },
            {
                "date": "2026-11-01",
                "dateLabelEn": "November 1, 2026",
                "dateLabelAr": "١ نوفمبر ٢٠٢٦",
                "textEn": "During October 20–26, 24 Palestinian herding families—approximately 94 people, including 40 children—were displaced from Khirbet Ras al-Ahmar amid settler attacks and increasing access restrictions. According to UN OCHA, a newly constructed military road and gate restricted access to water, livestock feed, and essential services. On October 24, settlers also damaged water infrastructure supplying families in the community.",
                "textAr": "خلال الفترة من 20 إلى 26 أكتوبر، نزحت 24 أسرة فلسطينية تعمل في الرعي، تضم نحو 94 شخصًا من بينهم 40 طفلًا، من خربة الرأس الأحمر، وسط اعتداءات المستوطنين وتزايد القيود المفروضة على الوصول. ووفقًا لمكتب الأمم المتحدة لتنسيق الشؤون الإنسانية، أدى إنشاء طريق عسكري جديد وبوابة إلى تقييد الوصول إلى المياه وأعلاف الماشية والخدمات الأساسية. وفي 24 أكتوبر، ألحق مستوطنون أضرارًا بالبنية التحتية للمياه التي تزود العائلات في التجمع.",
                "sources": [
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report, October 29, 2026",
                        "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026"
                    },
                    {
                        "labelEn": "WAFA — October 20, 2026",
                        "labelAr": "وفا — 20 أكتوبر 2026",
                        "url": "https://english.wafa.ps/Pages/Details/176115"
                    }
                ]
            }
        ]
    },
    {
        "id": "tammun",
        "nameEn": "Tammun",
        "nameAr": "طمون",
        "governorateId": "tubas",
        "governorateEn": "Tubas",
        "governorateAr": "طوباس",
        "descriptionEn": "Community overview: Tammun, Tubas. Community-specific reporting is being researched.",
        "descriptionAr": "نبذة عن المجتمع: طمون، طوباس. يجري البحث عن تغطية خاصة بهذا المجتمع.",
        "sourceUrl": "https://www.ochaopt.org/content/humanitarian-situation-update-295-west-bank",
        "sourcePublicationDate": "2025-06-05",
        "lastVerifiedDate": "2026-11-01",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "tubas",
        "backgroundEn": "Tammun is a Palestinian community south of Tubas city in the northeastern West Bank. ARIJ’s February 2006 profile describes neighbouring Khirbet Atuf to the east and Wadi al-Far’a to the west.",
        "backgroundAr": "طمون تجمع فلسطيني جنوب مدينة طوباس في شمال شرق الضفة الغربية. ويصف ملف أريج الصادر في فبراير 2006 خربة عاطوف إلى الشرق ووادي الفارعة إلى الغرب.",
        "concernsEn": "OCHA documented road destruction and disrupted water, electricity and internet access during an Israeli operation in Tammun on 4 June 2025.",
        "concernsAr": "وثّقت أوتشا تدمير طرق وتعطّل الوصول إلى المياه والكهرباء والإنترنت خلال عملية إسرائيلية في طمون في 4 يونيو 2025.",
        "sources": [
            {
                "labelEn": "UN OCHA — West Bank Update #295, 5 June 2025",
                "labelAr": "أوتشا — تحديث الضفة الغربية رقم 295، 5 يونيو 2025",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-update-295-west-bank",
                "reportDate": "2025-06-05",
                "publicationDate": "2025-06-05",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "concerns"
                ],
                "supportEn": "Tammun infrastructure and services",
                "supportAr": "البنية التحتية والخدمات في طمون"
            },
            {
                "labelEn": "ARIJ — Tammun Village Profile (2006-02; archived copy)",
                "labelAr": "أريج — ملف قرية طمون (2006-02؛ نسخة مؤرشفة)",
                "url": "https://www.palestineremembered.com/images/V2/Books/Arij/Nablus/Tammun/en/Tammun-vp-en.pdf",
                "reportDate": null,
                "publicationDate": null,
                "reviewedOn": "2026-11-01",
                "supports": [
                    "background"
                ],
                "supportEn": "Location and geographic context",
                "supportAr": "الموقع والسياق الجغرافي",
                "publicationPeriod": "2006-02"
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Residents of Tammun continue to experience military incursions and searches of residential properties.\n\nOn December 2, WAFA reported that Israeli military patrols entered several neighborhoods of Tammun and conducted residential raids. Local sources reported no arrests during that operation.\n\nElsewhere in Tubas governorate, military incursions and arrests continued during the reporting period.\n\nOn December 7, according to reporting published by Anadolu and carried by Yeni Şafak on December 8, Israeli forces entered Aqaba, north of Tubas, and searched residential properties. No arrests were reported during that particular operation.\n\nOn December 10, Qatar News Agency, citing WAFA, reported the arrest of four Palestinians in Aqaba as part of a wider campaign affecting Tubas, Jenin and Nablus. These arrests were not reported as occurring in Tammun.\n\nEarlier reporting dated November 20 documented the detention of two Tammun residents, Musab Najeh Qatishat, aged 28, and Naji Ibrahim Basharat, aged 50, following residential raids. Their subsequent detention status has not been established by the sources reviewed.\n\nThe protection of civilian residents, security within residential neighborhoods and accountability for military operations remain significant concerns for the community.",
            "textAr": "لا يزال سكان طمون يواجهون اقتحامات عسكرية وعمليات تفتيش للمنازل.\n\nفي ٢ ديسمبر، أفادت وكالة «وفا» بأن دوريات عسكرية إسرائيلية دخلت عدة أحياء في طمون وداهمت منازل فيها. وأفادت مصادر محلية بعدم تسجيل اعتقالات خلال تلك العملية.\n\nوفي مناطق أخرى من محافظة طوباس، تواصلت الاقتحامات العسكرية والاعتقالات خلال فترة التقرير.\n\nفي ٧ ديسمبر، دخلت القوات الإسرائيلية بلدة عقابا شمال طوباس وفتّشت منازل فيها، وفقًا لتغطية نشرتها وكالة الأناضول وأوردتها صحيفة «يني شفق» في ٨ ديسمبر. ولم يُبلّغ عن اعتقالات خلال تلك العملية.\n\nفي ١٠ ديسمبر، أفادت وكالة الأنباء القطرية، نقلًا عن «وفا»، باعتقال أربعة فلسطينيين في عقابا ضمن حملة أوسع شملت طوباس وجنين ونابلس. ولم تُشر التقارير إلى وقوع هذه الاعتقالات في طمون.\n\nووثّقت تغطية سابقة مؤرخة في ٢٠ نوفمبر احتجاز اثنين من سكان طمون عقب مداهمة منازل، وهما مصعب ناجح قطيشات (٢٨ عامًا) وناجي إبراهيم بشارات (٥٠ عامًا). ولم يتضح من المصادر التي جرت مراجعتها وضعهما بعد الاحتجاز.\n\nوتظل حماية السكان المدنيين والأمن داخل الأحياء السكنية والمساءلة عن العمليات العسكرية من الشواغل المهمة للتجمع.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "WAFA — December 2, 2026: Residential raids in Tammun",
                    "labelAr": "وفا — ٢ ديسمبر ٢٠٢٦: مداهمات لمنازل في طمون",
                    "url": "https://english.wafa.ps/Pages/Details/177519"
                },
                {
                    "labelEn": "Palestine News Gazette — December 2, 2026: Additional coverage of Tammun raids, citing WAFA",
                    "labelAr": "بالستاين نيوز غازيت — ٢ ديسمبر ٢٠٢٦: تغطية إضافية لمداهمات طمون نقلًا عن وفا",
                    "url": "https://palestinenewsgazette.com/israeli-forces-conduct-raids-in-tammun-south-of-tubas/"
                },
                {
                    "labelEn": "Anadolu / Yeni Şafak — December 8, 2026: Regional context on residential searches in Aqaba",
                    "labelAr": "الأناضول / يني شفق — ٨ ديسمبر ٢٠٢٦: سياق إقليمي بشأن تفتيش منازل في عقابا",
                    "url": "https://en.yenisafak.com/world/israel-orders-two-palestinian-homes-demolished-in-west-bank-3726430"
                },
                {
                    "labelEn": "Qatar News Agency — December 10, 2026: Regional arrests affecting Tubas, Jenin and Nablus",
                    "labelAr": "وكالة الأنباء القطرية — ١٠ ديسمبر ٢٠٢٦: حملة اعتقالات إقليمية شملت طوباس وجنين ونابلس",
                    "url": "https://qna.org.qa/en/news/news-details?date=10%2F12%2F2026&id=israeli-occupation-forces-arrest-14-palestinians-in-raids-across-west-bank"
                },
                {
                    "labelEn": "Sada News — December 10, 2026: Additional reporting on four Aqaba detainees",
                    "labelAr": "صدى نيوز — ١٠ ديسمبر ٢٠٢٦: تغطية إضافية تحدّد أسماء المعتقلين الأربعة من عقابا",
                    "url": "https://www.sadanews.ps/en/news/360385.html"
                },
                {
                    "labelEn": "WAFA — November 20, 2026: Historical context on the detention of two Tammun residents",
                    "labelAr": "وفا — ٢٠ نوفمبر ٢٠٢٦: سياق سابق بشأن احتجاز اثنين من سكان طمون",
                    "url": "https://english.wafa.ps/Pages/Details/177137"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.37478%2C32.27275%2C35.39478%2C32.29275&layer=mapnik&marker=32.28275%2C35.38478",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=32.28275&mlon=35.38478#map=15/32.28275/35.38478",
            "captionEn": "Approximate Tammun town location, not an exact residential address.",
            "captionAr": "الموقع التقريبي لبلدة طمون، وليس عنوانًا سكنيًا دقيقًا.",
            "titleEn": "Approximate Tammun town location",
            "titleAr": "الموقع التقريبي لبلدة طمون",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 32.28275,
            "longitude": 35.38478,
            "geographicReferenceUrl": "https://mapcarta.com/12908992"
        },
        "previousReports": [
            {
                "date": "2026-11-26",
                "dateLabelEn": "November 26, 2026",
                "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "On November 20, Israeli forces detained 20 Palestinians across Tammun and Tubas following residential raids. According to Kamal Bani Odeh, director of the Palestinian Prisoner's Society in Tubas, those detained in Tammun included Musab Najeh Taleb Qutaishat, 28, and Naji Ibrahim Basharat, 50. Most detainees were subsequently released.\n\nA further military operation affected Tammun on November 23 and 24. Bani Odeh reported that soldiers searched residential properties and repurposed some homes as temporary military facilities and interrogation centers.\n\nThe operation also disrupted education. Tubas Education Director Azmi Balawneh announced changes to school attendance affecting approximately 3,000 students across 12 schools. The directorate subsequently suspended classroom attendance and implemented remote learning to protect students and educational staff.\n\nWAFA confirmed the withdrawal of Israeli forces on November 24.\n\nRepeated residential incursions, temporary detention and interruptions to children's education remain significant concerns for Tammun's residents, particularly families attempting to maintain stable daily routines.",
                "textAr": "في 20 نوفمبر، احتجزت القوات الإسرائيلية 20 فلسطينياً من بلدة طمون ومدينة طوباس عقب مداهمة منازلهم. ووفقاً لكمال بني عودة، مدير نادي الأسير الفلسطيني في طوباس، كان من بين المحتجزين في طمون مصعب ناجح طالب قطيشات، البالغ من العمر 28 عاماً، وناجي إبراهيم بشارات، البالغ من العمر 50 عاماً. وأُفرج لاحقاً عن معظم المحتجزين.\n\nوشهدت طمون عملية عسكرية أخرى يومي 23 و24 نوفمبر. وأفاد بني عودة بأن الجنود فتشوا منازل المواطنين وحوّلوا بعضها إلى ثكنات عسكرية ومراكز تحقيق مؤقتة.\n\nكما تسببت العملية في تعطيل التعليم. وأعلن مدير التربية والتعليم في طوباس، عزمي بلاونة، عن تعديلات في الدوام المدرسي شملت نحو 3000 طالب وطالبة في 12 مدرسة. وقررت المديرية لاحقاً تعليق التعليم الوجاهي والتحول إلى التعليم الإلكتروني حفاظاً على سلامة الطلبة والكوادر التعليمية.\n\nوأكدت وكالة وفا انسحاب القوات الإسرائيلية في 24 نوفمبر.\n\nوتظل الاقتحامات المتكررة للمنازل والاحتجاز المؤقت وتعطيل تعليم الأطفال من أبرز المخاوف التي تواجه سكان طمون، ولا سيما العائلات التي تسعى إلى الحفاظ على استقرار حياتها اليومية.",
                "emphasizeFinalParagraph": true,
                "sources": [
                    {
                        "labelEn": "WAFA — Twenty Palestinians Detained Across Tammun and Tubas — November 20, 2026",
                        "labelAr": "وفا — الاحتلال يحتجز 20 مواطناً من طمون وطوباس — ٢٠ نوفمبر ٢٠٢٦",
                        "url": "https://www.wafa.ps/news/2026/11/20/%D9%85%D8%AD%D8%AF%D8%AB-%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D9%84%D8%A7%D9%84-%D9%8A%D8%AD%D8%AA%D8%AC%D8%B2-20-%D9%85%D9%88%D8%A7%D8%B7%D9%86%D8%A7-%D9%85%D9%86-%D8%B7%D9%85%D9%88%D9%86-%D9%88%D8%B7%D9%88%D8%A8%D8%A7%D8%B3"
                    },
                    {
                        "labelEn": "WAFA — Military Incursion and School Disruption in Tammun — November 24, 2026",
                        "labelAr": "وفا — الاحتلال يواصل اقتحام طمون ويحوّل منازل إلى ثكنات عسكرية ومراكز تحقيق — ٢٤ نوفمبر ٢٠٢٦",
                        "url": "https://wafa.ps/news/2026/11/24/%D9%85%D8%AD%D8%AF%D8%AB-%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D9%84%D8%A7%D9%84-%D9%8A%D9%88%D8%A7%D8%B5%D9%84-%D8%A7%D9%82%D8%AA%D8%AD%D8%A7%D9%85-%D8%B7%D9%85%D9%88%D9%86-%D9%88%D9%8A%D8%AD%D9%88%D9%91%D9%84-%D9%85%D9%86%D8%A7%D8%B2%D9%84"
                    },
                    {
                        "labelEn": "WAFA — Military Withdrawal from Tammun and Transition to Remote Learning — November 24, 2026",
                        "labelAr": "وفا — الاحتلال ينسحب من بلدة طمون بعد الاقتحام — ٢٤ نوفمبر ٢٠٢٦",
                        "url": "https://wafa.ps/news/2026/11/24/%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D9%84%D8%A7%D9%84-%D9%8A%D9%86%D8%B3%D8%AD%D8%A8-%D9%85%D9%86-%D8%A8%D9%84%D8%AF%D8%A9-%D8%B7%D9%85%D9%88%D9%86-%D8%A8%D8%B9%D8%AF-%D8%A7%D9%82%D8%AA%D8%AD%D8%A7%D9%85-%D8%A7%D8%B3%D8%AA%D9%85%D8%B1"
                    }
                ]
            },
            {
                "date": "2026-11-19",
                "dateLabelEn": "November 19, 2026",
                "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "Israeli forces carried out repeated incursions into Tammun, south of Tubas, during November 13–17.\n\nWAFA reported that military patrols entered the town overnight on November 13–14, searched a Palestinian home, and ransacked its contents. Another incursion was reported on November 16, with no arrests reported in Tammun during that operation.\n\nLate on November 17, Israeli soldiers raided the home of former prisoner Nitham Basharat and severely beat him, according to local sources cited by WAFA on November 18. The report did not establish his subsequent medical condition.\n\nThe raids followed an Israeli military decision on November 8 to install an iron gate near Atuf, east of Tammun, adding to movement restrictions affecting surrounding communities.\n\nThe immediate concerns are residents' safety during home raids, protection from assault, and access to roads and essential services.",
                "textAr": "نفذت القوات الإسرائيلية اقتحامات متكررة لبلدة طمون جنوب طوباس خلال الفترة من 13 إلى 17 نوفمبر.\n\nوأفادت وكالة وفا بأن دوريات عسكرية دخلت البلدة خلال ليلة 13 إلى 14 نوفمبر، وفتشت منزلًا فلسطينيًا وعبثت بمحتوياته. كما أُبلغ عن اقتحام آخر في 16 نوفمبر، دون تسجيل اعتقالات في طمون خلال تلك العملية.\n\nوفي وقت متأخر من 17 نوفمبر، اقتحم جنود إسرائيليون منزل الأسير السابق نظام بشارات واعتدوا عليه بالضرب المبرح، وفقًا لمصادر محلية نقلت عنها وفا في 18 نوفمبر. ولم يوضح التقرير حالته الصحية بعد الاعتداء.\n\nوجاءت هذه الاقتحامات بعد إقامة بوابة حديدية إسرائيلية قرب قرية عاطوف شرق طمون في 8 نوفمبر، مما أضاف قيودًا على حركة السكان في التجمعات المحيطة.\n\nوتبقى المخاوف العاجلة سلامة السكان خلال اقتحام المنازل، وحمايتهم من الاعتداءات، وضمان الوصول إلى الطرق والخدمات الأساسية.",
                "sources": [
                    {
                        "labelEn": "WAFA — November 18, 2026: Assault during Tammun home raid",
                        "labelAr": "وفا — 18 نوفمبر 2026: اعتداء خلال مداهمة منزل في طمون",
                        "url": "https://english.wafa.ps/Pages/Details/177093"
                    },
                    {
                        "labelEn": "WAFA — November 14, 2026: Tammun home search",
                        "labelAr": "وفا — 14 نوفمبر 2026: تفتيش منزل في طمون",
                        "url": "https://english.wafa.ps/Pages/Details/176909"
                    },
                    {
                        "labelEn": "WAFA — November 16, 2026: Tammun incursion",
                        "labelAr": "وفا — 16 نوفمبر 2026: اقتحام طمون",
                        "url": "https://french.wafa.ps/Pages/Details/248389"
                    },
                    {
                        "labelEn": "WAFA — November 8, 2026: Gate near Atuf",
                        "labelAr": "وفا — 8 نوفمبر 2026: بوابة قرب عاطوف",
                        "url": "https://english.wafa.ps/Pages/Details/176734"
                    }
                ]
            },
            {
            "date": "2026-11-11",
            "dateLabelEn": "November 11, 2026",
            "dateLabelAr": "١١ نوفمبر ٢٠٢٦",
            "textEn": "On November 3, WAFA reported that Israeli forces entered Tammun, south of Tubas, patrolled its streets and searched several Palestinian homes. A separate November 7 report also identified Tammun among communities subjected to military raids, without reporting arrests there. On November 8, WAFA reported that Israeli forces installed an iron gate near Atuf, east of Tammun, adding to movement restrictions affecting the surrounding area.",
            "textAr": "في 3 نوفمبر، أفادت وكالة وفا بأن القوات الإسرائيلية اقتحمت بلدة طمون جنوب طوباس، وجابت شوارعها وفتشت عدة منازل فلسطينية. كما أشار تقرير منفصل بتاريخ 7 نوفمبر إلى أن طمون كانت من بين التجمعات التي تعرضت لاقتحامات عسكرية، دون الإبلاغ عن اعتقالات فيها. وفي 8 نوفمبر، أفادت وفا بأن القوات الإسرائيلية نصبت بوابة حديدية قرب قرية عاطوف شرق طمون، مما أضاف قيودًا على حركة السكان في المنطقة المحيطة.",
            "sources": [
                {
                    "labelEn": "WAFA — Tammun raid, November 3, 2026",
                    "labelAr": "وفا — اقتحام طمون، 3 نوفمبر 2026",
                    "url": "https://english.wafa.ps/Pages/Details/176580"
                },
                {
                    "labelEn": "Middle East Monitor / Anadolu — West Bank raids, November 7, 2026",
                    "labelAr": "ميدل إيست مونيتور / الأناضول — اقتحامات الضفة الغربية، 7 نوفمبر 2026",
                    "url": "https://www.middleeastmonitor.com/20261107-israeli-army-arrests-6-palestinians-in-renewed-raids-across-occupied-west-bank/"
                },
                {
                    "labelEn": "WAFA — Iron gate near Atuf, November 8, 2026",
                    "labelAr": "وفا — بوابة حديدية قرب عاطوف، 8 نوفمبر 2026",
                    "url": "https://english.wafa.ps/Pages/Details/176734"
                }
            ]
            },
            {
                "date": "2026-11-01",
                "dateLabelEn": "November 1, 2026",
                "dateLabelAr": "١ نوفمبر ٢٠٢٦",
                "textEn": "On October 20, Palestinian farmers and community representatives held an olive-harvesting event in Umm al-Kubaysh, east of Tammun, helping residents access farmland they said had been inaccessible for months. WAFA reported that settlers had cut down approximately 250 fruit-bearing olive trees in the area earlier that morning. Separately, UN OCHA's October 29 report documented local accounts of approximately 130 olive trees cut down by settlers in Tammun. These are separately reported figures and should not be added together.",
                "textAr": "في 20 أكتوبر، شارك مزارعون فلسطينيون وممثلون عن المجتمع المحلي في فعالية لقطف الزيتون في منطقة أم الكبيش شرق طمون، مما ساعد السكان على الوصول إلى أراضٍ زراعية قالوا إنهم لم يتمكنوا من الوصول إليها منذ أشهر. وأفادت وكالة وفا بأن مستوطنين قطعوا نحو 250 شجرة زيتون مثمرة في المنطقة صباح ذلك اليوم. وبشكل منفصل، وثّق تقرير مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية الصادر في 29 أكتوبر إفادات محلية عن قطع نحو 130 شجرة زيتون على أيدي مستوطنين في طمون. وهذان رقمان وردا في تقريرين منفصلين ولا ينبغي جمعهما.",
                "sources": [
                    {
                        "labelEn": "WAFA — October 20, 2026",
                        "labelAr": "وفا — 20 أكتوبر 2026",
                        "url": "https://english.wafa.ps/Pages/Details/176124"
                    },
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report, October 29, 2026",
                        "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026"
                    }
                ]
            }
        ]
    },
    {
        "id": "burin",
        "nameEn": "Burin",
        "nameAr": "بورين",
        "governorateId": "nablus",
        "governorateEn": "Nablus",
        "governorateAr": "نابلس",
        "descriptionEn": "Community overview: Burin, Nablus. Community-specific reporting is being researched.",
        "descriptionAr": "نبذة عن المجتمع: بورين، نابلس. يجري البحث عن تغطية خاصة بهذا المجتمع.",
        "sourceUrl": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026",
        "sourcePublicationDate": "2026-10-31",
        "lastVerifiedDate": "2026-11-01",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "nablus",
        "backgroundEn": "Burin is a Palestinian village south of Nablus city. ARIJ’s 2014 profile places it between Kafr Qallil and Awarta to the east, Madama and Iraq Burin to the west, and Huwwara to the south.",
        "backgroundAr": "بورين قرية فلسطينية جنوب مدينة نابلس. ويحدّد ملف أريج لعام 2014 موقعها بين كفر قليل وعورتا شرقًا، ومادما وعراق بورين غربًا، وحوارة جنوبًا.",
        "concernsEn": "OCHA reported settler attacks injuring olive harvesters in Burin during 20–26 October 2026.",
        "concernsAr": "أفادت أوتشا باعتداءات مستوطنين أصابت قاطفي زيتون في بورين خلال 20–26 أكتوبر 2026.",
        "sources": [
            {
                "labelEn": "UN OCHA — Humanitarian Situation Report, 29 October 2026",
                "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026",
                "reportDate": "2026-10-29",
                "publicationDate": "2026-10-31",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "concerns"
                ],
                "supportEn": "Olive harvesting",
                "supportAr": "قطاف الزيتون"
            },
            {
                "labelEn": "ARIJ — Burin Village Profile (2014; archived copy)",
                "labelAr": "أريج — ملف قرية بورين (2014؛ نسخة مؤرشفة)",
                "url": "https://www.palestineremembered.com/images/V2/Books/Arij/Nablus/Burin/en/Burin-vp-en.pdf",
                "reportDate": null,
                "publicationDate": null,
                "reviewedOn": "2026-11-01",
                "supports": [
                    "background"
                ],
                "supportEn": "Location and geographic context",
                "supportAr": "الموقع والسياق الجغرافي",
                "publicationPeriod": "2014"
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "On December 7, Israeli forces demolished three unfinished storage buildings in Burin, south of Nablus.\n\nAccording to WAFA, the demolition took place near Burin Boys' Secondary School, on the eastern side of the village. The buildings belonged to Palestinian resident Hashim Mahmoud Najjar and occupied approximately 200 square metres in total.\n\nThe demolition represents another loss of privately owned infrastructure within a community already experiencing restrictions on agricultural access and disruptions to essential services.\n\nUN OCHA's December 3 humanitarian situation report documented 466 harvest-related settler attacks resulting in casualties or property damage across the West Bank between September 1 and November 30, 2026. This represents the highest seasonal total since UN monitoring began and provides regional context for the pressures experienced by agricultural communities such as Burin.\n\nHuman Rights Watch previously reported on November 23 that approximately 60 people were detained during an October 27 military raid in Burin, according to the Palestinian grassroots organization Sumood Network.\n\nAll were subsequently released except Ghassan Najjar, a Palestinian farmer, human rights defender and co-founder of the Sumood Network.\n\nA four-month administrative detention order was approved on November 17. The Israeli military alleged that Najjar was suspected of throwing stones at Israeli civilians, an allegation disputed by the Sumood Network. His subsequent detention status has not been independently established for the current reporting period.\n\nEarlier UN OCHA reporting dated November 13 documented damage to water infrastructure and electricity poles in Burin. The report also described obstruction of pipeline repairs, leaving at least two households without running water at that time.\n\nProtection of civilian residents, agricultural livelihoods, essential infrastructure and access to due process remain significant concerns for the community.",
            "textAr": "في ٧ ديسمبر، هدمت القوات الإسرائيلية ثلاثة مبانٍ غير مكتملة مخصّصة للتخزين في بورين، جنوب نابلس.\n\nوبحسب وكالة «وفا»، جرى الهدم قرب مدرسة بورين الثانوية للبنين في الجهة الشرقية من القرية. وكانت المباني تعود للمواطن الفلسطيني هاشم محمود النجار، وبلغت مساحتها الإجمالية نحو ٢٠٠ متر مربع.\n\nويمثّل الهدم خسارة أخرى للبنية التحتية المملوكة لأفراد في قرية تواجه أصلًا قيودًا على الوصول إلى الأراضي الزراعية وتعطّلًا في الخدمات الأساسية.\n\nووثّق تقرير مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية (أوتشا) عن الوضع الإنساني، المؤرخ في ٣ ديسمبر، ٤٦٦ اعتداءً للمستوطنين مرتبطًا بموسم الحصاد، أسفرت عن إصابات أو وفيات أو أضرار في الممتلكات في أنحاء الضفة الغربية بين ١ سبتمبر و٣٠ نوفمبر ٢٠٢٦. وتمثّل هذه الحصيلة أعلى رقم يُسجّل في موسم واحد منذ بدء الرصد الأممي، وتوفّر سياقًا إقليميًا للضغوط التي تواجهها التجمعات الزراعية مثل بورين.\n\nوكانت منظمة «هيومن رايتس ووتش» قد أفادت في ٢٣ نوفمبر، نقلًا عن «شبكة صمود» الشعبية الفلسطينية، باحتجاز نحو ٦٠ شخصًا خلال اقتحام عسكري لبورين في ٢٧ أكتوبر.\n\nوأُفرج لاحقًا عن جميع المحتجزين باستثناء غسان النجار، وهو مزارع فلسطيني ومدافع عن حقوق الإنسان وأحد مؤسسي شبكة صمود.\n\nوفي ١٧ نوفمبر، أُقرّ أمر اعتقال إداري لمدة أربعة أشهر. وقال الجيش الإسرائيلي إن النجار يُشتبه في إلقائه حجارة على مدنيين إسرائيليين، وهو ادعاء تطعن فيه شبكة صمود. ولم يتسنَّ التحقق بصورة مستقلة من وضعه بعد ذلك خلال فترة التقرير الحالي.\n\nووثّق تقرير سابق لأوتشا، مؤرخ في ١٣ نوفمبر، أضرارًا لحقت بالبنية التحتية للمياه وأعمدة الكهرباء في بورين. وتناول التقرير أيضًا عرقلة إصلاح خطّ المياه، مما ترك أسرتين على الأقل دون مياه جارية في ذلك الوقت.\n\nوتظل حماية السكان المدنيين وسبل العيش الزراعية والبنية التحتية الأساسية وضمان الحق في الإجراءات القانونية الواجبة من الشواغل المهمة للقرية.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "WAFA — December 7, 2026: Demolition of three storage buildings in Burin",
                    "labelAr": "وفا — ٧ ديسمبر ٢٠٢٦: هدم ثلاثة مبانٍ مخصّصة للتخزين في بورين",
                    "url": "https://english.wafa.ps/Pages/Details/177631"
                },
                {
                    "labelEn": "UN OCHA — December 3, 2026: Regional humanitarian situation report and olive harvest statistics",
                    "labelAr": "أوتشا — ٣ ديسمبر ٢٠٢٦: تقرير الوضع الإنساني الإقليمي وإحصاءات موسم قطف الزيتون",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-3-december-2026"
                },
                {
                    "labelEn": "Human Rights Watch — November 23, 2026: Detention of Palestinian farmers and activists, including Ghassan Najjar in Burin",
                    "labelAr": "هيومن رايتس ووتش — ٢٣ نوفمبر ٢٠٢٦: احتجاز مزارعين ونشطاء فلسطينيين بينهم غسان النجار في بورين",
                    "url": "https://www.hrw.org/news/2026/11/23/west-bank-israeli-authorities-harass-arrest-activists-protecting-palestinian"
                },
                {
                    "labelEn": "UN OCHA — November 13, 2026: Historical context on damage to water and electricity infrastructure in Burin",
                    "labelAr": "أوتشا — ١٣ نوفمبر ٢٠٢٦: سياق سابق عن أضرار البنية التحتية للمياه والكهرباء في بورين",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-13-november-2026"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.24006%2C32.17322%2C35.26006%2C32.19322&layer=mapnik&marker=32.18322%2C35.25006",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=32.18322&mlon=35.25006#map=15/32.18322/35.25006",
            "captionEn": "Approximate Burin village location, not an exact residential address.",
            "captionAr": "الموقع التقريبي لقرية بورين، وليس عنوانًا سكنيًا دقيقًا.",
            "titleEn": "Approximate Burin village location",
            "titleAr": "الموقع التقريبي لقرية بورين",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 32.18322,
            "longitude": 35.25006,
            "geographicReferenceUrl": "https://mapcarta.com/12914106"
        },
        "previousReports": [
            {
                "date": "2026-11-26",
                "dateLabelEn": "November 26, 2026",
                "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "On November 23, Human Rights Watch published an investigation examining the detention of Palestinian activists supporting olive harvesters, including Burin farmer and human rights defender Ghassan Najjar, co-founder of the Sumood Network.\n\nAccording to the network, Israeli forces detained approximately 60 people during an October 27 raid in Burin. All were subsequently released except Najjar.\n\nThe network reported that Israeli intelligence officials had previously warned Najjar against continuing his work coordinating protection for olive harvesters. On November 17, an Israeli judge approved a four-month administrative detention order.\n\nThe Israeli military stated that Najjar was suspected of throwing stones at Israeli civilians, an allegation disputed by the Sumood Network.\n\nThe case comes amid wider concerns about agricultural access. On November 20, the UN Humanitarian Country Team called for urgent protection of Palestinian olive harvesters.\n\nFor Burin, protecting agricultural livelihoods and ensuring that residents can safely access their olive groves remain central humanitarian concerns.",
                "textAr": "في 23 نوفمبر، نشرت منظمة هيومن رايتس ووتش تحقيقاً تناول احتجاز ناشطين فلسطينيين يدعمون قاطفي الزيتون، ومن بينهم المزارع والمدافع عن حقوق الإنسان غسان النجار من قرية بورين، وهو أحد مؤسسي شبكة صمود.\n\nووفقاً للشبكة، احتجزت القوات الإسرائيلية نحو 60 شخصاً خلال اقتحام بورين في 27 أكتوبر. وأُفرج لاحقاً عن جميع المحتجزين باستثناء النجار.\n\nوأفادت الشبكة بأن مسؤولين في المخابرات الإسرائيلية كانوا قد حذروا النجار سابقاً من مواصلة عمله في تنسيق الحماية لقاطفي الزيتون. وفي 17 نوفمبر، وافق قاضٍ إسرائيلي على أمر باعتقاله إدارياً لمدة أربعة أشهر.\n\nوقال الجيش الإسرائيلي إن النجار مشتبه به في إلقاء الحجارة على مدنيين إسرائيليين، وهو ادعاء تنفيه شبكة صمود.\n\nوتأتي هذه القضية في ظل مخاوف أوسع بشأن الوصول إلى الأراضي الزراعية. ففي 20 نوفمبر، دعا الفريق القطري الإنساني التابع للأمم المتحدة إلى توفير الحماية العاجلة لقاطفي الزيتون الفلسطينيين.\n\nوتظل حماية سبل العيش الزراعية وضمان وصول سكان بورين بأمان إلى بساتين الزيتون من أبرز المخاوف الإنسانية في القرية.",
                "emphasizeFinalParagraph": true,
                "sources": [
                    {
                        "labelEn": "Human Rights Watch — Detention of Activists Protecting Palestinian Farmers — November 23, 2026",
                        "labelAr": "هيومن رايتس ووتش — احتجاز ناشطين يعملون على حماية المزارعين الفلسطينيين — ٢٣ نوفمبر ٢٠٢٦",
                        "url": "https://www.hrw.org/news/2026/11/23/west-bank-israeli-authorities-harass-arrest-activists-protecting-palestinian"
                    },
                    {
                        "labelEn": "UN Humanitarian Country Team — Protection of Palestinian Olive Harvesters — November 20, 2026",
                        "labelAr": "الفريق القطري الإنساني للأمم المتحدة — حماية قاطفي الزيتون الفلسطينيين — ٢٠ نوفمبر ٢٠٢٦",
                        "url": "https://www.ochaopt.org/content/israeli-authorities-must-urgently-act-repeated-calls-protect-palestinian-olive-harvesters-amid-unprecedented"
                    }
                ]
            },
            {
                "date": "2026-11-19",
                "dateLabelEn": "November 19, 2026",
                "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "Burin, south of Nablus, continues to face attacks on essential infrastructure and restrictions affecting residents' daily lives.\n\nIn its November 13 humanitarian report, UN OCHA documented damage to water pipelines in Burin and nearby Beit Imrin during November 3–9. The damage disrupted water supplies to six households across the two villages. In Burin, Israeli forces and a settlement guard reportedly obstructed repairs, leaving at least two households without running water.\n\nOn November 6, WAFA reported that settlers cut electricity poles supplying the Soufan family's home near the Yitzhar settlement. Local sources described repeated attacks against the property and surrounding agricultural land.\n\nThese documented incidents occurred earlier in November. No additional Burin-specific incident during November 12–18 was confirmed in the sources reviewed.\n\nThe immediate concerns are reliable water and electricity, residents' safety, and protection of homes and agricultural livelihoods.",
                "textAr": "تواصل قرية بورين جنوب نابلس مواجهة اعتداءات تستهدف البنية التحتية الأساسية وقيودًا تؤثر في الحياة اليومية للسكان.\n\nوثق مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية في تقريره الصادر يوم 13 نوفمبر أضرارًا لحقت بخطوط المياه في بورين وبيت إمرين المجاورة خلال الفترة من 3 إلى 9 نوفمبر. وأدت الأضرار إلى انقطاع المياه عن ست أسر في القريتين. وفي بورين، أفادت التقارير بأن القوات الإسرائيلية وحارسًا لإحدى المستوطنات عرقلوا أعمال الإصلاح، مما ترك أسرتين على الأقل دون مياه جارية.\n\nوفي 6 نوفمبر، أفادت وكالة وفا بأن مستوطنين قطعوا أعمدة الكهرباء التي تغذي منزل عائلة صوفان قرب مستوطنة يتسهار. ووصفت مصادر محلية اعتداءات متكررة تستهدف المنزل والأراضي الزراعية المحيطة به.\n\nوقعت هذه الحوادث الموثقة في وقت سابق من نوفمبر. ولم تؤكد المصادر التي جرت مراجعتها وقوع حادث إضافي يخص بورين تحديدًا خلال الفترة من 12 إلى 18 نوفمبر.\n\nوتبقى المخاوف العاجلة ضمان إمدادات المياه والكهرباء وسلامة السكان وحماية المنازل وسبل العيش الزراعية.",
                "sources": [
                    {
                        "labelEn": "UN OCHA — November 13, 2026",
                        "labelAr": "أوتشا — 13 نوفمبر 2026",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-13-november-2026"
                    },
                    {
                        "labelEn": "WAFA — November 6, 2026",
                        "labelAr": "وفا — 6 نوفمبر 2026",
                        "url": "https://english.wafa.ps/Pages/Details/176687"
                    }
                ]
            },
            {
            "date": "2026-11-11",
            "dateLabelEn": "November 11, 2026",
            "dateLabelAr": "١١ نوفمبر ٢٠٢٦",
            "textEn": "On November 1, WAFA reported that Israeli forces raided Burin, south of Nablus, searched several homes, and detained four Palestinian residents. On November 6, reporting described Israeli settlers cutting electricity poles supplying the Soufan family home near the Yitzhar settlement. The property houses three families, and local sources described repeated attacks on its electricity supply.",
            "textAr": "في 1 نوفمبر، أفادت وكالة وفا بأن القوات الإسرائيلية اقتحمت قرية بورين جنوب نابلس، وفتشت عدة منازل واعتقلت أربعة من السكان الفلسطينيين. وفي 6 نوفمبر، أفادت تقارير بأن مستوطنين إسرائيليين قطعوا أعمدة الكهرباء التي تغذي منزل عائلة صوفان بالقرب من مستوطنة يتسهار. ويضم المنزل ثلاث عائلات، ووصفت مصادر محلية اعتداءات متكررة على شبكة الكهرباء الخاصة به.",
            "sources": [
                {
                    "labelEn": "WAFA — Burin raid, November 1, 2026",
                    "labelAr": "وفا — اقتحام بورين، 1 نوفمبر 2026",
                    "url": "https://english.wafa.ps/Pages/Details/176476"
                },
                {
                    "labelEn": "Al Shorouk — Burin electricity supply attack, November 6, 2026",
                    "labelAr": "الشروق — الاعتداء على إمدادات الكهرباء في بورين، 6 نوفمبر 2026",
                    "url": "https://alshorouk.ps/en/post?id=13062&slug=settlers-burn-tents-in-duma-and-cut-electricity-to-a-home-in-burin"
                }
            ]
            },
            {
                "date": "2026-11-01",
                "dateLabelEn": "November 1, 2026",
                "dateLabelAr": "١ نوفمبر ٢٠٢٦",
                "textEn": "Between October 20 and 26, three Palestinians were injured when Israeli settlers attacked families harvesting olives in Burin, south of Nablus. UN OCHA documented the attack in Area B as part of a wider pattern of violence and obstruction affecting Palestinian farmers during the 2026 olive harvest.",
                "textAr": "بين 20 و26 أكتوبر، أُصيب ثلاثة فلسطينيين عندما هاجم مستوطنون إسرائيليون عائلات كانت تقطف الزيتون في قرية بورين جنوب نابلس. ووثّق مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية الاعتداء في المنطقة المصنفة (ب)، ضمن نمط أوسع من العنف والعرقلة التي يتعرض لها المزارعون الفلسطينيون خلال موسم قطف الزيتون لعام 2026.",
                "sources": [
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report, October 29, 2026",
                        "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026"
                    }
                ]
            }
        ]
    },
    {
        "id": "madama",
        "nameEn": "Madama",
        "nameAr": "مادما",
        "governorateId": "nablus",
        "governorateEn": "Nablus",
        "governorateAr": "نابلس",
        "descriptionEn": "Community overview: Madama, Nablus. Community-specific reporting is being researched.",
        "descriptionAr": "نبذة عن المجتمع: مادما، نابلس. يجري البحث عن تغطية خاصة بهذا المجتمع.",
        "sourceUrl": "https://www.ochaopt.org/content/humanitarian-situation-update-295-west-bank",
        "sourcePublicationDate": "2025-06-05",
        "lastVerifiedDate": "2026-11-01",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "nablus",
        "backgroundEn": "Madama is a Palestinian village south of Nablus city. ARIJ’s 2014 profile places Burin to its east, Asira al-Qibliya to its west and south, and Tell and Iraq Burin to its north.",
        "backgroundAr": "مادما قرية فلسطينية جنوب مدينة نابلس. ويضع ملف أريج لعام 2014 بورين شرقها، وعصيرة القبلية غربها وجنوبها، وتل وعراق بورين شمالها.",
        "concernsEn": "OCHA reported a 24-hour curfew in Madama on 27 May 2025, with six families displaced from a building taken over by Israeli forces.",
        "concernsAr": "أفادت أوتشا بفرض حظر تجوّل لمدة 24 ساعة في مادما في 27 مايو 2025، ونزوح ست أسر من مبنى سيطرت عليه القوات الإسرائيلية.",
        "sources": [
            {
                "labelEn": "UN OCHA — West Bank Update #295, 5 June 2025",
                "labelAr": "أوتشا — تحديث الضفة الغربية رقم 295، 5 يونيو 2025",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-update-295-west-bank",
                "reportDate": "2025-06-05",
                "publicationDate": "2025-06-05",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "concerns"
                ],
                "supportEn": "Madama curfew and temporary displacement",
                "supportAr": "حظر التجوّل والنزوح المؤقت في مادما"
            },
            {
                "labelEn": "ARIJ — Madama Village Profile (2014; archived copy)",
                "labelAr": "أريج — ملف قرية مادما (2014؛ نسخة مؤرشفة)",
                "url": "https://www.palestineremembered.com/images/V2/Books/Arij/Nablus/Madama/en/Madama-vp-en.pdf",
                "reportDate": null,
                "publicationDate": null,
                "reviewedOn": "2026-11-01",
                "supports": [
                    "background"
                ],
                "supportEn": "Location and geographic context",
                "supportAr": "الموقع والسياق الجغرافي",
                "publicationPeriod": "2014"
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "The community of Madama is mourning the death of Palestinian grandfather Hikmat al-Qutt, who was fatally shot by Israeli forces during a military raid on November 28.\n\nWAFA reported that another Palestinian was injured during the operation.\n\nOn December 4, the United Nations Human Rights Office published findings concerning the killing, identifying Hikmat Qot as 62 years old.\n\nAccording to testimony collected from his family, soldiers assaulted him inside his residence while relatives, including three young grandchildren, were present. Forensic findings indicated that the fatal gunshot was fired at point-blank range.\n\nIsraeli military authorities alleged that he attempted to seize a soldier's weapon during a confrontation. The military also reported that an Israeli officer was accidentally wounded by another soldier.\n\nUN Human Rights raised serious concerns that the killing may constitute an extrajudicial execution and called for an independent, transparent investigation.\n\nMilitary arrests continued in the surrounding area.\n\nOn December 9, WAFA reported the detention of Thabet Nayef Muslim following a raid on his residence in Khirbet al-Marajem, located on Madama's lands south of Nablus.\n\nHe was among seven Palestinians reportedly arrested across Nablus governorate during that operation. His subsequent detention status remains unconfirmed.\n\nFurther regional reporting on December 10 documented two arrests in Nablus city as part of wider military operations across Nablus, Jenin and Tubas governorates. These arrests were not reported as occurring in Madama.\n\nThe protection of Palestinian families within their homes, civilian safety, due process and accountability for the use of lethal force remain urgent concerns for the community.",
            "textAr": "يعيش أهالي مادما حالة من الحداد على مقتل الجد الفلسطيني حكمت القط، الذي قُتل برصاص القوات الإسرائيلية خلال اقتحام عسكري في ٢٨ نوفمبر.\n\nوأفادت وكالة «وفا» بإصابة فلسطيني آخر خلال العملية.\n\nوفي ٤ ديسمبر، نشر مكتب الأمم المتحدة لحقوق الإنسان نتائج بشأن مقتله، وذكر أن حكمت القط كان يبلغ من العمر ٦٢ عامًا.\n\nوبحسب شهادات أدلى بها أفراد عائلته، اعتدى عليه جنود داخل منزله بحضور أقارب له، بينهم ثلاثة من أحفاده الصغار. وأشارت نتائج الطب الشرعي إلى أن الطلقة القاتلة أُطلقت من مسافة ملاصقة.\n\nوادّعت السلطات العسكرية الإسرائيلية أنه حاول انتزاع سلاح أحد الجنود خلال مواجهة. كما أفاد الجيش بإصابة ضابط إسرائيلي برصاص جندي آخر عن طريق الخطأ.\n\nوأعرب مكتب الأمم المتحدة لحقوق الإنسان عن مخاوف جدّية من أن يكون القتل إعدامًا خارج نطاق القضاء، ودعا إلى إجراء تحقيق مستقل وشفاف.\n\nوتواصلت الاعتقالات العسكرية في المناطق المحيطة.\n\nوفي ٩ ديسمبر، أفادت وكالة «وفا» باحتجاز ثابت نايف مسلم بعد مداهمة منزله في خربة المراجم الواقعة على أراضي مادما جنوب نابلس.\n\nوكان من بين سبعة فلسطينيين أفادت التقارير باعتقالهم في أنحاء محافظة نابلس خلال تلك العملية. ولا يزال وضعه بعد الاحتجاز غير مؤكّد.\n\nووثّقت تقارير إقليمية إضافية في ١٠ ديسمبر اعتقال شخصين في مدينة نابلس ضمن عمليات عسكرية أوسع شملت محافظات نابلس وجنين وطوباس. ولم تذكر التقارير أن هذين الاعتقالين وقعا في مادما.\n\nوتظل حماية العائلات الفلسطينية داخل منازلها وسلامة المدنيين وضمان الإجراءات القانونية الواجبة والمساءلة عن استخدام القوة المميتة من الشواغل الملحّة للأهالي.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "WAFA — November 28, 2026: Fatal shooting and injury during a military raid in Madama",
                    "labelAr": "وفا — ٢٨ نوفمبر ٢٠٢٦: مقتل فلسطيني وإصابة آخر بالرصاص خلال اقتحام عسكري في مادما",
                    "url": "https://english.wafa.ps/Pages/Details/177376"
                },
                {
                    "labelEn": "Times of Israel — November 28, 2026: Israeli military account of the fatal incident",
                    "labelAr": "تايمز أوف إسرائيل — ٢٨ نوفمبر ٢٠٢٦: رواية الجيش الإسرائيلي عن حادثة القتل",
                    "url": "https://www.timesofisrael.com/liveblog_entry/palestinian-man-killed-idf-officer-moderately-hurt-in-west-bank-altercation/"
                },
                {
                    "labelEn": "UN OCHA — December 3, 2026: Humanitarian situation report on the killing and differing accounts",
                    "labelAr": "أوتشا — ٣ ديسمبر ٢٠٢٦: تقرير الوضع الإنساني بشأن القتل وتباين الروايات",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-3-december-2026"
                },
                {
                    "labelEn": "UN Human Rights — December 4, 2026: Findings concerning the killing of Hikmat Qot",
                    "labelAr": "مكتب الأمم المتحدة لحقوق الإنسان — ٤ ديسمبر ٢٠٢٦: نتائج بشأن مقتل حكمت القط",
                    "url": "https://palestine.un.org/en/327082-israeli-forces-kill-palestinian-grandfather-his-home-madama-occupied-west-bank"
                },
                {
                    "labelEn": "WAFA — December 9, 2026: Arrests across Nablus governorate, including Khirbet al-Marajem",
                    "labelAr": "وفا — ٩ ديسمبر ٢٠٢٦: اعتقالات في أنحاء محافظة نابلس، بينها خربة المراجم",
                    "url": "https://english.wafa.ps/Pages/Details/177696"
                },
                {
                    "labelEn": "SABA — December 9, 2026: Additional regional arrest coverage, citing WAFA and Sanad (supplied link, unverified)",
                    "labelAr": "سبأ — ٩ ديسمبر ٢٠٢٦: تغطية إضافية للاعتقالات في المنطقة نقلًا عن وفا وسند (رابط مرفق لم يتسنّ التحقق منه)",
                    "url": "https://www.saba.ye/en/news3854597.htm"
                },
                {
                    "labelEn": "Vozia — December 10, 2026: Preliminary comparison of regional arrest reporting",
                    "labelAr": "فوزيا — ١٠ ديسمبر ٢٠٢٦: مقارنة أولية بين تقارير الاعتقالات في المنطقة",
                    "url": "https://vozia.africa/story/west-bank-raids-14-palestinians-arrested-jenin-tubas-nablus-wafa-reports/"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.22125%2C32.17557%2C35.24125%2C32.19557&layer=mapnik&marker=32.18557%2C35.23125",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=32.18557&mlon=35.23125#map=15/32.18557/35.23125",
            "captionEn": "Approximate Madama village location, not an exact residential address.",
            "captionAr": "الموقع التقريبي لقرية مادما، وليس عنوانًا سكنيًا دقيقًا.",
            "titleEn": "Approximate Madama village location",
            "titleAr": "الموقع التقريبي لقرية مادما",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 32.18557,
            "longitude": 35.23125,
            "geographicReferenceUrl": "https://mapcarta.com/N432068943"
        },
        "previousReports": [
            {
                "date": "2026-11-26",
                "dateLabelEn": "November 26, 2026",
                "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "On November 25, Israeli settlers installed additional residential structures at an existing settlement outpost on Madama's land, according to Al Shorouk and Shehab News Agency.\n\nAl Shorouk identified established outposts in Shakara, northeast of the village, and Ras al-Amara, northwest of it. Earlier construction work in January 2026 improved the road connecting these locations, while additional tents appeared northwest of Madama in April.\n\nThe village encompasses approximately 3,361 dunums, with agriculture and livestock raising forming important sources of household income. According to Land Research Centre figures cited by Al Shorouk, 118 dunums of Madama's land were seized for the establishment of the neighboring Yitzhar settlement.\n\nAgricultural access has also deteriorated. On October 29, UN OCHA documented reports of settlers forcing Madama farmers from their fields and taking harvested olives and agricultural equipment.\n\nFurther outpost expansion raises concerns about agricultural land fragmentation, access to natural resources, household incomes and residents' ability to maintain their livelihoods.",
                "textAr": "في 25 نوفمبر، أضاف مستوطنون إسرائيليون مباني سكنية جديدة إلى بؤرة استيطانية قائمة على أراضي قرية مادما، وفقاً لما أوردته صحيفة الشروق ووكالة شهاب للأنباء.\n\nوحددت الشروق بؤراً استيطانية قائمة في منطقة الشكارة شمال شرق القرية ومنطقة رأس العمارة شمال غربها. وكانت أعمال سابقة في يناير 2026 قد هدفت إلى تطوير الطريق الذي يربط بين هاتين المنطقتين، فيما نُصبت خيام إضافية شمال غرب مادما في أبريل.\n\nوتبلغ مساحة أراضي القرية نحو 3361 دونماً، وتشكل الزراعة وتربية المواشي مصادر مهمة لدخل العائلات. ووفقاً لبيانات مركز أبحاث الأراضي التي نقلتها الشروق، تمت مصادرة 118 دونماً من أراضي مادما لإقامة مستوطنة يتسهار المجاورة.\n\nكما تدهورت إمكانية الوصول إلى الأراضي الزراعية. ففي 29 أكتوبر، وثّق مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية تقارير عن إجبار مستوطنين مزارعي مادما على مغادرة أراضيهم والاستيلاء على الزيتون الذي تم قطفه ومعدات زراعية.\n\nويثير استمرار توسع البؤر الاستيطانية مخاوف بشأن تجزئة الأراضي الزراعية، والوصول إلى الموارد الطبيعية، ودخل العائلات، وقدرة السكان على الحفاظ على سبل عيشهم.",
                "emphasizeFinalParagraph": true,
                "sources": [
                    {
                        "labelEn": "Al Shorouk — Madama Stands Against Settlement Expansion — November 25–26, 2026",
                        "labelAr": "الشروق — مادما تواجه التوسع الاستيطاني — ٢٥–٢٦ نوفمبر ٢٠٢٦",
                        "url": "https://alshorouk.ps/en/post?id=14266&slug=madama-stands-against-settlement-expansion"
                    },
                    {
                        "labelEn": "Shehab News Agency — Settlement Outpost Expansion in Madama — November 25, 2026",
                        "labelAr": "وكالة شهاب للأنباء — توسعة بؤرة استيطانية على أراضي مادما — ٢٥ نوفمبر ٢٠٢٦",
                        "url": "https://shehabnews.net/en/post?id=170534&slug=israeli-settlers-expand-settlement-outpost-and-lay-siege-to-home-south-of-nablus"
                    },
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report: Olive Harvest and Agricultural Access — October 29, 2026",
                        "labelAr": "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — تقرير الحالة الإنسانية: موسم الزيتون والوصول إلى الأراضي الزراعية — ٢٩ أكتوبر ٢٠٢٦",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026"
                    }
                ]
            },
            {
                "date": "2026-11-19",
                "dateLabelEn": "November 19, 2026",
                "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "Madama, south of Nablus, has faced severe restrictions on movement following the closure of its main access roads by Israeli forces in October.\n\nVillage council head Rami Nassar told WAFA that the northern entrance, the road toward Burin, and the western route toward Asira al-Qibliya were blocked. Residents reported difficulty reaching workplaces, schools, medical care, and agricultural land.\n\nOn October 20, WAFA described a medical emergency in which residents had to carry a man suffering a heart attack on foot through mountainous terrain because an ambulance could not reach the village. Nassar also warned of shortages of medicine and essential supplies affecting a population of more than 2,500.\n\nAl Jazeera subsequently documented how the restrictions disrupted schooling, healthcare, and the olive harvest.\n\nNo new Madama-specific incident from November 12–18 was confirmed in the sources reviewed.\n\nThe immediate concerns remain emergency medical access, freedom of movement, and residents' ability to sustain their livelihoods.",
                "textAr": "واجهت قرية مادما جنوب نابلس قيودًا شديدة على الحركة عقب إغلاق القوات الإسرائيلية طرق الوصول الرئيسية إليها في أكتوبر.\n\nوأبلغ رئيس مجلس القرية رامي نصار وكالة وفا بإغلاق المدخل الشمالي والطريق المؤدي إلى بورين والطريق الغربي باتجاه عصيرة القبلية. وأفاد السكان بصعوبات في الوصول إلى أماكن العمل والمدارس والرعاية الطبية والأراضي الزراعية.\n\nوفي 20 أكتوبر، وثقت وفا حالة طبية طارئة اضطر خلالها السكان إلى حمل رجل أصيب بنوبة قلبية سيرًا عبر منطقة جبلية، بسبب تعذر وصول سيارة الإسعاف إلى القرية. وحذر نصار أيضًا من نقص الأدوية والإمدادات الأساسية، في قرية يزيد عدد سكانها على 2,500 شخص.\n\nووثقت الجزيرة لاحقًا تأثير القيود على التعليم والرعاية الصحية وقطاف الزيتون.\n\nولم تؤكد المصادر التي جرت مراجعتها وقوع حادث جديد يخص مادما تحديدًا خلال الفترة من 12 إلى 18 نوفمبر.\n\nوتبقى المخاوف العاجلة ضمان وصول خدمات الإسعاف والرعاية الطبية، وحرية الحركة، وقدرة السكان على الحفاظ على سبل عيشهم.",
                "sources": [
                    {
                        "labelEn": "WAFA — October 18, 2026 (earlier reporting)",
                        "labelAr": "وفا — 18 أكتوبر 2026 (تغطية سابقة)",
                        "url": "https://english.wafa.ps/Pages/Details/176003"
                    },
                    {
                        "labelEn": "WAFA — October 20, 2026 (earlier reporting)",
                        "labelAr": "وفا — 20 أكتوبر 2026 (تغطية سابقة)",
                        "url": "https://english.wafa.ps/Pages/Details/176097"
                    },
                    {
                        "labelEn": "Al Jazeera — October 23, 2026 (earlier reporting)",
                        "labelAr": "الجزيرة — 23 أكتوبر 2026 (تغطية سابقة)",
                        "url": "https://www.aljazeera.com/news/2026/10/23/israeli-roadblocks-disrupt-schools-and-medical-care-in-west-bank-village"
                    }
                ]
            },
            {
            "date": "2026-11-11",
            "dateLabelEn": "November 11, 2026",
            "dateLabelAr": "١١ نوفمبر ٢٠٢٦",
            "textEn": "The most recent community-specific reporting verified for Madama concerns restrictions imposed during October. WAFA reported that Israeli forces closed the village's entrances, severely restricting residents' movement and access to medical care and essential supplies. An October 21 Al Jazeera investigation also documented the village's isolation and difficulties accessing neighboring communities. No separate new attack specifically inside Madama has been verified for November 1–11 in the sources reviewed.",
            "textAr": "تتعلق أحدث التقارير التي أمكن التحقق منها بشأن قرية مادما بالقيود المفروضة خلال شهر أكتوبر. وأفادت وكالة وفا بأن القوات الإسرائيلية أغلقت مداخل القرية، مما فرض قيودًا شديدة على حركة السكان ووصولهم إلى الرعاية الطبية والإمدادات الأساسية. كما وثق تحقيق نشرته الجزيرة في 21 أكتوبر عزلة القرية والصعوبات التي يواجهها السكان في الوصول إلى التجمعات المجاورة. ولم يتم التحقق من وقوع اعتداء جديد منفصل داخل مادما خلال الفترة من 1 إلى 11 نوفمبر في المصادر التي تمت مراجعتها.",
            "sources": [
                {
                    "labelEn": "WAFA — Madama closures, published October 20, 2026 (events of October 19)",
                    "labelAr": "وفا — إغلاق مداخل مادما، نُشر في 20 أكتوبر 2026 (أحداث 19 أكتوبر)",
                    "url": "https://english.wafa.ps/Pages/Details/176097"
                },
                {
                    "labelEn": "Al Jazeera — Madama isolation investigation, October 21, 2026",
                    "labelAr": "الجزيرة — تحقيق حول عزلة مادما، 21 أكتوبر 2026",
                    "url": "https://www.aljazeera.com/features/2026/10/21/from-one-house-to-whole-villages-settlers-have-palestinians-surrounded"
                }
            ]
            },
            {
                "date": "2026-11-01",
                "dateLabelEn": "November 1, 2026",
                "dateLabelAr": "١ نوفمبر ٢٠٢٦",
                "textEn": "According to UN OCHA’s report covering October 20–26, Israeli settlers reportedly forced farmers in Madama, Nablus governorate, to leave their land in Area B and stole harvested olives and agricultural equipment.",
                "textAr": "بحسب تقرير مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية الذي يغطي الفترة من 20 إلى 26 أكتوبر، ورد أن مستوطنين إسرائيليين أجبروا مزارعين في مادما بمحافظة نابلس على مغادرة أراضيهم في المنطقة المصنفة (ب)، وسرقوا زيتونًا مقطوفًا ومعدات زراعية.",
                "sources": [
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report, October 29, 2026",
                        "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026"
                    }
                ]
            }
        ]
    },
    {
        "id": "beita",
        "nameEn": "Beita",
        "nameAr": "بيتا",
        "governorateId": "nablus",
        "governorateEn": "Nablus",
        "governorateAr": "نابلس",
        "descriptionEn": "Beita is a Palestinian agricultural town located south of Nablus in the occupied West Bank.",
        "descriptionAr": "بيتا بلدة زراعية فلسطينية تقع جنوب نابلس في الضفة الغربية المحتلة.",
        "sourceUrl": "https://www.btselem.org/firearms/20220228_nine_months_of_protesting_seven_killed_and_dozens_injured_in_the_town_of_beita",
        "sourcePublicationDate": "2022-02-28",
        "lastVerifiedDate": "2026-12-10",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "nablus",
        "backgroundEn": "Beita is a Palestinian agricultural town located south of Nablus in the occupied West Bank. Olive cultivation and agricultural land form an important part of the community's economic and cultural heritage. The surrounding hills, particularly Jabal Sabih, have become the focus of longstanding disputes concerning Palestinian land ownership, settlement expansion and agricultural access. In May 2021, Israeli settlers established the Evyatar outpost on Jabal Sabih, on land associated with Beita and the neighboring Palestinian communities of Yatma and Qabalan. The establishment of the outpost prompted sustained demonstrations by Palestinian residents. Israeli human rights organization B'Tselem and Israeli settlement-monitoring organization Peace Now have documented the establishment of the outpost, subsequent demonstrations and restrictions affecting Palestinian landowners. In July 2024, the Land Research Center reported that Israeli authorities had declared approximately 90 dunums surrounding the outpost as state land. Beita's agricultural traditions, community solidarity and efforts to maintain access to ancestral land remain important elements of its identity. Community concerns include settlement expansion around Jabal Sabih, access to privately owned agricultural land, protection of olive groves and agricultural infrastructure, reported settler attacks against residents and homes, civilian safety during military incursions, freedom of assembly and peaceful protest, arrests, detention and access to due process, and freedom of movement and access to essential services.",
        "backgroundAr": "بيتا بلدة زراعية فلسطينية تقع جنوب نابلس في الضفة الغربية المحتلة. وتشكّل زراعة الزيتون والأراضي الزراعية جزءًا مهمًا من تراث البلدة الاقتصادي والثقافي. وأصبحت التلال المحيطة بها، ولا سيما جبل صبيح، محور نزاعات مستمرة منذ سنوات حول ملكية الفلسطينيين للأراضي والتوسع الاستيطاني والوصول إلى الأراضي الزراعية. وفي مايو 2021، أقام مستوطنون إسرائيليون بؤرة أفيتار الاستيطانية على جبل صبيح، على أراضٍ مرتبطة ببيتا والبلدتين الفلسطينيتين المجاورتين يتما وقبلان. وأدّى إنشاء البؤرة إلى تظاهرات متواصلة من جانب السكان الفلسطينيين. ووثّقت منظمة بتسيلم الحقوقية الإسرائيلية ومنظمة السلام الآن الإسرائيلية المعنية برصد الاستيطان إقامة البؤرة والتظاهرات التي أعقبتها والقيود التي طالت أصحاب الأراضي الفلسطينيين. وفي يوليو 2024، أفاد مركز أبحاث الأراضي بأن السلطات الإسرائيلية أعلنت نحو 90 دونمًا حول البؤرة «أراضي دولة». ولا تزال التقاليد الزراعية والتضامن المجتمعي والجهود الرامية إلى الحفاظ على الوصول إلى الأراضي الموروثة من الأجداد عناصر مهمة في هوية بيتا. تشمل شواغل السكان التوسع الاستيطاني حول جبل صبيح، والوصول إلى الأراضي الزراعية المملوكة ملكية خاصة، وحماية بساتين الزيتون والبنية التحتية الزراعية، والاعتداءات المنسوبة إلى مستوطنين على السكان والمنازل، وسلامة المدنيين أثناء الاقتحامات العسكرية، وحرية التجمع والاحتجاج السلمي، والاعتقالات والاحتجاز والحق في ضمانات الإجراءات القانونية الواجبة، وحرية التنقّل والوصول إلى الخدمات الأساسية.",
        "concernsEn": "Community concerns include settlement expansion around Jabal Sabih, access to privately owned agricultural land, protection of olive groves and agricultural infrastructure, reported settler attacks against residents and homes, civilian safety during military incursions, freedom of assembly and peaceful protest, arrests, detention and access to due process, and freedom of movement and access to essential services.",
        "concernsAr": "تشمل شواغل السكان التوسع الاستيطاني حول جبل صبيح، والوصول إلى الأراضي الزراعية المملوكة ملكية خاصة، وحماية بساتين الزيتون والبنية التحتية الزراعية، والاعتداءات المنسوبة إلى مستوطنين على السكان والمنازل، وسلامة المدنيين أثناء الاقتحامات العسكرية، وحرية التجمع والاحتجاج السلمي، والاعتقالات والاحتجاز والحق في ضمانات الإجراءات القانونية الواجبة، وحرية التنقّل والوصول إلى الخدمات الأساسية.",
        "sources": [
            {
                "labelEn": "B’Tselem — Nine months of protesting a new outpost",
                "labelAr": "بتسيلم — تسعة أشهر من الاحتجاج على إقامة بؤرة استيطانية جديدة",
                "url": "https://www.btselem.org/firearms/20220228_nine_months_of_protesting_seven_killed_and_dozens_injured_in_the_town_of_beita",
                "publicationDate": "2022-02-28",
                "reviewedOn": "2026-12-10",
                "supports": [
                    "background"
                ],
                "supportEn": "Demonstrations, agricultural access and military responses",
                "supportAr": "التظاهرات والوصول إلى الأراضي الزراعية والرد العسكري"
            },
            {
                "labelEn": "Peace Now — The new outpost of Evyatar",
                "labelAr": "السلام الآن — بؤرة أفيتار الاستيطانية الجديدة",
                "url": "https://peacenow.org.il/en/evyatar-outpost-status-and-implications",
                "publicationDate": "2021-06-22",
                "reviewedOn": "2026-12-10",
                "supports": [
                    "background"
                ],
                "supportEn": "Outpost establishment and geographic context",
                "supportAr": "إقامة البؤرة الاستيطانية وسياقها الجغرافي"
            },
            {
                "labelEn": "Land Research Center — Jabal Sabih state-land declaration",
                "labelAr": "مركز أبحاث الأراضي — إعلان أراضٍ في جبل صبيح أراضي دولة",
                "url": "https://www.lrcj.org/en/article/4557/israeli-occupation-declares-%22jabal-sabih%22-area-as-%22state-land%22-in-beita-town-nablus-governorate",
                "publicationDate": "2024-07-09",
                "reviewedOn": "2026-12-10",
                "supports": [
                    "background"
                ],
                "supportEn": "July 2024 state-land declaration",
                "supportAr": "إعلان أراضي دولة في يوليو ٢٠٢٤"
            },
            {
                "labelEn": "International Solidarity Movement — Resisting Colonization in Beita",
                "labelAr": "حركة التضامن الدولية — مقاومة الاستيطان في بيتا",
                "url": "https://palsolidarity.org/2024/07/resisting-colonization-in-beita/",
                "publicationDate": "2024-07-24",
                "reviewedOn": "2026-12-10",
                "supports": [
                    "background"
                ],
                "supportEn": "Historical reporting on renewed demonstrations",
                "supportAr": "تغطية تاريخية لتجدّد التظاهرات"
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Military incursions and reported settler attacks against residential property have affected Beita during the current reporting period.\n\nThe December 10 daily monitoring report published by the PLO Negotiations Affairs Department documented Israeli forces entering Beita and conducting patrols during its reporting cycle.\n\nThe entry did not identify any arrests or injuries resulting from this particular incursion.\n\nOn November 29, WAFA reported that Israeli settlers entered the Jabal Quzza area of Beita and threw stones at Palestinian residences.\n\nAccording to local sources cited by WAFA, no injuries were reported.\n\nIn a separate incident elsewhere in Nablus governorate, settlers reportedly placed sharp objects along a road connecting the al-Masaken area and Asira al-Shamaliya, damaging Palestinian vehicles.\n\nThis road incident did not occur within Beita.\n\nEarlier November records maintained by the Palestinian settlement-monitoring organization Marsaad documented additional incidents of reported settler harassment, property damage and fires in the Beita area.\n\nThese incidents occurred before the current reporting period.\n\nThe December 10 monitoring report also documented six arrests in other communities across Nablus governorate. None of those arrests was specifically attributed to Beita.\n\nProtection of civilian residences, agricultural livelihoods, access to land and the safety of residents remain significant humanitarian concerns.",
            "textAr": "شهدت بيتا خلال فترة التقرير اقتحامات عسكرية واعتداءات أُفيد بأن مستوطنين شنّوها على ممتلكات سكنية.\n\nووثّق تقرير الرصد اليومي الصادر عن دائرة شؤون المفاوضات في 10 ديسمبر دخول القوات الإسرائيلية إلى بيتا وتسيير دوريات فيها خلال الفترة التي يغطيها التقرير.\n\nولم يذكر التقرير وقوع اعتقالات أو إصابات نتيجة هذا الاقتحام تحديدًا.\n\nوفي 29 نوفمبر، أفادت وكالة وفا بأن مستوطنين إسرائيليين دخلوا منطقة جبل قوزا في بيتا ورشقوا منازل فلسطينية بالحجارة.\n\nوبحسب مصادر محلية نقلت عنها وفا، لم يُبلّغ عن وقوع إصابات.\n\nوفي حادثة منفصلة في مكان آخر من محافظة نابلس، أُفيد بأن مستوطنين وضعوا أجسامًا حادّة على الطريق الواصل بين منطقة المساكن وعصيرة الشمالية، مما ألحق أضرارًا بمركبات فلسطينية.\n\nووقعت حادثة الطريق هذه خارج بيتا.\n\nووثّقت سجلات سابقة لشهر نوفمبر لدى مرصد الاستيطان الفلسطيني حوادث أخرى في منطقة بيتا شملت مضايقات منسوبة إلى مستوطنين وأضرارًا بالممتلكات وحرائق.\n\nووقعت هذه الحوادث قبل فترة التقرير الحالية.\n\nووثّق تقرير الرصد الصادر في 10 ديسمبر أيضًا ست حالات اعتقال في تجمعات أخرى بمحافظة نابلس. ولم ينسب التقرير أيًا من هذه الحالات إلى بيتا تحديدًا.\n\nوتظلّ حماية مساكن المدنيين وسبل العيش الزراعية والوصول إلى الأراضي وسلامة السكان من الشواغل الإنسانية المهمة.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "PLO Negotiations Affairs Department — December 10, 2026 — Beita patrol and regional arrests",
                    "labelAr": "دائرة شؤون المفاوضات — ١٠ ديسمبر ٢٠٢٦ — دورية في بيتا واعتقالات في المحافظة",
                    "url": "https://www.nad.ps/ar/violations-reports/التقارير-اليومية/التقارير-اليومية-كانون-الإول-10-2026"
                },
                {
                    "labelEn": "WAFA — November 29, 2026 — Reported attacks on homes in Jabal Quzza",
                    "labelAr": "وفا — ٢٩ نوفمبر ٢٠٢٦ — اعتداءات مُبلّغ عنها على منازل في جبل قوزا",
                    "url": "https://english.wafa.ps/Pages/Details/177378"
                },
                {
                    "labelEn": "Marsaad — Beita Community Monitoring Database",
                    "labelAr": "مرصد الاستيطان — قاعدة بيانات الرصد الخاصة ببلدة بيتا",
                    "url": "https://marsaad.org/village/byta"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.267%2C32.127%2C35.307%2C32.157&layer=mapnik&marker=32.142%2C35.287",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=32.142&mlon=35.287#map=15/32.142/35.287",
            "captionEn": "Approximate town-center reference point for Beita.",
            "captionAr": "نقطة مرجعية تقريبية لوسط بلدة بيتا.",
            "titleEn": "Approximate Beita town center",
            "titleAr": "الموقع التقريبي لوسط بلدة بيتا",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 32.142,
            "longitude": 35.287,
            "geographicReferenceUrl": "https://mapcarta.com/N332792443"
        },
        "previousReports": []
    },
    {
        "id": "yabrud",
        "nameEn": "Yabrud",
        "nameAr": "يبرود",
        "governorateId": "ramallah",
        "governorateEn": "Ramallah",
        "governorateAr": "رام الله",
        "descriptionEn": "Community overview: Yabrud, Ramallah. Community-specific reporting is being researched.",
        "descriptionAr": "نبذة عن المجتمع: يبرود، رام الله. يجري البحث عن تغطية خاصة بهذا المجتمع.",
        "sourceUrl": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026",
        "sourcePublicationDate": "2026-10-31",
        "lastVerifiedDate": "2026-11-01",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "ramallah",
        "backgroundEn": "Yabrud is a Palestinian village northeast of Ramallah city, distinct from nearby Ein Yabrud. ARIJ’s 2012 profile places Silwad to its north and east and Ein Siniya to its west.",
        "backgroundAr": "يبرود قرية فلسطينية شمال شرق مدينة رام الله، وهي مختلفة عن قرية عين يبرود المجاورة. ويحدّد ملف أريج لعام 2012 سلواد شمالها وشرقها، وعين سينيا غربها.",
        "concernsEn": "OCHA reported settlers damaging Yabrud’s water network on 22 October 2026; supply was restored two days later.",
        "concernsAr": "أفادت أوتشا بإتلاف مستوطنين شبكة مياه يبرود في 22 أكتوبر 2026؛ وأُعيد الإمداد بعد يومين.",
        "sources": [
            {
                "labelEn": "UN OCHA — Humanitarian Situation Report, 29 October 2026",
                "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026",
                "reportDate": "2026-10-29",
                "publicationDate": "2026-10-31",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "concerns"
                ],
                "supportEn": "Water access",
                "supportAr": "الوصول إلى المياه"
            },
            {
                "labelEn": "ARIJ — Yabrud Village Profile (2012; archived copy)",
                "labelAr": "أريج — ملف قرية يبرود (2012؛ نسخة مؤرشفة)",
                "url": "https://www.palestineremembered.com/images/V2/Books/Arij/Ramallah/Yabrud/en/Yabrud-vp-en.pdf",
                "reportDate": null,
                "publicationDate": null,
                "reviewedOn": "2026-11-01",
                "supports": [
                    "background"
                ],
                "supportEn": "Location and geographic context",
                "supportAr": "الموقع والسياق الجغرافي",
                "publicationPeriod": "2012"
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "On December 7, Israeli forces entered Yabrud, east of Ramallah, and detained a young Palestinian man at a temporary military checkpoint established near the village, according to local sources cited by WAFA.\n\nThe man's identity and subsequent detention status have not been established.\n\nOn the same day, Israeli forces restricted incoming traffic at the nearby Ein Sinya gate and established an additional checkpoint affecting outbound traffic. Palestine Media Agency reported significant traffic disruption.\n\nMilitary operations intensified across the surrounding governorate on December 9.\n\nAccording to reporting compiled by Qayd, WAFA documented 20 arrests across Ramallah and Al-Bireh governorate, including former prisoners, political figures and community representatives.\n\nAmong those detained were former Palestinian lawmaker Khalida Jarrar and 82-year-old retired lawyer Bashir al-Khairi.\n\nThe Palestinian Prisoners' Club subsequently reported at least 50 arrests across Ramallah and Al-Bireh, Nablus, Jenin and Hebron governorates.\n\nThese regional figures must not be interpreted as arrests occurring exclusively within Yabrud.\n\nXinhua reported on December 10 that Israeli military authorities had not issued a specific response to the latest arrest campaign at the time of publication.\n\nThe December 7 arrest in Yabrud, nearby movement restrictions and subsequent regional military operations highlight continuing concerns regarding civilian safety, freedom of movement and access to due process.",
            "textAr": "في ٧ ديسمبر، دخلت القوات الإسرائيلية قرية يبرود شرق رام الله واحتجزت شابًا فلسطينيًا عند حاجز عسكري مؤقت أقامته قرب القرية، بحسب مصادر محلية نقلت عنها وكالة «وفا».\n\nولم تتأكد هوية الشاب أو وضعه بعد الاحتجاز.\n\nوفي اليوم نفسه، قيّدت القوات الإسرائيلية حركة السير الداخلة عبر بوابة عين سينيا القريبة، وأقامت حاجزًا إضافيًا أثّر في حركة السير الخارجة. وأفادت وكالة فلسطين للإعلام باضطراب كبير في حركة المرور.\n\nوتصاعدت العمليات العسكرية في أنحاء المحافظة المحيطة في ٩ ديسمبر.\n\nوبحسب التغطية التي جمعها «قيد»، وثّقت وكالة «وفا» ٢٠ اعتقالًا في أنحاء محافظة رام الله والبيرة، شملت أسرى سابقين وشخصيات سياسية وممثلين عن المجتمع المحلي.\n\nوكان من بين المحتجزين النائبة الفلسطينية السابقة خالدة جرار والمحامي المتقاعد بشير الخيري، البالغ من العمر ٨٢ عامًا.\n\nوأفاد نادي الأسير الفلسطيني لاحقًا بما لا يقل عن ٥٠ اعتقالًا في محافظات رام الله والبيرة ونابلس وجنين والخليل.\n\nولا ينبغي تفسير هذه الأرقام الإقليمية على أنها اعتقالات وقعت حصريًا داخل يبرود.\n\nوأفادت وكالة «شينخوا» في ١٠ ديسمبر بأن السلطات العسكرية الإسرائيلية لم تصدر ردًا محددًا على حملة الاعتقالات الأخيرة حتى وقت نشر الخبر.\n\nويسلّط اعتقال ٧ ديسمبر في يبرود، والقيود على التنقل في محيطها، والعمليات العسكرية اللاحقة في المنطقة، الضوء على استمرار المخاوف بشأن سلامة المدنيين وحرية التنقل وضمان الإجراءات القانونية الواجبة.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "WAFA — December 7, 2026: Incursion and arrest in Yabrud and restrictions at Ein Sinya",
                    "labelAr": "وفا — ٧ ديسمبر ٢٠٢٦: اقتحام واعتقال في يبرود وقيود عند بوابة عين سينيا",
                    "url": "https://english.wafa.ps/Pages/Details/177649"
                },
                {
                    "labelEn": "Palestine Media Agency — December 7, 2026: Additional reporting on the Yabrud arrest and movement restrictions",
                    "labelAr": "وكالة فلسطين للإعلام — ٧ ديسمبر ٢٠٢٦: تغطية إضافية للاعتقال في يبرود والقيود على الحركة",
                    "url": "https://pmedia.ps/2026/12/07/israeli-occupation-issues-demolition-orders-for-two-homes-in-barqa-and-arrests-a-young-man-east-of-ramallah/?lang=en"
                },
                {
                    "labelEn": "Qayd — December 9, 2026: Arrest reporting in Ramallah and Al-Bireh governorate",
                    "labelAr": "قيد — ٩ ديسمبر ٢٠٢٦: تغطية الاعتقالات في محافظة رام الله والبيرة",
                    "url": "https://qaydps.org/en/reports/west-bank-ramallah-al-bireh-arrest-raids-2026-12-09/"
                },
                {
                    "labelEn": "Anadolu — December 9, 2026: West Bank mass arrest campaign",
                    "labelAr": "الأناضول — ٩ ديسمبر ٢٠٢٦: حملة اعتقالات واسعة في الضفة الغربية",
                    "url": "https://www.aa.com.tr/en/middle-east/israel-arrests-50-palestinians-in-occupied-west-bank-occupiers-set-fire-to-palestinian-home/4152904"
                },
                {
                    "labelEn": "Xinhua — December 10, 2026: Palestinian Prisoners’ Club statement on at least 50 arrests",
                    "labelAr": "شينخوا — ١٠ ديسمبر ٢٠٢٦: بيان نادي الأسير الفلسطيني بشأن ما لا يقل عن ٥٠ اعتقالًا",
                    "url": "https://www.chinadailyasia.com/hk/article/644051"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.23405%2C31.96616%2C35.25405%2C31.98616&layer=mapnik&marker=31.97616%2C35.24405",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=31.97616&mlon=35.24405#map=15/31.97616/35.24405",
            "captionEn": "Approximate Yabrud village location, not an exact residential address.",
            "captionAr": "الموقع التقريبي لقرية يبرود، وليس عنوانًا سكنيًا دقيقًا.",
            "titleEn": "Approximate Yabrud village location",
            "titleAr": "الموقع التقريبي لقرية يبرود",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 31.97616,
            "longitude": 35.24405,
            "geographicReferenceUrl": "https://mapcarta.com/12908312"
        },
        "previousReports": [
            {
                "date": "2026-11-26",
                "dateLabelEn": "November 26, 2026",
                "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "Protection of essential water infrastructure remains an important concern for Yabrud following damage documented by UN OCHA in its October 29 humanitarian report.\n\nOn October 22, Israeli settlers damaged the village's principal water distribution network and diverted two pipelines toward neighboring settlement outposts. Maintenance workers attempting repairs were reportedly attacked and forced to leave. Approximately 700 residents experienced interruptions to their water supply before service was restored two days later.\n\nThis week, further movement restrictions were documented in neighboring communities. On November 21, WAFA reported that Israeli forces closed entrances and searched vehicles in Ein Yabrud, Silwad and Ein Sinya, causing traffic congestion.\n\nThese restrictions occurred in communities surrounding Yabrud, rather than inside the village itself.\n\nNo new incident specifically within Yabrud was independently verified during the November 19–26 reporting period. Protection of water infrastructure, reliable regional transport and safe access to essential services remain important humanitarian concerns for the community.",
                "textAr": "تظل حماية البنية التحتية الأساسية للمياه من المخاوف المهمة في قرية يبرود، عقب الأضرار التي وثّقها مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية في تقريره الصادر في 29 أكتوبر.\n\nوفي 22 أكتوبر، ألحق مستوطنون إسرائيليون أضراراً بشبكة المياه الرئيسية في القرية وحوّلوا خطين للمياه باتجاه بؤر استيطانية مجاورة. وأفادت التقارير بتعرض طواقم الصيانة للاعتداء وإجبارها على المغادرة أثناء محاولتها إصلاح الأضرار. وتأثر نحو 700 من سكان القرية بانقطاع المياه قبل استعادة الخدمة بعد يومين.\n\nوخلال هذا الأسبوع، تم توثيق قيود إضافية على الحركة في التجمعات المجاورة. ففي 21 نوفمبر، أفادت وكالة وفا بأن القوات الإسرائيلية أغلقت مداخل وفتشت مركبات في عين يبرود وسلواد وعين سينيا، مما تسبب في ازدحام مروري.\n\nوقد وقعت هذه الإجراءات في التجمعات المحيطة بيبرود وليس داخل القرية نفسها.\n\nولم يتم التحقق بشكل مستقل من وقوع حادثة جديدة داخل قرية يبرود تحديداً خلال الفترة من 19 إلى 26 نوفمبر. وتظل حماية البنية التحتية للمياه وضمان انتظام التنقل في المنطقة والوصول الآمن إلى الخدمات الأساسية من المخاوف الإنسانية المهمة للسكان.",
                "emphasizeFinalParagraph": true,
                "sources": [
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report: Damage to Yabrud Water Infrastructure — October 29, 2026",
                        "labelAr": "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — تقرير الحالة الإنسانية: الأضرار التي لحقت بشبكة المياه في يبرود — ٢٩ أكتوبر ٢٠٢٦",
                        "url": "https://container.ochaopt.org/content/humanitarian-situation-report-29-october-2026"
                    },
                    {
                        "labelEn": "WAFA — Military Restrictions Around Ramallah — November 21, 2026",
                        "labelAr": "وفا — تشديد الإجراءات العسكرية في محيط رام الله — ٢١ نوفمبر ٢٠٢٦",
                        "url": "https://english.wafa.ps/Pages/Details/177174"
                    },
                    {
                        "labelEn": "Shehab News Agency — Village Entrance Closures North of Ramallah — November 21, 2026",
                        "labelAr": "وكالة شهاب للأنباء — إغلاق مداخل قرى شمال رام الله — ٢١ نوفمبر ٢٠٢٦",
                        "url": "https://shehabnews.net/en/post?id=169997&slug=israeli-forces-seal-off-village-entrances-north-of-ramallah-and-set-up-military-checkpoints"
                    }
                ]
            },
            {
                "date": "2026-11-19",
                "dateLabelEn": "November 19, 2026",
                "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "On November 14, Israeli forces closed the entrance gates to Yabrud and neighboring Deir Jarir, east of Ramallah, according to WAFA. The closures followed an incident in which settlers shot and wounded a Palestinian driver at the entrance to Deir Jarir. The shooting occurred in Deir Jarir, not Yabrud.\n\nYabrud has also experienced repeated attacks on residents and infrastructure. On October 22, settlers damaged the village's main water network and diverted two pipelines toward nearby settlement outposts. UN OCHA reported that approximately 700 residents lost water access for two days. The supply was subsequently restored.\n\nEarlier in October, WAFA documented assaults on residents and damage to homes and property.\n\nThe November 14 gate closures are the latest Yabrud-specific development confirmed in the sources reviewed. The October incidents provide historical context.\n\nThe immediate concerns are freedom of movement, residents' safety, and protection of essential infrastructure.",
                "textAr": "في 14 نوفمبر، أغلقت القوات الإسرائيلية بوابات مداخل قريتي يبرود ودير جرير المجاورة شرق رام الله، وفقًا لوكالة وفا. وجاء الإغلاق عقب إطلاق مستوطنين النار على سائق فلسطيني وإصابته عند مدخل دير جرير. ووقع إطلاق النار في دير جرير، وليس في يبرود.\n\nوشهدت يبرود أيضًا اعتداءات متكررة استهدفت السكان والبنية التحتية. ففي 22 أكتوبر، ألحق مستوطنون أضرارًا بشبكة المياه الرئيسية للقرية وحوّلوا خطي مياه باتجاه بؤر استيطانية مجاورة. وأفاد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية بأن نحو 700 من السكان فقدوا الوصول إلى المياه لمدة يومين، قبل استعادة الإمدادات لاحقًا.\n\nوفي وقت سابق من أكتوبر، وثقت وكالة وفا اعتداءات على السكان وأضرارًا لحقت بالمنازل والممتلكات.\n\nويُعد إغلاق البوابات في 14 نوفمبر أحدث تطور يخص يبرود أمكن تأكيده في المصادر التي جرت مراجعتها. أما حوادث أكتوبر فتُذكر بوصفها سياقًا تاريخيًا.\n\nوتبقى المخاوف العاجلة حرية التنقل وسلامة السكان وحماية البنية التحتية الأساسية.",
                "sources": [
                    {
                        "labelEn": "WAFA — November 14, 2026: Yabrud and Deir Jarir gate closures",
                        "labelAr": "وفا — 14 نوفمبر 2026: إغلاق بوابات يبرود ودير جرير",
                        "url": "https://english.wafa.ps/Pages/Details/176922"
                    },
                    {
                        "labelEn": "UN OCHA — October 29, 2026: Yabrud water network damage",
                        "labelAr": "أوتشا — 29 أكتوبر 2026: أضرار شبكة المياه في يبرود",
                        "url": "https://container.ochaopt.org/content/humanitarian-situation-report-29-october-2026"
                    },
                    {
                        "labelEn": "WAFA — October 9, 2026: Assault in Yabrud",
                        "labelAr": "وفا — 9 أكتوبر 2026: اعتداء في يبرود",
                        "url": "https://english.wafa.ps/Pages/Details/175666"
                    }
                ]
            },
            {
            "date": "2026-11-11",
            "dateLabelEn": "November 11, 2026",
            "dateLabelAr": "١١ نوفمبر ٢٠٢٦",
            "textEn": "The latest verified community-specific incidents reviewed for Yabrud occurred in October. According to UN OCHA, Israeli settlers attempted to steal a Palestinian family's vehicle on October 20 and assaulted three family members who intervened, leaving one with a skull fracture and an eye injury. On October 22, settlers damaged the village's main water network and diverted two water lines toward nearby settlement outposts, interrupting water supplies to approximately 700 residents for two days. The UN reported that service was subsequently restored. No separate November 1–11 incident in Yabrud was confirmed in the sources reviewed.",
            "textAr": "وقعت أحدث الحوادث التي أمكن التحقق منها في قرية يبرود خلال شهر أكتوبر. ووفقًا لمكتب الأمم المتحدة لتنسيق الشؤون الإنسانية، حاول مستوطنون إسرائيليون سرقة مركبة تابعة لعائلة فلسطينية في 20 أكتوبر، واعتدوا على ثلاثة من أفراد العائلة الذين حاولوا منع السرقة، مما أدى إلى إصابة أحدهم بكسر في الجمجمة وإصابة في العين. وفي 22 أكتوبر، ألحق مستوطنون أضرارًا بشبكة المياه الرئيسية للقرية وحوّلوا خطي مياه باتجاه بؤر استيطانية قريبة، مما أدى إلى انقطاع المياه عن نحو 700 من السكان لمدة يومين. وأفادت الأمم المتحدة بإعادة الخدمة لاحقًا. ولم يتم تأكيد وقوع حادث منفصل في يبرود خلال الفترة من 1 إلى 11 نوفمبر في المصادر التي تمت مراجعتها.",
            "sources": [
                {
                    "labelEn": "UN OCHA — Humanitarian Situation Report, October 29, 2026",
                    "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026"
                }
            ]
            },
            {
                "date": "2026-11-01",
                "dateLabelEn": "November 1, 2026",
                "dateLabelAr": "١ نوفمبر ٢٠٢٦",
                "textEn": "On October 20, Israeli settlers reportedly attempted to steal a Palestinian family's vehicle in Yabrud and assaulted three family members who intervened, seriously injuring one. On October 22, settlers damaged the village's main water network and diverted two water lines toward nearby settlement outposts, interrupting water access for approximately 700 residents for two days. UN OCHA reported that maintenance crews were also attacked and forced away before water service was restored.",
                "textAr": "في 20 أكتوبر، أفادت تقارير بأن مستوطنين إسرائيليين حاولوا سرقة مركبة تابعة لعائلة فلسطينية في قرية يبرود، واعتدوا على ثلاثة من أفراد العائلة الذين تدخلوا، مما أسفر عن إصابة أحدهم بجروح خطيرة. وفي 22 أكتوبر، ألحق مستوطنون أضرارًا بشبكة المياه الرئيسية للقرية، وحوّلوا خطّي مياه باتجاه بؤر استيطانية مجاورة، مما أدى إلى انقطاع المياه عن نحو 700 من السكان لمدة يومين. وأفاد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية بأن فرق الصيانة تعرضت أيضًا للاعتداء وأُجبرت على المغادرة قبل استعادة إمدادات المياه.",
                "sources": [
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report, October 29, 2026",
                        "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026"
                    },
                    {
                        "labelEn": "WAFA — October 24, 2026 (additional grazing and agricultural-damage context)",
                        "labelAr": "وفا — 24 أكتوبر 2026 (سياق إضافي عن الرعي والأضرار الزراعية)",
                        "url": "https://english.wafa.ps/Pages/Details/176223"
                    }
                ]
            }
        ]
    },
    {
        "id": "rammun",
        "nameEn": "Rammun",
        "nameAr": "رمّون",
        "governorateId": "ramallah",
        "governorateEn": "Ramallah",
        "governorateAr": "رام الله",
        "descriptionEn": "Community overview: Rammun, Ramallah. Community-specific reporting is being researched.",
        "descriptionAr": "نبذة عن المجتمع: رمّون، رام الله. يجري البحث عن تغطية خاصة بهذا المجتمع.",
        "sourceUrl": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026",
        "sourcePublicationDate": "2026-10-31",
        "lastVerifiedDate": "2026-11-01",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "ramallah",
        "backgroundEn": "Rammun is a Palestinian village east of Ramallah city. ARIJ’s 2012 profile places it south of Taybeh and north of Deir Dibwan, on high ground.",
        "backgroundAr": "رمّون قرية فلسطينية شرق مدينة رام الله. ويضعها ملف أريج لعام 2012 جنوب الطيبة وشمال دير دبوان، على مرتفعات.",
        "concernsEn": "OCHA reported settlers attacking Bedouin families and stealing sheep east of Rammun on 20 October 2026.",
        "concernsAr": "أفادت أوتشا باعتداء مستوطنين على أسر بدوية وسرقة أغنام شرق رمّون في 20 أكتوبر 2026.",
        "sources": [
            {
                "labelEn": "UN OCHA — Humanitarian Situation Report, 29 October 2026",
                "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026",
                "reportDate": "2026-10-29",
                "publicationDate": "2026-10-31",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "concerns"
                ],
                "supportEn": "Families east of Rammun",
                "supportAr": "الأسر شرق رمّون"
            },
            {
                "labelEn": "ARIJ — Rammun Village Profile (2012; archived copy)",
                "labelAr": "أريج — ملف قرية رمّون (2012؛ نسخة مؤرشفة)",
                "url": "https://www.palestineremembered.com/images/V2/Books/Arij/Ramallah/Rammun/en/Rammun-vp-en.pdf",
                "reportDate": null,
                "publicationDate": null,
                "reviewedOn": "2026-11-01",
                "supports": [
                    "background"
                ],
                "supportEn": "Location and geographic context",
                "supportAr": "الموقع والسياق الجغرافي",
                "publicationPeriod": "2012"
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Civilian movement and safety remain significant concerns for Palestinian residents of Rammun and neighboring communities east of Ramallah.\n\nA daily monitoring report published by the PLO Negotiations Affairs Department on December 9 documented an incident involving Israeli settlers throwing stones at Palestinian vehicles traveling between Rammun and Deir Dibwan.\n\nThe report did not specify whether the incident resulted in injuries or vehicle damage.\n\nMilitary operations and arrests also continued throughout the surrounding governorate.\n\nOn December 7, Israeli forces detained a young Palestinian man at a temporary military checkpoint near neighboring Yabrud, according to reporting by WAFA and Anadolu.\n\nOn December 8, WAFA reported the detention of five Palestinian residents of Al-Mughayyir. Local sources alleged that the detainees were subjected to physical assault during the operation.\n\nOn December 9, Qayd reported that WAFA had documented 20 arrests across Ramallah and Al-Bireh governorate, including former prisoners and community representatives.\n\nThese arrests provide regional context and should not be interpreted as arrests occurring specifically within Rammun.\n\nRammun's settlement-monitoring database also records earlier incidents involving physical assaults, theft and gunfire. Its most recent listed injury incident occurred on November 17, before the current reporting period.\n\nSafe travel between neighboring communities, protection of civilian property, agricultural access and accountability for reported violence remain important concerns for Rammun residents.",
            "textAr": "لا تزال حرية تنقّل المدنيين وسلامتهم من الشواغل المهمة للسكان الفلسطينيين في رمون والتجمعات المجاورة شرق رام الله.\n\nووثّق تقرير رصد يومي نشرته دائرة شؤون المفاوضات في منظمة التحرير الفلسطينية في ٩ ديسمبر واقعة رشق مستوطنين إسرائيليين مركبات فلسطينية بالحجارة أثناء مرورها بين رمون ودير دبوان.\n\nولم يحدّد التقرير ما إذا كانت الواقعة قد أسفرت عن إصابات أو أضرار في المركبات.\n\nكما تواصلت العمليات العسكرية والاعتقالات في أنحاء المحافظة المحيطة.\n\nفي ٧ ديسمبر، احتجزت القوات الإسرائيلية شابًا فلسطينيًا عند حاجز عسكري مؤقت قرب قرية يبرود المجاورة، بحسب تقارير وكالة «وفا» ووكالة الأناضول.\n\nوفي ٨ ديسمبر، أفادت وكالة «وفا» باحتجاز خمسة فلسطينيين من سكان المغير. وقالت مصادر محلية إن المحتجزين تعرّضوا لاعتداء جسدي خلال العملية.\n\nوفي ٩ ديسمبر، أفاد «قيد» بأن وكالة «وفا» وثّقت ٢٠ اعتقالًا في أنحاء محافظة رام الله والبيرة، شملت أسرى سابقين وممثلين عن المجتمع المحلي.\n\nوتوفّر هذه الاعتقالات سياقًا إقليميًا، ولا ينبغي تفسيرها على أنها وقعت داخل رمون تحديدًا.\n\nوتسجّل قاعدة بيانات مرصد الاستيطان الخاصة برمون أيضًا وقائع سابقة شملت اعتداءات جسدية وسرقات وإطلاق نار. ووقعت أحدث حادثة إصابة مدرجة فيها في ١٧ نوفمبر، قبل فترة التقرير الحالي.\n\nويظل التنقّل الآمن بين التجمعات المجاورة، وحماية ممتلكات المدنيين، والوصول إلى الأراضي الزراعية، والمساءلة عن أعمال العنف المبلّغ عنها، من الشواغل المهمة لسكان رمون.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "PLO Negotiations Affairs Department — December 9, 2026: Monitoring report on stone-throwing at vehicles between Rammun and Deir Dibwan",
                    "labelAr": "دائرة شؤون المفاوضات في منظمة التحرير الفلسطينية — ٩ ديسمبر ٢٠٢٦: تقرير رصد عن رشق مركبات بالحجارة بين رمون ودير دبوان",
                    "url": "https://www.nad.ps/ar/violations-reports/التقارير-اليومية/التقارير-اليومية-كانون-الأول-09-2026"
                },
                {
                    "labelEn": "Qayd — December 9, 2026: Regional arrest campaign in Ramallah and Al-Bireh governorate",
                    "labelAr": "قيد — ٩ ديسمبر ٢٠٢٦: حملة اعتقالات إقليمية في محافظة رام الله والبيرة",
                    "url": "https://qaydps.org/en/reports/west-bank-ramallah-al-bireh-arrest-raids-2026-12-09/"
                },
                {
                    "labelEn": "WAFA — December 8, 2026: Arrests and reported assaults in Al-Mughayyir",
                    "labelAr": "وفا — ٨ ديسمبر ٢٠٢٦: اعتقالات واعتداءات جسدية أُبلغ عنها في المغير",
                    "url": "https://english.wafa.ps/Pages/Details/177668"
                },
                {
                    "labelEn": "Anadolu — December 8, 2026: Regional context on the December 7 arrest near Yabrud",
                    "labelAr": "الأناضول — ٨ ديسمبر ٢٠٢٦: سياق إقليمي بشأن اعتقال ٧ ديسمبر قرب يبرود",
                    "url": "https://www.aa.com.tr/en/middle-east/palestinians-face-home-demolition-orders-arrests-in-occupied-west-bank/4151251"
                },
                {
                    "labelEn": "Marsaad — Rammun Community Monitoring Database: Historical settlement-related incidents",
                    "labelAr": "مرصد الاستيطان — قاعدة بيانات رمون: توثيق وقائع سابقة مرتبطة بالاستيطان",
                    "url": "https://www.marsaad.org/village/rmon"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.28946%2C31.92116%2C35.30946%2C31.94116&layer=mapnik&marker=31.93116%2C35.29946",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=31.93116&mlon=35.29946#map=15/31.93116/35.29946",
            "captionEn": "Approximate Rammun village location, not an exact residential address.",
            "captionAr": "الموقع التقريبي لقرية رمون، وليس عنوانًا سكنيًا دقيقًا.",
            "titleEn": "Approximate Rammun village location",
            "titleAr": "الموقع التقريبي لقرية رمون",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 31.93116,
            "longitude": 35.29946
        },
        "previousReports": [
            {
                "date": "2026-11-26",
                "dateLabelEn": "November 26, 2026",
                "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "On November 25, Israeli settlement-monitoring organization Peace Now published an assessment of new grazing land allocations in the Mu'arrajat area, involving lands belonging to Rammun, Taybeh and Deir Dibwan.\n\nTwo allocations, published on November 17 and 24, cover a combined 2,494 dunams. Peace Now reported that Palestinian herding communities previously used these lands and linked their displacement to settler harassment and attacks.\n\nSeparately, Yafa News Network reported a settler attack on Rammun on November 24. Further details about injuries or property damage have not been independently confirmed.\n\nThese developments follow earlier settlement expansion on Rammun's agricultural land. In May 2026, Palestine News Network reported the establishment of an outpost involving tents and mobile homes in the Jisr al-Khalla area.\n\nAccess to agricultural and grazing land, protection of private property and the continued viability of Palestinian farming and herding livelihoods remain important concerns for Rammun's residents.",
                "textAr": "في 25 نوفمبر، نشرت حركة السلام الآن الإسرائيلية، التي تراقب النشاط الاستيطاني، تقييماً لتخصيص أراضٍ جديدة للرعي في منطقة المعرجات، تشمل أراضي تابعة لبلدات رمون والطيبة ودير دبوان.\n\nويبلغ مجموع مساحة الأراضي المشمولة بقرارَي التخصيص المنشورين في 17 و24 نوفمبر نحو 2494 دونماً. وأفادت الحركة بأن تجمعات رعوية فلسطينية كانت تستخدم هذه الأراضي سابقاً، وربطت تهجيرها بمضايقات المستوطنين واعتداءاتهم.\n\nوفي سياق منفصل، أفادت شبكة يافا الإخبارية بوقوع اعتداء للمستوطنين على قرية رمون في 24 نوفمبر. ولم يتم التحقق بشكل مستقل من تفاصيل إضافية بشأن الإصابات أو الأضرار التي لحقت بالممتلكات.\n\nوتأتي هذه التطورات بعد توسع استيطاني سابق على الأراضي الزراعية التابعة لرمون. ففي مايو 2026، أفادت شبكة فلسطين الإخبارية بإقامة بؤرة استيطانية تضم خياماً وبيوتاً متنقلة في منطقة جسر الخلة.\n\nويظل الوصول إلى الأراضي الزراعية والمراعي، وحماية الممتلكات الخاصة، واستمرار سبل عيش المزارعين ومربي المواشي الفلسطينيين من أبرز المخاوف التي تواجه سكان رمون.",
                "emphasizeFinalParagraph": true,
                "sources": [
                    {
                        "labelEn": "Peace Now — Grazing Land Allocations in the Mu'arrajat Area — November 25, 2026",
                        "labelAr": "السلام الآن — تخصيص أراضٍ للرعي في منطقة المعرجات — ٢٥ نوفمبر ٢٠٢٦",
                        "url": "https://peacenow.org.il/en/following-elections-israel-allocates-over-28000-dunams-of-west-bank-land-to-settlers-for-grazing"
                    },
                    {
                        "labelEn": "Yafa News Network via Nabd — Reported Settler Attack on Rammun — November 24, 2026",
                        "labelAr": "شبكة يافا الإخبارية عبر نبض — اعتداء مستوطنين على قرية رمون — ٢٤ نوفمبر ٢٠٢٦",
                        "url": "https://nabd.com/s/181294432-ff1d06/%D9%85%D8%B3%D8%AA%D9%88%D8%B7%D9%86%D9%88%D9%86-%D9%8A%D9%87%D8%A7%D8%AC%D9%85%D9%88%D9%86-%D9%82%D8%B1%D9%8A%D8%A9-%D8%B1%D9%85%D9%88%D9%86%D8%8C-%D8%B4%D8%B1%D9%82-%D8%B1%D8%A7%D9%85-%D8%A7%D9%84%D9%84%D9%87"
                    },
                    {
                        "labelEn": "Palestine News Network — New Settlement Outpost on Rammun Land — May 11, 2026",
                        "labelAr": "شبكة فلسطين الإخبارية — إقامة بؤرة استيطانية جديدة على أراضي رمون — ١١ مايو ٢٠٢٦",
                        "url": "https://pnn.ps/news/722886"
                    }
                ]
            },
            {
                "date": "2026-11-19",
                "dateLabelEn": "November 19, 2026",
                "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "Rammun, east of Ramallah, remains exposed to settler violence affecting nearby Palestinian Bedouin families, grazing land, and access roads.\n\nUN OCHA reported that on October 20, Israeli settlers accompanied by Israeli forces attacked Bedouin families east of Rammun. According to the report, family members were detained and approximately 100 sheep were taken from a livestock shelter and driven toward a nearby settlement outpost.\n\nEarlier, on February 7, WAFA reported that armed settlers blocked the road between Rammun and Deir Dibwan and assaulted two Palestinians. One suffered a head injury requiring hospital treatment; the other sustained bruises. Israeli forces also entered Rammun and fired tear gas and stun grenades.\n\nThese are documented earlier incidents, not new November attacks. No additional Rammun-specific incident during November 12–18 was confirmed in the sources reviewed.\n\nThe continuing concerns are residents' safety, livestock and grazing access, and freedom of movement.",
                "textAr": "تواجه قرية رمّون شرق رام الله مخاطر عنف المستوطنين الذي يؤثر في العائلات البدوية الفلسطينية القريبة وأراضي الرعي وطرق الوصول.\n\nأفاد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية بأن مستوطنين إسرائيليين، برفقة قوات إسرائيلية، هاجموا عائلات بدوية شرق رمّون في 20 أكتوبر. ووفقًا للتقرير، احتُجز أفراد من العائلات، واستولى المستوطنون على نحو 100 رأس من الأغنام من حظيرة للمواشي وساقوها باتجاه بؤرة استيطانية مجاورة.\n\nوفي وقت سابق، أفادت وكالة وفا في 7 فبراير بأن مستوطنين مسلحين أغلقوا الطريق بين رمّون ودير دبوان واعتدوا على فلسطينيين اثنين. وأصيب أحدهما في رأسه ونُقل إلى المستشفى لتلقي العلاج، بينما أصيب الآخر بكدمات. كما دخلت القوات الإسرائيلية رمّون وأطلقت قنابل الغاز المسيل للدموع والقنابل الصوتية.\n\nهذه حوادث سابقة موثقة، وليست اعتداءات جديدة وقعت في نوفمبر. ولم تؤكد المصادر التي جرت مراجعتها وقوع حادث إضافي يخص رمّون تحديدًا خلال الفترة من 12 إلى 18 نوفمبر.\n\nوتبقى المخاوف المستمرة سلامة السكان وحماية المواشي والوصول إلى أراضي الرعي وحرية التنقل.",
                "sources": [
                    {
                        "labelEn": "UN OCHA — October 29, 2026: Attack east of Rammun",
                        "labelAr": "أوتشا — 29 أكتوبر 2026: اعتداء شرق رمّون",
                        "url": "https://container.ochaopt.org/content/humanitarian-situation-report-29-october-2026"
                    },
                    {
                        "labelEn": "WAFA — February 7, 2026: Assault between Rammun and Deir Dibwan",
                        "labelAr": "وفا — 7 فبراير 2026: اعتداء بين رمّون ودير دبوان",
                        "url": "https://english.wafa.ps/Pages/Details/167181"
                    }
                ]
            },
            {
            "date": "2026-11-11",
            "dateLabelEn": "November 11, 2026",
            "dateLabelAr": "١١ نوفمبر ٢٠٢٦",
            "textEn": "The most recent verified incident reviewed near Rammun occurred on October 20. UN OCHA reported that Israeli settlers accompanied by Israeli forces attacked Palestinian Bedouin families east of Rammun, detained family members, and stole approximately 100 sheep, moving them toward a nearby settlement outpost. No additional attack specifically in Rammun was independently confirmed for November 1–11 in the sources reviewed.",
            "textAr": "وقعت أحدث حادثة أمكن التحقق منها بالقرب من رمّون في 20 أكتوبر. وأفاد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية بأن مستوطنين إسرائيليين برفقة قوات إسرائيلية اعتدوا على عائلات بدوية فلسطينية شرق رمّون، واحتجزوا أفرادًا من العائلات، وسرقوا نحو 100 رأس من الأغنام، واقتادوها باتجاه بؤرة استيطانية قريبة. ولم يتم تأكيد وقوع اعتداء إضافي داخل رمّون خلال الفترة من 1 إلى 11 نوفمبر بصورة مستقلة في المصادر التي تمت مراجعتها.",
            "sources": [
                {
                    "labelEn": "UN OCHA — Humanitarian Situation Report, October 29, 2026",
                    "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026"
                }
            ]
            },
            {
                "date": "2026-11-01",
                "dateLabelEn": "November 1, 2026",
                "dateLabelAr": "١ نوفمبر ٢٠٢٦",
                "textEn": "On October 20, Israeli settlers accompanied by Israeli forces reportedly attacked Palestinian Bedouin families east of Rammun. Family members were detained, and approximately 100 sheep were taken from a livestock shelter and driven toward a nearby settlement outpost, according to UN OCHA's October 29 humanitarian report.",
                "textAr": "في 20 أكتوبر، أفاد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية بأن مستوطنين إسرائيليين، برفقة قوات إسرائيلية، اعتدوا على عائلات بدوية فلسطينية شرق قرية رمون. واحتُجز أفراد من العائلات، وسِيق نحو 100 رأس من الأغنام من حظيرة للمواشي باتجاه بؤرة استيطانية قريبة، وفقًا للتقرير الإنساني الصادر في 29 أكتوبر.",
                "sources": [
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report, October 29, 2026",
                        "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026"
                    }
                ]
            }
        ]
    },
    {
        "id": "al-mughayyir",
        "nameEn": "Al-Mughayyir",
        "nameAr": "المغير",
        "governorateId": "ramallah",
        "governorateEn": "Ramallah and Al-Bireh",
        "governorateAr": "رام الله والبيرة",
        "descriptionEn": "Al-Mughayyir is a Palestinian village northeast of Ramallah in the occupied West Bank.",
        "descriptionAr": "المغير قرية فلسطينية تقع شمال شرق رام الله في الضفة الغربية المحتلة.",
        "sourceUrl": "https://www.btselem.org/node/213760",
        "sourcePublicationDate": null,
        "lastVerifiedDate": "2026-12-10",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "ramallah",
        "backgroundEn": "Al-Mughayyir is a Palestinian village northeast of Ramallah in the occupied West Bank. Agriculture, olive cultivation and livestock farming form important parts of the community's traditional livelihoods. The village and surrounding agricultural areas have experienced longstanding pressures associated with settlement expansion, pastoral settlement outposts, military incursions and restrictions on access to Palestinian-owned land. Recent reporting by UN OCHA has also documented attacks affecting essential electricity infrastructure and personnel undertaking repairs. Community solidarity, agricultural traditions and the preservation of residential and agricultural property remain important elements of Al-Mughayyir's identity. Community concerns include settlement expansion and pastoral outposts, protection of agricultural land and olive groves, reliable access to drinking water, protection of electricity infrastructure, safety of utility and humanitarian personnel, residential raids and reported settler violence, arrests, detention and access to due process, freedom of movement and access to essential services, and protection against forced displacement.",
        "backgroundAr": "المغير قرية فلسطينية تقع شمال شرق رام الله في الضفة الغربية المحتلة. وتشكل الزراعة وزراعة الزيتون وتربية المواشي جزءًا مهمًا من سبل العيش التقليدية لأهالي القرية. وتواجه القرية والأراضي الزراعية المحيطة بها منذ سنوات ضغوطًا مرتبطة بالتوسع الاستيطاني والبؤر الاستيطانية الرعوية والاقتحامات العسكرية والقيود على الوصول إلى الأراضي المملوكة لفلسطينيين. كما وثّق مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية (أوتشا) مؤخرًا اعتداءات طالت البنية التحتية الأساسية للكهرباء والعاملين على إصلاحها. ويظلّ التضامن المجتمعي والتقاليد الزراعية والحفاظ على الممتلكات السكنية والزراعية من العناصر المهمة في هوية المغير. تشمل شواغل الأهالي التوسع الاستيطاني والبؤر الاستيطانية الرعوية، وحماية الأراضي الزراعية وبساتين الزيتون، والوصول الموثوق إلى مياه الشرب، وحماية البنية التحتية للكهرباء، وسلامة العاملين في المرافق العامة والمجال الإنساني، ومداهمات المنازل والعنف المنسوب إلى مستوطنين، والاعتقالات والاحتجاز والحق في ضمانات الإجراءات القانونية الواجبة، وحرية التنقّل والوصول إلى الخدمات الأساسية، والحماية من التهجير القسري.",
        "concernsEn": "Community concerns include settlement expansion and pastoral outposts, protection of agricultural land and olive groves, reliable access to drinking water, protection of electricity infrastructure, safety of utility and humanitarian personnel, residential raids and reported settler violence, arrests, detention and access to due process, freedom of movement and access to essential services, and protection against forced displacement.",
        "concernsAr": "تشمل شواغل الأهالي التوسع الاستيطاني والبؤر الاستيطانية الرعوية، وحماية الأراضي الزراعية وبساتين الزيتون، والوصول الموثوق إلى مياه الشرب، وحماية البنية التحتية للكهرباء، وسلامة العاملين في المرافق العامة والمجال الإنساني، ومداهمات المنازل والعنف المنسوب إلى مستوطنين، والاعتقالات والاحتجاز والحق في ضمانات الإجراءات القانونية الواجبة، وحرية التنقّل والوصول إلى الخدمات الأساسية، والحماية من التهجير القسري.",
        "sources": [
            {
                "labelEn": "B’Tselem — Damage to olive groves in Al-Mughayyir",
                "labelAr": "بتسيلم — أضرار ببساتين الزيتون في المغير",
                "url": "https://www.btselem.org/node/213760",
                "publicationDate": null,
                "supportEn": "Documented damage to village olive groves",
                "supportAr": "توثيق أضرار ببساتين الزيتون في القرية",
                "reviewedOn": "2026-12-10",
                "supports": [
                    "background",
                    "concerns"
                ]
            },
            {
                "labelEn": "B’Tselem — Agricultural access and a pastoral outpost near Kafr Malik and Al-Mughayyir",
                "labelAr": "بتسيلم — الوصول إلى الأراضي الزراعية وبؤرة رعوية قرب كفر مالك والمغير",
                "url": "https://www.btselem.org/node/213321",
                "publicationDate": null,
                "supportEn": "Outpost expansion onto agricultural land",
                "supportAr": "توسع بؤرة استيطانية على أراضٍ زراعية",
                "reviewedOn": "2026-12-10",
                "supports": [
                    "background",
                    "concerns"
                ]
            },
            {
                "labelEn": "UN OCHA — December 3, 2026 — Power disruption and attack on repair workers",
                "labelAr": "أوتشا — ٣ ديسمبر ٢٠٢٦ — انقطاع الكهرباء والاعتداء على عمال الإصلاح",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-report-3-december-2026",
                "publicationDate": "2026-12-03",
                "supportEn": "Electricity supply damage and the attack on repair personnel",
                "supportAr": "تضرر إمدادات الكهرباء والاعتداء على العاملين في الإصلاح",
                "reviewedOn": "2026-12-10",
                "supports": [
                    "background",
                    "concerns"
                ]
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Recent military operations, arrests, movement restrictions and attacks affecting essential civilian infrastructure have placed considerable pressure on residents of Al-Mughayyir.\n\nOn December 9, the Arab Organisation for Human Rights in the UK published allegations that settlers had contaminated a water well used by residents and livestock in Al-Mughayyir.\n\nThe organization attributed the incident to December 8 monitoring by Palestinian authorities. Independent laboratory confirmation, the extent of contamination and any resulting health consequences have not been established in the sources reviewed.\n\nOn December 8, WAFA reported that Israeli forces entered the village, searched residential properties and arrested five residents:\n\n\n• Hamed Abu Na'im\n\n• His son, Izz al-Din Abu Na'im\n\n• Odai Najib al-Na'san\n\n• Fadlallah al-Na'san\n\n• Abd al-Rahman Abu Alia\n\nAccording to local sources cited by WAFA, the detainees were physically assaulted during the operation.\n\nThe five residents were among 14 Palestinians detained across Ramallah, Nablus and Tulkarm governorates that day. Their subsequent detention status has not been confirmed.\n\nIn a separate December 8 report, WAFA documented the closure of Al-Mughayyir's main entrance, preventing residents from entering or leaving for several hours.\n\nOn December 6, Israeli forces entered the village and searched several locations, including a residential property in its northern area.\n\nEarlier in the reporting period, UN OCHA documented damage to the village's principal electricity supply infrastructure on November 27, disrupting electricity services for approximately 4,000 residents.\n\nOn November 28, settlers reportedly attacked employees of the Jerusalem District Electricity Company undertaking repairs. Three employees were injured and two company vehicles were damaged.\n\nOn December 3, the Times of Israel reported that Israeli authorities had issued restraining orders against nine suspects accused of participating in the attack.\n\nThe suspects had been released by a court subject to restrictive conditions.\n\nThe Israeli military condemned the attack and acknowledged that troops had not been stationed near the repair work despite receiving advance notification.\n\nThese developments highlight continuing concerns regarding civilian protection, reliable access to electricity and water, agricultural livelihoods, freedom of movement and accountability for attacks against residents and essential service personnel.",
            "textAr": "مارست العمليات العسكرية والاعتقالات وقيود الحركة والاعتداءات التي طالت البنية التحتية المدنية الأساسية في الآونة الأخيرة ضغوطًا كبيرة على سكان المغير.\n\nفي 9 ديسمبر، نشرت المنظمة العربية لحقوق الإنسان في بريطانيا ادعاءات بأن مستوطنين لوّثوا بئر مياه يستخدمها أهالي المغير لسدّ احتياجاتهم ولسقي مواشيهم.\n\nواستندت المنظمة إلى رصد أجرته جهات فلسطينية في 8 ديسمبر. ولم تتضمن المصادر التي روجعت نتائج فحوص مخبرية مستقلة تؤكد التلوث أو تحدد مداه أو تثبت أي آثار صحية ناجمة عنه.\n\nفي 8 ديسمبر، أفادت وكالة وفا بأن القوات الإسرائيلية اقتحمت القرية وفتشت منازل واعتقلت خمسة من سكانها:\n\n• حامد أبو نعيم\n\n• نجله عز الدين أبو نعيم\n\n• عدي نجيب النعسان\n\n• فضل الله النعسان\n\n• عبد الرحمن أبو عليا\n\nوبحسب مصادر محلية نقلت عنها وفا، تعرّض المعتقلون لاعتداء جسدي أثناء العملية.\n\nوكان سكان القرية الخمسة من بين 14 فلسطينيًا اعتُقلوا في محافظات رام الله ونابلس وطولكرم في ذلك اليوم. ولم يتسنّ التحقق من وضعهم لاحقًا.\n\nوفي تقرير منفصل بتاريخ 8 ديسمبر، وثّقت وفا إغلاق المدخل الرئيسي للمغير، مما منع السكان من دخول القرية أو مغادرتها لعدة ساعات.\n\nوفي 6 ديسمبر، اقتحمت القوات الإسرائيلية القرية وفتشت عدة مواقع، من بينها منزل في الجزء الشمالي منها.\n\nوفي وقت سابق من فترة التقرير، وثّق أوتشا تضرر البنية التحتية الرئيسية لإمداد القرية بالكهرباء في 27 نوفمبر، مما أدّى إلى انقطاع الخدمة عن نحو 4,000 شخص.\n\nوفي 28 نوفمبر، أفادت التقارير بأن مستوطنين اعتدوا على موظفين من شركة كهرباء محافظة القدس أثناء أعمال الإصلاح. وأُصيب ثلاثة موظفين وتضررت مركبتان تابعتان للشركة.\n\nوفي 3 ديسمبر، أفادت صحيفة تايمز أوف إسرائيل بأن السلطات الإسرائيلية أصدرت أوامر تقييد بحق تسعة أشخاص يُشتبه في مشاركتهم في الاعتداء.\n\nوكانت محكمة قد أفرجت عن المشتبه بهم بشروط مقيّدة.\n\nوأدان الجيش الإسرائيلي الاعتداء وأقرّ بأن قواته لم تتمركز قرب موقع أعمال الإصلاح رغم تلقيه إخطارًا مسبقًا.\n\nوتسلّط هذه التطورات الضوء على استمرار المخاوف بشأن حماية المدنيين، وانتظام الوصول إلى الكهرباء والمياه، وسبل العيش الزراعية، وحرية التنقّل، والمساءلة عن الاعتداءات على السكان والعاملين في الخدمات الأساسية.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "Arab Organisation for Human Rights in the UK — December 9, 2026 — Alleged well contamination",
                    "labelAr": "المنظمة العربية لحقوق الإنسان في بريطانيا — ٩ ديسمبر ٢٠٢٦ — ادعاءات بتلويث بئر مياه",
                    "url": "https://aohr.org.uk/west-bank-24-settler-attacks-in-one-day-including-poisoning-of-a-village-well/"
                },
                {
                    "labelEn": "WAFA — December 8, 2026 — Village arrests and reported assaults",
                    "labelAr": "وفا — ٨ ديسمبر ٢٠٢٦ — اعتقالات في القرية واعتداءات مُبلّغ عنها",
                    "url": "https://english.wafa.ps/Pages/Details/177661"
                },
                {
                    "labelEn": "WAFA — December 8, 2026 — Detainee names and regional arrest figures",
                    "labelAr": "وفا — ٨ ديسمبر ٢٠٢٦ — أسماء المعتقلين وحصيلة الاعتقالات على مستوى المحافظات",
                    "url": "https://english.wafa.ps/Pages/Details/177668"
                },
                {
                    "labelEn": "WAFA — December 8, 2026 — Closure of Al-Mughayyir’s main entrance",
                    "labelAr": "وفا — ٨ ديسمبر ٢٠٢٦ — إغلاق المدخل الرئيسي للمغير",
                    "url": "https://english.wafa.ps/Pages/Details/177664"
                },
                {
                    "labelEn": "WAFA — December 6, 2026 — Military incursion and residential searches",
                    "labelAr": "وفا — ٦ ديسمبر ٢٠٢٦ — اقتحام عسكري وتفتيش منازل",
                    "url": "https://english.wafa.ps/Pages/Details/177611"
                },
                {
                    "labelEn": "UN OCHA — December 3, 2026 — Power disruption and attack on repair workers",
                    "labelAr": "أوتشا — ٣ ديسمبر ٢٠٢٦ — انقطاع الكهرباء والاعتداء على عمال الإصلاح",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-3-december-2026"
                },
                {
                    "labelEn": "Times of Israel — December 3, 2026 — Restraining orders and military response",
                    "labelAr": "تايمز أوف إسرائيل — ٣ ديسمبر ٢٠٢٦ — أوامر تقييد وردّ الجيش الإسرائيلي",
                    "url": "https://www.timesofisrael.com/settler-suspects-handed-restraining-orders-as-authorities-step-up-crackdown/"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.32623%2C32.00481%2C35.36623%2C32.03481&layer=mapnik&marker=32.01981%2C35.34623",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=32.01981&mlon=35.34623#map=15/32.01981/35.34623",
            "captionEn": "Approximate location of Al-Mughayyir village northeast of Ramallah.",
            "captionAr": "الموقع التقريبي لقرية المغير شمال شرق رام الله.",
            "titleEn": "Approximate location of Al-Mughayyir, Ramallah and Al-Bireh",
            "titleAr": "الموقع التقريبي للمغير، محافظة رام الله والبيرة",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 32.01981,
            "longitude": 35.34623,
            "geographicReferenceUrl": "https://mapcarta.com/12915726"
        },
        "previousReports": []
    },
    {
        "id": "immatin",
        "nameEn": "Immatin",
        "nameAr": "إماتين",
        "governorateId": "qalqiliya",
        "governorateEn": "Qalqiliya",
        "governorateAr": "قلقيلية",
        "descriptionEn": "Community overview: Immatin, Qalqiliya. Community-specific reporting is being researched.",
        "descriptionAr": "نبذة عن المجتمع: إماتين، قلقيلية. يجري البحث عن تغطية خاصة بهذا المجتمع.",
        "sourceUrl": "https://english.wafa.ps/Pages/Details/175523",
        "sourcePublicationDate": "2026-10-05",
        "lastVerifiedDate": "2026-11-01",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "other-areas",
        "backgroundEn": "Immatin (إماتين) is a Palestinian village east of Qalqilya in the northern West Bank. Olive cultivation, farming, and livestock are important to the local community.\n\nThe village has experienced longstanding restrictions affecting agricultural land and construction. Parts of its surrounding farmland lie in Area C, where Israeli planning restrictions and nearby settlements have affected residents' access to land.\n\nIn July 2026, WAFA reported that Israeli authorities demolished residential and agricultural structures south of Immatin that had served 22 families.",
        "backgroundAr": "إماتين قرية فلسطينية تقع شرق قلقيلية في شمال الضفة الغربية. وتُعد زراعة الزيتون والزراعة وتربية المواشي من مصادر الرزق المهمة لسكانها.\n\nتواجه القرية منذ سنوات قيودًا تؤثر على الأراضي الزراعية والبناء. وتقع أجزاء من الأراضي المحيطة بها ضمن المنطقة «ج»، حيث أثرت قيود التخطيط الإسرائيلية والمستوطنات المجاورة على وصول السكان إلى أراضيهم.\n\nوفي يوليو 2026، أفادت وكالة وفا بأن السلطات الإسرائيلية هدمت منشآت سكنية وزراعية جنوب إماتين كانت تخدم 22 عائلة.",
        "concernsEn": "WAFA, citing local sources, reported injuries in a settler assault on Palestinians on their land in Immatin on 5 October 2026.",
        "concernsAr": "أفادت وفا، نقلًا عن مصادر محلية، بوقوع إصابات في اعتداء مستوطنين على فلسطينيين في أراضيهم بإماتين في 5 أكتوبر 2026.",
        "sources": [
            {
                "labelEn": "WAFA — July 14, 2026: demolitions in Immatin",
                "labelAr": "وفا — 14 يوليو 2026: عمليات هدم في إماتين",
                "url": "https://english.wafa.ps/Pages/Details/172644"
            },
            {
                "labelEn": "UN OCHA — Humanitarian Situation Update #295",
                "labelAr": "أوتشا — تحديث الحالة الإنسانية رقم 295",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-update-295-west-bank"
            },
            {
                "labelEn": "Land Research Center — Agricultural construction restrictions in Immatin",
                "labelAr": "مركز أبحاث الأراضي — قيود البناء الزراعي في إماتين",
                "url": "https://poica.org/2022/03/halt-of-work-notice-for-an-agricultural-room-in-immatin-village-east-qalqilya/"
            },
            {
                "labelEn": "WAFA — Assault in Immatin, 5 October 2026",
                "labelAr": "وفا — اعتداء في إماتين، 5 أكتوبر 2026",
                "url": "https://english.wafa.ps/Pages/Details/175523",
                "reportDate": null,
                "publicationDate": "2026-10-05",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "concerns"
                ],
                "supportEn": "Dated, locally attributed assault report",
                "supportAr": "تقرير اعتداء مؤرّخ ومنسوب إلى مصادر محلية"
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "On December 9, Israeli forces established a temporary checkpoint at the entrance to Immatin, conducting vehicle searches and identity checks for nearly two hours, according to the December 10 daily monitoring report published by the PLO Negotiations Affairs Department.\n\nRepeated military checkpoints, military incursions and reported settler interference with civilian transportation have affected Immatin during the current reporting period.\n\nOn December 4, Israeli forces entered the village and conducted patrols. The Palestinian monitoring organization Mo3ta recorded the use of tear gas and stun grenades, as well as stone throwing directed toward Israeli forces during the incursion.\n\nMo3ta documented repeated temporary checkpoints at the village entrance between November 28 and December 4, alongside another military incursion on December 1.\n\nOn November 29, the monitoring organization reported that Israeli settlers had embedded metal spikes in the road connecting Immatin and Asira al-Qibliya, allegedly intending to damage Palestinian vehicles and obstruct civilian transportation.\n\nElsewhere in Qalqilya governorate, Sada News reported military raids and damage to residential property in Qalqilya city and Kafr Qaddum on December 10.\n\nThese regional incidents occurred outside Immatin and must not be attributed directly to the village.\n\nThe repeated movement restrictions and reported road hazards raise continuing concerns regarding civilian safety, freedom of movement and access to employment, education, agricultural land and essential services.",
            "textAr": "في ٩ ديسمبر، أقامت القوات الإسرائيلية حاجزًا مؤقتًا عند مدخل إماتين، وفتّشت المركبات ودقّقت في هويات المواطنين على مدى نحو ساعتين، وفقًا لتقرير الرصد اليومي الذي نشرته دائرة شؤون المفاوضات في منظمة التحرير الفلسطينية في ١٠ ديسمبر.\n\nوتأثرت إماتين خلال فترة التقرير الحالي بتكرار الحواجز والاقتحامات العسكرية، وبما أُفيد عنه من عرقلة المستوطنين لتنقّل المدنيين.\n\nفي ٤ ديسمبر، دخلت القوات الإسرائيلية القرية وسيّرت دوريات فيها. ووثّق مركز الرصد الفلسطيني «معطى» استخدام الغاز المسيل للدموع وقنابل الصوت، وكذلك رشق الحجارة باتجاه القوات الإسرائيلية خلال الاقتحام.\n\nووثّق «معطى» إقامة حواجز مؤقتة متكررة عند مدخل القرية بين ٢٨ نوفمبر و٤ ديسمبر، إلى جانب اقتحام عسكري آخر في ١ ديسمبر.\n\nوفي ٢٩ نوفمبر، أفاد المركز بأن مستوطنين إسرائيليين ثبّتوا مسامير معدنية في الطريق الواصل بين إماتين وعصيرة القبلية، وقال إن الغرض المزعوم كان إلحاق أضرار بالمركبات الفلسطينية وعرقلة تنقّل المدنيين.\n\nوفي مناطق أخرى من محافظة قلقيلية، أفادت وكالة «صدى نيوز» في ١٠ ديسمبر باقتحامات عسكرية وأضرار لحقت بممتلكات سكنية في مدينة قلقيلية وبلدة كفر قدوم.\n\nووقعت هذه الأحداث الإقليمية خارج إماتين، ولا ينبغي نسبها إلى القرية مباشرةً.\n\nوتثير القيود المتكررة على التنقّل والمخاطر المبلّغ عنها على الطرق مخاوف مستمرة بشأن سلامة المدنيين وحرية الحركة والوصول إلى أماكن العمل والتعليم والأراضي الزراعية والخدمات الأساسية.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "PLO Negotiations Affairs Department — December 10, 2026: Daily monitoring report on the December 9 checkpoint at Immatin’s entrance",
                    "labelAr": "دائرة شؤون المفاوضات في منظمة التحرير الفلسطينية — ١٠ ديسمبر ٢٠٢٦: تقرير الرصد اليومي عن حاجز ٩ ديسمبر عند مدخل إماتين",
                    "url": "https://www.nad.ps/ar/violations-reports/التقارير-اليومية/التقارير-اليومية-كانون-الإول-10-2026"
                },
                {
                    "labelEn": "Mo3ta — Immatin Community Monitoring Database: Incursions, checkpoints and reported interference with transportation",
                    "labelAr": "معطى — قاعدة بيانات رصد إماتين: اقتحامات وحواجز وإفادات عن عرقلة التنقّل",
                    "url": "https://mo3ta.ps/localities/01kyspwtzwfprrr0vej16qs5nc"
                },
                {
                    "labelEn": "Sada News Agency — December 10, 2026: Regional raids and reported damage in Qalqilya and Kafr Qaddum",
                    "labelAr": "صدى نيوز — ١٠ ديسمبر ٢٠٢٦: اقتحامات وأضرار أُبلغ عنها في قلقيلية وكفر قدوم",
                    "url": "https://www.sadanews.ps/news/360385.html"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.14836%2C32.18164%2C35.16836%2C32.20164&layer=mapnik&marker=32.19164%2C35.15836",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=32.19164&mlon=35.15836#map=14/32.19164/35.15836",
            "captionEn": "Approximate Immatin village location in Qalqilya Governorate, not an exact residential address.",
            "captionAr": "الموقع التقريبي لقرية إماتين في محافظة قلقيلية، وليس عنوانًا سكنيًا دقيقًا.",
            "titleEn": "Approximate Immatin village location in Qalqilya Governorate",
            "titleAr": "الموقع التقريبي لقرية إماتين في محافظة قلقيلية",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 32.19164,
            "longitude": 35.15836
        },
        "previousReports": [
            {
                "date": "2026-11-26",
                "dateLabelEn": "November 26, 2026",
                "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "Freedom of movement and access to agricultural land remain important humanitarian concerns for Immatin.\n\nOn November 5, the Union of OIC News Agencies reported that Israeli forces established a military checkpoint at the village entrance, stopping vehicles, conducting searches and inspecting passengers' identification documents.\n\nEarlier humanitarian reporting from UN OCHA documented the demolition of 37 structures in the nearby Arab al-Jahalin/Wadi Ma'anes Bedouin community, displacing 64 residents, including 34 children.\n\nRegional security concerns continued this week. On November 23, WAFA reported settler intimidation in neighboring Far'ata. Military operations and entrance restrictions subsequently disrupted daily life in Qalqilya City on November 24.\n\nOCHA's November 26 humanitarian report also highlighted unprecedented levels of settler violence associated with the West Bank olive harvest.\n\nNo new incident specifically inside Immatin was verified in the sources reviewed this week. Safe agricultural access, reliable transportation and protection of civilian livelihoods remain important priorities for the village.",
                "textAr": "تظل حرية التنقل والوصول إلى الأراضي الزراعية من المخاوف الإنسانية المهمة في قرية إماتين.\n\nوفي 5 نوفمبر، أفاد اتحاد وكالات أنباء دول منظمة التعاون الإسلامي بأن القوات الإسرائيلية أقامت حاجزاً عسكرياً عند مدخل القرية، حيث أوقفت المركبات وفتشتها ودققت في هويات الركاب.\n\nكما وثّقت تقارير إنسانية سابقة صادرة عن مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية هدم 37 منشأة في تجمع عرب الجهالين/وادي معنس البدوي المجاور، مما أدى إلى تهجير 64 شخصاً، من بينهم 34 طفلاً.\n\nواستمرت المخاوف الأمنية في المنطقة خلال هذا الأسبوع. ففي 23 نوفمبر، أفادت وكالة وفا بقيام مستوطنين بترهيب السكان في قرية فرعتا المجاورة. كما أدت العمليات العسكرية والقيود المفروضة على مداخل مدينة قلقيلية في 24 نوفمبر إلى تعطيل الحياة اليومية.\n\nوسلط التقرير الإنساني الصادر عن مكتب الأمم المتحدة في 26 نوفمبر الضوء على مستويات غير مسبوقة من عنف المستوطنين المرتبط بموسم قطف الزيتون في الضفة الغربية.\n\nولم يتم التحقق من وقوع حادثة جديدة داخل إماتين تحديداً في المصادر التي تمت مراجعتها هذا الأسبوع. ويظل الوصول الآمن إلى الأراضي الزراعية وضمان التنقل وحماية سبل عيش المدنيين من الأولويات المهمة للقرية.",
                "emphasizeFinalParagraph": true,
                "sources": [
                    {
                        "labelEn": "Union of OIC News Agencies — Military Checkpoint at Immatin — November 5, 2026",
                        "labelAr": "اتحاد وكالات أنباء دول منظمة التعاون الإسلامي — حاجز عسكري عند مدخل إماتين — ٥ نوفمبر ٢٠٢٦",
                        "url": "https://www.una-oic.org/en/palestinians/2026/11/05/Arrests--raids--and-widespread-attacks/"
                    },
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report — July 23, 2026",
                        "labelAr": "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — تقرير الحالة الإنسانية — ٢٣ يوليو ٢٠٢٦",
                        "url": "https://www.ochaopt.org/ar/content/humanitarian-situation-report-23-july-2026"
                    },
                    {
                        "labelEn": "WAFA — Raids and Settler Intimidation in Qalqilya Governorate — November 23, 2026",
                        "labelAr": "وفا — اقتحامات وترهيب المستوطنين في محافظة قلقيلية — ٢٣ نوفمبر ٢٠٢٦",
                        "url": "https://english.wafa.ps/Pages/Details/177204"
                    },
                    {
                        "labelEn": "WAFA — Continuing Military Incursion into Qalqilya — November 24, 2026",
                        "labelAr": "وفا — استمرار الاقتحام العسكري لمدينة قلقيلية — ٢٤ نوفمبر ٢٠٢٦",
                        "url": "https://english.wafa.ps/Pages/Details/177278"
                    },
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report — November 26, 2026",
                        "labelAr": "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — تقرير الحالة الإنسانية — ٢٦ نوفمبر ٢٠٢٦",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-26-november-2026"
                    }
                ]
            },
            {
            "date": "2026-11-19",
            "dateLabelEn": "November 19, 2026",
            "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Residents of Immatin, east of Qalqilya, faced repeated movement restrictions and reported settler harassment during November.\n\nAccording to the Palestinian monitoring platform Mo3ta, Israeli forces established checkpoints at the village entrance on November 12, 13, 14, 15, and 16, obstructing traffic. The same source reported that settlers threw stones at Palestinian vehicles traveling between Immatin and Asira al-Qibliya on November 12.\n\nEarlier, on November 8, the monitoring platform recorded an Israeli military raid and the arrest of four residents. Palestinian Information Center also reported four arrests in Immatin in its November 10 coverage.\n\nThese incidents follow longstanding pressure on the community's homes and farmland. In July, WAFA documented the demolition of residential and agricultural structures serving 22 families in an area south of the village.\n\nThe immediate concerns are freedom of movement, residents' safety, and access to agricultural livelihoods.",
            "textAr": "واجه سكان قرية إماتين شرق قلقيلية قيودًا متكررة على الحركة ومضايقات من المستوطنين خلال نوفمبر، وفقًا للتقارير.\n\nبحسب منصة معطى الفلسطينية للرصد، أقامت القوات الإسرائيلية حواجز عند مدخل القرية أيام 12 و13 و14 و15 و16 نوفمبر، مما أعاق حركة المرور. وأفادت المنصة نفسها بأن مستوطنين رشقوا مركبات فلسطينية بالحجارة على الطريق بين إماتين وعصيرة القبلية في 12 نوفمبر.\n\nوفي وقت سابق، بتاريخ 8 نوفمبر، وثقت المنصة اقتحامًا عسكريًا إسرائيليًا واعتقال أربعة من سكان القرية. كما أفاد المركز الفلسطيني للإعلام باعتقال أربعة فلسطينيين في إماتين ضمن تغطيته المنشورة في 10 نوفمبر.\n\nوتأتي هذه الأحداث في سياق ضغوط طويلة الأمد على منازل السكان وأراضيهم الزراعية. ففي يوليو، وثقت وكالة وفا هدم منشآت سكنية وزراعية كانت تخدم 22 عائلة في منطقة جنوب القرية.\n\nوتبقى المخاوف العاجلة حرية التنقل وسلامة السكان والوصول إلى مصادر الرزق الزراعية.",
            "sources": [
                {
                    "labelEn": "Mo3ta — Immatin locality incident records",
                    "labelAr": "معطى — سجلات الحوادث في إماتين",
                    "url": "https://mo3ta.ps/localities/01kyspwtzwfprrr0vej16qs5nc"
                },
                {
                    "labelEn": "Palestinian Information Center — November 10, 2026",
                    "labelAr": "المركز الفلسطيني للإعلام — 10 نوفمبر 2026",
                    "url": "https://english.palinfo.com/news/2026/11/10/373455/"
                }
            ]
            },
            {
            "date": "2026-11-11",
            "dateLabelEn": "November 11, 2026",
            "dateLabelAr": "١١ نوفمبر ٢٠٢٦",
            "textEn": "During November 1–11, Israeli military operations affected Immatin, east of Qalqilya. Reporting published November 5 described Israeli forces establishing a checkpoint at the village entrance, stopping vehicles, searching them, and checking passengers' identification. A November 10 report described further raids on homes in Immatin, searches of their contents, and the detention of four Palestinians. These reports document both movement restrictions and house raids during the reporting period.",
            "textAr": "خلال الفترة من 1 إلى 11 نوفمبر، تأثرت قرية إماتين، شرق قلقيلية، بعمليات عسكرية إسرائيلية. ووصفت تقارير نُشرت في 5 نوفمبر إقامة قوات إسرائيلية حاجزًا عسكريًا عند مدخل القرية، حيث أوقفت المركبات وفتشتها ودققت في هويات ركابها. كما أفاد تقرير بتاريخ 10 نوفمبر بمداهمة منازل في إماتين وتفتيش محتوياتها واعتقال أربعة فلسطينيين. وتوثق هذه التقارير قيودًا على الحركة ومداهمات للمنازل خلال فترة التغطية.",
            "sources": [
                {
                    "labelEn": "UNA / WAFA — Immatin checkpoint, November 5, 2026",
                    "labelAr": "اتحاد وكالات أنباء التعاون الإسلامي / وفا — حاجز إماتين، 5 نوفمبر 2026",
                    "url": "https://www.una-oic.org/en/palestinians/2026/11/05/Arrests--raids--and-widespread-attacks/"
                },
                {
                    "labelEn": "Palestinian Information Center — Immatin raids, November 10, 2026",
                    "labelAr": "المركز الفلسطيني للإعلام — مداهمات إماتين، 10 نوفمبر 2026",
                    "url": "https://english.palinfo.com/news/2026/11/10/373455/"
                }
            ]
            },
            {
                "date": "2026-11-01",
                "dateLabelEn": "November 1, 2026",
                "dateLabelAr": "١ نوفمبر ٢٠٢٦",
                "textEn": "During October 20–26, Israeli settlers reportedly attacked Palestinian olive harvesters in Immatin, damaging three agricultural tractors and approximately 20 bags of harvested olives and injuring one Palestinian, according to UN OCHA. On October 22, WAFA also reported that settlers set olive trees on fire near the village while Israeli forces forced farmers from their land and detained a farmer and several workers.",
                "textAr": "خلال الفترة من 20 إلى 26 أكتوبر، أفاد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية بأن مستوطنين إسرائيليين اعتدوا على مزارعين فلسطينيين خلال موسم قطف الزيتون في إماتين، وألحقوا أضرارًا بثلاثة جرارات زراعية ونحو 20 كيسًا من الزيتون المحصود، مما أسفر عن إصابة فلسطيني واحد. وفي 22 أكتوبر، أفادت وكالة وفا بأن مستوطنين أشعلوا النار في أشجار زيتون قرب القرية، بينما أجبرت القوات الإسرائيلية المزارعين على مغادرة أراضيهم واحتجزت مزارعًا وعددًا من العمال.",
                "sources": [
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report, October 29, 2026",
                        "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026"
                    },
                    {
                        "labelEn": "WAFA — October 22, 2026",
                        "labelAr": "وفا — 22 أكتوبر 2026",
                        "url": "https://english.wafa.ps/Pages/Details/176178"
                    },
                    {
                        "labelEn": "WAFA — October 25, 2026",
                        "labelAr": "وفا — 25 أكتوبر 2026",
                        "url": "https://english.wafa.ps/Pages/Details/176252"
                    }
                ]
            }
        ]
    },
    {
        "id": "silwan",
        "nameEn": "Silwan",
        "nameAr": "سلوان",
        "governorateId": "east-jerusalem",
        "governorateEn": "East Jerusalem",
        "governorateAr": "القدس الشرقية",
        "descriptionEn": "Community overview: Silwan, East Jerusalem. Community-specific reporting is being researched.",
        "descriptionAr": "نبذة عن المجتمع: سلوان، القدس الشرقية. يجري البحث عن تغطية خاصة بهذا المجتمع.",
        "sourceUrl": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026",
        "sourcePublicationDate": "2026-10-31",
        "lastVerifiedDate": "2026-11-01",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "other-areas",
        "backgroundEn": "Silwan is a Palestinian neighborhood area of occupied East Jerusalem, immediately south of the Old City and Al-Aqsa Mosque compound. It includes distinct neighborhoods such as Al-Bustan, Batn al-Hawa, Wadi Hilweh, and Wadi Qaddum.\n\nPalestinian families in Silwan have faced longstanding housing insecurity, including demolition orders, restrictions on building permits, and eviction proceedings involving Israeli settler organizations.\n\nUN OCHA documented the forced eviction of Palestinian families in Batn al-Hawa during 2026 and continuing risks of displacement across East Jerusalem.",
        "backgroundAr": "سلوان منطقة فلسطينية في القدس الشرقية المحتلة، تقع مباشرة جنوب البلدة القديمة والمسجد الأقصى. وتضم أحياء متميزة، منها البستان وبطن الهوى ووادي حلوة ووادي قدوم.\n\nتواجه العائلات الفلسطينية في سلوان منذ سنوات انعدام الأمن السكني، بما في ذلك أوامر الهدم والقيود على تراخيص البناء وإجراءات الإخلاء المرتبطة بمنظمات استيطانية إسرائيلية.\n\nووثق مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية إخلاء عائلات فلسطينية قسرًا من بطن الهوى خلال عام 2026، إلى جانب استمرار مخاطر التهجير في أنحاء القدس الشرقية.",
        "concernsEn": "OCHA’s late-October 2026 report described a road gate restricting vehicle access in Wadi ar Rababa, Silwan.",
        "concernsAr": "وصف تقرير أوتشا أواخر أكتوبر 2026 بوابة طريق تقيّد وصول المركبات في وادي الربابة بسلوان.",
        "sources": [
            {
                "labelEn": "UN OCHA — Humanitarian Situation Report, August 28, 2026",
                "labelAr": "أوتشا — تقرير الحالة الإنسانية، 28 أغسطس 2026",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-report-28-august-2026",
                "supportEn": "East Jerusalem evictions and displacement",
                "supportAr": "الإخلاء والتهجير في القدس الشرقية"
            },
            {
                "labelEn": "UN OCHA — Humanitarian Situation Report, 29 October 2026",
                "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026",
                "reportDate": "2026-10-29",
                "publicationDate": "2026-10-31",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "concerns"
                ],
                "supportEn": "Vehicle access",
                "supportAr": "وصول المركبات"
            },
            {
                "labelEn": "UN OCHA — East Jerusalem: the coercive environment, 10 July 2018",
                "labelAr": "أوتشا — القدس الشرقية: البيئة القسرية، 10 يوليو 2018",
                "url": "https://www.ochaopt.org/content/humanitarian-impact-settlements-palestinian-neighbourhoods-east-jerusalem-coercive",
                "reportDate": null,
                "publicationDate": "2018-07-10",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "background"
                ],
                "supportEn": "Silwan and Batan al-Hawa context",
                "supportAr": "السياق الجغرافي لسلوان وبطن الهوى"
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "On December 8, WAFA reported that Israeli police issued fines to several Palestinian residents in the Ein al-Lawza neighborhood. The report did not specify the amounts or individual grounds for the fines.\n\nResidential demolition, financial penalties and military incursions continue to affect Palestinian residents of Silwan in occupied East Jerusalem.\n\nOn December 5, the Palestinian monitoring organization Mo3ta reported that Jerusalem resident Saeed Yousef al-Abbasi was compelled by municipal authorities to demolish his own home in the Karm al-Sheikh neighborhood of Silwan.\n\nThe residence measured approximately 100 square meters. The number of displaced household members was not specified.\n\nMo3ta also recorded a military incursion into Silwan on December 5.\n\nOn December 1, Israeli forces accompanied by municipal personnel entered Silwan. WAFA also reported the establishment of a vehicle inspection checkpoint in Ras al-Amoud.\n\nThe Jerusalem Governorate's monthly report, published December 2, documented 40 demolition and land-leveling operations, 37 reported settler attacks, 19 demolition notices and one eviction order across the governorate during November.\n\nThese figures represent the wider Jerusalem Governorate and are not exclusive to Silwan.\n\nOn December 9, Israeli forces demolished two residential structures belonging to the Milihat family in Beit Hanina and cleared surrounding land. This incident occurred outside Silwan.\n\nEarlier investigations by Human Rights Watch and B'Tselem documented longstanding displacement pressures in Silwan, particularly in Al-Bustan and Batan al-Hawa.\n\nHuman Rights Watch's June 17 investigation highlighted the risk of forced displacement facing more than 2,000 residents, citing research by the Israeli organization Ir Amim.\n\nHousing security, protection from displacement, access to legal remedies and the preservation of Palestinian residential communities remain significant humanitarian concerns.",
            "textAr": "في ٨ ديسمبر، أفادت وكالة «وفا» بأن الشرطة الإسرائيلية فرضت غرامات على عدد من السكان الفلسطينيين في حي عين اللوزة. ولم يحدّد التقرير مبالغ الغرامات أو أسباب فرض كل منها.\n\nولا تزال عمليات هدم المساكن والغرامات المالية والاقتحامات العسكرية تؤثّر في السكان الفلسطينيين في سلوان بالقدس الشرقية المحتلة.\n\nفي ٥ ديسمبر، أفاد مركز الرصد الفلسطيني «معطى» بأن سلطات البلدية أجبرت المقدسي سعيد يوسف العباسي على هدم منزله بنفسه في حي كرم الشيخ بسلوان.\n\nوبلغت مساحة المنزل نحو ١٠٠ متر مربع. ولم يُذكر عدد أفراد الأسرة الذين نزحوا من المنزل.\n\nوسجّل «معطى» أيضًا اقتحامًا عسكريًا لسلوان في ٥ ديسمبر.\n\nفي ١ ديسمبر، دخلت القوات الإسرائيلية سلوان برفقة طواقم البلدية. وأفادت وكالة «وفا» أيضًا بإقامة حاجز لتفتيش المركبات في رأس العمود.\n\nووثّق التقرير الشهري لمحافظة القدس، الصادر في ٢ ديسمبر، ٤٠ عملية هدم وتجريف، و٣٧ اعتداءً أُبلغ عن ارتكاب مستوطنين لها، و١٩ إخطارًا بالهدم، وأمر إخلاء واحدًا في أنحاء المحافظة خلال نوفمبر.\n\nوتخصّ هذه الأرقام محافظة القدس بأكملها ولا تقتصر على سلوان.\n\nفي ٩ ديسمبر، هدمت القوات الإسرائيلية منشأتين سكنيتين تعودان لعائلة مليحات في بيت حنينا، وجرّفت الأرض المحيطة بهما. ووقعت هذه الحادثة خارج سلوان.\n\nووثّقت تحقيقات سابقة لمنظمتي «هيومن رايتس ووتش» و«بتسيلم» ضغوطًا ممتدة تهدّد السكان بالنزوح في سلوان، ولا سيما في حيّي البستان وبطن الهوى.\n\nوسلّط تحقيق «هيومن رايتس ووتش» المنشور في ١٧ يونيو الضوء على خطر التهجير القسري الذي يواجه أكثر من ٢٬٠٠٠ من السكان، استنادًا إلى أبحاث المنظمة الإسرائيلية «عير عميم».\n\nويظل الأمن السكني والحماية من التهجير والوصول إلى سبل الانتصاف القانونية والحفاظ على التجمعات السكنية الفلسطينية من الشواغل الإنسانية المهمة.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "WAFA — December 8, 2026: Fines in Ein al-Lawza and November statistics for Jerusalem Governorate",
                    "labelAr": "وفا — ٨ ديسمبر ٢٠٢٦: غرامات في عين اللوزة وإحصاءات محافظة القدس لشهر نوفمبر",
                    "url": "https://english.wafa.ps/Pages/Details/177673"
                },
                {
                    "labelEn": "Mo3ta — Silwan Community Monitoring Database: December 5 compelled self-demolition and military incursion",
                    "labelAr": "معطى — قاعدة بيانات رصد سلوان: الهدم الذاتي القسري والاقتحام العسكري في ٥ ديسمبر",
                    "url": "https://mo3ta.ps/localities/01kx9jv3sc92rafrcv8pe5bth0"
                },
                {
                    "labelEn": "WAFA French — December 1, 2026: Entry into Silwan and movement restrictions in nearby Jerusalem neighborhoods",
                    "labelAr": "وفا بالفرنسية — ١ ديسمبر ٢٠٢٦: دخول القوات إلى سلوان وقيود الحركة في أحياء القدس المجاورة",
                    "url": "https://french.wafa.ps/Pages/Details/248742"
                },
                {
                    "labelEn": "WAFA — December 9, 2026: Regional context on residential demolitions in Beit Hanina",
                    "labelAr": "وفا — ٩ ديسمبر ٢٠٢٦: سياق إقليمي بشأن هدم منشآت سكنية في بيت حنينا",
                    "url": "https://english.wafa.ps/Pages/Details/177702"
                },
                {
                    "labelEn": "Human Rights Watch — June 17, 2026: Historical investigation into demolitions, evictions and displacement risks",
                    "labelAr": "هيومن رايتس ووتش — ١٧ يونيو ٢٠٢٦: تحقيق سابق بشأن الهدم والإخلاء ومخاطر التهجير",
                    "url": "https://www.hrw.org/news/2026/06/17/east-jerusalem-israel-escalating-home-demolitions-evictions"
                },
                {
                    "labelEn": "B’Tselem — March 22, 2026, updated April 27: Historical documentation of demolitions, evictions and displacement in Silwan",
                    "labelAr": "بتسيلم — ٢٢ مارس ٢٠٢٦، حُدّث في ٢٧ أبريل: توثيق سابق للهدم والإخلاء والتهجير في سلوان",
                    "url": "https://www.btselem.org/jerusalem/202603_judaizing_jerusalem_11_palestinian_families_to_be_evicted_this_month_from_baten_al_hawa_in_silwan"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.22696%2C31.76060%2C35.24696%2C31.78060&layer=mapnik&marker=31.77060%2C35.23696",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=31.77060&mlon=35.23696#map=15/31.77060/35.23696",
            "captionEn": "Approximate Silwan neighborhood location in East Jerusalem, not an exact residential address.",
            "captionAr": "الموقع التقريبي لحي سلوان في القدس الشرقية، وليس عنوانًا سكنيًا دقيقًا.",
            "titleEn": "Approximate Silwan neighborhood location in East Jerusalem",
            "titleAr": "الموقع التقريبي لحي سلوان في القدس الشرقية",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 31.7706,
            "longitude": 35.23696
        },
        "previousReports": [
            {
                "date": "2026-11-26",
                "dateLabelEn": "November 26, 2026",
                "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "Residential demolitions and displacement continued to affect Palestinian families in Silwan this week.\n\nOn November 20, demolition records compiled from UN OCHA data by the Good Shepherd Collective documented the destruction of two structures in Silwan, displacing five residents, including three children.\n\nOCHA's November 26 humanitarian report separately confirmed residential displacement in Al-Bustan during its November 17–23 reporting period. Israeli authorities cited the absence of Israeli-issued construction permits in the demolition cases covered by the report.\n\nEarlier, OCHA documented the displacement of a six-member family in Al-Bustan, including a person with a physical disability.\n\nThese developments follow longstanding housing insecurity. In an April 2026 update, Israeli human rights organization B'Tselem documented 48 home demolitions in Al-Bustan since October 2023 and ongoing eviction proceedings affecting Palestinian families in Batn al-Hawa.\n\nSecure housing, protection from displacement, access to legal assistance and continuity of children's education remain significant humanitarian concerns for Silwan's residents.",
                "textAr": "استمرت عمليات هدم المباني السكنية والنزوح في التأثير على العائلات الفلسطينية في سلوان خلال هذا الأسبوع.\n\nوفي 20 نوفمبر، وثّقت سجلات الهدم التي جمعتها مؤسسة الراعي الصالح من بيانات مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية هدم منشأتين في سلوان، مما أدى إلى تهجير خمسة أشخاص، من بينهم ثلاثة أطفال.\n\nكما أكد التقرير الإنساني الصادر عن المكتب في 26 نوفمبر وقوع حالات نزوح سكني في حي البستان خلال الفترة من 17 إلى 23 نوفمبر. واستندت السلطات الإسرائيلية في حالات الهدم الواردة في التقرير إلى عدم الحصول على تراخيص بناء إسرائيلية.\n\nوفي وقت سابق، وثّق المكتب تهجير عائلة مكونة من ستة أفراد في حي البستان، من بينهم شخص ذو إعاقة جسدية.\n\nوتأتي هذه التطورات في ظل انعدام الأمن السكني المستمر منذ سنوات. ففي تحديث نشرته منظمة بتسيلم الإسرائيلية لحقوق الإنسان في أبريل 2026، وثّقت المنظمة هدم 48 منزلاً في حي البستان منذ أكتوبر 2023، واستمرار إجراءات الإخلاء التي تؤثر على العائلات الفلسطينية في حي بطن الهوى.\n\nويظل توفير السكن الآمن والحماية من التهجير والوصول إلى المساعدة القانونية وضمان استمرار تعليم الأطفال من أبرز المخاوف الإنسانية لسكان سلوان.",
                "emphasizeFinalParagraph": true,
                "sources": [
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report — November 26, 2026",
                        "labelAr": "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — تقرير الحالة الإنسانية — ٢٦ نوفمبر ٢٠٢٦",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-26-november-2026"
                    },
                    {
                        "labelEn": "Good Shepherd Collective — OCHA-Derived Demolition Database",
                        "labelAr": "مؤسسة الراعي الصالح — قاعدة بيانات الهدم المستندة إلى بيانات الأمم المتحدة",
                        "url": "https://goodshepherdcollective.org/"
                    },
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report — November 13, 2026",
                        "labelAr": "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — تقرير الحالة الإنسانية — ١٣ نوفمبر ٢٠٢٦",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-13-november-2026"
                    },
                    {
                        "labelEn": "B'Tselem — Home Demolitions, Evictions and Dispossession in Silwan — Updated April 27, 2026",
                        "labelAr": "بتسيلم — هدم المنازل والإخلاء ومصادرة الممتلكات في سلوان — تحديث ٢٧ أبريل ٢٠٢٦",
                        "url": "https://www.btselem.org/jerusalem/202603_judaizing_jerusalem_11_palestinian_families_to_be_evicted_this_month_from_baten_al_hawa"
                    }
                ]
            },
            {
            "date": "2026-11-19",
            "dateLabelEn": "November 19, 2026",
            "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Palestinian families in Silwan, occupied East Jerusalem, faced further home demolitions during November.\n\nOn November 17, Israeli authorities compelled two residents of Al-Bustan to demolish property, according to a November 18 report by the Palestinian Information Center citing the Jerusalem Governorate. Mohammed Abu Diyab demolished his 60-square-meter home, where he lived with his wife and three children. Shahada Qara'ein was compelled to demolish approximately 50 square meters of storage and parking structures.\n\nEarlier, on November 4, Israeli authorities demolished Suleiman Abu Subaih's home in Al-Bustan. UN OCHA separately documented the displacement of six people in the neighborhood during its November 3–9 reporting period.\n\nThese incidents reflect continuing pressure on Palestinian housing in Silwan. Demolition orders and eviction proceedings affect different neighborhoods and must not be treated as identical cases.\n\nThe immediate concerns are housing security, family displacement, and access to legal protection.",
            "textAr": "واجهت العائلات الفلسطينية في سلوان بالقدس الشرقية المحتلة عمليات هدم إضافية للمنازل خلال نوفمبر.\n\nفي 17 نوفمبر، أجبرت السلطات الإسرائيلية اثنين من سكان حي البستان على هدم ممتلكاتهما، وفقًا لتقرير نشره المركز الفلسطيني للإعلام في 18 نوفمبر نقلًا عن محافظة القدس. وهدم محمد أبو دياب منزله البالغ مساحته 60 مترًا مربعًا، والذي كان يعيش فيه مع زوجته وأطفالهما الثلاثة. كما أُجبر شحادة قرعين على هدم منشآت للتخزين وموقف للمركبات تبلغ مساحتها نحو 50 مترًا مربعًا.\n\nوفي وقت سابق، في 4 نوفمبر، هدمت السلطات الإسرائيلية منزل سليمان أبو صبيح في حي البستان. ووثق مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية بشكل منفصل تهجير ستة أشخاص من الحي خلال فترة التقرير الممتدة من 3 إلى 9 نوفمبر.\n\nتعكس هذه الأحداث استمرار الضغوط على السكن الفلسطيني في سلوان. وتؤثر أوامر الهدم وإجراءات الإخلاء على أحياء مختلفة، ولا ينبغي التعامل معها بوصفها قضايا متطابقة.\n\nوتبقى المخاوف العاجلة أمن السكن وتهجير العائلات والوصول إلى الحماية القانونية.",
            "sources": [
                {
                    "labelEn": "Palestinian Information Center — November 18, 2026",
                    "labelAr": "المركز الفلسطيني للإعلام — 18 نوفمبر 2026",
                    "url": "https://english.palinfo.com/news/2026/11/18/373905/"
                },
                {
                    "labelEn": "UN OCHA — Humanitarian Situation Report, November 13, 2026",
                    "labelAr": "أوتشا — تقرير الحالة الإنسانية، 13 نوفمبر 2026",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-13-november-2026"
                },
                {
                    "labelEn": "WAFA — November 4, 2026",
                    "labelAr": "وفا — 4 نوفمبر 2026",
                    "url": "https://english.wafa.ps/Pages/Details/176654"
                }
            ]
            },
            {
            "date": "2026-11-11",
            "dateLabelEn": "November 11, 2026",
            "dateLabelAr": "١١ نوفمبر ٢٠٢٦",
            "textEn": "On November 4, Israeli forces demolished a Palestinian home in the al-Bustan neighborhood of Silwan, in occupied East Jerusalem. According to WAFA, the 80-square-metre home belonged to Suleiman Abu Subaih and housed him and his wife. Jerusalem Governorate reported that the house had stood for 25 years and that bulldozers damaged roads and uprooted trees while clearing access to the property. The demolition is a documented incident within the November 1–11 reporting period.",
            "textAr": "في 4 نوفمبر، هدمت القوات الإسرائيلية منزلًا فلسطينيًا في حي البستان ببلدة سلوان في القدس الشرقية المحتلة. ووفقًا لوكالة وفا، تبلغ مساحة المنزل 80 مترًا مربعًا، ويعود لسليمان أبو صبيح، وكان يسكنه مع زوجته. وأفادت محافظة القدس بأن المنزل قائم منذ 25 عامًا، وأن الجرافات ألحقت أضرارًا بالطرق واقتلعت أشجارًا أثناء فتح الطريق للوصول إليه. ويُعد الهدم حادثة موثقة خلال فترة التغطية من 1 إلى 11 نوفمبر.",
            "sources": [
                {
                    "labelEn": "WAFA — Silwan home demolition, November 4, 2026",
                    "labelAr": "وفا — هدم منزل في سلوان، 4 نوفمبر 2026",
                    "url": "https://english.wafa.ps/Pages/Details/176654"
                }
            ]
            },
            {
                "date": "2026-11-01",
                "dateLabelEn": "November 1, 2026",
                "dateLabelAr": "١ نوفمبر ٢٠٢٦",
                "textEn": "On October 13, Israeli authorities demolished two Palestinian homes in the Wadi Qaddoum neighborhood of Silwan, south of Jerusalem's Old City, according to WAFA. The homes belonged to members of the al-Salaymeh family. The demolitions occurred amid continuing pressure on Palestinian residents through demolition orders and eviction proceedings. Human Rights Watch has documented the wider threat of displacement in Silwan, particularly in al-Bustan and Batn al-Hawa.",
                "textAr": "في 13 أكتوبر، هدمت السلطات الإسرائيلية منزلين فلسطينيين في حي وادي قدوم بسلوان، جنوب البلدة القديمة في القدس، وفقًا لوكالة وفا. ويعود المنزلان إلى أفراد من عائلة السلايمة. وجاءت عمليتا الهدم في ظل استمرار الضغوط على السكان الفلسطينيين من خلال أوامر الهدم وإجراءات الإخلاء. وقد وثّقت منظمة هيومن رايتس ووتش التهديد الأوسع بالتهجير في سلوان، ولا سيما في حيّي البستان وبطن الهوى.",
                "sources": [
                    {
                        "labelEn": "WAFA — October 13, 2026 — Occupation forces demolish homes of resident and his son in Silwan, Jerusalem",
                        "labelAr": "وفا — 13 أكتوبر 2026 — قوات الاحتلال تهدم منزلي مواطن ونجله في سلوان بالقدس",
                        "url": "https://english.wafa.ps/Pages/Details/175844"
                    },
                    {
                        "labelEn": "Human Rights Watch — June 17, 2026 — East Jerusalem: Israel Escalating Home Demolitions, Evictions",
                        "labelAr": "هيومن رايتس ووتش — 17 يونيو 2026 — القدس الشرقية: إسرائيل تصعّد هدم المنازل وعمليات الإخلاء",
                        "url": "https://www.hrw.org/news/2026/06/17/east-jerusalem-israel-escalating-home-demolitions-evictions"
                    }
                ]
            }
        ]
    },
    {
        "id": "al-walaja",
        "nameEn": "Al-Walaja",
        "nameAr": "الولجة",
        "governorateId": "bethlehem-jerusalem",
        "governorateEn": "Bethlehem/Jerusalem area",
        "governorateAr": "منطقة بيت لحم/القدس",
        "descriptionEn": "Community overview: Al-Walaja, Bethlehem/Jerusalem area. Community-specific reporting is being researched.",
        "descriptionAr": "نبذة عن المجتمع: الولجة، منطقة بيت لحم/القدس. يجري البحث عن تغطية خاصة بهذا المجتمع.",
        "sourceUrl": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026",
        "sourcePublicationDate": "2026-10-31",
        "lastVerifiedDate": "2026-11-01",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "other-areas",
        "backgroundEn": "Al-Walaja (الولجة) is a Palestinian village northwest of Bethlehem, near Jerusalem. Its residents have historically depended on agriculture, olive groves, and surrounding farmland.\n\nThe village extends across Area C and East Jerusalem, with only a small portion of its built-up area in Area B. Israeli planning restrictions, the separation barrier, and demolition orders have placed longstanding pressure on residents' housing and agricultural livelihoods.\n\nAccording to UN OCHA, Israeli authorities demolished 141 Palestinian-owned structures in Al-Walaja between 2014 and August 2026. The village's UNRWA-operated primary school has also faced demolition proceedings.",
        "backgroundAr": "الولجة قرية فلسطينية تقع شمال غرب بيت لحم بالقرب من القدس. وقد اعتمد سكانها تاريخيًا على الزراعة وبساتين الزيتون والأراضي الزراعية المحيطة.\n\nتمتد القرية عبر المنطقة «ج» والقدس الشرقية، بينما يقع جزء صغير فقط من مساحتها العمرانية ضمن المنطقة «ب». وقد فرضت قيود التخطيط الإسرائيلية والجدار الفاصل وأوامر الهدم ضغوطًا طويلة الأمد على مساكن السكان ومصادر رزقهم الزراعية.\n\nووفقًا لمكتب الأمم المتحدة لتنسيق الشؤون الإنسانية، هدمت السلطات الإسرائيلية 141 منشأة فلسطينية في الولجة بين عام 2014 وأغسطس 2026. كما واجهت المدرسة الأساسية التابعة للأونروا في القرية إجراءات هدم.",
        "concernsEn": "OCHA’s 20–26 October 2026 account includes residential demolitions in Al-Walaja for lacking Israeli-issued building permits.",
        "concernsAr": "يتضمّن تقرير أوتشا عن 20–26 أكتوبر 2026 هدم مبانٍ سكنية في الولجة لعدم وجود تراخيص بناء إسرائيلية.",
        "sources": [
            {
                "labelEn": "UN OCHA — Humanitarian Situation Report, August 7, 2026",
                "labelAr": "أوتشا — تقرير الحالة الإنسانية، 7 أغسطس 2026",
                "url": "https://container.ochaopt.org/content/humanitarian-situation-report-7-august-2026",
                "supportEn": "Demolitions and community background",
                "supportAr": "عمليات الهدم وخلفية المجتمع"
            },
            {
                "labelEn": "UN OCHA — Humanitarian Situation Report, 29 October 2026",
                "labelAr": "أوتشا — تقرير الحالة الإنسانية، 29 أكتوبر 2026",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-report-29-october-2026",
                "reportDate": "2026-10-29",
                "publicationDate": "2026-10-31",
                "reviewedOn": "2026-11-01",
                "supports": [
                    "concerns"
                ],
                "supportEn": "Residential demolitions",
                "supportAr": "هدم مبانٍ سكنية"
            },
            {
                "labelEn": "UNRWA — Al-Walaja Mini Profile, January 2012 (European Parliament copy)",
                "labelAr": "الأونروا — ملف الولجة الموجز، يناير 2012 (نسخة البرلمان الأوروبي)",
                "url": "https://www.europarl.europa.eu/meetdocs/2009_2014/documents/droi/dv/910_aiwalaja_/910_aiwalaja_en.pdf",
                "reportDate": null,
                "publicationDate": null,
                "reviewedOn": "2026-11-01",
                "supports": [
                    "background"
                ],
                "supportEn": "1948 displacement and village geography",
                "supportAr": "التهجير عام 1948 وجغرافية القرية",
                "publicationPeriod": "2012-01"
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Housing security, agricultural property and the risk of displacement remain significant humanitarian concerns for residents of Al-Walaja, northwest of Bethlehem.\n\nOn December 2, WAFA covered the release of the Jerusalem Governorate’s November monitoring report.\n\nThe report documented 40 demolition and land-leveling operations across the governorate during November. This figure applies to the wider governorate and must not be interpreted as an Al-Walaja-specific total.\n\nThe latest detailed village-specific incident identified in the sources reviewed occurred on November 17, before the current reporting period.\n\nAccording to Al-Walaja Village Council head Khader al-Araj, Israeli forces demolished the inhabited 50-square-meter home of Jamal Ismail Absiyeh in the Ein Juweiza area.\n\nThe residence had previously been demolished approximately one year earlier and subsequently rebuilt.\n\nA staircase structure belonging to Adel Abu Srour's home was also demolished. The authorities cited the absence of building permits.\n\nDuring the operation, several residents reportedly suffered tear gas inhalation, and Israeli forces arrested Omar Hajjajleh, aged 58. His subsequent detention status has not been established.\n\nEarlier, on October 28, Israeli forces demolished a three-story residential building belonging to the Rabah family, affecting five families comprising 12 residents.\n\nAccording to WAFA, approximately 500 square meters of agricultural land were also bulldozed. More than 50 olive and other fruit-bearing trees were reportedly uprooted, alongside damage to retaining walls and water storage infrastructure.\n\nElsewhere in Bethlehem governorate, December 8 reporting documented the establishment of a settler caravan and livestock enclosure on Palestinian land in Al-Ubeidiya.\n\nThe December 10 daily monitoring report published by the PLO Negotiations Affairs Department also documented movement restrictions affecting transportation across Bethlehem governorate.\n\nThese developments provide regional context and did not occur within Al-Walaja itself.\n\nNo new village-specific incident occurring between November 27 and December 10 was established in the sources reviewed.\n\nThe protection of residential property, access to agricultural land, housing stability and the circumstances of previously displaced families remain important humanitarian concerns.",
            "textAr": "لا يزال أمن السكن وحماية الممتلكات الزراعية وخطر التهجير من أبرز الشواغل الإنسانية لسكان الولجة، شمال غرب بيت لحم.\n\nفي 2 ديسمبر، غطّت وكالة وفا صدور تقرير الرصد الشهري لمحافظة القدس عن شهر نوفمبر.\n\nووثّق التقرير 40 عملية هدم وتجريف في أنحاء المحافظة خلال نوفمبر. ويخصّ هذا الرقم المحافظة ككل، ولا يمثّل حصيلة خاصة بالولجة.\n\nووقعت أحدث حادثة موثّقة بالتفصيل داخل القرية في المصادر التي جرت مراجعتها في 17 نوفمبر، قبل فترة التقرير الحالية.\n\nوبحسب رئيس مجلس قروي الولجة خضر الأعرج، هدمت القوات الإسرائيلية منزل جمال إسماعيل عبسية المأهول في منطقة عين جويزة، والبالغة مساحته 50 مترًا مربعًا.\n\nوكان المنزل قد هُدم قبل نحو عام، ثم أُعيد بناؤه.\n\nكما هُدم درج تابع لمنزل عادل أبو سرور. وعزت السلطات الهدم إلى عدم وجود تراخيص بناء.\n\nوأُفيد بأن عددًا من السكان أصيبوا بحالات اختناق جراء استنشاق الغاز المسيل للدموع أثناء العملية، واعتقلت القوات الإسرائيلية عمر حجاجلة، البالغ من العمر 58 عامًا. ولم يتسنّ التحقق من وضعه لاحقًا.\n\nوقبل ذلك، في 28 أكتوبر، هدمت القوات الإسرائيلية مبنى سكنيًا من ثلاثة طوابق يعود لعائلة رباح، ما أثّر على خمس عائلات تضمّ 12 شخصًا.\n\nوبحسب وكالة وفا، جُرّف أيضًا نحو 500 متر مربع من الأراضي الزراعية. وأُفيد باقتلاع أكثر من 50 شجرة زيتون وغيرها من الأشجار المثمرة، إلى جانب إلحاق أضرار بالجدران الاستنادية ومنشآت تخزين المياه.\n\nوفي أماكن أخرى من محافظة بيت لحم، وثّقت تقارير بتاريخ 8 ديسمبر وضع كرفان للمستوطنين وإقامة حظيرة للمواشي على أرض فلسطينية في العبيدية.\n\nووثّق تقرير الرصد اليومي الذي نشرته دائرة شؤون المفاوضات في 10 ديسمبر أيضًا قيودًا على الحركة أثّرت على التنقّل في أنحاء محافظة بيت لحم.\n\nوتوفّر هذه التطورات سياقًا على مستوى المحافظة، إذ وقعت خارج الولجة.\n\nولم تثبت المصادر التي جرت مراجعتها وقوع حادثة جديدة داخل القرية تحديدًا بين 27 نوفمبر و10 ديسمبر.\n\nوتظلّ حماية الممتلكات السكنية، والوصول إلى الأراضي الزراعية، والاستقرار السكني، وأوضاع العائلات التي سبق تهجيرها من الشواغل الإنسانية المهمة.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "WAFA Arabic — December 2, 2026 — Jerusalem Governorate’s November figures",
                    "labelAr": "وفا بالعربية — ٢ ديسمبر ٢٠٢٦ — حصيلة الرصد لشهر نوفمبر في محافظة القدس",
                    "url": "https://www.wafa.ps/news/2026/12/2/محافظة-القدس-5282-مستعمرا-اقتحموا-الأقصى-و40"
                },
                {
                    "labelEn": "PLO Negotiations Affairs Department — December 10, 2026 — Movement restrictions in Bethlehem governorate",
                    "labelAr": "دائرة شؤون المفاوضات — ١٠ ديسمبر ٢٠٢٦ — قيود الحركة في محافظة بيت لحم",
                    "url": "https://www.nad.ps/ar/violations-reports/التقارير-اليومية/التقارير-اليومية-كانون-الإول-10-2026"
                },
                {
                    "labelEn": "WAFA — December 8, 2026 — Settler caravan and livestock enclosure in Al-Ubeidiya",
                    "labelAr": "وفا — ٨ ديسمبر ٢٠٢٦ — كرفان للمستوطنين وحظيرة للمواشي في العبيدية",
                    "url": "https://english.wafa.ps/Pages/Details/177688"
                },
                {
                    "labelEn": "WAFA English — November 17, 2026 — Residential demolitions, arrest and reported tear gas inhalation in Al-Walaja",
                    "labelAr": "وفا بالإنجليزية — ١٧ نوفمبر ٢٠٢٦ — هدم سكني واعتقال وحالات اختناق مُبلّغ عنها في الولجة",
                    "url": "https://english.wafa.ps/Pages/Details/177039"
                },
                {
                    "labelEn": "WAFA Arabic — October 28, 2026 — Residential demolition and agricultural damage in Al-Walaja",
                    "labelAr": "وفا بالعربية — ٢٨ أكتوبر ٢٠٢٦ — هدم مبنى سكني وأضرار زراعية في الولجة",
                    "url": "https://www.wafa.ps/news/2026/10/28/الاحتلال-يهدم-بناية-سكنية-ويجرف-أرضا-في"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.15139%2C31.72067%2C35.17139%2C31.74067&layer=mapnik&marker=31.73067%2C35.16139",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=31.73067&mlon=35.16139#map=15/31.73067/35.16139",
            "captionEn": "Approximate Al-Walaja village location in Bethlehem Governorate, not an exact residential address.",
            "captionAr": "الموقع التقريبي لقرية الولجة في محافظة بيت لحم، وليس عنوانًا سكنيًا دقيقًا.",
            "titleEn": "Approximate Al-Walaja village location in Bethlehem Governorate",
            "titleAr": "الموقع التقريبي لقرية الولجة في محافظة بيت لحم",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 31.73067,
            "longitude": 35.16139
        },
        "previousReports": [
            {
                "date": "2026-11-26",
                "dateLabelEn": "November 26, 2026",
                "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
                "paragraphs": true,
                "textEn": "Residential displacement and destruction of agricultural infrastructure remain pressing humanitarian concerns in Al-Walaja.\n\nIn its November 26 humanitarian report, UN OCHA documented displacement associated with demolitions in Al-Walaja's Ein Jweizeh area during the November 17–23 reporting period.\n\nDemolition records compiled from OCHA data identify four structures demolished in Al-Walaja on November 17, displacing four residents, including two children.\n\nOn the same date, WAFA reported that Israeli forces demolished an occupied 50-square-meter house and a staircase attached to another residence in Ein Huwaiza, citing the absence of construction permits. The village council chairman also reported movement restrictions and the arrest of a resident during the operation.\n\nThese developments follow the October 28 demolition of a residential building accommodating five families. Agricultural damage reported that day included the destruction of water tanks and the uprooting of more than 50 fruit-bearing trees.\n\nHousing security, agricultural livelihoods, water infrastructure and access to legal assistance remain important priorities for Al-Walaja's residents.",
                "textAr": "يظل النزوح السكني وتدمير البنية التحتية الزراعية من أبرز المخاوف الإنسانية الملحة في قرية الولجة.\n\nوفي تقريره الإنساني الصادر في 26 نوفمبر، وثّق مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية حالات نزوح مرتبطة بعمليات الهدم في منطقة عين جويزة بالولجة خلال الفترة من 17 إلى 23 نوفمبر.\n\nوتشير سجلات الهدم المستندة إلى بيانات المكتب إلى هدم أربع منشآت في الولجة بتاريخ 17 نوفمبر، مما أدى إلى تهجير أربعة أشخاص، من بينهم طفلان.\n\nوفي اليوم نفسه، أفادت وكالة وفا بأن القوات الإسرائيلية هدمت منزلاً مأهولاً تبلغ مساحته 50 متراً مربعاً وبيت درج تابعاً لمنزل آخر في منطقة عين حويزة، بحجة عدم الحصول على تراخيص البناء. كما أفاد رئيس المجلس القروي بفرض قيود على حركة السكان واعتقال أحد المواطنين خلال العملية.\n\nوتأتي هذه التطورات عقب هدم بناية سكنية كانت تؤوي خمس عائلات في 28 أكتوبر. وشملت الأضرار الزراعية التي أُبلغ عنها في ذلك اليوم تدمير خزانات مياه واقتلاع أكثر من 50 شجرة مثمرة.\n\nويظل الأمن السكني وحماية سبل العيش الزراعية والبنية التحتية للمياه والوصول إلى المساعدة القانونية من الأولويات المهمة لسكان الولجة.",
                "emphasizeFinalParagraph": true,
                "sources": [
                    {
                        "labelEn": "UN OCHA — Humanitarian Situation Report — November 26, 2026",
                        "labelAr": "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — تقرير الحالة الإنسانية — ٢٦ نوفمبر ٢٠٢٦",
                        "url": "https://www.ochaopt.org/content/humanitarian-situation-report-26-november-2026"
                    },
                    {
                        "labelEn": "Good Shepherd Collective — OCHA-Derived Demolition Database",
                        "labelAr": "مؤسسة الراعي الصالح — قاعدة بيانات الهدم المستندة إلى بيانات الأمم المتحدة",
                        "url": "https://goodshepherdcollective.org/"
                    },
                    {
                        "labelEn": "Palestinian Information Center — Demolitions in Al-Walaja — November 17, 2026",
                        "labelAr": "المركز الفلسطيني للإعلام — عمليات الهدم في الولجة — ١٧ نوفمبر ٢٠٢٦",
                        "url": "https://english.palinfo.com/news/2026/11/17/373865/"
                    },
                    {
                        "labelEn": "WAFA — Residential Building Demolished and Agricultural Land Bulldozed in Al-Walaja — October 28, 2026",
                        "labelAr": "وفا — الاحتلال يهدم بناية سكنية ويجرف أرضا في الولجة — ٢٨ أكتوبر ٢٠٢٦",
                        "url": "https://azure.wafa.ps/news/2026/10/28/%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D9%84%D8%A7%D9%84-%D9%8A%D9%87%D8%AF%D9%85-%D8%A8%D9%86%D8%A7%D9%8A%D8%A9-%D8%B3%D9%83%D9%86%D9%8A%D8%A9-%D9%88%D9%8A%D8%AC%D8%B1%D9%81-%D8%A3%D8%B1%D8%B6%D8%A7-%D9%81%D9%8A-%D8%A7%D9%84%D9%88%D9%84%D8%AC%D8%A9-156918"
                    }
                ]
            },
            {
            "date": "2026-11-19",
            "dateLabelEn": "November 19, 2026",
            "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Israeli forces demolished an inhabited Palestinian home in Al-Walaja, northwest of Bethlehem, on November 17.\n\nAccording to WAFA, citing village council head Khader Al-Araj, the 50-square-meter home belonged to Jamal Ismail Absiyeh. Israeli authorities had demolished it approximately a year earlier, and its owner had rebuilt it. Forces also demolished a staircase adjoining Adel Abu Srour's home, citing the absence of building permits.\n\nDuring the operation in Ein Huwayza, Israeli forces closed the area, restricted residents' movement, and fired tear gas and stun grenades. Several residents reportedly suffered from tear gas inhalation. Soldiers also detained 58-year-old Omar Hajjajleh near the demolished home.\n\nThe incident follows longstanding demolition pressure in Al-Walaja. UN OCHA reported in August that Israeli authorities had demolished 141 Palestinian-owned structures in the village since 2014.\n\nThe immediate concerns are housing security, detention, and protection of residents facing further demolition orders.",
            "textAr": "هدمت القوات الإسرائيلية منزلًا فلسطينيًا مأهولًا في قرية الولجة شمال غرب بيت لحم يوم 17 نوفمبر.\n\nووفقًا لوكالة وفا، نقلًا عن رئيس مجلس قروي الولجة خضر الأعرج، فإن المنزل البالغة مساحته 50 مترًا مربعًا يعود إلى جمال إسماعيل أبسيّة. وكانت السلطات الإسرائيلية قد هدمته قبل نحو عام، ثم أعاد صاحبه بناءه. كما هدمت القوات درجًا ملاصقًا لمنزل عادل أبو سرور، بحجة عدم وجود تراخيص بناء.\n\nوخلال العملية في منطقة عين الحويزة، أغلقت القوات الإسرائيلية المنطقة وقيّدت حركة السكان وأطلقت قنابل الغاز المسيل للدموع والقنابل الصوتية. وأصيب عدد من السكان بحالات اختناق جراء استنشاق الغاز، وفقًا للتقارير. كما اعتقل الجنود عمر حجاجلة، البالغ من العمر 58 عامًا، بالقرب من المنزل المهدوم.\n\nيأتي الحادث في سياق ضغوط طويلة الأمد بسبب عمليات الهدم في الولجة. وأفاد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية في أغسطس بأن السلطات الإسرائيلية هدمت 141 منشأة فلسطينية في القرية منذ عام 2014.\n\nوتبقى المخاوف العاجلة أمن السكن والاعتقالات وحماية السكان الذين يواجهون أوامر هدم إضافية.",
            "sources": [
                {
                    "labelEn": "WAFA — November 17, 2026",
                    "labelAr": "وفا — 17 نوفمبر 2026",
                    "url": "https://english.wafa.ps/Pages/Details/177031"
                },
                {
                    "labelEn": "Palestinian Information Center — November 17, 2026",
                    "labelAr": "المركز الفلسطيني للإعلام — 17 نوفمبر 2026",
                    "url": "https://english.palinfo.com/news/2026/11/17/373865/"
                }
            ]
            },
            {
            "date": "2026-11-11",
            "dateLabelEn": "November 11, 2026",
            "dateLabelAr": "١١ نوفمبر ٢٠٢٦",
            "textEn": "No additional incident specifically in Al-Walaja was confirmed for November 1–11 in the sources reviewed. The latest detailed report identified was published October 28, when WAFA reported that Israeli forces demolished a three-story residential building housing five families, comprising 12 people, northwest of Bethlehem. The report also described the uprooting of more than 50 fruit trees, damage to agricultural land, and the destruction of water tanks and other structures. These are October events, retained as historical context rather than presented as new November incidents.",
            "textAr": "لم يتم تأكيد وقوع حادثة إضافية محددة في قرية الولجة خلال الفترة من 1 إلى 11 نوفمبر في المصادر التي تمت مراجعتها. ونُشر أحدث تقرير مفصل تم العثور عليه في 28 أكتوبر، حين أفادت وكالة وفا بأن القوات الإسرائيلية هدمت مبنى سكنيًا من ثلاثة طوابق كان يؤوي خمس عائلات تضم 12 شخصًا شمال غرب بيت لحم. كما وصف التقرير اقتلاع أكثر من 50 شجرة مثمرة، وإلحاق أضرار بأراضٍ زراعية، وتدمير خزانات مياه ومنشآت أخرى. وهذه أحداث وقعت في أكتوبر، وتُذكر بوصفها سياقًا تاريخيًا لا حوادث جديدة في نوفمبر.",
            "sources": [
                {
                    "labelEn": "WAFA — Al-Walaja demolition, October 28, 2026 (historical context)",
                    "labelAr": "وفا — الهدم في الولجة، 28 أكتوبر 2026 (سياق تاريخي)",
                    "url": "https://english.wafa.ps/Pages/Details/176410"
                }
            ]
            },
            {
                "date": "2026-11-01",
                "dateLabelEn": "November 1, 2026",
                "dateLabelAr": "١ نوفمبر ٢٠٢٦",
                "textEn": "On October 20, Israeli forces demolished an inhabited two-story home in the Ein al-Juwaiza area of Al-Walaja, northwest of Bethlehem. On October 28, another three-story residential building housing five families, comprising 12 people, was demolished. Local reporting also described the uprooting of more than 50 olive and almond trees, destruction of water tanks, and damage to agricultural infrastructure. Both incidents were reported by WAFA, citing a local community activist.",
                "textAr": "في 20 أكتوبر، هدمت القوات الإسرائيلية منزلًا مأهولًا من طابقين في منطقة عين الجويزة بقرية الولجة شمال غرب بيت لحم. وفي 28 أكتوبر، هُدم مبنى سكني آخر مكوّن من ثلاثة طوابق، كان يؤوي خمس عائلات تضم 12 شخصًا. كما أفادت تقارير محلية باقتلاع أكثر من 50 شجرة زيتون ولوز، وتدمير خزانات مياه وإلحاق أضرار بالبنية التحتية الزراعية. ونقلت وكالة وفا تفاصيل الحادثتين عن ناشط محلي في القرية.",
                "sources": [
                    {
                        "labelEn": "WAFA — October 20, 2026 — Israeli forces demolish inhabited home in al-Walaja northwest of Bethlehem",
                        "labelAr": "وفا — 20 أكتوبر 2026 — القوات الإسرائيلية تهدم منزلًا مأهولًا في الولجة شمال غرب بيت لحم",
                        "url": "https://english.wafa.ps/Pages/Details/176132"
                    },
                    {
                        "labelEn": "WAFA — October 28, 2026 — Israeli forces demolish residential building, uproot 50 fruit trees near Bethlehem",
                        "labelAr": "وفا — 28 أكتوبر 2026 — القوات الإسرائيلية تهدم مبنى سكنيًا وتقتلع 50 شجرة مثمرة قرب بيت لحم",
                        "url": "https://english.wafa.ps/Pages/Details/176410"
                    }
                ]
            }
        ]
    },
{
    "id": "jericho",
    "nameEn": "Jericho",
    "nameAr": "أريحا",
    "regionId": "jericho-jordan-valley",
    "governorateId": "jericho",
    "governorateEn": "Jericho & Jordan Valley",
    "governorateAr": "أريحا والأغوار",
    "descriptionEn": "Community overview: Jericho, Jericho & Jordan Valley.",
    "descriptionAr": "نبذة عن المجتمع: أريحا، أريحا والأغوار.",
    "sourceUrl": null,
    "sourcePublicationDate": null,
    "lastVerifiedDate": null,
    "featureAnchor": null,
    "imagePath": null,
    "backgroundEn": "Jericho (أريحا) is a Palestinian city in the Jordan Valley, east of Jerusalem and near the Jordan River. Its oasis, fertile agricultural land, and natural springs have supported human settlement for thousands of years.\n\nNorthwest of the modern city lies Ancient Jericho/Tell es-Sultan, an archaeological site with evidence of settlement dating back more than 10,000 years. UNESCO inscribed it on the World Heritage List in 2023.\n\nToday, Jericho is an important residential, agricultural, and cultural center. Its residents depend on access to roads, water, farmland, and services connecting the city with surrounding communities.",
    "backgroundAr": "أريحا مدينة فلسطينية تقع في غور الأردن، شرق القدس وبالقرب من نهر الأردن. وقد ساعدت واحتها وأراضيها الزراعية الخصبة وينابيعها الطبيعية على استمرار الاستيطان البشري فيها منذ آلاف السنين.\n\nتقع إلى الشمال الغربي من المدينة الحديثة أريحا القديمة/تل السلطان، وهو موقع أثري يحتوي على أدلة على الاستيطان البشري تعود إلى أكثر من عشرة آلاف عام. وأدرجته اليونسكو على قائمة التراث العالمي عام 2023.\n\nوتُعد أريحا اليوم مركزًا سكنيًا وزراعيًا وثقافيًا مهمًا. ويعتمد سكانها على الوصول إلى الطرق والمياه والأراضي الزراعية والخدمات التي تربط المدينة بالتجمعات المحيطة بها.",
    "concernsEn": null,
    "concernsAr": null,
    "sources": [
        {
            "labelEn": "UNESCO — Ancient Jericho/Tell es-Sultan",
            "labelAr": "اليونسكو — أريحا القديمة/تل السلطان",
            "url": "https://whc.unesco.org/en/list/1687",
            "supportEn": "Ancient Jericho and World Heritage designation",
            "supportAr": "أريحا القديمة وإدراجها ضمن التراث العالمي"
        },
        {
            "labelEn": "GeoNames — approximate location of Jericho",
            "labelAr": "GeoNames — الموقع التقريبي لـأريحا",
            "url": "https://www.geonames.org/284899/jericho.html",
            "supportEn": "Approximate geographic coordinates",
            "supportAr": "الإحداثيات الجغرافية التقريبية"
        }
    ],
    "reportingStart": {
        "date": "2026-11-20",
        "labelEn": "November 20, 2026",
        "labelAr": "٢٠ نوفمبر ٢٠٢٦"
    },
    "weeklyRecap": {
        "date": "2026-12-10",
        "dateLabelEn": "December 10, 2026",
        "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
        "paragraphs": true,
        "textEn": "Military detentions, residential demolitions, restrictions on land use and reported attacks on religious sites have affected Jericho and surrounding communities during the current reporting period.\n\nOn December 3, Israeli forces detained approximately 20 Palestinians across Jericho city, Aqabat Jaber Refugee Camp and al-Duyuk al-Tahta village.\n\nEid Barahmeh, director of the Palestinian Prisoners' Club in Jericho and the Jordan Valley, told WAFA that detainees were taken to a temporary interrogation location on Al-Maghtas Street, east of Jericho, where they were reportedly physically assaulted before being released.\n\nWAFA listed Suleiman Abu Rumi, Mohammad Awad and Khaled Barahmeh among the detainees from Jericho city. The article also lists the name Mohammad Awad under Aqabat Jaber and does not clarify whether these entries refer to the same person.\n\nOther identified detainees were listed under Aqabat Jaber and al-Duyuk al-Tahta. The approximate total of 20 applies to the wider operation, not Jericho city alone.\n\nOn December 1, UN OCHA documented a reported settler arson attack targeting the Monastery of Saint Chariton in the Ein Fara area of Jerusalem governorate, near Jericho. The incident formed part of a series of attacks on Christian religious sites that day.\n\nOn December 7, the Palestinian Colonization and Wall Resistance Commission reported that Israeli authorities had declared an expansion of approximately 387 dunums to the Ein Fashkha nature reserve along the western Dead Sea shoreline. According to the commission, the declaration was signed on November 26 and takes effect 60 days after publication.\n\nThe commission expressed concern about additional restrictions on Palestinian construction, farming, grazing and infrastructure development.\n\nOn December 9, WAFA reported the demolition of several homes belonging to the al-Rashaydeh Bedouin community near al-Nuwei'ma, north of Jericho. A settlement outpost had reportedly been established nearby on December 2.\n\nThese regional developments highlight continuing concerns regarding civilian safety, housing security, agricultural livelihoods, religious freedom and access to due process.",
        "textAr": "شهدت أريحا والتجمعات المحيطة بها خلال فترة التقرير الحالي احتجازات نفّذتها القوات العسكرية، وعمليات هدم لمساكن، وقيودًا على استخدام الأراضي، واعتداءات أُبلغ عنها على مواقع دينية.\n\nفي ٣ ديسمبر، احتجزت القوات الإسرائيلية نحو ٢٠ فلسطينيًا في مدينة أريحا ومخيم عقبة جبر للاجئين وقرية الديوك التحتا.\n\nوقال عيد براهمة، مدير نادي الأسير الفلسطيني في أريحا والأغوار، لوكالة «وفا» إن المحتجزين نُقلوا إلى موقع مؤقت للتحقيق الميداني في شارع المغطس شرق أريحا، حيث أفاد بأنهم تعرّضوا لاعتداء جسدي قبل الإفراج عنهم.\n\nوأدرجت وكالة «وفا» سليمان أبو رومي ومحمد عوض وخالد براهمة ضمن المحتجزين من مدينة أريحا. كما أورد التقرير اسم محمد عوض ضمن قائمة مخيم عقبة جبر، دون توضيح ما إذا كان الاسمان يشيران إلى الشخص نفسه.\n\nوأُدرج محتجزون آخرون عُرفت أسماؤهم ضمن قائمتي مخيم عقبة جبر والديوك التحتا. ويشمل العدد التقريبي، وهو ٢٠ محتجزًا، العملية في المناطق الثلاث، ولا يقتصر على مدينة أريحا.\n\nووثّق مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية (أوتشا) هجومًا بالحرق نُسب إلى مستوطنين واستهدف في ١ ديسمبر دير القديس خاريطون في منطقة عين فارة بمحافظة القدس، قرب أريحا. وجاء الحادث ضمن سلسلة اعتداءات على مواقع دينية مسيحية في ذلك اليوم.\n\nوفي ٧ ديسمبر، أفادت هيئة مقاومة الجدار والاستيطان الفلسطينية بأن السلطات الإسرائيلية أعلنت توسيع محمية عين فشخة الطبيعية بنحو ٣٨٧ دونمًا على الشاطئ الغربي للبحر الميت. وبحسب الهيئة، وُقّع الإعلان في ٢٦ نوفمبر ويدخل حيّز التنفيذ بعد ٦٠ يومًا من نشره.\n\nوأعربت الهيئة عن قلقها من فرض قيود إضافية على البناء والزراعة والرعي وتطوير البنية التحتية للفلسطينيين.\n\nوفي ٩ ديسمبر، أفادت وكالة «وفا» بهدم عدة منازل تعود لتجمع عرب الرشايدة البدوي قرب النويعمة شمال أريحا. وأُفيد بإقامة بؤرة استيطانية في المنطقة القريبة في ٢ ديسمبر.\n\nوتسلّط هذه التطورات الإقليمية الضوء على استمرار المخاوف بشأن سلامة المدنيين والأمن السكني وسبل العيش الزراعية والحرية الدينية وضمان الإجراءات القانونية الواجبة.",
        "emphasizeFinalParagraph": true,
        "sources": [
            {
                "labelEn": "WAFA — December 3, 2026: Detentions, reported assaults and releases across Jericho and neighboring communities",
                "labelAr": "وفا — ٣ ديسمبر ٢٠٢٦: احتجازات واعتداءات أُبلغ عنها وإفراج عن محتجزين في أريحا والتجمعات المجاورة",
                "url": "https://english.wafa.ps/Pages/Details/177544"
            },
            {
                "labelEn": "Sawa News Agency — December 3, 2026: Additional reporting on identified detainees and their communities",
                "labelAr": "وكالة سوا الإخبارية — ٣ ديسمبر ٢٠٢٦: تغطية إضافية لأسماء المحتجزين والتجمعات التي ينتمون إليها",
                "url": "https://palsawa.com/en/palestinian-news/2026/12/03/israeli-forces-detain-assault-20-palestinians-in-jericho-field-interrogations"
            },
            {
                "labelEn": "UN OCHA — December 3, 2026: Humanitarian situation report on attacks on Christian religious sites",
                "labelAr": "أوتشا — ٣ ديسمبر ٢٠٢٦: تقرير الوضع الإنساني بشأن الاعتداءات على مواقع دينية مسيحية",
                "url": "https://www.ochaopt.org/content/humanitarian-situation-report-3-december-2026"
            },
            {
                "labelEn": "WAFA — December 7, 2026: Ein Fashkha nature reserve expansion declaration",
                "labelAr": "وفا — ٧ ديسمبر ٢٠٢٦: إعلان توسيع محمية عين فشخة الطبيعية",
                "url": "https://english.wafa.ps/Pages/Details/177655"
            },
            {
                "labelEn": "Anadolu — December 8, 2026: Ein Fashkha declaration and effective-date rule",
                "labelAr": "الأناضول — ٨ ديسمبر ٢٠٢٦: إعلان توسيع محمية عين فشخة وموعد سريانه",
                "url": "https://m.aa.com.tr/en/middle-east/israel-expands-boundaries-of-nature-reserve-in-occupied-west-bank/4151341"
            },
            {
                "labelEn": "WAFA — December 9, 2026: Demolitions of al-Rashaydeh homes near al-Nuwei’ma",
                "labelAr": "وفا — ٩ ديسمبر ٢٠٢٦: هدم منازل لعرب الرشايدة قرب النويعمة",
                "url": "https://english.wafa.ps/Pages/Details/177704"
            }
        ]
    },
    "previousReports": [
        {
            "date": "2026-11-26",
            "dateLabelEn": "November 26, 2026",
            "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "On November 20, Israeli forces conducted a military incursion into Jericho's Al-Bayader neighborhood. According to local sources cited by WAFA, soldiers fired live ammunition, injuring a young Palestinian in the foot. He was transported to Jericho Governmental Hospital for treatment.\n\nThe incident comes amid heightened tensions surrounding settlement expansion on the city's outskirts.\n\nOn November 21, Associated Press published an investigation into developments in neighboring al-Duyuk al-Tahta, where Israeli settlers moved into eight Palestinian residential properties on November 4. The settlers maintain that they purchased the properties, while Palestinian residents and human rights organizations dispute the legitimacy of the transactions.\n\nResidents interviewed by Associated Press described restrictions on agricultural access and increasing intimidation. These developments follow the fatal shooting of 72-year-old Fadda Fheidat on November 16. The Israeli military acknowledged that she was likely struck by gunfire from an Israeli civilian.\n\nResidential safety, agricultural access and protection of civilian movement remain significant concerns for Jericho and its surrounding communities.",
            "textAr": "في 20 نوفمبر، نفذت القوات الإسرائيلية اقتحاماً عسكرياً في حي البيادر بمدينة أريحا. ووفقاً لمصادر محلية نقلت عنها وكالة وفا، أطلق الجنود الرصاص الحي، مما أدى إلى إصابة شاب فلسطيني في قدمه. ونُقل إلى مستشفى أريحا الحكومي لتلقي العلاج.\n\nوتأتي هذه الحادثة في ظل تصاعد التوترات المرتبطة بالتوسع الاستيطاني على أطراف المدينة.\n\nوفي 21 نوفمبر، نشرت وكالة أسوشيتد برس تحقيقاً حول التطورات في منطقة الديوك التحتا المجاورة، حيث انتقل مستوطنون إسرائيليون إلى ثمانية منازل فلسطينية في 4 نوفمبر. ويقول المستوطنون إنهم اشتروا هذه العقارات، بينما يشكك السكان الفلسطينيون ومنظمات حقوق الإنسان في شرعية عمليات البيع.\n\nووصف سكان قابلتهم الوكالة القيود المفروضة على الوصول إلى الأراضي الزراعية وتزايد أعمال الترهيب. وتأتي هذه التطورات عقب مقتل المواطنة فضة فهيدات، البالغة من العمر 72 عاماً، بالرصاص في 16 نوفمبر. وأقر الجيش الإسرائيلي بأنها أصيبت على الأرجح بنيران أطلقها مدني إسرائيلي.\n\nوتظل سلامة السكان والوصول إلى الأراضي الزراعية وحماية حرية حركة المدنيين من أبرز المخاوف التي تواجه أريحا والتجمعات المحيطة بها.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "WAFA — Palestinian Youth Shot and Injured in Jericho — November 20, 2026",
                    "labelAr": "وفا — إصابة شاب فلسطيني برصاص القوات الإسرائيلية في أريحا — ٢٠ نوفمبر ٢٠٢٦",
                    "url": "https://english.wafa.ps/Pages/Details/177148"
                },
                {
                    "labelEn": "Associated Press — Settlement Expansion and Violence on Jericho's Outskirts — November 21, 2026",
                    "labelAr": "أسوشيتد برس — التوسع الاستيطاني والعنف على أطراف أريحا — ٢١ نوفمبر ٢٠٢٦",
                    "url": "https://apnews.com/article/02a33fcd79ed5eb4c29c1ed193e6f5a6"
                },
                {
                    "labelEn": "The Times of Israel — Military Investigation into Fatal Shooting Near Jericho — November 18, 2026",
                    "labelAr": "تايمز أوف إسرائيل — التحقيق العسكري في حادثة إطلاق النار المميتة قرب أريحا — ١٨ نوفمبر ٢٠٢٦",
                    "url": "https://www.timesofisrael.com/idf-probe-suggests-gunfire-that-killed-palestinian-in-jericho-was-likely-aimed-at-stone-throwers/"
                }
            ]
        },
        {
            "date": "2026-11-19",
            "dateLabelEn": "November 19, 2026",
            "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Jericho and its outskirts experienced escalating settler violence and land disputes during November.\n\nOn November 17, Palestinian woman Fada Fheidat was shot dead during a confrontation involving Israeli settlers in Ein al-Duyuk al-Tahta, on Jericho's outskirts. Palestinian residents said settlers entered the neighborhood and opened fire. The Israeli military gave a different account of how the confrontation began but subsequently said its preliminary investigation indicated that she was likely struck by settler gunfire. Other Palestinians and Israelis were injured.\n\nThe incident followed settlers' reported occupation of eight homes in the same area earlier in November. The circumstances surrounding the claimed property purchases remain disputed.\n\nThese incidents occurred on Jericho's outskirts, not in the city center. Reporting also documented increased fears among Palestinian families over displacement and further settlement expansion.\n\nThe immediate concerns are civilian safety, protection of homes, and accountability for the shooting.",
            "textAr": "شهدت أريحا ومحيطها تصاعدًا في عنف المستوطنين والنزاعات المتعلقة بالأراضي خلال نوفمبر.\n\nفي 17 نوفمبر، قُتلت الفلسطينية فدا فهيدات بالرصاص خلال مواجهة شارك فيها مستوطنون إسرائيليون في منطقة عين الديوك التحتا على أطراف أريحا. وقال سكان فلسطينيون إن مستوطنين دخلوا المنطقة وأطلقوا النار. وقدمت القوات الإسرائيلية رواية مختلفة عن بداية المواجهة، لكنها قالت لاحقًا إن تحقيقها الأولي يشير إلى أن المرأة قُتلت على الأرجح برصاص مستوطنين. وأصيب فلسطينيون وإسرائيليون آخرون خلال الحادث.\n\nوجاء الحادث بعد تقارير عن استيلاء مستوطنين على ثمانية منازل في المنطقة نفسها في وقت سابق من نوفمبر. ولا تزال ملابسات عمليات شراء العقارات المزعومة محل نزاع.\n\nوقعت هذه الأحداث على أطراف أريحا، وليس في وسط المدينة. كما وثقت تقارير تزايد مخاوف العائلات الفلسطينية من التهجير والتوسع الاستيطاني.\n\nوتبقى المخاوف العاجلة سلامة المدنيين وحماية المنازل والمساءلة عن حادث إطلاق النار.",
            "sources": [
                {
                    "labelEn": "Reuters — November 17, 2026",
                    "labelAr": "رويترز — 17 نوفمبر 2026",
                    "url": "https://www.reuters.com/world/middle-east/palestinian-woman-killed-10-wounded-settler-gunfire-official-tv-says-2026-11-17/"
                },
                {
                    "labelEn": "Times of Israel — November 18, 2026",
                    "labelAr": "تايمز أوف إسرائيل — 18 نوفمبر 2026",
                    "url": "https://www.timesofisrael.com/idf-probe-suggests-gunfire-that-killed-palestinian-in-jericho-was-likely-aimed-at-stone-throwers/"
                },
                {
                    "labelEn": "Al Jazeera — November 6, 2026",
                    "labelAr": "الجزيرة — 6 نوفمبر 2026",
                    "url": "https://www.aljazeera.com/news/2026/11/6/israeli-settlers-seize-8-palestinian-homes-in-jericho-displacing-dozens"
                }
            ]
        }
    ],
    "locationMap": {
        "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.435%2C31.85667%2C35.465%2C31.87667&layer=mapnik&marker=31.86667%2C35.45",
        "largerMapUrl": "https://www.openstreetmap.org/?mlat=31.86667&mlon=35.45#map=15/31.86667/35.45",
        "latitude": 31.86667,
        "longitude": 35.45,
        "geographicReferenceUrl": "https://www.geonames.org/284899/jericho.html"
    }
},
{
    "id": "aqabat-jaber",
    "nameEn": "Aqabat Jaber Refugee Camp",
    "nameAr": "مخيم عقبة جبر",
    "regionId": "jericho-jordan-valley",
    "governorateId": "jericho",
    "governorateEn": "Jericho & Jordan Valley",
    "governorateAr": "أريحا والأغوار",
    "descriptionEn": "Community overview: Aqabat Jaber Refugee Camp, Jericho & Jordan Valley.",
    "descriptionAr": "نبذة عن المجتمع: مخيم عقبة جبر، أريحا والأغوار.",
    "sourceUrl": null,
    "sourcePublicationDate": null,
    "lastVerifiedDate": null,
    "featureAnchor": null,
    "imagePath": null,
    "backgroundEn": "Aqabat Jaber (عقبة جبر) is a Palestinian refugee camp southwest of Jericho in the Jordan Valley. Established in 1948, it is the largest refugee camp in the occupied West Bank by land area, covering approximately 1.67 square kilometers.\n\nBefore 1967, approximately 30,000 refugees lived in the camp. About 25,000 were displaced during the 1967 war. UNRWA's 2025 records list 11,190 registered refugees, a registration figure rather than a current resident count.\n\nThe camp has two UNRWA schools and a primary healthcare center. Residents face longstanding challenges involving unemployment, inadequate housing, wastewater management, and winter flooding. Agriculture and livestock remain important to some families.",
    "backgroundAr": "يقع مخيم عقبة جبر للاجئين الفلسطينيين جنوب غرب مدينة أريحا في غور الأردن. تأسس المخيم عام 1948، ويُعد أكبر مخيم للاجئين في الضفة الغربية المحتلة من حيث المساحة، إذ تبلغ مساحته نحو 1.67 كيلومتر مربع.\n\nقبل عام 1967، كان يعيش في المخيم نحو 30 ألف لاجئ. وقد نزح نحو 25 ألفًا منهم خلال حرب عام 1967. وتُظهر سجلات الأونروا لعام 2025 وجود 11,190 لاجئًا مسجلًا في المخيم، وهو عدد المسجلين وليس بالضرورة عدد المقيمين حاليًا.\n\nيضم المخيم مدرستين تابعتين للأونروا ومركزًا للرعاية الصحية الأولية. ويواجه السكان تحديات مزمنة تتعلق بالبطالة والسكن غير الملائم وإدارة مياه الصرف الصحي والفيضانات الشتوية. وتظل الزراعة وتربية المواشي مصدر رزق مهمًا لبعض العائلات.",
    "concernsEn": null,
    "concernsAr": null,
    "sources": [
        {
            "labelEn": "UNRWA — Aqbat Jabr Camp",
            "labelAr": "الأونروا — مخيم عقبة جبر",
            "url": "https://www.unrwa.org/where-we-work/west-bank/aqbat-jabr-camp",
            "supportEn": "Camp background and services",
            "supportAr": "خلفية المخيم وخدماته"
        },
        {
            "labelEn": "GeoNames — approximate location of Aqabat Jaber Refugee Camp",
            "labelAr": "GeoNames — الموقع التقريبي لـمخيم عقبة جبر",
            "url": "https://www.geonames.org/284929/aqbat-jabr-camp.html",
            "supportEn": "Approximate geographic coordinates",
            "supportAr": "الإحداثيات الجغرافية التقريبية"
        }
    ],
    "reportingStart": {
        "date": "2026-11-20",
        "labelEn": "November 20, 2026",
        "labelAr": "٢٠ نوفمبر ٢٠٢٦"
    },
    "weeklyRecap": {
        "date": "2026-12-10",
        "dateLabelEn": "December 10, 2026",
        "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
        "paragraphs": true,
        "textEn": "Repeated military incursions and arrests have affected residents of Aqabat Jaber Refugee Camp during the current reporting period.\n\nOn December 7, Israeli forces arrested Ahmad Yousef Mohammad Yaghi and his wife, Watfa Mohammad Hassan Yaghi, during military operations in Jericho and its refugee camps.\n\nThe arrests were reported by WAFA, citing Eid Barahmeh, director of the Palestinian Prisoners' Club in Jericho and the Jordan Valley.\n\nThe couple's subsequent detention status has not been confirmed.\n\nThis followed a wider military operation on December 3, during which approximately 20 Palestinians were detained across Jericho city, Aqabat Jaber Refugee Camp and al-Duyuk al-Tahta.\n\nWAFA listed eight of the identified detainees as residents of Aqabat Jaber: Aysar al-Samhouri, Suhaib Farah, Saleh Ashraf al-Awdat, Khalaf Khaled al-Ka'abneh, Mohammad Awad, Wael al-Awdat, Sheikh Mohammad Oweidat (director of the Jericho Awqaf Department), and Mohammad Ali Abu Zeina.\n\nAccording to the Palestinian Prisoners' Club, detainees were subjected to field interrogation and physical assault before being released.\n\nThe Mo3ta monitoring database also records military incursions into the camp on December 1, 2 and 7. Its December 2 entry records 16 temporary detentions.\n\nThe relationship between the December 2 monitoring entry and the December 3 mass detention report has not been established. These figures must not be combined into a cumulative arrest total.\n\nThe repeated incursions and reported treatment of detainees raise continuing concerns regarding civilian safety, security within residential neighborhoods and access to due process.",
        "textAr": "شهد سكان مخيم عقبة جبر للاجئين اقتحامات عسكرية واعتقالات متكررة خلال فترة التقرير الحالي.\n\nفي ٧ ديسمبر، اعتقلت القوات الإسرائيلية أحمد يوسف محمد ياغي وزوجته وطفة محمد حسن ياغي خلال عمليات عسكرية في أريحا ومخيماتها.\n\nوأفادت وكالة «وفا» بالاعتقالين نقلًا عن عيد براهمة، مدير نادي الأسير الفلسطيني في أريحا والأغوار.\n\nولم يتأكد وضع الزوجين بعد اعتقالهما.\n\nوجاء ذلك بعد عملية عسكرية أوسع في ٣ ديسمبر، احتُجز خلالها نحو ٢٠ فلسطينيًا في مدينة أريحا ومخيم عقبة جبر للاجئين والديوك التحتا.\n\nوأدرجت وكالة «وفا» ثمانية من المحتجزين الذين عُرفت أسماؤهم ضمن سكان عقبة جبر: أيسر السمهوري، وصهيب فرح، وصالح أشرف العوضات، وخلف خالد الكعابنة، ومحمد عوض، ووائل العوضات، والشيخ محمد عويدات (مدير أوقاف أريحا)، ومحمد علي أبو زينة.\n\nوبحسب نادي الأسير الفلسطيني، تعرّض المحتجزون للتحقيق الميداني والاعتداء الجسدي قبل الإفراج عنهم.\n\nوتوثّق قاعدة بيانات مركز «معطى» أيضًا اقتحامات عسكرية للمخيم في ١ و٢ و٧ ديسمبر. ويسجّل قيد ٢ ديسمبر احتجاز ١٦ شخصًا بصورة مؤقتة.\n\nولم تتضح العلاقة بين قيد الرصد المؤرخ في ٢ ديسمبر وتقرير الاحتجاز الجماعي في ٣ ديسمبر. ولا يجوز جمع هذين الرقمين في حصيلة تراكمية للاعتقالات.\n\nوتثير الاقتحامات المتكررة وما أُبلغ عنه بشأن معاملة المحتجزين مخاوف مستمرة بشأن سلامة المدنيين والأمن داخل الأحياء السكنية وضمان الإجراءات القانونية الواجبة.",
        "emphasizeFinalParagraph": true,
        "sources": [
            {
                "labelEn": "WAFA Arabic — December 7, 2026: Arrest of Ahmad Yousef Mohammad Yaghi and his wife",
                "labelAr": "وفا بالعربية — ٧ ديسمبر ٢٠٢٦: اعتقال أحمد يوسف محمد ياغي وزوجته",
                "url": "https://api.wafa.ps/news/2026/12/7/الاحتلال-يعتقل-مواطنا-وزوجته-من-مخيم-عقبة"
            },
            {
                "labelEn": "WAFA English — December 3, 2026: Mass detentions, field interrogation and reported assaults",
                "labelAr": "وفا بالإنجليزية — ٣ ديسمبر ٢٠٢٦: احتجازات جماعية وتحقيق ميداني واعتداءات أُبلغ عنها",
                "url": "https://english.wafa.ps/Pages/Details/177544"
            },
            {
                "labelEn": "Union of News Agencies of the Organization of Islamic Cooperation — December 3, 2026: Detention operation, citing WAFA",
                "labelAr": "اتحاد وكالات أنباء دول منظمة التعاون الإسلامي — ٣ ديسمبر ٢٠٢٦: تغطية عملية الاحتجاز نقلًا عن وفا",
                "url": "https://www.una-oic.org/en/palestinians/2026/12/03/The-occupation-forces-are-detaining-approximately-20-citizens-from-Jericho-and/"
            },
            {
                "labelEn": "Mo3ta — Aqabat Jaber community incident records, reviewed December 10, 2026",
                "labelAr": "معطى — سجل الوقائع في مخيم عقبة جبر، روجع في ١٠ ديسمبر ٢٠٢٦",
                "url": "https://mo3ta.ps/localities/01kyspwrsknstfcqqw65p5znp3"
            }
        ]
    },
    "previousReports": [
        {
            "date": "2026-11-26",
            "dateLabelEn": "November 26, 2026",
            "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Winter preparedness and civilian safety remain important humanitarian concerns for Aqabat Jaber refugee camp.\n\nIn its November 5 humanitarian report, UN OCHA documented flooding impacts in the camp following heavy rainfall on October 27. Humanitarian partners were conducting technical assessments to identify longer-term water, sanitation and hygiene interventions.\n\nSecurity concerns also persist following military incursions earlier in November. Local sources reported that Israeli forces entered the camp on November 3 and fired live ammunition. Another military raid was reported on November 12.\n\nOn November 16, WAFA reported that Israeli settlers assaulted a Palestinian minor along the road connecting Aqabat Jaber junction with Wadi al-Qilt and Ein al-Duyuk al-Tahta. The extent of the child's injuries was not immediately available.\n\nNo new camp-specific incident was independently verified during the November 19–26 reporting period.\n\nProtection of civilians, reliable drainage and sanitation infrastructure, winter preparedness and safe access to essential services remain priorities for refugee families.",
            "textAr": "يظل الاستعداد لفصل الشتاء وسلامة المدنيين من أبرز المخاوف الإنسانية في مخيم عقبة جبر للاجئين.\n\nوفي تقريره الإنساني الصادر في 5 نوفمبر، وثّق مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية آثار الفيضانات في المخيم عقب هطول أمطار غزيرة في 27 أكتوبر. وكان الشركاء الإنسانيون يجرون تقييمات فنية لتحديد التدخلات طويلة الأمد في مجالات المياه والصرف الصحي والنظافة الصحية.\n\nكما تستمر المخاوف الأمنية عقب الاقتحامات العسكرية التي شهدها المخيم في وقت سابق من نوفمبر. وأفادت مصادر محلية بأن القوات الإسرائيلية اقتحمت المخيم في 3 نوفمبر وأطلقت الرصاص الحي. كما أُبلغ عن اقتحام عسكري آخر في 12 نوفمبر.\n\nوفي 16 نوفمبر، أفادت وكالة وفا بأن مستوطنين إسرائيليين اعتدوا على طفل فلسطيني على الطريق الذي يربط مفرق عقبة جبر بوادي القلط وعين الديوك التحتا. ولم تتوفر معلومات فورية حول مدى إصابته.\n\nولم يتم التحقق بشكل مستقل من وقوع حادثة جديدة داخل المخيم تحديداً خلال الفترة من 19 إلى 26 نوفمبر.\n\nوتظل حماية المدنيين، وضمان كفاءة البنية التحتية لتصريف المياه والصرف الصحي، والاستعداد لفصل الشتاء، والوصول الآمن إلى الخدمات الأساسية من أولويات عائلات اللاجئين.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "UN OCHA — Humanitarian Situation Report: Flooding in Aqabat Jaber — November 5, 2026",
                    "labelAr": "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — تقرير الحالة الإنسانية: الفيضانات في عقبة جبر — ٥ نوفمبر ٢٠٢٦",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-5-november-2026"
                },
                {
                    "labelEn": "Saba News Agency — Military Incursion into Aqabat Jaber Refugee Camp — November 3, 2026",
                    "labelAr": "وكالة سبأ للأنباء — اقتحام عسكري لمخيم عقبة جبر — ٣ نوفمبر ٢٠٢٦",
                    "url": "https://saba.ye/en/news3826245.htm"
                },
                {
                    "labelEn": "Palestinian Information Center — Military Raids Across the West Bank — November 12, 2026",
                    "labelAr": "المركز الفلسطيني للإعلام — اقتحامات عسكرية في الضفة الغربية — ١٢ نوفمبر ٢٠٢٦",
                    "url": "https://english.palinfo.com/news/2026/11/12/373575/"
                },
                {
                    "labelEn": "WAFA — Settlers Assault Palestinian Minor West of Jericho — November 16, 2026",
                    "labelAr": "وفا — مستوطنون يعتدون على طفل فلسطيني غرب أريحا — ١٦ نوفمبر ٢٠٢٦",
                    "url": "https://english.wafa.ps/Pages/Details/176997"
                }
            ]
        },
        {
            "date": "2026-11-19",
            "dateLabelEn": "November 19, 2026",
            "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Israeli military raids continued in Aqabat Jaber Refugee Camp, southwest of Jericho, during November.\n\nOn November 12, Palestinian Information Center reported that Israeli forces entered the camp during a series of operations across the West Bank. The report confirmed the incursion but did not establish camp-specific arrests or casualties.\n\nOn November 14, Sada News reported that Israeli forces arrested a young Palestinian man after entering Aqabat Jaber. The report did not identify the detainee or provide further details about his detention.\n\nEarlier, on November 3, local sources cited by Palestinian media reported that Israeli forces entered the camp, patrolled its streets, and fired live ammunition. Soldiers also reportedly established a checkpoint in the nearby Airport Land area, stopping and searching vehicles and pedestrians.\n\nThe November 3 incident is included as earlier context, not a new November 19 event.\n\nThe immediate concerns are civilian safety during raids, detention practices, and residents' freedom of movement.",
            "textAr": "استمرت الاقتحامات العسكرية الإسرائيلية لمخيم عقبة جبر للاجئين جنوب غرب أريحا خلال نوفمبر.\n\nفي 12 نوفمبر، أفاد المركز الفلسطيني للإعلام بأن القوات الإسرائيلية اقتحمت المخيم ضمن سلسلة عمليات في أنحاء الضفة الغربية. وأكد التقرير وقوع الاقتحام، لكنه لم يثبت حدوث اعتقالات أو إصابات محددة داخل المخيم.\n\nوفي 14 نوفمبر، أفادت وكالة صدى نيوز بأن القوات الإسرائيلية اعتقلت شابًا فلسطينيًا عقب اقتحام مخيم عقبة جبر. ولم يذكر التقرير هوية المعتقل أو يقدم تفاصيل إضافية عن احتجازه.\n\nوفي وقت سابق، في 3 نوفمبر، أفادت مصادر محلية نقلت عنها وسائل إعلام فلسطينية بأن القوات الإسرائيلية اقتحمت المخيم وجابت شوارعه وأطلقت الرصاص الحي. كما أفادت التقارير بأن الجنود أقاموا حاجزًا في منطقة أرض المطار المجاورة، حيث أوقفوا المركبات والمارة وفتشوهم.\n\nيُذكر حادث 3 نوفمبر بوصفه سياقًا سابقًا، وليس حدثًا جديدًا وقع في 19 نوفمبر.\n\nوتبقى المخاوف العاجلة سلامة المدنيين أثناء الاقتحامات وممارسات الاحتجاز وحرية تنقل السكان.",
            "sources": [
                {
                    "labelEn": "Palestinian Information Center — November 12, 2026",
                    "labelAr": "المركز الفلسطيني للإعلام — 12 نوفمبر 2026",
                    "url": "https://english.palinfo.com/news/2026/11/12/373575/"
                },
                {
                    "labelEn": "Sada News — November 14, 2026",
                    "labelAr": "صدى نيوز — 14 نوفمبر 2026",
                    "url": "https://www.sadanews.ps/en/news/352965.html"
                },
                {
                    "labelEn": "Saba, citing WAFA — November 3, 2026",
                    "labelAr": "سبأ، نقلًا عن وفا — 3 نوفمبر 2026",
                    "url": "https://saba.ye/en/news3826245.htm"
                }
            ]
        }
    ],
    "locationMap": {
        "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.42578%2C31.82987%2C35.45578%2C31.84987&layer=mapnik&marker=31.83987%2C35.44078",
        "largerMapUrl": "https://www.openstreetmap.org/?mlat=31.83987&mlon=35.44078#map=15/31.83987/35.44078",
        "latitude": 31.83987,
        "longitude": 35.44078,
        "geographicReferenceUrl": "https://www.geonames.org/284929/aqbat-jabr-camp.html"
    }
},
{
    "id": "al-auja",
    "nameEn": "Al-Auja",
    "nameAr": "العوجا",
    "regionId": "jericho-jordan-valley",
    "governorateId": "jericho",
    "governorateEn": "Jericho & Jordan Valley",
    "governorateAr": "أريحا والأغوار",
    "descriptionEn": "Community overview: Al-Auja, Jericho & Jordan Valley.",
    "descriptionAr": "نبذة عن المجتمع: العوجا، أريحا والأغوار.",
    "sourceUrl": null,
    "sourcePublicationDate": null,
    "lastVerifiedDate": null,
    "featureAnchor": null,
    "imagePath": null,
    "backgroundEn": "Al-Auja (العوجا) is a Palestinian town north of Jericho in the Jordan Valley. Its agricultural and herding communities have historically depended on the nearby Al-Auja spring, grazing land, and access to water.\n\nThe surrounding area includes Ras Ein al-Auja, a distinct Bedouin community that experienced prolonged settler attacks and restrictions on water and grazing access. UN OCHA documented its complete displacement in January 2026.\n\nAl-Auja town and Ras Ein al-Auja must not be treated as geographically or administratively identical communities.",
    "backgroundAr": "العوجا بلدة فلسطينية تقع شمال أريحا في غور الأردن. وقد اعتمدت مجتمعاتها الزراعية والرعوية تاريخيًا على نبع العوجا القريب وأراضي الرعي والوصول إلى المياه.\n\nوتشمل المنطقة المحيطة تجمع رأس عين العوجا البدوي، وهو تجمع منفصل تعرض لاعتداءات متكررة من المستوطنين وقيود على الوصول إلى المياه والمراعي. ووثق مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية تهجير سكانه بالكامل في يناير 2026.\n\nويجب التمييز بين بلدة العوجا وتجمع رأس عين العوجا البدوي وعدم التعامل معهما بوصفهما تجمعًا واحدًا.",
    "concernsEn": null,
    "concernsAr": null,
    "sources": [
        {
            "labelEn": "UN OCHA — Humanitarian Situation Update #295",
            "labelAr": "أوتشا — تحديث الحالة الإنسانية رقم 295",
            "url": "https://www.ochaopt.org/content/humanitarian-situation-update-295-west-bank",
            "supportEn": "Community background",
            "supportAr": "خلفية المجتمع"
        },
        {
            "labelEn": "GeoNames — approximate location of Al-Auja",
            "labelAr": "GeoNames — الموقع التقريبي لـالعوجا",
            "url": "https://www.geonames.org/285112/al-awja.html",
            "supportEn": "Approximate geographic coordinates",
            "supportAr": "الإحداثيات الجغرافية التقريبية"
        }
    ],
    "reportingStart": {
        "date": "2026-11-20",
        "labelEn": "November 20, 2026",
        "labelAr": "٢٠ نوفمبر ٢٠٢٦"
    },
    "weeklyRecap": {
        "date": "2026-12-10",
        "dateLabelEn": "December 10, 2026",
        "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
        "paragraphs": true,
        "textEn": "Recent residential demolitions and settlement expansion in neighboring communities highlight continuing concerns regarding housing security and agricultural livelihoods in the area surrounding Al-Auja.\n\nOn December 9, WAFA reported that Israeli forces demolished several homes belonging to the al-Rashaydeh Bedouin community near al-Nuwei'ma, north of Jericho.\n\nAccording to local sources, a settlement outpost had been established in the same area on December 2, and residents had received demolition notices.\n\nOn December 3, approximately 20 Palestinians were detained across Jericho city, Aqabat Jaber Refugee Camp and al-Duyuk al-Tahta. The Palestinian Prisoners' Club reported that detainees were physically assaulted before being released.\n\nThese incidents occurred elsewhere in the governorate and have not been established as incidents within Al-Auja itself.\n\nA December 2 investigation published by the Times of Israel documented allegations of agricultural damage, settler harassment and restrictions on Palestinian farmers in neighboring Ein al-Duyuk al-Tahta.\n\nThe Israeli military told the publication that its forces were responsible for protecting all residents and maintaining public order.\n\nThese developments provide regional context for the pressures experienced by Palestinian agricultural and Bedouin communities.\n\nEarlier this year, on January 31, the Bedouin rights organization Al-Baidar reported that the final three families had departed Ras Ein al-Auja following prolonged settler harassment. Approximately 120 families had previously lived in the community.\n\nBoth WAFA and the Times of Israel reported the departure of these families.\n\nThe displacement of Ras Ein al-Auja must be distinguished from the population and circumstances of Al-Auja town itself.\n\nNo new incident specifically within Al-Auja town was verified in the sources reviewed for November 27–December 10.\n\nHousing security, access to water and grazing land, civilian protection and the circumstances of previously displaced families remain important humanitarian concerns.",
        "textAr": "تسلّط عمليات هدم المساكن والتوسع الاستيطاني في التجمعات المجاورة مؤخرًا الضوء على استمرار المخاوف بشأن الأمن السكني وسبل العيش الزراعية في محيط العوجا.\n\nفي ٩ ديسمبر، أفادت وكالة «وفا» بأن القوات الإسرائيلية هدمت عدة منازل تعود لتجمع الرشايدة البدوي قرب النويعمة شمال أريحا.\n\nوبحسب مصادر محلية، أُقيمت بؤرة استيطانية في المنطقة نفسها في ٢ ديسمبر، وكان السكان قد تلقّوا إخطارات بالهدم.\n\nوفي ٣ ديسمبر، احتُجز نحو ٢٠ فلسطينيًا في مدينة أريحا ومخيم عقبة جبر للاجئين والديوك التحتا. وأفاد نادي الأسير الفلسطيني بأن المحتجزين تعرّضوا لاعتداء جسدي قبل الإفراج عنهم.\n\nووقعت هذه الأحداث في مناطق أخرى من المحافظة، ولم يثبت وقوعها داخل العوجا نفسها.\n\nووثّق تحقيق نشرته صحيفة «تايمز أوف إسرائيل» في ٢ ديسمبر إفادات عن أضرار زراعية ومضايقات من المستوطنين وقيود على المزارعين الفلسطينيين في عين الديوك التحتا المجاورة.\n\nوقال الجيش الإسرائيلي للصحيفة إن قواته مسؤولة عن حماية جميع السكان والحفاظ على النظام العام.\n\nوتوفّر هذه التطورات سياقًا إقليميًا للضغوط التي تواجهها التجمعات الزراعية والبدوية الفلسطينية.\n\nوفي وقت سابق من هذا العام، أفادت منظمة «البيدر» للدفاع عن حقوق البدو في ٣١ يناير بأن آخر ثلاث عائلات غادرت رأس عين العوجا بعد مضايقات استمرت طويلًا من المستوطنين. وكان نحو ١٢٠ عائلة يعيشون في التجمع سابقًا.\n\nوأوردت وكالة «وفا» وصحيفة «تايمز أوف إسرائيل» خبر مغادرة هذه العائلات.\n\nويجب التمييز بين نزوح أهالي رأس عين العوجا وبين سكان بلدة العوجا نفسها وظروفهم.\n\nولم يُتحقق من وقوع حادثة جديدة داخل بلدة العوجا تحديدًا في المصادر التي جرت مراجعتها للفترة من ٢٧ نوفمبر إلى ١٠ ديسمبر.\n\nويظل الأمن السكني والوصول إلى المياه وأراضي الرعي وحماية المدنيين وأوضاع العائلات التي نزحت سابقًا من الشواغل الإنسانية المهمة.",
        "emphasizeFinalParagraph": true,
        "sources": [
            {
                "labelEn": "WAFA — December 9, 2026: Home demolitions near al-Nuwei’ma and nearby outpost",
                "labelAr": "وفا — ٩ ديسمبر ٢٠٢٦: هدم منازل قرب النويعمة وإقامة بؤرة استيطانية مجاورة",
                "url": "https://english.wafa.ps/Pages/Details/177704"
            },
            {
                "labelEn": "WAFA — December 3, 2026: Regional detentions and reported mistreatment",
                "labelAr": "وفا — ٣ ديسمبر ٢٠٢٦: احتجازات على مستوى المنطقة وإفادات عن سوء المعاملة",
                "url": "https://english.wafa.ps/Pages/Details/177544"
            },
            {
                "labelEn": "Times of Israel — December 2, 2026: Investigation into settler violence and agricultural restrictions in Ein al-Duyuk al-Tahta",
                "labelAr": "تايمز أوف إسرائيل — ٢ ديسمبر ٢٠٢٦: تحقيق عن عنف المستوطنين والقيود الزراعية في عين الديوك التحتا",
                "url": "https://www.timesofisrael.com/after-settlers-move-into-jericho-village-palestinians-say-death-and-destruction-came-with-them/amp/"
            },
            {
                "labelEn": "Times of Israel — January 31, 2026: Departure of the last families from Ras Ein al-Auja",
                "labelAr": "تايمز أوف إسرائيل — ٣١ يناير ٢٠٢٦: مغادرة آخر العائلات من رأس عين العوجا",
                "url": "https://www.timesofisrael.com/liveblog_entry/last-families-flee-ras-ein-al-auja-following-repeated-settler-harassment-bedouin-rights-group-says/"
            },
            {
                "labelEn": "WAFA — January 31, 2026: Al-Baidar’s account of the departure of the last three families",
                "labelAr": "وفا — ٣١ يناير ٢٠٢٦: إفادة منظمة البيدر بشأن مغادرة آخر ثلاث عائلات",
                "url": "https://english.wafa.ps/Pages/Details/166868"
            },
            {
                "labelEn": "Mo3ta — Al-Auja Community Monitoring Database: Historical and community-specific incident records",
                "labelAr": "معطى — قاعدة بيانات رصد العوجا: سجل الوقائع السابقة والخاصة بالبلدة",
                "url": "https://mo3ta.ps/localities/01kyspwpt70t4t46gd1rs6phad"
            }
        ]
    },
    "previousReports": [
        {
            "date": "2026-11-26",
            "dateLabelEn": "November 26, 2026",
            "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Recent attacks on agricultural property have intensified concerns about the protection of farming and herding livelihoods in Al-Auja.\n\nOn November 15, local sources reported that Israeli settlers stole and damaged beehives belonging to resident Nayef Abu Kharabish.\n\nThree days earlier, livestock owner Suleiman Mleihat told WAFA that 13 of his sheep had died and others suffered poisoning west of Al-Auja. He attributed the incident to settlers spraying harmful substances and reported that a veterinarian had examined the animals.\n\nWater security is another longstanding concern. A Global Echo investigation published in June 2026 documented testimony from Al-Auja farmers describing reduced water availability, increasing dependence on purchased water and difficulties sustaining agricultural livelihoods.\n\nEarlier reporting on April 14 also documented damage to pipelines near Al-Auja Spring.\n\nNo new incident specifically within Al-Auja was independently verified during November 19–26. Reliable water supplies, protection of livestock and agricultural property, and access to farmland remain significant humanitarian priorities.",
            "textAr": "أدت الاعتداءات الأخيرة على الممتلكات الزراعية إلى زيادة المخاوف بشأن حماية سبل عيش المزارعين ومربي المواشي في بلدة العوجا.\n\nوفي 15 نوفمبر، أفادت مصادر محلية بأن مستوطنين إسرائيليين سرقوا وأتلفوا خلايا نحل تعود للمواطن نايف أبو خربيش.\n\nوقبل ذلك بثلاثة أيام، أفاد مربي المواشي سليمان مليحات لوكالة وفا بنفوق 13 رأساً من أغنامه وتعرض أخرى للتسمم غرب العوجا. وعزا الحادثة إلى قيام مستوطنين برش مواد ضارة، مشيراً إلى أن طبيباً بيطرياً فحص الحيوانات.\n\nويشكل الأمن المائي أيضاً مصدر قلق مستمر منذ فترة طويلة. فقد وثّق تحقيق نشرته مؤسسة غلوبال إيكو في يونيو 2026 شهادات مزارعين من العوجا حول تراجع توفر المياه، وزيادة الاعتماد على شراء المياه، والصعوبات التي تواجه استمرار سبل عيشهم الزراعية.\n\nكما وثّقت تقارير سابقة في 14 أبريل إلحاق أضرار بخطوط المياه بالقرب من نبع العوجا.\n\nولم يتم التحقق بشكل مستقل من وقوع حادثة جديدة داخل العوجا تحديداً خلال الفترة من 19 إلى 26 نوفمبر. ويظل ضمان إمدادات المياه وحماية المواشي والممتلكات الزراعية والوصول إلى الأراضي الزراعية من الأولويات الإنسانية المهمة.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "Naba Palestine 24 — Theft and Destruction of Beehives in Al-Auja — November 15, 2026",
                    "labelAr": "نبأ فلسطين 24 — سرقة وتخريب خلايا نحل في العوجا — ١٥ نوفمبر ٢٠٢٦",
                    "url": "https://naba24.ps/en/post?id=24533&slug=settlers-steal-beehives-and-destroy-others-in-al-auja"
                },
                {
                    "labelEn": "WAFA — Livestock Deaths and Poisoning West of Al-Auja — November 12, 2026",
                    "labelAr": "وفا — نفوق وتسمم أغنام غرب العوجا — ١٢ نوفمبر ٢٠٢٦",
                    "url": "https://english.wafa.ps/Pages/Details/176869"
                },
                {
                    "labelEn": "Global Echo — Importing Occupation: Settlement Agriculture and Water Access — June 2026",
                    "labelAr": "غلوبال إيكو — الزراعة الاستيطانية والوصول إلى المياه — يونيو ٢٠٢٦",
                    "url": "https://www.globalecho.law/wp-content/uploads/2026/06/Global-Echo_Importing-Occupation_June-2026_ENG.pdf"
                },
                {
                    "labelEn": "WAFA — Water Pipelines Cut Near Al-Auja Spring — April 14, 2026",
                    "labelAr": "وفا — قطع خطوط المياه بالقرب من نبع العوجا — ١٤ أبريل ٢٠٢٦",
                    "url": "https://english.wafa.ps/Pages/Details/169442"
                }
            ]
        },
        {
            "date": "2026-11-19",
            "dateLabelEn": "November 19, 2026",
            "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Al-Auja and its surrounding communities continue to face serious concerns involving displacement, settler violence, and access to water and agricultural land.\n\nUN OCHA documented the complete displacement of approximately 600 residents of the nearby Ras Ein al-Auja Bedouin community by late January 2026, following repeated settler attacks, threats, and restrictions on access to grazing land and Al-Auja spring.\n\nOn April 9, five Palestinian Bedouin households comprising 35 people were displaced from parts of Al-Auja following reported settler intimidation and attacks. The families relocated to a safer part of the town.\n\nThese incidents are historical context, not newly documented events from November 19.\n\nNo separate, sufficiently verified Al-Auja-specific incident from November 12–18 has been established for this report.\n\nThe continuing concerns are the safety of remaining residents, protection from displacement, and access to water, homes, and livelihoods.",
            "textAr": "لا تزال العوجا والتجمعات المحيطة بها تواجه مخاوف خطيرة تتعلق بالتهجير وعنف المستوطنين والوصول إلى المياه والأراضي الزراعية.\n\nوثق مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية تهجير نحو 600 شخص من تجمع رأس عين العوجا البدوي المجاور بالكامل بحلول أواخر يناير 2026، بعد اعتداءات وتهديدات متكررة من المستوطنين وقيود على الوصول إلى المراعي ونبع العوجا.\n\nوفي 9 أبريل، تهجرت خمس أسر بدوية فلسطينية تضم 35 شخصًا من مناطق في العوجا، عقب اعتداءات وترهيب من المستوطنين وفقًا للتقارير. وانتقلت الأسر إلى منطقة أكثر أمانًا داخل البلدة.\n\nتُذكر هذه الأحداث بوصفها سياقًا تاريخيًا، وليست أحداثًا جديدة موثقة بتاريخ 19 نوفمبر.\n\nولم يتوفر لهذا التقرير توثيق كافٍ لحادث منفصل ومحدد في العوجا خلال الفترة من 12 إلى 18 نوفمبر.\n\nوتظل المخاوف المستمرة سلامة السكان المتبقين وحمايتهم من التهجير وضمان وصولهم إلى المياه والمنازل ومصادر الرزق.",
            "sources": [
                {
                    "labelEn": "UN OCHA — Humanitarian Situation Update #356, February 2026 (historical context)",
                    "labelAr": "أوتشا — تحديث الحالة الإنسانية رقم 356، فبراير 2026 (سياق تاريخي)",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-update-356-west-bank"
                },
                {
                    "labelEn": "UN OCHA — Humanitarian Situation Report, April 17, 2026 (historical context)",
                    "labelAr": "أوتشا — تقرير الحالة الإنسانية، 17 أبريل 2026 (سياق تاريخي)",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-17-april-2026"
                }
            ]
        }
    ],
    "locationMap": {
        "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.45256%2C31.94069%2C35.48256%2C31.96069&layer=mapnik&marker=31.95069%2C35.46756",
        "largerMapUrl": "https://www.openstreetmap.org/?mlat=31.95069&mlon=35.46756#map=15/31.95069/35.46756",
        "latitude": 31.95069,
        "longitude": 35.46756,
        "geographicReferenceUrl": "https://www.geonames.org/285112/al-awja.html"
    }
},
{
    "id": "fasayil",
    "nameEn": "Fasayil",
    "nameAr": "فصايل",
    "regionId": "jericho-jordan-valley",
    "governorateId": "jericho",
    "governorateEn": "Jericho & Jordan Valley",
    "governorateAr": "أريحا والأغوار",
    "descriptionEn": "Community overview: Fasayil, Jericho & Jordan Valley.",
    "descriptionAr": "نبذة عن المجتمع: فصايل، أريحا والأغوار.",
    "sourceUrl": null,
    "sourcePublicationDate": null,
    "lastVerifiedDate": null,
    "featureAnchor": null,
    "imagePath": null,
    "backgroundEn": "Fasayil is a Palestinian agricultural and herding village north of Jericho in the Jordan Valley. The wider village includes Fasayil al-Tahta, Fasayil al-Wusta, and Fasayil al-Foqa.\n\nThe communities face different planning restrictions because parts of Fasayil fall within Area B and others within Area C. Residents have long reported difficulty expanding homes, accessing sufficient water, and maintaining agricultural livelihoods.\n\nThe Norwegian Refugee Council has documented demolitions and overcrowding in Fasayil, where restrictions on construction have placed pressure on families to leave.",
    "backgroundAr": "فصايل قرية فلسطينية زراعية ورعوية تقع شمال أريحا في غور الأردن. وتشمل القرية فصايل التحتا وفصايل الوسطى وفصايل الفوقا.\n\nوتواجه هذه التجمعات قيودًا مختلفة على التخطيط والبناء، إذ تقع أجزاء من فصايل في المنطقة «ب» وأجزاء أخرى في المنطقة «ج». ويواجه السكان منذ سنوات صعوبات في توسيع منازلهم والحصول على المياه الكافية والحفاظ على مصادر رزقهم الزراعية.\n\nوقد وثق المجلس النرويجي للاجئين عمليات هدم واكتظاظًا سكنيًا في فصايل، حيث تزيد قيود البناء الضغط على العائلات وتدفع بعضها إلى التفكير في الرحيل.",
    "concernsEn": null,
    "concernsAr": null,
    "sources": [
        {
            "labelEn": "Norwegian Refugee Council — Area C is Everything",
            "labelAr": "المجلس النرويجي للاجئين — المنطقة ج هي كل شيء",
            "url": "https://www.nrc.no/feature/2023/area-c-is-everything",
            "supportEn": "Housing and construction restrictions",
            "supportAr": "السكن وقيود البناء"
        },
        {
            "labelEn": "GeoNames — approximate location of Fasayil",
            "labelAr": "GeoNames — الموقع التقريبي لـفصايل",
            "url": "https://www.geonames.org/285102/al-fasayil.html",
            "supportEn": "Approximate geographic coordinates",
            "supportAr": "الإحداثيات الجغرافية التقريبية"
        }
    ],
    "reportingStart": {
        "date": "2026-11-20",
        "labelEn": "November 20, 2026",
        "labelAr": "٢٠ نوفمبر ٢٠٢٦"
    },
    "weeklyRecap": {
        "date": "2026-12-10",
        "dateLabelEn": "December 10, 2026",
        "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
        "paragraphs": true,
        "textEn": "Palestinian communities in the Fasayil area continue to face concerns regarding civilian safety, housing security, water access and agricultural livelihoods.\n\nA preliminary Genocide.live monitoring entry dated December 6 relayed social media allegations of Israeli settlers throwing stones and bringing livestock into the Fasayil area, followed by Israeli soldiers entering Palestinian residences.\n\nThe precise location, circumstances and consequences of the alleged incident have not been independently confirmed.\n\nElsewhere in Jericho governorate, December 9 reporting documented the demolition of several residential structures belonging to the al-Rashaydeh Bedouin community near al-Nuwei'ma. These demolitions occurred outside Fasayil.\n\nEarlier investigations provide important context for the community's continuing humanitarian concerns.\n\nOn August 14, Reuters reported that Israeli settlers had diverted water from a spring near Fasayil into an ancient pool promoted as a tourist attraction. Palestinian farmers described agricultural and financial losses resulting from reduced water access.\n\nAssociated Press subsequently reported that Israel's Coordinator of Government Activities in the Territories (COGAT), the military body overseeing civilian affairs in the West Bank, acknowledged that the diversion was unauthorized and said it would investigate.\n\nB'Tselem documented the demolition of the home of the last remaining family in Fasayil al-Wusta on March 16, 2026. The household consisted of seven people, including four children. Water storage and livestock facilities were also destroyed.\n\nThese historical developments must be distinguished from newly reported December incidents.\n\nReliable access to water, protection of civilian property, agricultural livelihoods and the circumstances of displaced families remain important humanitarian concerns throughout the Fasayil area.",
        "textAr": "لا تزال التجمعات الفلسطينية في منطقة فصايل تواجه مخاوف تتعلق بسلامة المدنيين والأمن السكني والوصول إلى المياه وسبل العيش الزراعية.\n\nونقل قيد رصد أولي مؤرخ في ٦ ديسمبر في أرشيف «جينوسايد لايف» ادعاءات وردت على وسائل التواصل الاجتماعي بأن مستوطنين إسرائيليين رشقوا الحجارة وجلبوا مواشيهم إلى منطقة فصايل، ثم دخل جنود إسرائيليون مساكن فلسطينية.\n\nولم يُتحقق بصورة مستقلة من الموقع الدقيق للواقعة المزعومة أو ظروفها أو تبعاتها.\n\nوفي منطقة أخرى من محافظة أريحا، وثّقت تقارير ٩ ديسمبر هدم عدة منشآت سكنية تعود لتجمع الرشايدة البدوي قرب النويعمة. ووقعت عمليات الهدم هذه خارج فصايل.\n\nوتوفّر التحقيقات السابقة سياقًا مهمًا للشواغل الإنسانية المستمرة في المنطقة.\n\nفي ١٤ أغسطس، أفادت وكالة «رويترز» بأن مستوطنين إسرائيليين حوّلوا مياه نبع قرب فصايل إلى بركة أثرية رُوّج لها بوصفها مقصدًا سياحيًا. ووصف مزارعون فلسطينيون خسائر زراعية ومالية ناجمة عن تراجع قدرتهم على الحصول على المياه.\n\nوأفادت وكالة «أسوشيتد برس» لاحقًا بأن منسّق أعمال الحكومة الإسرائيلية في المناطق، وهو الجهة العسكرية التي تشرف على الشؤون المدنية في الضفة الغربية، أقرّ بأن تحويل المياه تمّ دون ترخيص وقال إنه سيحقّق في الأمر.\n\nووثّقت منظمة «بتسيلم» هدم منزل آخر عائلة بقيت في فصايل الوسطى في ١٦ مارس ٢٠٢٦. وكانت العائلة تتألف من سبعة أشخاص، بينهم أربعة أطفال. كما دُمّرت مرافق لتخزين المياه وتربية المواشي.\n\nويجب التمييز بين هذه التطورات السابقة والوقائع التي وردت عنها تقارير جديدة في ديسمبر.\n\nويظل الوصول المنتظم إلى المياه، وحماية ممتلكات المدنيين، وسبل العيش الزراعية، وأوضاع العائلات النازحة، من الشواغل الإنسانية المهمة في أنحاء منطقة فصايل.",
        "emphasizeFinalParagraph": true,
        "sources": [
            {
                "labelEn": "Genocide.live — December 6, 2026: Preliminary, uncorroborated social media account of alleged settler harassment and military entry into homes",
                "labelAr": "جينوسايد لايف — ٦ ديسمبر ٢٠٢٦: رواية أولية غير مؤكدة من وسائل التواصل الاجتماعي بشأن مضايقات مزعومة من المستوطنين ودخول جنود إلى منازل",
                "url": "https://genocide-live.db4p.org/45566"
            },
            {
                "labelEn": "WAFA — December 9, 2026: Regional context on demolitions near al-Nuwei’ma",
                "labelAr": "وفا — ٩ ديسمبر ٢٠٢٦: سياق إقليمي بشأن عمليات الهدم قرب النويعمة",
                "url": "https://english.wafa.ps/Pages/Details/177704"
            },
            {
                "labelEn": "Reuters via MarketScreener — August 14, 2026: Spring water diversion and agricultural losses near Fasayil",
                "labelAr": "رويترز عبر ماركت سكرينر — ١٤ أغسطس ٢٠٢٦: تحويل مياه نبع وخسائر زراعية قرب فصايل",
                "url": "https://uk.marketscreener.com/news/the-palestinian-freshwater-springs-being-seized-by-israeli-settlers-ce7859dedd8ef023"
            },
            {
                "labelEn": "Associated Press via The Times of Israel — September 26, 2026: Water diversion, agricultural consequences and COGAT’s response",
                "labelAr": "أسوشيتد برس عبر تايمز أوف إسرائيل — ٢٦ سبتمبر ٢٠٢٦: تحويل المياه وتبعاته الزراعية وردّ منسّق أعمال الحكومة الإسرائيلية في المناطق",
                "url": "https://www.timesofisrael.com/settlers-divert-west-bank-spring-water-as-israel-pushes-heritage-site-takeovers/"
            },
            {
                "labelEn": "B’Tselem — March 16, 2026: Historical demolitions of a home and agricultural facilities in Fasayil al-Wusta",
                "labelAr": "بتسيلم — ١٦ مارس ٢٠٢٦: توثيق سابق لهدم منزل ومرافق زراعية في فصايل الوسطى",
                "url": "https://www.btselem.org/facing_expulsion_blog?nid=217728"
            }
        ]
    },
    "previousReports": [
        {
            "date": "2026-11-26",
            "dateLabelEn": "November 26, 2026",
            "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Access to agricultural and grazing land remains a significant concern for Palestinian families in Fasayil.\n\nRecent reporting from the Wall and Settlement Resistance Commission identifies Fasayil among several communities affected by proposed settlement-related land-use allocations. The notices concern intended licensing of land classified by Israeli authorities as state land, including areas designated for grazing.\n\nThe commission warned that these measures could undermine Palestinian herding livelihoods and restrict opportunities for displaced families to return. The announcements provide a 30-day period for objections and do not constitute finalized allocations.\n\nOn November 26, UN OCHA reported that 1,567 Palestinians had been displaced across the Jordan Valley during 2026 through settler violence, associated access restrictions and permit-related demolitions. Approximately 87 percent of this regional displacement resulted from settler violence and related access restrictions.\n\nNo new physical incident inside Fasayil was independently verified this week. Protection of grazing access, residential security and agricultural livelihoods remains an important humanitarian concern.",
            "textAr": "يظل الوصول إلى الأراضي الزراعية والمراعي مصدر قلق كبير للعائلات الفلسطينية في فصايل.\n\nوتشير التقارير الأخيرة الصادرة عن هيئة مقاومة الجدار والاستيطان إلى أن فصايل من بين عدة تجمعات تتأثر بمقترحات تخصيص أراضٍ لاستخدامات مرتبطة بالاستيطان. وتتعلق الإعلانات بنية منح تراخيص لاستخدام أراضٍ تصنفها السلطات الإسرائيلية على أنها أراضي دولة، بما في ذلك مساحات مخصصة للرعي.\n\nوحذرت الهيئة من أن هذه الإجراءات قد تقوض سبل عيش مربي المواشي الفلسطينيين وتحد من فرص عودة العائلات المهجرة. وتتيح الإعلانات مهلة مدتها 30 يوماً لتقديم الاعتراضات، ولا تعني اكتمال إجراءات التخصيص.\n\nوفي 26 نوفمبر، أفاد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية بأن 1567 فلسطينياً نزحوا في منطقة الأغوار خلال عام 2026 نتيجة عنف المستوطنين والقيود المرتبطة بالوصول وعمليات الهدم بسبب عدم الحصول على تراخيص البناء. وارتبط نحو 87 بالمئة من حالات النزوح في المنطقة بعنف المستوطنين والقيود المرتبطة به.\n\nولم يتم التحقق بشكل مستقل من وقوع حادثة ميدانية جديدة داخل فصايل خلال هذا الأسبوع. وتظل حماية الوصول إلى المراعي، وأمن السكان، وسبل العيش الزراعية من المخاوف الإنسانية المهمة.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "Al Shorouk — Wall and Settlement Resistance Commission: Proposed Settlement Land Allocations",
                    "labelAr": "الشروق — هيئة مقاومة الجدار والاستيطان: تخصيص أراضٍ لأغراض استيطانية",
                    "url": "https://alshorouk.ps/en/post?id=13756&slug=wall-and-settlement-resistance-commission-occupation-announces-allocation-of-over-13000-dunums-for-settlement-purposes"
                },
                {
                    "labelEn": "UN OCHA — Humanitarian Situation Report — November 26, 2026",
                    "labelAr": "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — تقرير الحالة الإنسانية — ٢٦ نوفمبر ٢٠٢٦",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-26-november-2026"
                }
            ]
        },
        {
            "date": "2026-11-19",
            "dateLabelEn": "November 19, 2026",
            "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "A newly documented land-allocation decision raises concerns for Palestinian residents of Fasayil in the Jordan Valley.\n\nAccording to Peace Now, a notice published on November 10 allocated 5,545 dunams of West Bank land for grazing across two sections near Fasayil and Kafr Malik. The eastern section lies on Fasayil land, close to Palestinian homes and a nearby Israeli settler outpost.\n\nPeace Now reported that most of the allocation falls within a military firing zone, with part encroaching on a nature reserve. The decision adds to longstanding concerns over Palestinian access to agricultural and grazing land.\n\nEarlier in February, Jordan Valley Solidarity documented settlers cutting water and electricity access to a family in Fasayil al-Wusta. That incident is historical context, not a new November attack.\n\nNo separately verified Fasayil-specific attack from November 12–18 was established for this report.\n\nThe immediate concerns are access to land, water, housing, and protection against displacement.",
            "textAr": "يثير قرار جديد موثق بشأن تخصيص أراضٍ للرعي مخاوف لدى السكان الفلسطينيين في فصايل بغور الأردن.\n\nوفقًا لحركة السلام الآن، نُشر في 10 نوفمبر إعلان عن تخصيص 5,545 دونمًا من أراضي الضفة الغربية للرعي، موزعة على منطقتين قرب فصايل وكفر مالك. ويقع القسم الشرقي على أراضي فصايل، بالقرب من منازل فلسطينية وبؤرة استيطانية إسرائيلية مجاورة.\n\nوأفادت الحركة بأن معظم الأراضي المخصصة تقع داخل منطقة عسكرية مخصصة للتدريب، بينما يمتد جزء منها إلى محمية طبيعية. ويضيف القرار إلى المخاوف المستمرة بشأن وصول الفلسطينيين إلى الأراضي الزراعية والمراعي.\n\nوفي فبراير الماضي، وثقت مؤسسة تضامن غور الأردن قيام مستوطنين بقطع المياه والكهرباء عن عائلة في فصايل الوسطى. ويُذكر هذا الحادث بوصفه سياقًا تاريخيًا، وليس اعتداءً جديدًا في نوفمبر.\n\nولم يتوفر لهذا التقرير توثيق مستقل كافٍ لاعتداء محدد في فصايل خلال الفترة من 12 إلى 18 نوفمبر.\n\nوتبقى المخاوف العاجلة الوصول إلى الأراضي والمياه والسكن والحماية من التهجير.",
            "sources": [
                {
                    "labelEn": "Peace Now — November 2026 grazing allocations",
                    "labelAr": "السلام الآن — تخصيص أراضٍ للرعي، نوفمبر 2026",
                    "url": "https://peacenow.org.il/en/following-elections-israel-allocates-over-28000-dunams-of-west-bank-land-to-settlers-for-grazing"
                },
                {
                    "labelEn": "Jordan Valley Solidarity — February 27, 2026 (historical context)",
                    "labelAr": "تضامن غور الأردن — 27 فبراير 2026 (سياق تاريخي)",
                    "url": "https://jordanvalleysolidarity.org/news/settlers-cut-water-and-electricity-supplies-to-fasayil-al-wusta-family/"
                }
            ]
        }
    ],
    "locationMap": {
        "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.42851%2C32.01509%2C35.45851%2C32.03509&layer=mapnik&marker=32.02509%2C35.44351",
        "largerMapUrl": "https://www.openstreetmap.org/?mlat=32.02509&mlon=35.44351#map=15/32.02509/35.44351",
        "latitude": 32.02509,
        "longitude": 35.44351,
        "geographicReferenceUrl": "https://www.geonames.org/285102/al-fasayil.html"
    }
},
{
    "id": "al-jiftlik",
    "nameEn": "Al-Jiftlik",
    "nameAr": "الجفتلك",
    "regionId": "jericho-jordan-valley",
    "governorateId": "jericho",
    "governorateEn": "Jericho & Jordan Valley",
    "governorateAr": "أريحا والأغوار",
    "descriptionEn": "Community overview: Al-Jiftlik, Jericho & Jordan Valley.",
    "descriptionAr": "نبذة عن المجتمع: الجفتلك، أريحا والأغوار.",
    "sourceUrl": null,
    "sourcePublicationDate": null,
    "lastVerifiedDate": null,
    "featureAnchor": null,
    "imagePath": null,
    "backgroundEn": "Al-Jiftlik (الجفتلك) is a Palestinian agricultural and herding village in the Jordan Valley, north of Jericho. Residents depend on farming, livestock, water infrastructure, and access to surrounding grazing land.\n\nThe wider Al-Jiftlik area includes smaller communities such as Abu al-Ajaj and al-Musaffah. These communities are geographically related but should not be treated as identical locations.\n\nParts of the surrounding area fall within Area C, where Israeli planning restrictions and military-designated zones have affected housing, agricultural structures, and residents' ability to maintain their livelihoods.",
    "backgroundAr": "الجفتلك قرية فلسطينية زراعية ورعوية تقع في غور الأردن شمال أريحا. ويعتمد سكانها على الزراعة وتربية المواشي والبنية التحتية للمياه والوصول إلى المراعي المحيطة.\n\nوتضم منطقة الجفتلك الأوسع تجمعات أصغر، منها أبو العجاج والمصفح. وترتبط هذه التجمعات جغرافيًا، لكن لا ينبغي التعامل معها بوصفها مواقع متطابقة.\n\nتقع أجزاء من المنطقة المحيطة ضمن المنطقة «ج»، حيث أثرت قيود التخطيط الإسرائيلية والمناطق المصنفة عسكريًا على المساكن والمنشآت الزراعية وقدرة السكان على الحفاظ على مصادر رزقهم.",
    "concernsEn": null,
    "concernsAr": null,
    "sources": [
        {
            "labelEn": "B'Tselem — Demolitions and confiscations, including Al-Jiftlik",
            "labelAr": "بتسيلم — عمليات الهدم والمصادرة، بما يشمل الجفتلك",
            "url": "https://www.btselem.org/facing_expulsion_blog?nid=215097",
            "supportEn": "Demolitions and confiscations",
            "supportAr": "الهدم والمصادرة"
        },
        {
            "labelEn": "UN OCHA — Humanitarian Situation Report, May 15, 2026",
            "labelAr": "أوتشا — تقرير الحالة الإنسانية، 15 مايو 2026",
            "url": "https://www.ochaopt.org/content/humanitarian-situation-report-15-may-2026",
            "supportEn": "Community context",
            "supportAr": "سياق المجتمع"
        },
        {
            "labelEn": "Wikidata — approximate location of Al-Jiftlik",
            "labelAr": "Wikidata — الموقع التقريبي لـالجفتلك",
            "url": "https://www.wikidata.org/wiki/Q2895719",
            "supportEn": "Approximate geographic coordinates",
            "supportAr": "الإحداثيات الجغرافية التقريبية"
        }
    ],
    "reportingStart": {
        "date": "2026-11-20",
        "labelEn": "November 20, 2026",
        "labelAr": "٢٠ نوفمبر ٢٠٢٦"
    },
    "weeklyRecap": {
        "date": "2026-12-10",
        "dateLabelEn": "December 10, 2026",
        "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
        "paragraphs": true,
        "textEn": "On December 9, Israeli forces interrupted the installation of a protective fence at a date palm farm belonging to the Adaiq family in Al-Jiftlik, north of Jericho.\n\nAccording to local sources cited by WAFA, soldiers entered the agricultural property, ordered the fencing work to stop and confiscated the materials intended to complete the project.\n\nThe incident was also reported by Safa News Agency, Palestine News Network and the National Bureau for Defending Land and Resisting Settlements.\n\nThe reports did not specify the legal grounds for the confiscation or whether the materials would be returned.\n\nAgricultural property and the ability of Palestinian farmers to protect their livelihoods remain significant concerns in Al-Jiftlik.\n\nElsewhere in Jericho governorate, December 9 reporting documented residential demolitions affecting the al-Rashaydeh Bedouin community near al-Nuwei'ma, where a settlement outpost had reportedly been established on December 2.\n\nThese residential demolitions occurred outside Al-Jiftlik and must be understood as regional context rather than a local incident.\n\nThe interruption of agricultural work highlights continuing concerns regarding Palestinian farmers' ability to maintain their property, protect crops and sustain their livelihoods throughout the Jordan Valley.",
        "textAr": "في ٩ ديسمبر، أوقفت القوات الإسرائيلية أعمال تركيب سياج واقٍ حول مزرعة نخيل تعود لعائلة ادعيق في الجفتلك، شمال أريحا.\n\nوبحسب مصادر محلية نقلت عنها وكالة «وفا»، دخل الجنود المزرعة وأمروا بوقف أعمال التسييج وصادروا المواد المخصّصة لاستكمالها.\n\nوأوردت وكالة «صفا» الإخبارية وشبكة فلسطين الإخبارية والمكتب الوطني للدفاع عن الأرض ومقاومة الاستيطان تقارير عن الواقعة نفسها.\n\nولم تحدّد التقارير الأساس القانوني للمصادرة أو ما إذا كانت المواد ستُعاد.\n\nوتظل الممتلكات الزراعية وقدرة المزارعين الفلسطينيين على حماية سبل عيشهم من الشواغل المهمة في الجفتلك.\n\nوفي منطقة أخرى من محافظة أريحا، وثّقت تقارير ٩ ديسمبر هدم مساكن في تجمع الرشايدة البدوي قرب النويعمة، حيث أُفيد بإقامة بؤرة استيطانية في ٢ ديسمبر.\n\nووقعت عمليات هدم المساكن هذه خارج الجفتلك، وترد هنا ضمن السياق الإقليمي.\n\nويسلّط تعطيل العمل الزراعي الضوء على المخاوف المستمرة بشأن قدرة المزارعين الفلسطينيين على صيانة ممتلكاتهم وحماية محاصيلهم والحفاظ على سبل عيشهم في أنحاء الأغوار الفلسطينية.",
        "emphasizeFinalParagraph": true,
        "sources": [
            {
                "labelEn": "WAFA — December 9, 2026: Military intervention and confiscation of fencing materials",
                "labelAr": "وفا — ٩ ديسمبر ٢٠٢٦: تدخل عسكري ومصادرة مواد التسييج",
                "url": "https://english.wafa.ps/Pages/Details/177703"
            },
            {
                "labelEn": "WAFA Arabic — December 9, 2026: Original reporting on the Adaiq family’s farm",
                "labelAr": "وفا بالعربية — ٩ ديسمبر ٢٠٢٦: التقرير الأصلي عن مزرعة عائلة ادعيق",
                "url": "https://www.wafa.ps/news/2026/12/9/%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D9%84%D8%A7%D9%84-%D9%8A%D9%88%D9%82%D9%81-%D8%A7%D9%84%D8%B9%D9%85%D9%84-%D9%81%D9%8A-%D8%AA%D8%B3%D9%8A%D9%8A%D8%AC-%D9%85%D8%B2%D8%B1%D8%B9%D8%A9-%D9%84%D9%84%D9%86%D8%AE%D9%8A%D9%84"
            },
            {
                "labelEn": "Palestine News Network — December 9, 2026: Additional coverage of the agricultural restrictions",
                "labelAr": "شبكة فلسطين الإخبارية — ٩ ديسمبر ٢٠٢٦: تغطية إضافية للقيود على العمل الزراعي",
                "url": "https://pnn.ps/news/731166"
            },
            {
                "labelEn": "Safa News Agency — December 9, 2026: Confiscation of fencing materials",
                "labelAr": "وكالة صفا الإخبارية — ٩ ديسمبر ٢٠٢٦: مصادرة مواد التسييج",
                "url": "https://safa.ps/post/426050/قوات-الاحتلال-ت-وقف-العمل-في-تسييج-مزرعة-للنخيل-بالجفتلك"
            },
            {
                "labelEn": "National Bureau for Defending Land and Resisting Settlements — December 9, 2026: Fencing halted at a palm farm in Al-Jiftlik",
                "labelAr": "المكتب الوطني للدفاع عن الأرض ومقاومة الاستيطان — ٩ ديسمبر ٢٠٢٦: وقف أعمال تسييج مزرعة نخيل في الجفتلك",
                "url": "https://nbprs.ps/2026/12/09/%D9%82%D9%88%D8%A7%D8%AA-%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D9%84%D8%A7%D9%84-%D8%AA%D9%8F%D9%88%D9%82%D9%81-%D8%A7%D9%84%D8%B9%D9%85%D9%84-%D9%81%D9%8A-%D8%AA%D8%B3%D9%8A%D9%8A%D8%AC-%D9%85%D8%B2%D8%B1/"
            },
            {
                "labelEn": "WAFA — December 9, 2026: Regional reporting on demolitions near al-Nuwei’ma",
                "labelAr": "وفا — ٩ ديسمبر ٢٠٢٦: تغطية إقليمية لهدم مساكن قرب النويعمة",
                "url": "https://english.wafa.ps/Pages/Details/177704"
            }
        ]
    },
    "previousReports": [
        {
            "date": "2026-11-26",
            "dateLabelEn": "November 26, 2026",
            "dateLabelAr": "٢٦ نوفمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Residential displacement and the protection of agricultural livelihoods remain significant humanitarian concerns in Al-Jiftlik.\n\nIn its November 13 report, UN OCHA documented the demolition of six structures serving residential, sanitation and livestock needs in Al-Jiftlik–Abu al-Ajjaj, an area designated by Israeli authorities for military training. The demolitions occurred between November 3 and 9, displacing three Palestinian households comprising 15 residents, including six children.\n\nEarlier, on October 28, Medical Aid for Palestinians documented threats against families in neighboring Ash-Shuneh, alongside damage to a vehicle and theft of a water tank.\n\nOCHA's November 26 report identified continuing demolitions, settler violence and access restrictions as major factors contributing to displacement throughout the Jordan Valley.\n\nNo new incident specifically within Al-Jiftlik was verified in the sources reviewed for November 19–26.\n\nThe protection of residential shelter, livestock facilities, sanitation infrastructure and uninterrupted access to agricultural land remains essential to the community's long-term stability.",
            "textAr": "يظل النزوح السكني وحماية سبل العيش الزراعية من أبرز المخاوف الإنسانية في قرية الجفتلك.\n\nوفي تقريره الصادر في 13 نوفمبر، وثّق مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية هدم ست منشآت سكنية ومرافق للصرف الصحي وتربية المواشي في منطقة الجفتلك – أبو العجاج، التي تصنفها السلطات الإسرائيلية منطقة للتدريبات العسكرية. ووقعت عمليات الهدم بين 3 و9 نوفمبر، مما أدى إلى تهجير ثلاث عائلات فلسطينية تضم 15 شخصاً، من بينهم ستة أطفال.\n\nوفي وقت سابق، بتاريخ 28 أكتوبر، وثّقت مؤسسة العون الطبي للفلسطينيين تهديدات تعرضت لها عائلات في تجمع الشونة المجاور، إلى جانب إلحاق أضرار بمركبة وسرقة خزان مياه.\n\nوأشار تقرير مكتب الأمم المتحدة الصادر في 26 نوفمبر إلى استمرار عمليات الهدم وعنف المستوطنين والقيود المفروضة على الوصول باعتبارها عوامل رئيسية تسهم في النزوح في أنحاء منطقة الأغوار.\n\nولم يتم التحقق من وقوع حادثة جديدة داخل الجفتلك تحديداً في المصادر التي تمت مراجعتها للفترة من 19 إلى 26 نوفمبر.\n\nوتظل حماية المساكن ومنشآت تربية المواشي والبنية التحتية للصرف الصحي وضمان الوصول المستمر إلى الأراضي الزراعية أموراً أساسية لاستقرار المجتمع على المدى الطويل.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "UN OCHA — Humanitarian Situation Report: Al-Jiftlik–Abu al-Ajjaj Demolitions — November 13, 2026",
                    "labelAr": "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — عمليات الهدم في الجفتلك – أبو العجاج — ١٣ نوفمبر ٢٠٢٦",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-13-november-2026"
                },
                {
                    "labelEn": "Medical Aid for Palestinians — Threats Against Palestinian Families Near Al-Jiftlik — October 28, 2026",
                    "labelAr": "العون الطبي للفلسطينيين — تهديدات ضد العائلات الفلسطينية بالقرب من الجفتلك — ٢٨ أكتوبر ٢٠٢٦",
                    "url": "https://www.map.org.uk/latest/news/settlers-threatened-to-force-palestinian-families-from-their-homes-overnight-as-israel-counts-election-votes/"
                },
                {
                    "labelEn": "UN OCHA — Humanitarian Situation Report — November 26, 2026",
                    "labelAr": "مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية — تقرير الحالة الإنسانية — ٢٦ نوفمبر ٢٠٢٦",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-26-november-2026"
                }
            ]
        },
        {
            "date": "2026-11-19",
            "dateLabelEn": "November 19, 2026",
            "dateLabelAr": "١٩ نوفمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Palestinian families in the Al-Jiftlik area face renewed displacement pressure following demolitions and expanding settler activity.\n\nUN OCHA reported that between November 3 and 9, Israeli authorities demolished six residential, sanitation, and livestock structures in Al-Jiftlik–Abu al-Ajaj, displacing three Palestinian households comprising 15 people, including six children.\n\nTwo additional families had reportedly already left their homes because of repeated settler harassment.\n\nOn November 12, reporting described growing fears among families near Al-Jiftlik after Israeli settlers established an outpost nearby. Residents expressed concern about further land seizures, intimidation, and displacement.\n\nThe demolitions occurred earlier in November; they are not presented as new November 19 incidents.\n\nThe immediate concerns are housing security, access to agricultural and grazing land, and protection of families facing displacement.",
            "textAr": "تواجه العائلات الفلسطينية في منطقة الجفتلك ضغوطًا متجددة للتهجير عقب عمليات هدم وتوسع أنشطة المستوطنين.\n\nأفاد مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية بأنه خلال الفترة من 3 إلى 9 نوفمبر، هدمت السلطات الإسرائيلية ست منشآت سكنية وصحية ومخصصة لتربية المواشي في منطقة الجفتلك–أبو العجاج، مما أدى إلى تهجير ثلاث أسر فلسطينية تضم 15 شخصًا، بينهم ستة أطفال.\n\nوكانت عائلتان إضافيتان قد غادرتا منزليهما، وفقًا للتقارير، بسبب المضايقات المتكررة من المستوطنين.\n\nوفي 12 نوفمبر، وصفت تقارير تزايد مخاوف العائلات قرب الجفتلك بعد إقامة مستوطنين إسرائيليين بؤرة استيطانية مجاورة. وأعرب السكان عن قلقهم من مزيد من الاستيلاء على الأراضي والترهيب والتهجير.\n\nوقعت عمليات الهدم في وقت سابق من نوفمبر، ولا تُعرض بوصفها حوادث جديدة وقعت في 19 نوفمبر.\n\nوتبقى المخاوف العاجلة أمن السكن والوصول إلى الأراضي الزراعية والمراعي وحماية العائلات المهددة بالتهجير.",
            "sources": [
                {
                    "labelEn": "UN OCHA — Humanitarian Situation Report, November 13, 2026",
                    "labelAr": "أوتشا — تقرير الحالة الإنسانية، 13 نوفمبر 2026",
                    "url": "https://www.ochaopt.org/content/humanitarian-situation-report-13-november-2026"
                },
                {
                    "labelEn": "Times of Palestine — November 12, 2026",
                    "labelAr": "تايمز أوف فلسطين — 12 نوفمبر 2026",
                    "url": "https://www.timesofpalestine.com/en/story/settlers-erect-outpost-near-west-bank-village-threatening-ae5f625e51.html"
                }
            ]
        }
    ],
    "locationMap": {
        "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.4783333%2C32.1341667%2C35.5083333%2C32.1541667&layer=mapnik&marker=32.1441667%2C35.4933333",
        "largerMapUrl": "https://www.openstreetmap.org/?mlat=32.1441667&mlon=35.4933333#map=15/32.1441667/35.4933333",
        "latitude": 32.1441667,
        "longitude": 35.4933333,
        "geographicReferenceUrl": "https://www.wikidata.org/wiki/Q2895719"
    }
},
    {
        "id": "east-jerusalem",
        "nameEn": "East Jerusalem",
        "nameAr": "القدس الشرقية",
        "governorateId": "jerusalem",
        "governorateEn": "Jerusalem",
        "governorateAr": "القدس",
        "descriptionEn": "East Jerusalem is a historic, cultural, religious and political center of Palestinian life.",
        "descriptionAr": "تُعدّ القدس الشرقية مركزًا تاريخيًا وثقافيًا ودينيًا وسياسيًا للحياة الفلسطينية.",
        "sourceUrl": "https://www.ochaopt.org/content/threat-demolitions-east-jerusalem",
        "sourcePublicationDate": null,
        "lastVerifiedDate": "2026-12-10",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "jerusalem",
        "backgroundEn": "East Jerusalem is a historic, cultural, religious and political center of Palestinian life. Its Palestinian neighborhoods include Silwan, Sheikh Jarrah, Al-Tur, Al-Isawiya, Wadi al-Joz, Beit Hanina and Sur Baher. The Old City contains religious and historical sites of profound importance to Muslims, Christians and Jews, including Al-Aqsa Mosque, the Dome of the Rock, the Church of the Holy Sepulchre and the Western Wall. Israel occupied East Jerusalem in 1967 and subsequently annexed it, a move not recognized by most of the international community. Palestinians envision East Jerusalem as the capital of a future Palestinian state, while Israel considers Jerusalem its capital. Palestinian residents maintain a rich cultural heritage through religious institutions, schools, markets, businesses, community organizations and family traditions. Community concerns include residential demolitions and forced displacement, building permits and urban planning restrictions, settlement expansion and property disputes, residency rights and family reunification, freedom of movement and access to essential services, access to religious and cultural sites, protection of Palestinian cultural institutions, and arrests, detention and access to due process.",
        "backgroundAr": "تُعدّ القدس الشرقية مركزًا تاريخيًا وثقافيًا ودينيًا وسياسيًا للحياة الفلسطينية. تشمل أحياؤها الفلسطينية سلوان والشيخ جراح والطور والعيسوية ووادي الجوز وبيت حنينا وصور باهر. وتضمّ البلدة القديمة مواقع دينية وتاريخية بالغة الأهمية للمسلمين والمسيحيين واليهود، منها المسجد الأقصى وقبة الصخرة وكنيسة القيامة وحائط البراق. احتلّت إسرائيل القدس الشرقية عام 1967 ثم ضمّتها، في خطوة لا تعترف بها غالبية المجتمع الدولي. ويرى الفلسطينيون القدس الشرقية عاصمة لدولتهم المستقبلية، فيما تعتبر إسرائيل القدس عاصمتها. ويحافظ السكان الفلسطينيون على تراث ثقافي غني من خلال المؤسسات الدينية والمدارس والأسواق والأعمال التجارية والمنظمات المجتمعية والتقاليد العائلية. تشمل شواغل السكان هدم المساكن والتهجير القسري، وتراخيص البناء والقيود على التخطيط الحضري، والتوسع الاستيطاني والنزاعات على الممتلكات، وحقوق الإقامة ولمّ شمل الأسر، وحرية التنقّل والوصول إلى الخدمات الأساسية، والوصول إلى المواقع الدينية والثقافية، وحماية المؤسسات الثقافية الفلسطينية، والاعتقالات والاحتجاز والحق في ضمانات الإجراءات القانونية الواجبة.",
        "concernsEn": "Community concerns include residential demolitions and forced displacement, building permits and urban planning restrictions, settlement expansion and property disputes, residency rights and family reunification, freedom of movement and access to essential services, access to religious and cultural sites, protection of Palestinian cultural institutions, and arrests, detention and access to due process.",
        "concernsAr": "تشمل شواغل السكان هدم المساكن والتهجير القسري، وتراخيص البناء والقيود على التخطيط الحضري، والتوسع الاستيطاني والنزاعات على الممتلكات، وحقوق الإقامة ولمّ شمل الأسر، وحرية التنقّل والوصول إلى الخدمات الأساسية، والوصول إلى المواقع الدينية والثقافية، وحماية المؤسسات الثقافية الفلسطينية، والاعتقالات والاحتجاز والحق في ضمانات الإجراءات القانونية الواجبة.",
        "sources": [
            {
                "labelEn": "UN OCHA — Threat of demolitions in East Jerusalem",
                "labelAr": "أوتشا — خطر الهدم في القدس الشرقية",
                "url": "https://www.ochaopt.org/content/threat-demolitions-east-jerusalem",
                "publicationDate": null,
                "reviewedOn": "2026-12-10",
                "supports": [
                    "concerns"
                ],
                "supportEn": "Building permits, planning restrictions and displacement risk",
                "supportAr": "تراخيص البناء والقيود على التخطيط وخطر التهجير"
            },
            {
                "labelEn": "Human Rights Watch — Israel: Jerusalem Palestinians Stripped of Status",
                "labelAr": "هيومن رايتس ووتش — إسرائيل تجرّد فلسطينيين مقدسيين من وضعهم القانوني",
                "url": "https://www.hrw.org/news/2017/08/08/israel-jerusalem-palestinians-stripped-status",
                "publicationDate": "2017-08-08",
                "reviewedOn": "2026-12-10",
                "supports": [
                    "background",
                    "concerns"
                ],
                "supportEn": "Annexation, residency status and family reunification",
                "supportAr": "الضمّ ووضع الإقامة ولمّ شمل الأسر"
            },
            {
                "labelEn": "UN OCHA — Forced displacement",
                "labelAr": "أوتشا — التهجير القسري",
                "url": "https://www.ochaopt.org/content/forced-displacement",
                "publicationDate": null,
                "reviewedOn": "2026-12-10",
                "supports": [
                    "concerns"
                ],
                "supportEn": "Displacement, evictions and settlement-related property pressures",
                "supportAr": "التهجير والإخلاء والضغوط على الممتلكات المرتبطة بالاستيطان"
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "Residential demolitions, settlement planning, restrictions affecting Palestinian property and tensions surrounding religious sites remain significant concerns across East Jerusalem and the surrounding Jerusalem Governorate.\n\nOn December 9, WAFA reported that Israeli forces demolished two residential structures belonging to the Milihat family in Beit Hanina and cleared adjacent land.\n\nIn a separate report published on December 9, the Jerusalem Governorate stated that final demolition notices had been issued for ten properties and an industrial facility in Anata, a neighboring town northeast of Jerusalem.\n\nProperty owners were given until January 7, 2027, to carry out the demolitions themselves.\n\nThe governorate reported that some of the affected properties were inhabited and that the industrial facility supported the livelihoods of its owners and workers.\n\nOn December 8, WAFA reported the demolition of a car wash belonging to Ismail Muhammad Ahmad Alian and his sons in Anata's industrial area.\n\nLocal sources stated that the business had been licensed for 15 years.\n\nWAFA and Al Jazeera Arabic, in reports published on December 8 and December 10 respectively, also documented tensions surrounding Israeli visits and religious activities at the Al-Aqsa compound during Hanukkah.\n\nThe Jerusalem Governorate's November monitoring report, published December 2, recorded:\n\n\n• 41 Palestinian arrests, including four women.\n\n• 40 demolition and land-leveling operations.\n\n• Five exclusion orders relating to Al-Aqsa Mosque.\n\n• Approval of five settlement plans involving 735 residential units.\n\nThese statistics cover the wider Jerusalem Governorate in November.\n\nHousing security, protection of civilian property, religious access, cultural preservation and Palestinian economic livelihoods remain central humanitarian concerns.",
            "textAr": "لا يزال هدم المساكن والتخطيط الاستيطاني والقيود المفروضة على الممتلكات الفلسطينية والتوتر حول المواقع الدينية من أبرز الشواغل في القدس الشرقية ومحيطها في محافظة القدس.\n\nفي 9 ديسمبر، أفادت وكالة وفا بأن القوات الإسرائيلية هدمت منشأتين سكنيتين تعودان لعائلة مليحات في بيت حنينا، وجرفت الأرض المجاورة لهما.\n\nوفي تقرير منفصل نُشر في 9 ديسمبر، أفادت محافظة القدس بصدور إخطارات نهائية بهدم عشرة عقارات ومنشأة صناعية في بلدة عناتا المجاورة، شمال شرق القدس.\n\nوأُمهل أصحاب العقارات حتى 7 يناير 2027 لتنفيذ الهدم بأنفسهم.\n\nوأوضحت المحافظة أن بعض العقارات المشمولة بالإخطارات مأهولة، وأن المنشأة الصناعية توفّر مصدر رزق لأصحابها والعاملين فيها.\n\nوفي 8 ديسمبر، أفادت وفا بهدم مغسلة سيارات تعود لإسماعيل محمد أحمد عليان وأبنائه في المنطقة الصناعية في عناتا.\n\nوقالت مصادر محلية إن المغسلة كانت مرخّصة منذ 15 عامًا.\n\nكما تناولت وفا والجزيرة بالعربية، في تقريرين نُشرا في 8 و10 ديسمبر على التوالي، التوتر المحيط بالزيارات الإسرائيلية والأنشطة الدينية في باحات المسجد الأقصى خلال عيد الحانوكا.\n\nوسجّل تقرير الرصد لشهر نوفمبر الصادر عن محافظة القدس في 2 ديسمبر:\n\n\n• اعتقال 41 فلسطينيًا، من بينهم أربع نساء.\n\n• تنفيذ 40 عملية هدم وتجريف.\n\n• صدور خمسة قرارات إبعاد عن المسجد الأقصى.\n\n• المصادقة على خمسة مخططات استيطانية تشمل 735 وحدة سكنية.\n\nوتخصّ هذه الإحصاءات نطاق محافظة القدس الأوسع خلال شهر نوفمبر.\n\nويظلّ أمن السكن وحماية ممتلكات المدنيين والوصول إلى المواقع الدينية وصون التراث الثقافي وحماية سبل العيش الاقتصادية للفلسطينيين من الشواغل الإنسانية الأساسية.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "WAFA — December 9, 2026 — Final demolition notices in Anata",
                    "labelAr": "وفا — ٩ ديسمبر ٢٠٢٦ — إخطارات هدم نهائية في عناتا",
                    "url": "https://english.wafa.ps/Pages/Details/177701"
                },
                {
                    "labelEn": "WAFA — December 9, 2026 — Residential demolitions in Beit Hanina",
                    "labelAr": "وفا — ٩ ديسمبر ٢٠٢٦ — هدم منشآت سكنية في بيت حنينا",
                    "url": "https://english.wafa.ps/Pages/Details/177702"
                },
                {
                    "labelEn": "WAFA — December 8, 2026 — Commercial property demolition in Anata",
                    "labelAr": "وفا — ٨ ديسمبر ٢٠٢٦ — هدم منشأة تجارية في عناتا",
                    "url": "https://english.wafa.ps/Pages/Details/177665"
                },
                {
                    "labelEn": "WAFA Arabic — December 2, 2026 — Jerusalem Governorate’s November monitoring report",
                    "labelAr": "وفا بالعربية — ٢ ديسمبر ٢٠٢٦ — تقرير الرصد لشهر نوفمبر الصادر عن محافظة القدس",
                    "url": "https://www.wafa.ps/news/2026/12/2/محافظة-القدس-5282-مستعمرا-اقتحموا-الأقصى-و40"
                },
                {
                    "labelEn": "Al Jazeera Arabic — December 10, 2026 — Al-Aqsa during Hanukkah",
                    "labelAr": "الجزيرة بالعربية — ١٠ ديسمبر ٢٠٢٦ — المسجد الأقصى خلال عيد الحانوكا",
                    "url": "https://www.aljazeera.net/politics/2026/12/10/حانوكا-التهويد-الأقصى-والقدس-في-مرمى"
                },
                {
                    "labelEn": "WAFA Arabic — December 8, 2026 — Visits and religious activities at Al-Aqsa",
                    "labelAr": "وفا بالعربية — ٨ ديسمبر ٢٠٢٦ — زيارات وأنشطة دينية في المسجد الأقصى",
                    "url": "https://www.wafa.ps/news/2026/12/8/محدث-مستعمرون-يقتحمون-باحات-المسجد-الأقصى"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.203%2C31.763%2C35.263%2C31.803&layer=mapnik&marker=31.783%2C35.233",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=31.783&mlon=35.233#map=14/31.783/35.233",
            "captionEn": "Approximate East Jerusalem reference point. The marker has no political or administrative boundary significance.",
            "captionAr": "نقطة مرجعية تقريبية للقدس الشرقية. تشير العلامة إلى الموقع العام فقط، ولا تمثّل حدودًا سياسية أو إدارية.",
            "titleEn": "Approximate East Jerusalem reference point",
            "titleAr": "نقطة مرجعية تقريبية للقدس الشرقية",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 31.783,
            "longitude": 35.233
        },
        "previousReports": []
    },
    {
        "id": "kafr-qaddum",
        "nameEn": "Kafr Qaddum",
        "nameAr": "كفر قدوم",
        "governorateId": "qalqilya",
        "governorateEn": "Qalqilya",
        "governorateAr": "قلقيلية",
        "descriptionEn": "Kafr Qaddum is a Palestinian village in eastern Qalqilya governorate, historically connected to Nablus as an important center for employment, education, commerce and essential services.",
        "descriptionAr": "كفر قدوم قرية فلسطينية تقع في شرق محافظة قلقيلية، وترتبط تاريخيًا بنابلس بوصفها مركزًا مهمًا للعمل والتعليم والتجارة والخدمات الأساسية.",
        "sourceUrl": "https://www.btselem.org/demonstrations/kafr_qadum",
        "sourcePublicationDate": "2013-12-04",
        "lastVerifiedDate": "2026-12-10",
        "featureAnchor": null,
        "imagePath": null,
        "regionId": "qalqilya",
        "backgroundEn": "Kafr Qaddum is a Palestinian village in eastern Qalqilya governorate, historically connected to Nablus as an important center for employment, education, commerce and essential services. Agriculture and access to surrounding farmland remain important to the community's economic and cultural life. Following the expansion of the neighboring Kedumim settlement in the early 2000s, Israeli authorities blocked the village's direct road toward Nablus. UN OCHA documented that Israeli authorities cited settlement security as justification for the closure. The restrictions required residents to travel through neighboring villages using a substantially longer alternative route. In July 2011, residents began organizing regular demonstrations demanding the reopening of their road. B'Tselem and UN OCHA documented the demonstrations, associated confrontations, injuries and restrictions affecting residents. According to testimony collected by B'Tselem in June 2026, organizers suspended their longstanding weekly protest campaign in October 2023 because of concerns for participants' safety. However, WAFA documented another demonstration in January 2025. The present frequency of demonstrations has not been established. Community solidarity, agricultural traditions and efforts to restore freedom of movement remain important elements of Kafr Qaddum's identity. Community concerns include restrictions on direct road access toward Nablus, settlement expansion and access to agricultural land, protection of residential and agricultural property, civilian safety during military incursions, freedom of assembly and peaceful protest, arrests, detention and access to due process, and access to education, healthcare and employment.",
        "backgroundAr": "كفر قدوم قرية فلسطينية تقع في شرق محافظة قلقيلية، وترتبط تاريخيًا بنابلس بوصفها مركزًا مهمًا للعمل والتعليم والتجارة والخدمات الأساسية. وتظل الزراعة وإمكانية الوصول إلى الأراضي الزراعية المحيطة جزءًا مهمًا من الحياة الاقتصادية والثقافية للقرية. وبعد توسّع مستوطنة كدوميم المجاورة في أوائل العقد الأول من الألفية، أغلقت السلطات الإسرائيلية الطريق المباشر من القرية إلى نابلس. ووثّق مكتب الأمم المتحدة لتنسيق الشؤون الإنسانية (أوتشا) أن السلطات الإسرائيلية برّرت الإغلاق بدواعٍ تتعلق بأمن المستوطنة. واضطر السكان بسبب هذه القيود إلى سلوك طريق بديل أطول بكثير يمرّ عبر القرى المجاورة. وفي يوليو 2011، بدأ السكان تنظيم تظاهرات منتظمة للمطالبة بإعادة فتح الطريق. ووثّقت بتسيلم وأوتشا التظاهرات وما رافقها من مواجهات وإصابات وقيود طالت السكان. وبحسب شهادة جمعتها بتسيلم في يونيو 2026، علّق المنظمون حملة الاحتجاج الأسبوعية التي استمرّت سنوات في أكتوبر 2023، خشيةً على سلامة المشاركين. وفي يناير 2025، وثّقت وكالة وفا تظاهرة أخرى. ولم يتسنّ تحديد وتيرة التظاهرات حاليًا. ويظلّ التضامن المجتمعي والتقاليد الزراعية والجهود الرامية إلى استعادة حرية التنقّل من العناصر المهمة في هوية كفر قدوم. تشمل شواغل السكان القيود على الوصول عبر الطريق المباشر إلى نابلس، والتوسع الاستيطاني والوصول إلى الأراضي الزراعية، وحماية الممتلكات السكنية والزراعية، وسلامة المدنيين أثناء الاقتحامات العسكرية، وحرية التجمع والاحتجاج السلمي، والاعتقالات والاحتجاز والحق في ضمانات الإجراءات القانونية الواجبة، والوصول إلى التعليم والرعاية الصحية وفرص العمل.",
        "concernsEn": "Community concerns include restrictions on direct road access toward Nablus, settlement expansion and access to agricultural land, protection of residential and agricultural property, civilian safety during military incursions, freedom of assembly and peaceful protest, arrests, detention and access to due process, and access to education, healthcare and employment.",
        "concernsAr": "تشمل شواغل السكان القيود على الوصول عبر الطريق المباشر إلى نابلس، والتوسع الاستيطاني والوصول إلى الأراضي الزراعية، وحماية الممتلكات السكنية والزراعية، وسلامة المدنيين أثناء الاقتحامات العسكرية، وحرية التجمع والاحتجاج السلمي، والاعتقالات والاحتجاز والحق في ضمانات الإجراءات القانونية الواجبة، والوصول إلى التعليم والرعاية الصحية وفرص العمل.",
        "sources": [
            {
                "labelEn": "B’Tselem — Background on the protests in Kafr Qaddum, December 4, 2013",
                "labelAr": "بتسيلم — خلفية عن الاحتجاجات في كفر قدوم، ٤ ديسمبر ٢٠١٣",
                "url": "https://www.btselem.org/demonstrations/kafr_qadum",
                "publicationDate": "2013-12-04",
                "supportEn": "Road restrictions, settlement expansion and demonstrations",
                "supportAr": "قيود الطرق والتوسع الاستيطاني والتظاهرات",
                "reviewedOn": "2026-12-10",
                "supports": [
                    "background"
                ]
            },
            {
                "labelEn": "B’Tselem — Resident testimony collected June 2, 2026",
                "labelAr": "بتسيلم — شهادة أحد السكان جُمعت في ٢ يونيو ٢٠٢٦",
                "url": "https://www.btselem.org/elimination-project/testimony_of_a_a",
                "reportDate": "2026-06-02",
                "publicationDate": null,
                "supportEn": "Road closure and suspension of the longstanding weekly protest campaign",
                "supportAr": "إغلاق الطريق وتعليق حملة الاحتجاج الأسبوعية التي استمرت سنوات",
                "reviewedOn": "2026-12-10",
                "supports": [
                    "background"
                ]
            },
            {
                "labelEn": "UN OCHA — West Bank movement and access update, September 2012",
                "labelAr": "أوتشا — تحديث بشأن الحركة والوصول في الضفة الغربية، سبتمبر ٢٠١٢",
                "url": "https://unispal.un.org/pdfs/WBmovement-access-OCHAupdate-0912.pdf#page=7",
                "publicationDate": null,
                "publicationPeriod": "2012-09",
                "supportEn": "Road closure, stated security justification and agricultural access restrictions",
                "supportAr": "إغلاق الطريق والتبرير الأمني المعلن والقيود على الوصول إلى الأراضي الزراعية",
                "reviewedOn": "2026-12-10",
                "supports": [
                    "background"
                ]
            },
            {
                "labelEn": "WAFA — Kafr Qaddum demonstration, January 17, 2025",
                "labelAr": "وفا — تظاهرة في كفر قدوم، ١٧ يناير ٢٠٢٥",
                "url": "https://english.wafa.ps/Pages/Details/153607",
                "publicationDate": "2025-01-17",
                "supportEn": "Reporting on the January 2025 demonstration",
                "supportAr": "تغطية تظاهرة يناير ٢٠٢٥",
                "reviewedOn": "2026-12-10",
                "supports": [
                    "background"
                ]
            }
        ],
        "weeklyRecap": {
            "date": "2026-12-10",
            "dateLabelEn": "December 10, 2026",
            "dateLabelAr": "١٠ ديسمبر ٢٠٢٦",
            "paragraphs": true,
            "textEn": "On December 10, WAFA reported that Israeli forces entered Kafr Qaddum and raided the home of Hosni Shteiwi in the Al-Maghayir neighborhood.\n\nLocal sources reported damage to the home's contents during the operation.\n\nSawa News Agency and Palestine News Network also covered the incident as part of their coverage of military operations across the occupied West Bank.\n\nThe reports did not identify any arrests or injuries resulting from this particular raid.\n\nOn December 8, the Palestinian Information Center reported that Israeli forces entered Kafr Qaddum and raided several Palestinian residences.\n\nMilitary incursions were also reported in neighboring Baqat al-Hatab.\n\nElsewhere in Qalqilya governorate, WAFA reported that four Palestinians were detained in Qalqilya city on December 2 during a wider West Bank operation involving 30 reported detentions.\n\nAdditional residential raids and property damage were documented in Qalqilya city on December 1 and December 10.\n\nThese regional incidents occurred outside Kafr Qaddum.\n\nProtection of civilian residences, freedom of movement, access to agricultural land and the safety of Palestinian residents remain significant humanitarian concerns.",
            "textAr": "في 10 ديسمبر، أفادت وكالة وفا بأن القوات الإسرائيلية اقتحمت كفر قدوم وداهمت منزل حسني شتيوي في منطقة المغاير.\n\nوأفادت مصادر محلية بأن محتويات المنزل تضرّرت خلال العملية.\n\nكما تناولت وكالة سوا الإخبارية وشبكة فلسطين الإخبارية الحادثة ضمن تغطيتهما للعمليات العسكرية في أنحاء الضفة الغربية المحتلة.\n\nولم تذكر التقارير وقوع اعتقالات أو إصابات جراء هذه المداهمة تحديدًا.\n\nوفي 8 ديسمبر، أفاد المركز الفلسطيني للإعلام بأن القوات الإسرائيلية اقتحمت كفر قدوم وداهمت عدة منازل فلسطينية.\n\nكما أُفيد باقتحام القوات بلدة باقة الحطب المجاورة.\n\nوفي مناطق أخرى من محافظة قلقيلية، أفادت وفا باعتقال أربعة فلسطينيين في مدينة قلقيلية يوم 2 ديسمبر، ضمن عملية أوسع في الضفة الغربية أُفيد باعتقال 30 فلسطينيًا خلالها.\n\nووُثّقت مداهمات أخرى لمنازل وأضرار بممتلكات في مدينة قلقيلية في 1 و10 ديسمبر.\n\nووقعت هذه الحوادث في المحافظة خارج كفر قدوم.\n\nوتظلّ حماية مساكن المدنيين وحرية التنقّل والوصول إلى الأراضي الزراعية وسلامة السكان الفلسطينيين من الشواغل الإنسانية المهمة.",
            "emphasizeFinalParagraph": true,
            "sources": [
                {
                    "labelEn": "WAFA Arabic — December 10, 2026 — Kafr Qaddum raid and reported property damage",
                    "labelAr": "وفا بالعربية — ١٠ ديسمبر ٢٠٢٦ — مداهمة في كفر قدوم وأضرار مُبلّغ عنها بالممتلكات",
                    "url": "https://azure.wafa.ps/news/2026/12/10/الاحتلال-يقتحم-مدينة-قلقيلية-وبلدة-كفر-قدوم-159651"
                },
                {
                    "labelEn": "Palestine News Network — December 10, 2026 — Coverage of the Kafr Qaddum and Qalqilya raids",
                    "labelAr": "شبكة فلسطين الإخبارية — ١٠ ديسمبر ٢٠٢٦ — تغطية المداهمات في كفر قدوم ومدينة قلقيلية",
                    "url": "https://pnn.ps/news/731180"
                },
                {
                    "labelEn": "Sawa News Agency — December 10, 2026 — Residential raid in Al-Maghayir and regional operations",
                    "labelAr": "وكالة سوا الإخبارية — ١٠ ديسمبر ٢٠٢٦ — مداهمة منزل في منطقة المغاير وعمليات في أنحاء الضفة الغربية",
                    "url": "https://palsawa.com/local/2026/12/10/الاحتلال-يشن-حملة-دهم-بالضفة"
                },
                {
                    "labelEn": "Palestinian Information Center — December 8, 2026 — Incursions in Kafr Qaddum and Baqat al-Hatab",
                    "labelAr": "المركز الفلسطيني للإعلام — ٨ ديسمبر ٢٠٢٦ — اقتحامات في كفر قدوم وباقة الحطب",
                    "url": "https://palinfo.com/news/2026/12/08/1125870/"
                },
                {
                    "labelEn": "WAFA English — December 2, 2026 — Regional context on detentions in Qalqilya city",
                    "labelAr": "وفا بالإنجليزية — ٢ ديسمبر ٢٠٢٦ — سياق المحافظة: اعتقالات في مدينة قلقيلية",
                    "url": "https://english.wafa.ps/Pages/Details/177543"
                },
                {
                    "labelEn": "WAFA English — December 1, 2026 — Raids and reported property damage in Qalqilya city",
                    "labelAr": "وفا بالإنجليزية — ١ ديسمبر ٢٠٢٦ — مداهمات وأضرار مُبلّغ عنها بالممتلكات في مدينة قلقيلية",
                    "url": "https://english.wafa.ps/Pages/Details/177464"
                }
            ]
        },
        "locationMap": {
            "embedUrl": "https://www.openstreetmap.org/export/embed.html?bbox=35.12291%2C32.20562%2C35.16291%2C32.23562&layer=mapnik&marker=32.22062%2C35.14291",
            "largerMapUrl": "https://www.openstreetmap.org/?mlat=32.22062&mlon=35.14291#map=15/32.22062/35.14291",
            "captionEn": "Approximate location of Kafr Qaddum village.",
            "captionAr": "الموقع التقريبي لقرية كفر قدوم.",
            "titleEn": "Approximate Kafr Qaddum village location",
            "titleAr": "الموقع التقريبي لقرية كفر قدوم",
            "buttonLabelEn": "Open Larger Map",
            "buttonLabelAr": "فتح خريطة أكبر",
            "latitude": 32.22062,
            "longitude": 35.14291,
            "geographicReferenceUrl": "https://mapcarta.com/12912410"
        },
        "previousReports": []
    }
];
