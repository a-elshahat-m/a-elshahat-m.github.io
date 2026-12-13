'use strict';
const I18N = {
  ar: {
    brand:'م. أحمد الشحات', navAbout:'نبذة', navCourses:'الدورات', navBooks:'المؤلفات',
    navAcademic:'المسيرة الأكاديمية', navContact:'تواصل',
    heroEyebrow:'خبير تدريب مستقل · مقيم في الإمارات منذ ٢٠٠٩',
    heroName:'م. أحمد الشحات',
    heroRole:'الذكاء الاصطناعي · الابتكار التقني · النظم الخبيرة · إدارة مشاريع تقنية المعلومات · التقارير الحديثة · القيادات المهنية',
    heroLead:'أربط بين الدراسة التقنية والخبرة الإدارية لأقدّم تدريبًا عمليًا قابلًا للقياس، يحوّل الأفكار إلى مهارات تخدم مهام المتدربين ومواءمة استراتيجيات الأعمال مع استراتيجيات تقنية المعلومات الحديثة.',
    heroCtaCourses:'استكشف الدورات', heroCtaBooks:'المؤلفات',
    statCourses:'دورة تدريبية', statUae:'جهة في الإمارات',
    statRegion:'جهة في السعودية وعُمان والسودان وغيرها', statNat:'جنسية من المتدربين',
    statYears:'عامًا في التدريب والتطوير', statBooks:'كتب منشورة',
    aboutTitle:'نبذة',
    aboutP1:'منذ عام ٢٠٠٩ وأنا مقيم في دولة الإمارات العربية المتحدة، وعلى مدى ١٧ عامًا في مجال التدريب والتطوير عملت مديرًا لفرع مركز تدريب ومحاضرًا في العلوم الإدارية والتقنية. ما يميّز عملي هو الربط بين الدراسة التقنية والخبرة الإدارية، وهو من أهم مقومات التطوير واستشراف المستقبل.',
    aboutP2:'منذ عام ٢٠١٧ تفرغت للعمل محاضرًا مستقلًا، فقدّمت التدريب لأكثر من ٦٠ جهة داخل الإمارات — معظمها من القطاعات الحكومية — وأكثر من ٤٠ جهة في السعودية وعُمان والسودان وغيرها، لمتدربين من نحو ٤٩ جنسية، في أكثر من ٣٠٠ دورة تدريبية. العلوم التي أقدمها عملية وقابلة للقياس وفعّالة، تُستخلص أفكارها أثناء التدريب بما يناسب مهام المتدربين ومهاراتهم.',
    entitiesTitle:'جهات درّبت لديها',
    entitiesLead:'نماذج من الجهات الحكومية والمؤسسات التي نفّذت لديها دورات تدريبية في الإمارات والسعودية وقطر وغيرها.',
    coursesTitle:'الدورات المنفذة',
    coursesLead:'أحدث ١٥٦ دورة مدرجة في السيرة الذاتية (٢٠١٧–٢٠٢٦) من أصل أكثر من ٣٠٠ دورة منفذة. ابحث أو صفِّ حسب السنة والمجال والجهة.',
    searchLabel:'بحث', searchPh:'ابحث عن دورة أو جهة…',
    filterYear:'السنة', filterCat:'المجال', filterEntity:'الجهة',
    allYears:'كل السنوات', allCats:'كل المجالات', allEntities:'كل الجهات',
    moreBtn:'عرض المزيد',
    resultText:(n,total)=>`عرض ${n} من ${total} دورة`,
    noResults:'لا توجد دورات مطابقة لبحثك.',
    booksTitle:'المؤلفات',
    booksLead:'سبعة كتب في الذكاء الاصطناعي وإدارة المشاريع والإنتاجية والتفكير الإبداعي، متاحة على أمازون.',
    amazonBtn:'على أمازون',
    academicTitle:'المسيرة الأكاديمية والمهنية',
    eduTitle:'التعليم والمسار المهني', accTitle:'الاعتمادات',
    researchTitle:'أبحاث منشورة', cpdTitle:'تطوير مهني حديث (٢٠٢٦)',
    contactTitle:'تواصل',
    contactLead:'لطلبات التدريب والاستشارات والمحاضرات، يسعدني تواصلكم عبر البريد الإلكتروني أو لينكدإن.',
    emailLabel:'البريد الإلكتروني',
    footerName:'م. أحمد الشحات', footerRole:'خبير تدريب مستقل',
    cats:{ai:'الذكاء الاصطناعي',data:'البيانات والتقارير',pm:'إدارة المشاريع',it:'تقنية المعلومات',leadership:'القيادة والإدارة'}
  },
  en: {
    brand:'Engr. Ahmed El-Shahat', navAbout:'About', navCourses:'Courses', navBooks:'Books',
    navAcademic:'Academic Journey', navContact:'Contact',
    heroEyebrow:'Freelance Training Expert · Based in the UAE since 2009',
    heroName:'Engr. Ahmed El-Shahat',
    heroRole:'Artificial Intelligence · Technology Innovation · Expert Systems · IT Project Management · Modern Reporting · Professional Leadership',
    heroLead:'I bridge technical study and administrative experience to deliver practical, measurable training that turns ideas into skills aligned with trainees’ tasks and with modern IT and business strategies.',
    heroCtaCourses:'Explore Courses', heroCtaBooks:'Books',
    statCourses:'Training courses', statUae:'Entities in the UAE',
    statRegion:'Entities in Saudi Arabia, Oman, Sudan & beyond', statNat:'Trainee nationalities',
    statYears:'Years in training & development', statBooks:'Published books',
    aboutTitle:'About',
    aboutP1:'I have been based in the United Arab Emirates since 2009. Over 17 years in training and development, I have worked as a training-center branch manager and a lecturer in administrative and technical sciences. My distinguishing strength is linking technical study with administrative experience — one of the most important foundations for future development and foresight.',
    aboutP2:'Since 2017 I have worked full-time as a freelance lecturer, delivering training to more than 60 entities within the UAE — mostly government sectors — and more than 40 entities in Saudi Arabia, Oman, Sudan and elsewhere, for trainees of about 49 nationalities across more than 300 training courses. The knowledge I present is practical, measurable and effective, extrapolated during training to match trainees’ tasks and skills.',
    entitiesTitle:'Organizations I Have Trained',
    entitiesLead:'A selection of government bodies and institutions where I have delivered training courses in the UAE, Saudi Arabia, Qatar and beyond.',
    coursesTitle:'Courses Delivered',
    coursesLead:'The latest 156 courses listed in my CV (2017–2026), out of more than 300 delivered. Search or filter by year, field and organization.',
    searchLabel:'Search', searchPh:'Search for a course or organization…',
    filterYear:'Year', filterCat:'Field', filterEntity:'Organization',
    allYears:'All years', allCats:'All fields', allEntities:'All organizations',
    moreBtn:'Show more',
    resultText:(n,total)=>`Showing ${n} of ${total} courses`,
    noResults:'No courses match your search.',
    booksTitle:'Books',
    booksLead:'Seven books on artificial intelligence, project management, productivity and creative thinking, available on Amazon.',
    amazonBtn:'View on Amazon',
    academicTitle:'Academic & Professional Journey',
    eduTitle:'Education & Career Path', accTitle:'Accreditations',
    researchTitle:'Published Research', cpdTitle:'Recent Professional Development (2026)',
    contactTitle:'Contact',
    contactLead:'For training, consultancy and lecture requests, I would be pleased to hear from you by email or LinkedIn.',
    emailLabel:'Email',
    footerName:'Engr. Ahmed El-Shahat', footerRole:'Freelance Training Expert',
    cats:{ai:'Artificial Intelligence',data:'Data & Reporting',pm:'Project Management',it:'Information Technology',leadership:'Leadership & Management'}
  }
};

const EXPERTISE = {
  ar:['الذكاء الاصطناعي','النظم الخبيرة','الابتكار التقني','إدارة مشاريع تقنية المعلومات','البيانات الضخمة','التقارير ولوحات المؤشرات','التحول الرقمي','القيادات المهنية','إدارة المكاتب'],
  en:['Artificial Intelligence','Expert Systems','Technology Innovation','IT Project Management','Big Data','Reporting & Dashboards','Digital Transformation','Professional Leadership','Office Management']
};

const LOGOS = [
  {img:'assets/logos/etisalat-academy.png', ar:'أكاديمية اتصالات (e&)', en:'Etisalat Academy by e&'},
  {img:'assets/logos/moi-uae.jpg', ar:'وزارة الداخلية — الإمارات', en:'UAE Ministry of Interior'},
  {img:'assets/logos/mod-uae.jpg', ar:'وزارة الدفاع — الإمارات', en:'UAE Ministry of Defence'},
  {img:'assets/logos/abu-dhabi-police.png', ar:'شرطة أبوظبي', en:'Abu Dhabi Police'},
  {img:'assets/logos/icp.png', ar:'الهيئة الاتحادية للهوية والجنسية', en:'Federal Authority for Identity & Citizenship (ICP)'},
  {img:'assets/logos/aramco.png', ar:'أرامكو السعودية', en:'Saudi Aramco'},
  {img:'assets/logos/ashghal.png', ar:'أشغال — قطر', en:'Ashghal — Qatar'},
  {img:'assets/logos/dha.png', ar:'هيئة الصحة بدبي', en:'Dubai Health Authority'},
  {img:'assets/logos/dewa.png', ar:'هيئة كهرباء ومياه دبي', en:'DEWA'},
  {img:'assets/logos/rta.jpg', ar:'هيئة الطرق والمواصلات — دبي', en:'RTA Dubai'},
  {img:'assets/logos/dubai-land.jpg', ar:'دائرة الأراضي والأملاك — دبي', en:'Dubai Land Department'},
  {img:'assets/logos/ministry-of-justice.png', ar:'وزارة العدل — الإمارات', en:'UAE Ministry of Justice'},
  {img:'assets/logos/zakat-fund.png', ar:'صندوق الزكاة', en:'Zakat Fund'},
  {img:'assets/logos/sharjah-islamic-bank.png', ar:'مصرف الشارقة الإسلامي', en:'Sharjah Islamic Bank'},
  {text:true, ar:'المجلس الأعلى للأمن الوطني', en:'Supreme Council for National Security (UAE)'},
  {text:true, ar:'مدينة الملك عبدالله الطبية — الرياض', en:'King Abdullah Medical City — Riyadh'},
  {text:true, ar:'جامعة محمد بن زايد للعلوم الإنسانية', en:'Mohamed bin Zayed University for Humanities'},
  {text:true, ar:'كابسارك — السعودية', en:'KAPSARC — Saudi Arabia'}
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
const PAGE = 24;
let shown = PAGE;

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function filteredCourses(){
  const q = $('#courseSearch').value.trim().toLowerCase();
  const y = $('#filterYear').value, c = $('#filterCat').value, e = $('#filterEntity').value;
  return window.COURSES.filter(x =>
    (!y || String(x.y) === y) && (!c || x.c === c) && (!e || x.e === e) &&
    (!q || (x.t + ' ' + x.d).toLowerCase().includes(q)));
}

function renderCourses(){
  const list = filteredCourses();
  const t = I18N[lang];
  $('#resultCount').textContent = list.length ? t.resultText(Math.min(shown, list.length), list.length) : t.noResults;
  $('#courseGrid').innerHTML = list.slice(0, shown).map(x => `
    <article class="course-card">
      <h3 dir="ltr" style="text-align:start">${esc(x.t)}</h3>
      <p class="course-detail" dir="ltr" style="text-align:start">${esc(x.d)}</p>
      <div class="course-meta">
        <span class="badge">${esc(t.cats[x.c] || x.c)}</span>
        ${x.date ? `<span class="badge badge-date">${esc(x.date)}</span>` : ''}
      </div>
    </article>`).join('');
  $('#moreBtn').style.display = list.length > shown ? '' : 'none';
}

function fillFilters(){
  const t = I18N[lang];
  const years = [...new Set(window.COURSES.map(x => x.y))].sort((a,b) => b - a);
  const entities = [...new Set(window.COURSES.map(x => x.e))].sort();
  const keep = id => $(id).value;
  const [ky, kc, ke] = [keep('#filterYear'), keep('#filterCat'), keep('#filterEntity')];
  $('#filterYear').innerHTML = `<option value="">${t.allYears}</option>` + years.map(y => `<option>${y}</option>`).join('');
  $('#filterCat').innerHTML = `<option value="">${t.allCats}</option>` +
    Object.entries(t.cats).map(([k,v]) => `<option value="${k}">${v}</option>`).join('');
  $('#filterEntity').innerHTML = `<option value="">${t.allEntities}</option>` + entities.map(e => `<option>${esc(e)}</option>`).join('');
  $('#filterYear').value = ky; $('#filterCat').value = kc; $('#filterEntity').value = ke;
}

function renderStatic(){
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
  $('#accreditations').innerHTML = ACCREDITATIONS.map(x => `<li>${esc(x[lang])}</li>`).join('');
  $('#research').innerHTML = RESEARCH.map(r =>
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
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t[el.dataset.i18nPh] || ''; });
  $('#langToggle').textContent = lang === 'ar' ? 'English' : 'العربية';
  fillFilters(); renderStatic(); renderCourses();
  try { localStorage.setItem('site-lang', lang); } catch (e) {}
}

$('#langToggle').addEventListener('click', () => applyLang(lang === 'ar' ? 'en' : 'ar'));
['courseSearch','filterYear','filterCat','filterEntity'].forEach(id =>
  document.getElementById(id).addEventListener('input', () => { shown = PAGE; renderCourses(); }));
$('#moreBtn').addEventListener('click', () => { shown += PAGE; renderCourses(); });
$('#year').textContent = new Date().getFullYear();

let saved = null;
try { saved = localStorage.getItem('site-lang'); } catch (e) {}
const urlLang = new URLSearchParams(location.search).get('lang');
applyLang(urlLang === 'en' || urlLang === 'ar' ? urlLang : (saved === 'en' ? 'en' : 'ar'));
