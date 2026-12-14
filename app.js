'use strict';
const I18N = {
  ar: {
    brand:'م. أحمد الشحات', navJourney:'المسيرة المهنية', navAccreditations:'الاعتمادات',
    navResearch:'الأبحاث العلمية المنشورة', navAbout:'نبذة عني', navEntities:'جهات درّبت لديها',
    navCourses:'الدورات', navActivities:'نشاطات تدريبية', navServices:'خدماتي', servicesTitle:'خدماتي', servicesLead:'برامج تدريبية واستشارية مصممة لاحتياجات الجهات الحكومية والمؤسسات والشركات، حضوريًا أو عن بُعد، بخبرة تتجاوز ١٧ عامًا وأكثر من ٣٠٠ دورة منفذة.', audienceTitle:'لمن أقدم خدماتي؟', processTitle:'كيف نعمل معًا؟', servicesCta:'تواصل لطلب برنامج تدريبي', navCertificates:'شهادات التكريم', certTitle:'شهادات التقدير والتكريم', certLead:'شهادات التقدير والتكريم التي حصلت عليها من الجهات الحكومية والمؤسسات والشركات التي درّبت لديها.', certEmpty:'سيتم إضافة صور الشهادات هنا قريبًا.', navBooks:'المؤلفات', navContact:'تواصل', navVideos:'فيديوهات', videosTitle:'فيديوهات تعليمية', videosLead:'فيديوهات تدريبية قصيرة من قناتي على يوتيوب Learn-2-Be، تبدأ بكورس «الأمان الرقمي للصغار» للأعمار من ٧ إلى ١٤ عامًا.', playlistBtn:'قائمة تشغيل الكورس على يوتيوب', channelBtn:'قناة Learn-2-Be على يوتيوب', watchBtn:'شاهد على يوتيوب',
    heroEyebrow:'خبير تدريب مستقل', fieldsTitle:'مجالات التدريب',
    heroName:'م. أحمد الشحات',
    heroRole:'الذكاء الاصطناعي · الابتكار التقني · النظم الخبيرة · إدارة مشاريع تقنية المعلومات · التقارير الحديثة · القيادات المهنية',
    heroLead:'أربط بين الدراسة التقنية والخبرة الإدارية لأقدّم تدريبًا عمليًا قابلًا للقياس، يحوّل الأفكار إلى مهارات تخدم مهام المتدربين ومواءمة استراتيجيات الأعمال مع استراتيجيات تقنية المعلومات الحديثة.',
    homeBtn:'⌂ الرئيسية', cvAr:'تحميل السيرة الذاتية — عربي', cvEn:'Download CV — English', heroCtaCourses:'الدورات المنفذة', heroCtaBooks:'المؤلفات',
    statCourses:'دورة تدريبية', statUae:'جهة في الإمارات',
    statRegion:'جهة في السعودية وعُمان والسودان وغيرها', statNat:'جنسية من المتدربين',
    statYears:'عامًا في التدريب والتطوير', statBooks:'كتب منشورة',
    aboutTitle:'نبذة عني',
    aboutP1:'منذ عام ٢٠٠٩ وأنا مقيم في دولة الإمارات العربية المتحدة، وعلى مدى ١٧ عامًا في مجال التدريب والتطوير عملت مديرًا لفرع مركز تدريب ومحاضرًا في العلوم الإدارية والتقنية، وما يميّز عملي هو الربط بين الدراسة التقنية والخبرة الإدارية، وهو من أهم مقومات التطوير واستشراف المستقبل. ومنذ عام ٢٠١٧ تفرغت للعمل محاضرًا مستقلًا، فقدّمت التدريب لأكثر من ٦٠ جهة داخل الإمارات — معظمها من القطاعات الحكومية — وأكثر من ٤٠ جهة في السعودية وعُمان والسودان وغيرها، لمتدربين من نحو ٤٩ جنسية، في أكثر من ٣٠٠ دورة تدريبية، في مجالات الذكاء الاصطناعي والابتكار التقني والنظم الخبيرة وإدارة مشاريع تقنية المعلومات والبيانات الضخمة والتقارير ولوحات المؤشرات والتحول الرقمي والقيادات المهنية وإدارة المكاتب. العلوم التي أقدمها عملية وقابلة للقياس وفعّالة، تُستخلص أفكارها أثناء التدريب بما يناسب مهام المتدربين ومهاراتهم، ويواكب ذلك تأليفي سبعة كتب منشورة في الذكاء الاصطناعي وإدارة المشاريع والإنتاجية والتفكير الإبداعي، ونشر بحثين علميين في تطبيقات الهندسة الطبية الحيوية، وحصولي على اعتمادات مهنية دولية في التدريب والتقييم والقيادة الأكاديمية، بما يجعل التدريب الذي أقدمه مزيجًا من الخبرة الميدانية الطويلة والأساس العلمي والتأليف والبحث.',
    entitiesTitle:'جهات درّبت لديها',
    entitiesLead:'الجهات الحكومية والمؤسسات والشركات التي نفّذت لديها دورات تدريبية في الإمارات والسعودية وقطر وعُمان والسودان وغيرها.',
    coursesTitle:'الدورات المنفذة',
    coursesLead:'قائمة بأحدث ١٥٦ دورة مدرجة في السيرة الذاتية (٢٠١٧–٢٠٢٦) من أصل أكثر من ٣٠٠ دورة منفذة، مرتبة من الأحدث إلى الأقدم ومجمعة حسب السنة.',
    courseCount:(n)=>`${n} دورة`,
    activitiesTitle:'نشاطات تدريبية',
    activitiesLead:'صور من الدورات والبرامج التدريبية التي نفّذتها لدى جهات حكومية ومؤسسات وشركات.',
    showMore:'عرض المزيد من الصور',
    booksTitle:'المؤلفات',
    booksLead:'سبعة كتب في الذكاء الاصطناعي وإدارة المشاريع والإنتاجية والتفكير الإبداعي، متاحة على أمازون.',
    amazonBtn:'على أمازون',
    journeyTitle:'المسيرة المهنية',
    eduTitle:'التعليم والمسار المهني', accTitle:'الاعتمادات',
    researchTitle:'الأبحاث العلمية المنشورة', cpdTitle:'تطوير مهني حديث (٢٠٢٦)',
    contactTitle:'تواصل',
    contactLead:'لطلبات التدريب والاستشارات والمحاضرات، يسعدني تواصلكم عبر البريد الإلكتروني أو لينكدإن.',
    emailLabel:'البريد الإلكتروني',
    footerName:'م. أحمد الشحات', footerRole:'خبير تدريب مستقل', visitsLabel:'زيارات الموقع'
  },
  en: {
    brand:'Engr. Ahmed El-Shahat', navJourney:'Professional Journey', navAccreditations:'Accreditations',
    navResearch:'Published Scientific Research', navAbout:'About Me', homeBtn:'⌂ Home', navEntities:'Organizations',
    navCourses:'Courses', navActivities:'Training Activities', navServices:'Services', servicesTitle:'My Services', servicesLead:'Training and consulting programmes tailored to government bodies, institutions and companies, in person or remotely, with over 17 years of experience and more than 300 courses delivered.', audienceTitle:'Who do I serve?', processTitle:'How do we work together?', servicesCta:'Contact me to request a programme', navCertificates:'Certificates', certTitle:'Certificates of Appreciation', certLead:'Certificates of appreciation and recognition I have received from the government bodies, institutions and companies I have trained for.', certEmpty:'Certificate photos will be added here soon.', navBooks:'Books', navContact:'Contact', navVideos:'Videos', videosTitle:'Educational Videos', videosLead:'Short training videos from my YouTube channel Learn-2-Be, starting with the “Digital Safety for Kids” course for ages 7 to 14.', playlistBtn:'Course playlist on YouTube', channelBtn:'Learn-2-Be channel on YouTube', watchBtn:'Watch on YouTube',
    heroEyebrow:'Freelance Training Expert', fieldsTitle:'Training Fields',
    heroName:'Engr. Ahmed El-Shahat',
    heroRole:'Artificial Intelligence · Technology Innovation · Expert Systems · IT Project Management · Modern Reporting · Professional Leadership',
    heroLead:'I bridge technical study and administrative experience to deliver practical, measurable training that turns ideas into skills aligned with trainees’ tasks and with modern IT and business strategies.',
    heroCtaCourses:'Courses Delivered', heroCtaBooks:'Books',
    statCourses:'Training courses', statUae:'Entities in the UAE',
    statRegion:'Entities in Saudi Arabia, Oman, Sudan & beyond', statNat:'Trainee nationalities',
    statYears:'Years in training & development', statBooks:'Published books',
    aboutTitle:'About Me',
    aboutP1:"I have lived in the United Arab Emirates since 2009, and over 17 years in training and development I have worked as a training-centre branch manager and a lecturer in management and technical sciences. What distinguishes my work is linking technical study with management experience, one of the most important foundations of development and foresight. Since 2017 I have worked as a freelance lecturer, delivering training to more than 60 entities in the UAE — mostly in the government sector — and more than 40 entities in Saudi Arabia, Oman, Sudan and elsewhere, to trainees of some 49 nationalities, across more than 300 training courses in artificial intelligence, technology innovation, expert systems, IT project management, big data, reporting and dashboards, digital transformation, professional leadership and office management. The subjects I teach are practical, measurable and effective, with ideas drawn out during training to suit trainees' tasks and skills. Alongside this, I have authored seven published books on artificial intelligence, project management, productivity and creative thinking, published two scientific papers on biomedical engineering applications, and earned international professional accreditations in training, assessment and academic leadership — making the training I deliver a blend of long field experience, scientific grounding, authorship and research.",
    entitiesTitle:'Organizations I Have Trained',
    entitiesLead:'Government bodies, institutions and companies where I have delivered training courses in the UAE, Saudi Arabia, Qatar, Oman, Sudan and beyond.',
    coursesTitle:'Courses Delivered',
    coursesLead:'A list of the latest 156 courses in my CV (2017–2026), out of more than 300 delivered, ordered from newest to oldest and grouped by year.',
    courseCount:(n)=>`${n} دورة`,
    activitiesTitle:'Training Activities',
    activitiesLead:'Photos from training courses and programs I have delivered for government bodies, institutions and companies.',
    showMore:'Show more photos',
    booksTitle:'Books',
    booksLead:'Seven books on artificial intelligence, project management, productivity and creative thinking, available on Amazon.',
    amazonBtn:'View on Amazon',
    journeyTitle:'Professional Journey',
    eduTitle:'Education & Career Path', accTitle:'Accreditations',
    researchTitle:'Published International Research', cpdTitle:'Recent Professional Development (2026)',
    contactTitle:'Contact',
    contactLead:'For training, consultancy and lecture requests, I would be pleased to hear from you by email or LinkedIn.',
    emailLabel:'Email',
    footerName:'Engr. Ahmed El-Shahat', footerRole:'Freelance Training Expert', visitsLabel:'Site visits'
  }
};

const EXPERTISE = {
  ar:['الذكاء الاصطناعي','النظم الخبيرة','الابتكار التقني','إدارة مشاريع تقنية المعلومات','البيانات الضخمة','التقارير ولوحات المؤشرات','التحول الرقمي','القيادات المهنية','إدارة المكاتب'],
  en:['Artificial Intelligence','Expert Systems','Technology Innovation','IT Project Management','Big Data','Reporting & Dashboards','Digital Transformation','Professional Leadership','Office Management']
};

const LOGOS = [
  {img:'assets/logos/etisalat-academy.png', ar:"أكاديمية اتصالات (e&)", en:"Etisalat Academy by e&"},
  {img:'assets/logos/moi-uae.jpg', ar:"وزارة الداخلية — الإمارات", en:"UAE Ministry of Interior"},
  {img:'assets/logos/mod-uae.jpg', ar:"وزارة الدفاع — الإمارات", en:"UAE Ministry of Defence"},
  {img:'assets/logos/abu-dhabi-police.png', ar:"شرطة أبوظبي", en:"Abu Dhabi Police"},
  {img:'assets/logos/icp.png', ar:"الهيئة الاتحادية للهوية والجنسية", en:"Federal Authority for Identity & Citizenship (ICP)"},
  {img:'assets/logos/supreme-council-national-security-uae.jpg', ar:"المجلس الأعلى للأمن الوطني", en:"Supreme Council for National Security (UAE)"},
  {img:'assets/logos/uae-presidential-court.png', ar:"ديوان الرئاسة — الإمارات", en:"UAE Presidential Court"},
  {img:'assets/logos/ministry-of-justice.png', ar:"وزارة العدل — الإمارات", en:"UAE Ministry of Justice"},
  {img:'assets/logos/uae-ministry-of-economy.png', ar:"وزارة الاقتصاد — الإمارات", en:"UAE Ministry of Economy"},
  {img:'assets/logos/uae-ministry-of-education.jpg', ar:"وزارة التربية والتعليم — الإمارات", en:"UAE Ministry of Education"},
  {img:'assets/logos/uae-mohap.jpg', ar:"وزارة الصحة ووقاية المجتمع", en:"UAE Ministry of Health & Prevention"},
  {img:'assets/logos/uae-awqaf.jpg', ar:"الهيئة العامة للشؤون الإسلامية والأوقاف", en:"General Authority of Islamic Affairs & Endowments"},
  {img:'assets/logos/fta-uae.png', ar:"الهيئة الاتحادية للضرائب", en:"UAE Federal Tax Authority"},
  {img:'assets/logos/gpssa.jpg', ar:"الهيئة العامة للمعاشات والتأمينات الاجتماعية", en:"General Pension & Social Security Authority"},
  {img:'assets/logos/tdra-uae.png', ar:"هيئة تنظيم الاتصالات والحكومة الرقمية", en:"TDRA — UAE"},
  {img:'assets/logos/uae-media-council.jpg', ar:"مجلس الإمارات للإعلام", en:"UAE Media Council"},
  {img:'assets/logos/emirates-red-crescent.jpg', ar:"الهلال الأحمر الإماراتي", en:"Emirates Red Crescent"},
  {img:'assets/logos/zakat-fund.png', ar:"صندوق الزكاة", en:"Zakat Fund"},
  {img:'assets/logos/abu-dhabi-judicial-department.png', ar:"دائرة القضاء — أبوظبي", en:"Abu Dhabi Judicial Department"},
  {img:'assets/logos/abu-dhabi-finance.png', ar:"دائرة المالية — أبوظبي", en:"Abu Dhabi Department of Finance"},
  {img:'assets/logos/adaa.jpg', ar:"جهاز أبوظبي للمحاسبة", en:"Abu Dhabi Accountability Authority"},
  {img:'assets/logos/al-dhafra-municipality.jpg', ar:"بلدية منطقة الظفرة", en:"Al Dhafra Region Municipality"},
  {img:'assets/logos/al-ain-municipality.png', ar:"بلدية مدينة العين", en:"Al Ain Municipality"},
  {img:'assets/logos/abu-dhabi-chamber.png', ar:"غرفة أبوظبي", en:"Abu Dhabi Chamber"},
  {img:'assets/logos/seha.jpg', ar:"صحة أبوظبي (SEHA)", en:"SEHA — Abu Dhabi Health Services"},
  {img:'assets/logos/danat-al-emarat-hospital.jpg', ar:"مستشفى دانة الإمارات", en:"Danat Al Emarat Hospital"},
  {img:'assets/logos/mbzuh.jpg', ar:"جامعة محمد بن زايد للعلوم الإنسانية", en:"Mohamed bin Zayed University for Humanities"},
  {img:'assets/logos/sawaed-employment.jpg', ar:"سواعد للتوظيف", en:"Sawaed Employment"},
  {img:'assets/logos/rulers-representative-court-al-dhafra.jpg', ar:"ديوان ممثل الحاكم — منطقة الظفرة", en:"Ruler's Representative Court — Al Dhafra Region"},
  {img:'assets/logos/dha.png', ar:"هيئة الصحة بدبي", en:"Dubai Health Authority"},
  {img:'assets/logos/dewa.png', ar:"هيئة كهرباء ومياه دبي", en:"DEWA"},
  {img:'assets/logos/rta.jpg', ar:"هيئة الطرق والمواصلات — دبي", en:"RTA Dubai"},
  {img:'assets/logos/dubai-land.jpg', ar:"دائرة الأراضي والأملاك — دبي", en:"Dubai Land Department"},
  {img:'assets/logos/dubai-legal-affairs.jpg', ar:"دائرة الشؤون القانونية — دبي", en:"Dubai Legal Affairs Department"},
  {img:'assets/logos/dubai-world-trade-centre.jpg', ar:"مركز دبي التجاري العالمي", en:"Dubai World Trade Centre"},
  {img:'assets/logos/dubai-investments.png', ar:"دبي للاستثمار", en:"Dubai Investments"},
  {img:'assets/logos/islamic-information-center-dubai.png', ar:"مركز المعلومات الإسلامي — دبي", en:"Islamic Information Center — Dubai"},
  {img:'assets/logos/sharjah-islamic-bank.png', ar:"مصرف الشارقة الإسلامي", en:"Sharjah Islamic Bank"},
  {img:'assets/logos/sharjah-economic-development.png', ar:"دائرة التنمية الاقتصادية — الشارقة", en:"Sharjah Economic Development Department"},
  {img:'assets/logos/sharjah-hr.jpg', ar:"دائرة الموارد البشرية — الشارقة", en:"Sharjah Directorate of Human Resources"},
  {img:'assets/logos/ajman-police.jpg', ar:"شرطة عجمان", en:"Ajman Police"},
  {img:'assets/logos/ajman-transport-authority.jpg', ar:"هيئة النقل — عجمان", en:"Ajman Transport Authority"},
  {img:'assets/logos/ajman-finance.png', ar:"دائرة المالية — عجمان", en:"Ajman Department of Finance"},
  {img:'assets/logos/rak-police.jpg', ar:"شرطة رأس الخيمة", en:"Ras Al Khaimah Police"},
  {img:'assets/logos/rak-transport-authority.jpg', ar:"هيئة رأس الخيمة للمواصلات", en:"RAK Transport Authority"},
  {img:'assets/logos/umm-al-quwain-municipality.png', ar:"بلدية أم القيوين", en:"Umm Al Quwain Municipality"},
  {img:'assets/logos/umm-al-quwain-municipality.png', ar:"المجلس التنفيذي — أم القيوين", en:"Umm Al Quwain Executive Council"},
  {img:'assets/logos/aramco.png', ar:"أرامكو السعودية", en:"Saudi Aramco"},
  {img:'assets/logos/saudi-ministry-of-finance.jpg', ar:"وزارة المالية — السعودية", en:"Saudi Ministry of Finance"},
  {img:'assets/logos/saudi-ministry-of-commerce.png', ar:"وزارة التجارة — السعودية", en:"Saudi Ministry of Commerce"},
  {img:'assets/logos/saudi-mcit.png', ar:"وزارة الاتصالات وتقنية المعلومات — السعودية", en:"Saudi Ministry of Communications & IT"},
  {img:'assets/logos/saudi-ministry-of-housing.jpg', ar:"وزارة الإسكان — السعودية", en:"Saudi Ministry of Housing"},
  {img:'assets/logos/etec-saudi.png', ar:"هيئة تقويم التعليم والتدريب", en:"Education & Training Evaluation Commission"},
  {img:'assets/logos/tadawul.jpg', ar:"تداول السعودية", en:"Saudi Tadawul"},
  {img:'assets/logos/kapsarc.jpg', ar:"كابسارك", en:"KAPSARC"},
  {img:'assets/logos/royal-commission-jubail-yanbu.png', ar:"الهيئة الملكية للجبيل وينبع", en:"Royal Commission for Jubail & Yanbu"},
  {img:'assets/logos/saudi-electricity-company.png', ar:"الشركة السعودية للكهرباء", en:"Saudi Electricity Company"},
  {img:'assets/logos/riyadh-municipality.png', ar:"أمانة منطقة الرياض", en:"Riyadh Municipality"},
  {img:'assets/logos/eastern-province-municipality.png', ar:"أمانة المنطقة الشرقية", en:"Eastern Province Municipality"},
  {img:'assets/logos/king-abdullah-medical-city.png', ar:"مدينة الملك عبدالله الطبية — الرياض", en:"King Abdullah Medical City — Riyadh"},
  {img:'assets/logos/mashroat-saudi.png', ar:"مشروعات — السعودية", en:"Mashroat — Saudi Arabia"},
  {img:'assets/logos/ashghal.png', ar:"أشغال — قطر", en:"Ashghal — Qatar"},
  {img:'assets/logos/central-bank-of-oman.jpg', ar:"البنك المركزي العماني", en:"Central Bank of Oman"},
  {img:'assets/logos/petrofac.png', ar:"بتروفاك", en:"Petrofac"},
  {img:'assets/logos/petroleum-services-company-kuwait.png', ar:"الشركة الكويتية للخدمات البترولية", en:"Petroleum Services Company — Kuwait"},
  {img:'assets/logos/omdurman-national-bank.jpg', ar:"بنك أم درمان الوطني", en:"Omdurman National Bank"},
  {img:'assets/logos/sudan-ministry-petroleum.jpg', ar:"وزارة النفط والغاز — السودان", en:"Sudan Ministry of Petroleum & Gas"},
  {img:'assets/logos/midwestern-oil-gas.png', ar:"Midwestern Oil & Gas — نيجيريا", en:"Midwestern Oil & Gas — Nigeria"},
  {img:'assets/logos/chalhoub-group.png', ar:"مجموعة شلهوب", en:"Chalhoub Group"},
  {img:'assets/logos/khatib-alami.png', ar:"خطيب وعلمي", en:"Khatib & Alami"},
  {img:'assets/logos/skm-air-conditioning.jpg', ar:"SKM للتكييف", en:"SKM Air Conditioning"},
  {img:'assets/logos/al-mubarakah-foundation.jpg', ar:"مؤسسة المباركة", en:"Al Mubarakah Foundation"}
];

const BOOKS = [
  {cover:'assets/books/ai-awareness-ar.jpg', url:'https://www.amazon.com/dp/B0HVXKTYVL',
   ar:{t:'الوعي باستخدام الذكاء الاصطناعي', m:'العربية · ٢٠٢٧ · نسخة إنجليزية: AI Awareness',
       d:'دليل المسؤولية والأخلاق والحماية للمستخدم غير المتخصص، في سبعة أبواب وأحد عشر فصلًا، كل فصل بأربعة مستويات متدرجة من التمهيدي إلى الاحترافي.'},
   en:{t:'AI Awareness — الوعي باستخدام الذكاء الاصطناعي', m:'Arabic · 2027 · English edition: AI Awareness',
       d:'A guide to responsibility, ethics and protection for the non-specialist user: seven parts and eleven chapters, each written at four graduated levels from Beginner to Professional.'}},
  {cover:'assets/books/B0GC25ZFMR.jpg', url:'https://www.amazon.com/dp/B0GC25ZFMR',
   ar:{t:'Excellency Usage of Generative AI Tools for Academic Success', m:'الإنجليزية · أمازون',
       d:'دليل شامل للطلاب والمعلمين لاستخدام أدوات الذكاء الاصطناعي التوليدي في تحقيق النجاح الأكاديمي.'},
   en:{t:'Excellency Usage of Generative AI Tools for Academic Success', m:'English · Amazon',
       d:'A comprehensive guide for students and educators on using generative AI tools for academic success.'}},
  {cover:'assets/books/B086BCBV96.jpg', url:'https://www.amazon.com/dp/B086BCBV96',
   ar:{t:'Top 2020 Project Management Tools', m:'الإنجليزية · ٢٠٢٠ · أمازون',
       d:'٥٩ أداة لإدارة المشاريع بجميع خصائصها ومواصفاتها، مرجع عملي لاختيار الأداة المناسبة.'},
   en:{t:'Top 2020 Project Management Tools', m:'English · 2020 · Amazon',
       d:'59 project management tools with all their features and specifications — a practical reference for choosing the right tool.'}},
  {cover:'assets/books/B08TVJ9166.jpg', url:'https://www.amazon.com/dp/B08TVJ9166',
   ar:{t:'أ..ب تفكير إبداعي', m:'العربية · أمازون',
       d:'خطوات عملية للتميز والابتكار، لبناء عقلية إبداعية قابلة للتطبيق في العمل والحياة.'},
   en:{t:'أ..ب تفكير إبداعي (A..B Creative Thinking)', m:'Arabic · Amazon',
       d:'Practical steps for excellence and innovation, building a creative mindset that applies at work and in life.'}},
  {cover:'assets/books/B08WYNPCVJ.jpg', url:'https://www.amazon.com/dp/B08WYNPCVJ',
   ar:{t:'التكامل الإداري', m:'العربية · أمازون',
       d:'الإدارة الحقيقية للمسؤول المتميز: رؤية متكاملة تربط جوانب العمل الإداري ببعضها.'},
   en:{t:'التكامل الإداري (Administrative Integration)', m:'Arabic · Amazon',
       d:'Real management for the distinguished leader: an integrated view connecting the facets of administrative work.'}},
  {cover:'assets/books/B0C8GVQVKQ.jpg', url:'https://www.amazon.com/dp/B0C8GVQVKQ',
   ar:{t:'Excel Masters — الدوال والصيغ', m:'العربية · أمازون',
       d:'إتقان دوال وصيغ إكسل من الأساسيات إلى الاحتراف، بأمثلة عملية من بيئة العمل.'},
   en:{t:'Excel Masters — Functions & Formulas', m:'Arabic · Amazon',
       d:'Mastering Excel functions and formulas from basics to professional level, with practical workplace examples.'}},
  {cover:'assets/books/B0C8GWRST2.jpg', url:'https://www.amazon.com/dp/B0C8GWRST2',
   ar:{t:'إنتاجية بلا حدود', m:'العربية · أمازون',
       d:'تطوير وتعزيز إنتاجية الأفراد: ممارسات واستراتيجيات وتقنيات وأمثلة عملية.'},
   en:{t:'إنتاجية بلا حدود (Productivity Without Limits)', m:'Arabic · Amazon',
       d:'Developing and enhancing individual productivity: practices, strategies, techniques and practical examples.'}}
];

const TIMELINE = [
  {when:'2024', ar:{w:'ماجستير الهندسة الكهربائية — تطبيقات الهندسة الطبية الحيوية المتقدمة', wh:'جامعة بنها، القاهرة، مصر'},
   en:{w:'MSc, Electrical Engineering — Advanced Biomedical Engineering Applications', wh:'Benha University, Cairo, Egypt'}},
  {when:'2017 —', ar:{w:'محاضر وخبير تدريب مستقل', wh:'الإمارات والسعودية وعُمان والسودان وقطر وغيرها'},
   en:{w:'Freelance Lecturer & Training Expert', wh:'UAE, Saudi Arabia, Oman, Sudan, Qatar and beyond'}},
  {when:'2013', ar:{w:'دبلوم — أكاديمية Built Thinker (تقدير ممتاز)', wh:'أكاديمية عبر الإنترنت'},
   en:{w:'Diploma — Built Thinker Academy (Excellent)', wh:'Online academy'}},
  {when:'2009–2017', ar:{w:'مدير فرع استشارات التدريب والتطوير', wh:'الإمارات العربية المتحدة'},
   en:{w:'Training & Development Consultancy Branch Manager', wh:'United Arab Emirates'}},
  {when:'2008', ar:{w:'بكالوريوس هندسة النظم والحاسبات', wh:'جامعة الأزهر، القاهرة، مصر'},
   en:{w:'BSc, Systems & Computer Engineering', wh:'Al-Azhar University, Cairo, Egypt'}}
];

const ACCREDITATIONS = [
  {ar:'شهادة TQUK المستوى الثالث في تقييم الإنجاز المهني (RQF) — بريطانيا، ٢٠٢٥', en:'TQUK Level 3 Certificate in Assessing Vocational Achievement (RQF), UK — 2025'},
  {ar:'شهادة معلّم عبر الإنترنت — جامعة حمدان بن محمد الذكية، الإمارات، ٢٠٢٦', en:'Online Educator Certificate — Hamdan Bin Mohammed Smart University (HBMSU), UAE — 2026'},
  {ar:'الحوكمة الجامعية والقيادة الأكاديمية — جامعة VUB بروكسل، بتمويل الاتحاد الأوروبي، ٢٠٢١–٢٠٢٢', en:'University Governance & Academic Leadership — Vrije Universiteit Brussel, EU co-funded — 2021–2022'},
  {ar:'مستشار تطوير أعمال معتمد — الاتحاد العربي للقيادة، ٢٠١٩', en:'Certified Business Development Consultant — Arab Union for Leadership Development — 2019'},
  {ar:'مدرب معتمد — الاتحاد العربي للقيادة، ٢٠١٨', en:'Certified Trainer — Arab Union for Leadership Development — 2018'},
  {ar:'مركز أبوظبي للتعليم والتدريب التقني والمهني (ACTVET)', en:'Abu Dhabi Center for Technical and Vocational Education and Training (ACTVET)'},
  {ar:'مجلس أبوظبي للتعليم، ٢٠١٠', en:'Abu Dhabi Education Council — 2010'},
  {ar:'تدريب المدربين (TOT)، ٢٠١٠', en:'Train of Trainers (TOT) — 2010'}
];

const RESEARCH = [
  {t:'Early Detection of Brain Vessels Stroke by Applying Electromagnetic Waves Non-Invasively',
   j:'International Journal on Recent and Innovation Trends in Computing and Communication (IJRITCC), 2021',
   url:'https://doi.org/10.17762/ijritcc.v9i9.5487'},
  {t:'Non-Invasive Simulation Technique for Early Stroke Recognition Using Differentiation in Magnetic Flux Density Waves',
   j:'International Journal of Intelligent Systems and Applications in Engineering (IJISAE)',
   url:'https://ijisae.org/index.php/IJISAE/article/view/2899'}
];

const CPD = [
  'Master AI Engineering Certificate (Udemy) — 2026',
  'Claude Code in Action (Anthropic) — 2026',
  'AI Fluency for Educators (Anthropic) — 2026',
  'Codex for Admins and IT (OpenAI) — 2026',
  'AI for Educators & Elevate Educators (Microsoft) — 2026',
  'Data Analyst 101 (Microsoft) — 2026',
  'Databricks for Machine Learning & Data Engineering — 2026',
  'Digital Transformation with Google Cloud (Google Skills) — 2026',
  'Google Analytics Certification (Google) — 2026',
  'Python Libraries for Data Science (Simplilearn SkillUp) — 2026'
];

let lang = 'ar';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const MONTHS = {jan:1,feb:2,mar:3,apr:4,may:5,jun:6,june:6,jul:7,july:7,aug:8,sep:9,sept:9,oct:10,nov:11,dec:12};
function courseTime(x){
  const m = String(x.date || '').toLowerCase().match(/([a-z]+)/);
  return x.y * 100 + (m ? (MONTHS[m[1]] || 0) : 0);
}

function renderCourses(){
  const t = I18N[lang];
  const sorted = [...window.COURSES].sort((a,b) => courseTime(b) - courseTime(a));
  const years = [...new Set(sorted.map(x => x.y))].sort((a,b) => b - a);
  $('#courseList').innerHTML = years.map((y, i) => {
    const list = sorted.filter(x => x.y === y);
    return `
    <details class="course-year"${i === 0 ? ' open' : ''}>
      <summary><span>${y}</span><span class="course-year-count">${esc(t.courseCount(list.length))}</span></summary>
      <ol class="course-list">
        ${list.map(x => `
        <li class="course-item">
          <h3 dir="ltr" style="text-align:start">${esc(x.t)}</h3>
          ${x.d ? `<p class="course-detail" dir="ltr" style="text-align:start">${esc(x.d)}</p>` : ''}
        </li>`).join('')}
      </ol>
    </details>`;
  }).join('');
}


const SERVICES = [
 {icon:'🤖', ar:['الذكاء الاصطناعي والنظم الخبيرة','برامج تطبيقية في توظيف أدوات الذكاء الاصطناعي التوليدي والوعي باستخدامها بمسؤولية وأمان في بيئة العمل.'], en:['AI & Expert Systems','Practical programmes on using generative AI tools and applying them responsibly and safely at work.']},
 {icon:'🚀', ar:['الابتكار التقني والتحول الرقمي','تأهيل الفرق والقيادات لقيادة مبادرات التحول الرقمي وتبني التقنيات الحديثة بثقة.'], en:['Technology Innovation & Digital Transformation','Preparing teams and leaders to lead digital transformation initiatives and adopt modern technologies with confidence.']},
 {icon:'📊', ar:['البيانات والتقارير ولوحات المؤشرات','إعداد التقارير الحديثة ولوحات المؤشرات وتحليل البيانات لدعم اتخاذ القرار.'], en:['Data, Reports & Dashboards','Modern reporting, dashboards and data analysis to support decision-making.']},
 {icon:'🗂️', ar:['إدارة مشاريع تقنية المعلومات','أدوات وأساليب عملية لتخطيط مشاريع تقنية المعلومات ومتابعتها وإنجازها.'], en:['IT Project Management','Practical tools and methods to plan, track and deliver IT projects.']},
 {icon:'👔', ar:['القيادات المهنية وإدارة المكاتب','تطوير مهارات القيادات والإداريين في الإدارة الحديثة وتنظيم العمل المؤسسي.'], en:['Professional Leadership & Office Management','Developing leaders and administrators in modern management and institutional work organisation.']},
 {icon:'🎓', ar:['تصميم البرامج وتقييم التدريب','تصميم برامج تدريبية مصممة خصيصًا لاحتياج الجهة، مع تقييم مخرجات التعلم وقياس الأثر.'], en:['Training Design & Assessment','Tailored training programme design, with learning-outcome assessment and impact measurement.']}
];
const AUDIENCE = {ar:['الجهات الحكومية','المؤسسات والهيئات','الشركات','القيادات والمديرون','الفرق التقنية والإدارية'],
 en:['Government bodies','Institutions & authorities','Companies','Leaders & managers','Technical & administrative teams']};
const PROCESS = {ar:[['١. فهم الاحتياج','مناقشة أهداف الجهة والفئة المستهدفة.'],['٢. تصميم البرنامج','محتوى وتطبيقات عملية مناسبة لبيئة العمل.'],['٣. التنفيذ','حضوريًا أو عن بُعد، بتفاعل وتطبيقات.'],['٤. التقييم','قياس مخرجات التعلم ورضا المشاركين.']],
 en:[['1. Understand the need','Discuss the organisation goals and target audience.'],['2. Design the programme','Content and practical applications suited to the workplace.'],['3. Deliver','In person or remotely, interactive and hands-on.'],['4. Evaluate','Measure learning outcomes and participant satisfaction.']]};
function renderServices(){
  $('#servicesGrid').innerHTML = SERVICES.map(s => `<article class="service-card"><div class="service-icon">${s.icon}</div><h3>${esc(s[lang][0])}</h3><p>${esc(s[lang][1])}</p></article>`).join('');
  $('#audienceChips').innerHTML = AUDIENCE[lang].map(x => `<span class="chip">${esc(x)}</span>`).join('');
  $('#processSteps').innerHTML = PROCESS[lang].map(x => `<div class="step"><b>${esc(x[0])}</b>${esc(x[1])}</div>`).join('');
}


const VIDEOS = [
  {id:'gK_8ivtDyU8', dur:'2:26', ar:'ما الإنترنت؟ وما الذي يراه الآخرون عني؟', en:'What Is the Internet?'},
  {id:'klIeaegSR6k', dur:'2:35', ar:'معلوماتي الخاصة', en:'My Private Information'},
  {id:'NXAxNFjhdWo', dur:'2:38', ar:'كلمة المرور القوية', en:'A Strong Password'},
  {id:'Fn1wVyqi7pc', dur:'2:30', ar:'الغرباء على الإنترنت', en:'Strangers on the Internet'},
  {id:'rxXkrMmi1oQ', dur:'2:15', ar:'قبل أن أضغط', en:'Before I Click'},
  {id:'VjlyGV3cEHM', dur:'2:21', ar:'وقت الشاشة والتوازن الرقمي', en:'Screen Time and Digital Balance'},
  {id:'SM3uko0NyfY', dur:'2:26', ar:'إنشاء بريد إلكتروني آمن', en:'Creating a Safe Email'},
  {id:'GzDTrRzEfL8', dur:'2:20', ar:'التحقق بخطوتين', en:'Two-Step Verification'},
  {id:'RP4tjWu2Xx0', dur:'2:15', ar:'إعدادات الخصوصية في الألعاب والتطبيقات', en:'Privacy Settings in Games and Apps'},
  {id:'xiOnYeM9lwY', dur:'2:14', ar:'الصور والفيديوهات: قبل النشر فكّر', en:'Photos and Videos: Think Before You Post'}
];
function renderVideos(){
  const nums = lang === 'ar' ? ['١','٢','٣','٤','٥','٦','٧','٨','٩','١٠'] : ['1','2','3','4','5','6','7','8','9','10'];
  $('#videoGrid').innerHTML = VIDEOS.map((v,i) => `
    <a class="video-card" href="https://youtu.be/${v.id}" target="_blank" rel="noopener">
      <span class="video-thumb"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${esc(v[lang])}" loading="lazy"><span class="video-num">${nums[i]}</span></span>
      <span class="video-body">
        <span class="video-title">${esc(v[lang])}</span>
        <span class="video-meta"><span dir="ltr">⏱ ${v.dur}</span><span class="video-watch">▶ ${I18N[lang].watchBtn}</span></span>
      </span>
    </a>`).join('');
}

function renderStatic(){
  renderServices();
  renderVideos();
  $('#expertiseChips').innerHTML = EXPERTISE[lang].map(x => `<li>${esc(x)}</li>`).join('');
  $('#logoGrid').innerHTML = LOGOS.map(l => l.text
    ? `<figure class="logo-card"><span class="logo-text">${esc(l[lang])}</span></figure>`
    : `<figure class="logo-card"><img src="${l.img}" alt="${esc(l[lang])}" loading="lazy"><figcaption>${esc(l[lang])}</figcaption></figure>`).join('');
  $('#bookGrid').innerHTML = BOOKS.map(b => `
    <article class="book-card">
      <div class="book-cover"><img src="${b.cover}" alt="${esc(b[lang].t)}" loading="lazy"></div>
      <div class="book-body">
        <h3>${esc(b[lang].t)}</h3>
        <p class="book-meta">${esc(b[lang].m)}</p>
        <p class="book-desc">${esc(b[lang].d)}</p>
        <a class="book-link" href="${b.url}" target="_blank" rel="noopener">${I18N[lang].amazonBtn}</a>
      </div>
    </article>`).join('');
  $('#timeline').innerHTML = TIMELINE.map(x => `
    <li><div class="when">${esc(x.when)}</div><div class="what">${esc(x[lang].w)}</div><div class="where">${esc(x[lang].wh)}</div></li>`).join('');
  $('#accreditationsList').innerHTML = ACCREDITATIONS.map(x => `<li>${esc(x[lang])}</li>`).join('');
  $('#researchList').innerHTML = RESEARCH.map(r =>
    `<li><a href="${r.url}" target="_blank" rel="noopener" dir="ltr" style="display:inline-block;text-align:start">${esc(r.t)}</a><br><span dir="ltr" style="display:inline-block;text-align:start">${esc(r.j)}</span></li>`).join('');
  $('#cpd').innerHTML = CPD.map(x => `<li dir="ltr" style="text-align:start">${esc(x)}</li>`).join('');
}

function applyLang(next){
  lang = next;
  const t = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = lang === 'ar'
    ? 'م. أحمد الشحات | Engr. Ahmed El-Shahat — خبير تدريب مستقل'
    : 'Engr. Ahmed El-Shahat — Freelance Training Expert';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = t[el.dataset.i18n];
    if (typeof v === 'string') el.textContent = v;
  });
  $('#langToggle').textContent = lang === 'ar' ? 'English' : 'العربية';
  renderStatic(); renderCourses(); if (certShown) renderCerts();
  try { localStorage.setItem('site-lang', lang); } catch (e) {}
}


const ACTIVITY_COUNT = 350;
let galleryShown = 0, lbIndex = 0, lbMode = 'activities';
function activitySrc(i){ return 'assets/activities/a' + String(i).padStart(3,'0') + '.jpg'; }
function renderGallery(){
  const step = 60;
  const end = Math.min(galleryShown + step, ACTIVITY_COUNT);
  let html = '';
  for (let i = galleryShown + 1; i <= end; i++)
    html += `<button class="gallery-item" type="button" data-i="${i}"><img src="${activitySrc(i)}" alt="Training activity photo" loading="lazy"></button>`;
  $('#gallery').insertAdjacentHTML('beforeend', html);
  galleryShown = end;
  $('#galleryMore').style.display = galleryShown >= ACTIVITY_COUNT ? 'none' : '';
}
const CERT_CAPTIONS = {"c001": {"ar": "شرطة عجمان — 2018", "en": "Ajman Police — 2018"}, "c002": {"ar": "مركز نيو دايركشن للتدريب — 2018", "en": "New Direction Training Centre — 2018"}, "c003": {"ar": "كلية الإمارات للتكنولوجيا — 2017", "en": "Emirates College of Technology — 2017"}, "c004": {"ar": "معهد بلوم للتدريب والاستشارات الإدارية — 2018", "en": "Bloom Training & Consulting — 2018"}, "c005": {"ar": "مركز كواترو للتدريب — 2009", "en": "Quattro Training Center — 2009"}, "c006": {"ar": "إلسيفير (Elsevier) — 2017", "en": "Elsevier — 2017"}, "c007": {"ar": "مؤسسة ICDL الخليج — 2015", "en": "ICDL GCC Foundation — 2015"}, "c008": {"ar": "معهد بلوم للتدريب والاستشارات الإدارية — 2018", "en": "Bloom Training & Consulting — 2018"}, "c009": {"ar": "مركز مصادر الإبداع للتدريب CSTC — 2019", "en": "CSTC Creative Sources Training Center — 2019"}, "c010": {"ar": "مركز مصادر الإبداع للتدريب CSTC", "en": "CSTC Creative Sources Training Center"}, "c011": {"ar": "معهد بلوم للتدريب والاستشارات الإدارية — 2018", "en": "Bloom Training & Consulting — 2018"}, "c012": {"ar": "مركز مصادر الإبداع للتدريب CSTC — 2019", "en": "CSTC Creative Sources Training Center — 2019"}, "c013": {"ar": "أركان للتدريب والبحوث والاستشارات الإدارية — 2024", "en": "Arkan for Training, Research & Management Consultancy — 2024"}, "c014": {"ar": "أركان للتدريب والبحوث والاستشارات الإدارية — 2023", "en": "Arkan for Training, Research & Management Consultancy — 2023"}, "c015": {"ar": "معهد بلوم للتدريب والاستشارات الإدارية — 2018", "en": "Bloom Training & Consulting — 2018"}, "c016": {"ar": "معهد المنهل للثقافة والكمبيوتر — 2024", "en": "Al Manhal Institute for Culture & Computer — 2024"}, "c017": {"ar": "مؤسسة التسويق المتكامل IMFND — 2016", "en": "Integrated Marketing Foundation (IMFND) — 2016"}, "c018": {"ar": "الرابطة الدولية للتدريب على الأعمال IBTA — 2011", "en": "International Business Training Association (IBTA) — 2011"}, "c019": {"ar": "دائرة الموارد البشرية — حكومة الشارقة — 2017", "en": "Department of Human Resources, Government of Sharjah — 2017"}, "c020": {"ar": "غراس للاستشارات الإدارية — 2019", "en": "Gharas Management Consulting — 2019"}, "c021": {"ar": "مؤهلات التدريب البريطانية TQUK — 2025", "en": "Training Qualifications UK (TQUK) — 2025"}, "c022": {"ar": "مركز مصادر الإبداع للتدريب CSTC — 2018", "en": "CSTC Creative Sources Training Center — 2018"}, "c023": {"ar": "المجلس التنفيذي — حكومة أم القيوين — 2019", "en": "Executive Council, Government of Umm Al Quwain — 2019"}, "c024": {"ar": "مركز نيو دايركشن للتدريب — 2018", "en": "New Direction Training Centre — 2018"}, "c025": {"ar": "داتابريكس وسيمبلي ليرن SkillUP — 2026", "en": "Databricks / Simplilearn SkillUP — 2026"}, "c026": {"ar": "مؤهلات التدريب البريطانية TQUK — 2025", "en": "Training Qualifications UK (TQUK) — 2025"}, "c027": {"ar": "الهيئة الاتحادية للهوية والجنسية والجمارك وأمن المنافذ — 2024", "en": "Federal Authority for Identity, Citizenship, Customs & Port Security — 2024"}, "c028": {"ar": "مؤسسة توطين للتدريب والاستشارات وآفاق المستقبل للتدريب — 2023", "en": "Tawteen Training & Consulting with Afaq Almustaqbal Training — 2023"}, "c029": {"ar": "دائرة الموارد البشرية — حكومة الشارقة — 2023", "en": "Department of Human Resources, Government of Sharjah — 2023"}, "c030": {"ar": "معهد أتوم للتدريب والاستشارات — 2023", "en": "ATOM Training and Consultancy Institute — 2023"}, "c031": {"ar": "جامعة فريي بروكسل VUB — برنامج Lead2 — 2022", "en": "Vrije Universiteit Brussel (VUB) — Lead2 MOOC — 2022"}, "c032": {"ar": "الخليجية المتحدة للتدريب — 2024", "en": "United Gulf Training — 2024"}, "c033": {"ar": "شركة رؤى للتدريب والاستشارات — 2023", "en": "Roaa for Training and Consulting — 2023"}, "c034": {"ar": "مركز الأعمال الأوروبي للتدريب والتطوير — 2023", "en": "European Business Center for Training & Development — 2023"}, "c035": {"ar": "سكولاريس للتدريب والتطوير — 2024", "en": "Scholaris Training & Development — 2024"}, "c036": {"ar": "أكاديمية جريت ليرننج — 2023", "en": "Great Learning Academy — 2023"}, "c037": {"ar": "مركز التعليم المستمر بكلية الإمارات للتكنولوجيا — 2022", "en": "Continuing Education Center, Emirates College of Technology — 2022"}, "c038": {"ar": "سكولاريس للتدريب والتطوير — 2024", "en": "Scholaris Training & Development — 2024"}, "c039": {"ar": "جامعة أداماس وبانتيك سوليوشنز — 2020", "en": "Adamas University with Pantech Solutions — 2020"}, "c040": {"ar": "فينسيس VINSYS — 2023", "en": "VINSYS — 2023"}, "c041": {"ar": "ميدل إيست ميديكال وناجل وشركاه — 2021", "en": "Middle East Medical / Nagel and Partners Ltd — 2021"}, "c042": {"ar": "أمازون ويب سيرفيسز AWS — Dev Day — 2020", "en": "Amazon Web Services (AWS) Dev Day — 2020"}, "c043": {"ar": "مركز نيو فيجن للتدريب — 2020", "en": "New Vision Training Center — 2020"}, "c044": {"ar": "معهد الخبراء العرب للتدريب والاستشارات — 2020", "en": "Arab Expert Institute for Training & Consultation — 2020"}, "c045": {"ar": "مركز هارفست للتدريب — 2018", "en": "Harvest Training Center — 2018"}, "c046": {"ar": "كور للاستشارات والتدريب — 2019", "en": "Core for Consulting and Training — 2019"}, "c047": {"ar": "الأكاديمية الدولية للتعليم والتدريب — 2018", "en": "International Academy for Education and Training — 2018"}, "c048": {"ar": "مركز نيو دايركشن للتدريب — 2018", "en": "New Direction Training Centre — 2018"}, "c049": {"ar": "القيادة العامة لشرطة عجمان — 2018", "en": "Ajman Police General Headquarters — 2018"}, "c050": {"ar": "مركز نيو دايركشن للتدريب — 2018", "en": "New Direction Training Centre — 2018"}, "c051": {"ar": "الهلال الأحمر الإماراتي — 2018", "en": "Emirates Red Crescent — 2018"}, "c052": {"ar": "الهلال الأحمر الإماراتي — 2017", "en": "Emirates Red Crescent — 2017"}, "c053": {"ar": "مركز نيو دايركشن للتدريب — 2018", "en": "New Direction Training Centre — 2018"}, "c054": {"ar": "شركة بترول أبوظبي الوطنية أدنوك — 2009", "en": "Abu Dhabi National Oil Company (ADNOC) — 2009"}, "c055": {"ar": "معهد بلوم للتدريب والاستشارات الإدارية — 2018", "en": "Bloom Training & Consulting — 2018"}};
const CERT_LIST = Array.from({length:55},(_,i)=>i+1).filter(i=>i!==11 && i!==55);
const CERT_COUNT = CERT_LIST.length;
function certSrc(i){ return 'assets/certificates/c' + String(i).padStart(3,'0') + '.jpg'; }
let certShown = false;
function renderCerts(){
  certShown = true;
  $('#certGallery').innerHTML = CERT_LIST.map((i,idx) => {
    const cap = (CERT_CAPTIONS['c'+String(i).padStart(3,'0')]||{})[lang] || '';
    return `<figure class="cert-fig"><button class="gallery-item" type="button" data-i="${idx+1}"><img src="${certSrc(i)}" alt="${esc(cap)}" loading="lazy"></button><figcaption>${esc(cap)}</figcaption></figure>`;
  }).join('');
}
window.loadCertOnce = renderCerts;
$('#certGallery').addEventListener('click', e => {
  const b = e.target.closest('.gallery-item');
  if (b) openLightbox(+b.dataset.i, 'certificates');
});
function openLightbox(i, mode){
  lbMode = mode || lbMode;
  const total = lbMode === 'certificates' ? CERT_COUNT : ACTIVITY_COUNT;
  lbIndex = i;
  $('#lbImg').src = lbMode === 'certificates' ? certSrc(CERT_LIST[i-1]) : activitySrc(i);
  $('#lbCount').textContent = i + ' / ' + total;
  $('#lightbox').hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeLightbox(){ $('#lightbox').hidden = true; document.body.style.overflow = ''; }
$('#gallery').addEventListener('click', e => {
  const b = e.target.closest('.gallery-item');
  if (b) openLightbox(+b.dataset.i, 'activities');
});
$('#galleryMore').addEventListener('click', renderGallery);
$('#lbClose').addEventListener('click', closeLightbox);
$('#lbPrev').addEventListener('click', () => openLightbox(lbIndex > 1 ? lbIndex - 1 : (lbMode==='certificates'?CERT_COUNT:ACTIVITY_COUNT)));
$('#lbNext').addEventListener('click', () => openLightbox(lbIndex < (lbMode==='certificates'?CERT_COUNT:ACTIVITY_COUNT) ? lbIndex + 1 : 1));
$('#lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLightbox(); });
document.addEventListener('keydown', e => {
  if ($('#lightbox').hidden) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') $('#lbNext').click();
  if (e.key === 'ArrowRight') $('#lbPrev').click();
});
window.loadGalleryOnce=function(){ if(!galleryShown) renderGallery(); };

$('#langToggle').addEventListener('click', () => applyLang(lang === 'ar' ? 'en' : 'ar'));
$('#year').textContent = new Date().getFullYear();

let saved = null;
try { saved = localStorage.getItem('site-lang'); } catch (e) {}
const urlLang = new URLSearchParams(location.search).get('lang');
applyLang(urlLang === 'en' || urlLang === 'ar' ? urlLang : (saved === 'en' ? 'en' : 'ar'));
