/* data.js — درجات ارتش جمهوری اسلامی ایران */
var CAT_META = {
  "enlisted": {
    name: "سربازان",
    nameEn: "Enlisted",
    description: "سربازان ستون فقرات ارتش را تشکیل می‌دهند. آن‌ها وظایف عملیاتی و تاکتیکی حیاتی را در واحدهای نظامی انجام می‌دهند و نقش مستقیم در اجرای مأموریت‌های محوله دارند.",
    descriptionEn: "Enlisted soldiers form the backbone of the army. They perform vital operational and tactical duties in military units and play a direct role in executing assigned missions.",
    color: "#5f7355"
  },
  "nco": {
    name: "درجه‌داران",
    nameEn: "Non-Commissioned Officers",
    description: "درجه‌داران پل ارتباطی میان سربازان و افسران هستند. آن‌ها تجربه و تخصص عملیاتی دارند و نقش کلیدی در فرماندهی، آموزش و مدیریت واحدهای کوچک ایفا می‌کنند.",
    descriptionEn: "NCOs serve as the bridge between enlisted soldiers and officers. They possess operational experience and expertise, playing a key role in commanding, training and managing small units.",
    color: "#87956a"
  },
  "junior-officer": {
    name: "افسران جزء",
    nameEn: "Junior Officers",
    description: "افسران جزء نخستین سطح فرماندهی افسری را تشکیل می‌دهند. آن‌ها فرماندهی واحدهای کوچک تا متوسط را بر عهده دارند و مسئول برنامه‌ریزی و اجرای عملیات محوله‌اند.",
    descriptionEn: "Junior Officers form the first level of officer command. They command small to medium units and are responsible for planning and executing assigned operations.",
    color: "#b0ac79"
  },
  "senior-officer": {
    name: "افسران ارشد",
    nameEn: "Senior Officers",
    description: "افسران ارشد فرماندهی واحدهای بزرگ‌تر و هماهنگی عملیات گسترده را بر عهده دارند. آن‌ها در سطح راهبردی و عملیاتی تصمیم‌گیری می‌کنند.",
    descriptionEn: "Senior Officers command larger units and coordinate extensive operations. They make strategic and operational level decisions.",
    color: "#c1a56b"
  },
  "general": {
    name: "امیران",
    nameEn: "General Officers",
    description: "امیران عالی‌ترین سطوح فرماندهی نظامی را در ارتش در اختیار دارند. آن‌ها مسئول راهبری کلی نیروها، تعیین سیاست‌های نظامی و فرماندهی عملیات بزرگ هستند.",
    descriptionEn: "General Officers hold the highest levels of military command in the army. They are responsible for overall force leadership, setting military policy and commanding major operations.",
    color: "#e3c88e"
  }
};

var CAT_ORDER = ["enlisted", "nco", "junior-officer", "senior-officer", "general"];

var ranks = [
  { id:"sarbaz", nameFa:"سرباز", nameEn:"Private", category:"enlisted", order:1, insignia:"darage/sarbaz.png",
    description:"پایین‌ترین درجهٔ نظامی در ارتش. سرباز وظایف پایهٔ رزمی، نگهبانی و انضباطی را در سطح جوخه و زیر فرمان سرگروه انجام می‌دهد.",
    descriptionEn:"The lowest military rank in the army. A private carries out basic combat, guard and disciplinary duties at squad level under the squad leader." },
  { id:"sarbaz-dovom", nameFa:"سرباز دوم", nameEn:"Private Second Class", category:"enlisted", order:2, insignia:"darage/sarbaz-dovom.png",
    description:"درجهٔ دوم در گروه سربازان و معمولاً نخستین مرحلهٔ ارتقا پس از ورود به خدمت، پس از سپری‌کردن دورهٔ آموزش مقدماتی.",
    descriptionEn:"The second grade in the enlisted group and usually the first promotion after entering service, following basic training." },
  { id:"sarbaz-yekom", nameFa:"سرباز یکم", nameEn:"Private First Class", category:"enlisted", order:3, insignia:"darage/sarbaz-yekom.png",
    description:"بالاترین درجهٔ گروه سربازان. دارندهٔ این درجه تجربهٔ خدمتی بیشتری دارد و بخشی از مسئولیت‌های درون‌جوخه‌ای را بر عهده می‌گیرد.",
    descriptionEn:"The highest of the three enlisted grades. Holders have more service experience and take on part of the duties inside the squad." },
  { id:"sarjukhe", nameFa:"سرجوخه", nameEn:"Corporal", category:"nco", order:4, insignia:"darage/sarjukhe.png",
    description:"پایین‌ترین درجهٔ گروه درجه‌داران و نخستین سطح فرماندهی غیرافسر؛ سرجوخه اغلب جانشین سرگروه یا فرماندهٔ یک تیم آتش کوچک است.",
    descriptionEn:"The lowest NCO grade and the first non-commissioned leadership level; a corporal often acts as assistant squad leader or leads a small fire team." },
  { id:"goruhban-3", nameFa:"گروهبان سوم", nameEn:"Third Sergeant", category:"nco", order:5, insignia:"darage/goruhban-3.png",
    description:"اولین مقام گروهبانی؛ مسئول آموزش و هدایت سربازان در سطح جوخه و پشتیبانی از سرگروه در اجرای وظایف روزانه.",
    descriptionEn:"The first sergeant grade; responsible for training and guiding soldiers at squad level and assisting the squad leader with daily tasks." },
  { id:"goruhban-2", nameFa:"گروهبان دوم", nameEn:"Second Sergeant", category:"nco", order:6, insignia:"darage/goruhban-2.png",
    description:"درجهٔ میانی گروهبانی با مسئولیت فرماندهی جوخه یا جانشینی فرماندهٔ گروهان در امور اجرایی و انضباطی.",
    descriptionEn:"A mid-level sergeant grade commanding a squad or acting as company sergeant major for executive and disciplinary matters." },
  { id:"goruhban-1", nameFa:"گروهبان یکم", nameEn:"First Sergeant", category:"nco", order:7, insignia:"darage/goruhban-1.png",
    description:"بالاترین مقام گروهبانی و ارشدترین درجه‌دار در واحدهای کوچک؛ پیوند دهندهٔ فرماندهی افسران و بدنهٔ درجه‌داران و سربازان.",
    descriptionEn:"The senior sergeant grade and the most experienced NCO in small units; the link between officer command and the NCO and enlisted body." },
  { id:"ostovar-2", nameFa:"استوار دوم", nameEn:"Second Warrant Officer", category:"nco", order:8, insignia:"darage/ostovar-2.png",
    description:"آغاز گروه استواران؛ معمولاً در مسئولیت‌های فنی و تخصصی مانند نگهداری تسلیحات، مخابرات و زنجیرهٔ تأمین به کار می‌رود.",
    descriptionEn:"The entry grade of the warrant officer group, usually holding technical roles such as weapons maintenance, signals and logistics." },
  { id:"ostovar-1", nameFa:"استوار یکم", nameEn:"First Warrant Officer", category:"nco", order:9, insignia:"darage/ostovar-1.png",
    description:"بالاترین درجهٔ گروه درجه‌داران و کارشناس ارشد فنی واحد؛ اغلب مسئول هدایت بخش‌های تخصصی در رده‌های گردان و هنگ.",
    descriptionEn:"The highest NCO-group grade and the unit's senior technical expert, often heading specialised sections at battalion and regiment level." },
  { id:"sotvan-3", nameFa:"ستوان سوم", nameEn:"Third Lieutenant", category:"junior-officer", order:10, insignia:"darage/sotvan-3.png",
    description:"پایین‌ترین درجه افسری. نخستین مقام فرماندهی رسمی که معمولاً با فرماندهی یک جوخه یا مسئولیت بخشی از گروهان آغاز می‌شود.",
    descriptionEn:"The lowest officer rank. The first formal command grade, usually beginning with command of a squad or a section of a company." },
  { id:"sotvan-2", nameFa:"ستوان دوم", nameEn:"Second Lieutenant", category:"junior-officer", order:11, insignia:"darage/sotvan-2.png",
    description:"درجهٔ دوم افسران جزء با مسئولیت فرماندهی مستقیم جوخه و اجرای برنامهٔ عملیاتی و آموزشی گروهان.",
    descriptionEn:"The second junior-officer grade, with direct responsibility for leading a squad and executing the company's operational and training programme." },
  { id:"sotvan-1", nameFa:"ستوان یکم", nameEn:"First Lieutenant", category:"junior-officer", order:12, insignia:"darage/sotvan-1.png",
    description:"ارشدترین مقام افسران جزءِ در حال خدمت در ردهٔ دسته؛ اغلب جانشین فرماندهٔ گروهان یا مسئول یک شاخهٔ تخصصی در ستون رده‌های پایین.",
    descriptionEn:"The senior of the company-grade lieutenancies; often deputy company commander or head of a branch at lower echelons." },
  { id:"sarvan", nameFa:"سروان", nameEn:"Captain", category:"junior-officer", order:13, insignia:"darage/sarvan.png",
    description:"فرماندهٔ گروهان یا مسئول رده‌های هم‌ارز آن؛ بالاترین درجه‌ای که معمولاً فرماندهی مستقیم یک واحد کوچک رزمی را بر عهده می‌گیرد.",
    descriptionEn:"Company commander or equivalent; the highest grade that normally holds direct command of a small combat unit." },
  { id:"sargord", nameFa:"سرگرد", nameEn:"Major", category:"junior-officer", order:14, insignia:"darage/sargord.png",
    description:"مرز میان افسران جزء و ارشد؛ سرگرد اغلب فرماندهٔ گردان یا جانشین و رئیس ستون در ردهٔ هم‌ارز آن است.",
    descriptionEn:"The bridge between junior and senior officers; a major typically commands a battalion or serves as its executive or chief of staff." },
  { id:"sarhang-2", nameFa:"سرهنگ دوم", nameEn:"Lieutenant Colonel", category:"senior-officer", order:15, insignia:"darage/sarhang-2.png",
    description:"از افسران ارشد با مسئولیت فرماندهی یگان‌های متوسط یا معاونت و ستون در رده‌های بالاتر از گردان.",
    descriptionEn:"A senior officer commanding mid-sized units or serving in staff and deputy roles above battalion level." },
  { id:"sarhang", nameFa:"سرهنگ", nameEn:"Colonel", category:"senior-officer", order:16, insignia:"darage/sarhang-1.png",
    description:"فرماندهٔ هنگ یا هم‌ارز آن و یکی از ارشدترین رده‌های فرماندهی میدانی پیش از ورود به سطح امیران.",
    descriptionEn:"Regimental or brigade-level field commander and one of the most senior field grades before the general officer tier." },
  { id:"sartip-2", nameFa:"سرتیپ دوم", nameEn:"Second Brigadier General", category:"senior-officer", order:17, insignia:"darage/sartip-2.png",
    description:"نخستین مقام سرتیپی و دروازهٔ ورود به ردهٔ امیران؛ معمولاً فرماندهی تیپ یا مسئولیت‌های ستادی کلیدی را بر عهده دارد.",
    descriptionEn:"The first brigadier grade and the door into the general officer tier, usually commanding a brigade or holding key staff posts." },
  { id:"sartip", nameFa:"سرتیپ", nameEn:"Brigadier General", category:"senior-officer", order:18, insignia:"darage/sartip.png",
    description:"از امیران سطوح میانی با فرماندهی یگان‌های بزرگ‌تر از تیپ یا معاونت در رده‌های کلان و ستاد ارتش.",
    descriptionEn:"A mid-tier general officer commanding formations larger than a brigade or serving as deputy at major command and army headquarters." },
  { id:"sarlashkar", nameFa:"سرلشکر", nameEn:"Major General", category:"general", order:19, insignia:"darage/sarlashkar.png",
    description:"فرماندهی لشکر یا پست‌های فرماندهی و ستادی هم‌ارز آن؛ مسئول راهبری مجموعه‌ای از یگان‌های عملیاتی.",
    descriptionEn:"Commands a division or an equivalent formation, responsible for directing a group of operational units." },
  { id:"sepahbod", nameFa:"سپهبد", nameEn:"Lieutenant General", category:"general", order:20, insignia:"darage/sepahbod.png",
    description:"از عالی‌ترین رده‌های فرماندهی که معمولاً فرماندهی نیروها یا معاونت ستادهای کلان نیروهای مسلح را بر عهده دارد.",
    descriptionEn:"Among the highest command grades, typically heading a service branch or serving as deputy at armed forces headquarters." },
  { id:"arteshbod", nameFa:"ارتشبد", nameEn:"Army General", category:"general", order:21, insignia:"darage/arteshbod.png",
    description:"عالی‌ترین درجه نظامی در ارتش؛ در عمل به فرماندهان کلان نیروها و ستاد ارتش اعطا می‌شود.",
    descriptionEn:"The highest military rank in the army, in practice awarded to commanders of the armed forces and army headquarters." }
];

/* Organizational hierarchy — personnel ranges supplied for this project.
   `lo`/`hi` are the stated bounds of each range, plotted on the log scale.
   `mid` is the midpoint of the stated range, used only to size the force-scale bar.
   `cmd` lists the ranks whose dossier text already names this echelon as their command. */
var hierarchyData = [
  { id:"fire-team", name:"تیم آتش", nameEn:"Fire Team", rangeFa:"۲ تا ۴ نفر", rangeEn:"2–4 personnel", icon:"chevron", mid:3, lo:2, hi:4, cmd:["sarjukhe"] },
  { id:"squad", name:"جوخه", nameEn:"Squad", rangeFa:"۵ تا ۱۵ نفر", rangeEn:"5–15 personnel", icon:"chevron", mid:10, lo:5, hi:15, cmd:["goruhban-2","sotvan-3","sotvan-2"] },
  { id:"group", name:"گروه", nameEn:"Group", rangeFa:"۱۵ تا ۲۵ نفر", rangeEn:"15–25 personnel", icon:"chevron", mid:20, lo:15, hi:25, cmd:[] },
  { id:"platoon", name:"دسته", nameEn:"Platoon", rangeFa:"حدود ۴۰ تا ۸۰ نفر", rangeEn:"Approximately 40–80 personnel", icon:"bar", mid:60, lo:40, hi:80, cmd:["sotvan-1"] },
  { id:"company", name:"گروهان", nameEn:"Company", rangeFa:"حدود ۸۰ تا ۲۵۰ نفر", rangeEn:"Approximately 80–250 personnel", icon:"bar", mid:165, lo:80, hi:250, cmd:["sarvan"] },
  { id:"battalion", name:"گردان", nameEn:"Battalion", rangeFa:"حدود ۳۰۰ تا ۱٬۰۰۰ نفر", rangeEn:"Approximately 300–1,000 personnel", icon:"bar", mid:650, lo:300, hi:1000, cmd:["sargord","sarhang-2"] },
  { id:"regiment", name:"هنگ", nameEn:"Regiment", rangeFa:"حدود ۱٬۰۰۰ تا ۵٬۵۰۰ نفر", rangeEn:"Approximately 1,000–5,500 personnel", icon:"star", mid:3250, lo:1000, hi:5500, cmd:["sarhang"] },
  { id:"brigade", name:"تیپ", nameEn:"Brigade", rangeFa:"حدود ۶٬۰۰۰ تا ۱۰٬۰۰۰ نفر", rangeEn:"Approximately 6,000–10,000 personnel", icon:"star", mid:8000, lo:6000, hi:10000, cmd:["sartip-2"] },
  { id:"division", name:"لشکر", nameEn:"Division", rangeFa:"حدود ۱۰٬۰۰۰ تا ۲۵٬۰۰۰ نفر", rangeEn:"Approximately 10,000–25,000 personnel", icon:"star", mid:17500, lo:10000, hi:25000, cmd:["sarlashkar"] }
];
