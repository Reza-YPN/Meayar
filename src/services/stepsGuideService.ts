import {
  Award,
  TrendingUp,
  GraduationCap,
  Gift,
  Compass,
  CreditCard,
  Home,
  Clock,
  FileText,
  HeartPulse,
  Users,
  Headphones,
  User,
  Bell,
  Sparkles,
  Shield,
  BookOpen,
  Activity,
  CheckCircle2,
  Target,
  Star,
  FolderCheck,
  Briefcase,
  LucideIcon
} from "lucide-react";

export interface StepInfo {
  id: string;
  stepNumber?: number;
  title: string;
  subtitle: string;
  iconName: string;
  color: string;
  desc: string;
  details?: string[];
  link: string;
  isCustom?: boolean;
  updatedAt?: string;
}

export const ICON_OPTIONS: { name: string; label: string; icon: LucideIcon }[] = [
  { name: "Award", label: "شایستگی و نشان", icon: Award },
  { name: "TrendingUp", label: "ارزیابی و رشد", icon: TrendingUp },
  { name: "GraduationCap", label: "آموزش و تحصیل", icon: GraduationCap },
  { name: "Gift", label: "پاداش و رفاهی", icon: Gift },
  { name: "Compass", label: "مسیر شغلی", icon: Compass },
  { name: "CreditCard", label: "حقوق و مالی", icon: CreditCard },
  { name: "Home", label: "خانه و پیشخوان", icon: Home },
  { name: "Clock", label: "حضور و مرخصی", icon: Clock },
  { name: "FileText", label: "میز خدمت و نامه", icon: FileText },
  { name: "HeartPulse", label: "سلامت و بهداشت", icon: HeartPulse },
  { name: "Users", label: "کارکنان و مشارکت", icon: Users },
  { name: "Headphones", label: "پشتیبانی و تیکت", icon: Headphones },
  { name: "User", label: "پروفایل هویتی", icon: User },
  { name: "Bell", label: "پیام‌ها و اعلان", icon: Bell },
  { name: "Sparkles", label: "هوشمند و ویژه", icon: Sparkles },
  { name: "Shield", label: "فرماندهی و امنیت", icon: Shield },
  { name: "BookOpen", label: "کتاب و مطالعه", icon: BookOpen },
  { name: "Activity", label: "پایش فعالیت", icon: Activity },
  { name: "Target", label: "اهداف و شاخص", icon: Target },
  { name: "Star", label: "برتر و منتخب", icon: Star },
  { name: "FolderCheck", label: "پرونده و اسناد", icon: FolderCheck },
  { name: "Briefcase", label: "شغل و منصب", icon: Briefcase }
];

export const COLOR_OPTIONS = [
  { value: "from-violet-600 to-purple-600", label: "بنفش / ارغوانی", bg: "bg-violet-600" },
  { value: "from-blue-600 to-indigo-600", label: "آبی / نیلی", bg: "bg-blue-600" },
  { value: "from-emerald-600 to-teal-600", label: "زمردی / سبز", bg: "bg-emerald-600" },
  { value: "from-rose-500 to-pink-600", label: "سرخابی / رز", bg: "bg-rose-500" },
  { value: "from-indigo-600 to-violet-600", label: "نیلی / بنفش", bg: "bg-indigo-600" },
  { value: "from-amber-500 to-orange-600", label: "کهربایی / نارنجی", bg: "bg-amber-500" },
  { value: "from-cyan-600 to-blue-600", label: "فیروزه‌ای / آبی", bg: "bg-cyan-600" },
  { value: "from-slate-700 to-slate-900", label: "نوک‌مدادی / زغالی", bg: "bg-slate-700" },
  { value: "from-red-500 to-rose-600", label: "قرمز / عقیقی", bg: "bg-red-500" }
];

export const ROUTE_OPTIONS = [
  { path: "/evaluator/competency-management", label: "گام ۱: زنجیره سه‌گانه شرح شغل، شایستگی و شاخص‌های KPI" },
  { path: "/performance", label: "گام ۲: ارزیابی عملکرد و داشبورد بهره‌وری کل عوامل (TFP)" },
  { path: "/culture?tab=assessment", label: "گام ۳: ارزیابی ۴ سطحی فرهنگ، آموزش سجا و فرم بینش هادی" },
  { path: "/training", label: "گام ۴: آموزش و توسعه فردی و یگانی (LMS سجا)" },
  { path: "/benefits", label: "گام ۵: جبران خدمات، امور رفاهی حکمت و مسکن" },
  { path: "/performance/career-path", label: "گام ۶: مسیر شغلی، ترفیع درجه و جانشین‌پروری" },
  { path: "/salary", label: "گام ۷: حقوق، پاداش کارایی و فیش الکترونیک" },
  { path: "/culture", label: "پایش کلان فرهنگ سازمانی (مدل ۳ لایه شاین)" },
  { path: "/home", label: "پیشخوان خانه و کارت پاسداری هوشمند" },
  { path: "/attendance", label: "حضور، غیاب و شیفت‌های عملیاتی" },
  { path: "/attendance/leave", label: "مرخصی الکترونیک و تقویم تردد" },
  { path: "/service-desk", label: "میز خدمت الکترونیک ۵ مرحله‌ای" },
  { path: "/health", label: "طب کار و پرونده سلامت روان و جسم" },
  { path: "/transfers", label: "سامانه هوشمند انتقالات (EWS و DSS)" },
  { path: "/geographic-analysis", label: "آمایش سرزمینی GIS (۳۱ استان)" },
  { path: "/recruitment", label: "سامانه جذب و گزینش ۵ مرحله‌ای" },
  { path: "/social", label: "مشارکت اجتماعی و سازمانی" },
  { path: "/support", label: "پشتیبانی و کمیسیون رسیدگی به اعتراضات" },
  { path: "/profile", label: "پروفایل هویتی و پرونده پرسنلی" },
  { path: "/notifications", label: "مرکز اعلان‌ها و پیام‌ها" }
];

export const DEFAULT_MAIN_STEPS: StepInfo[] = [
  {
    id: "step-1",
    stepNumber: 1,
    title: "شرح شغل، شایستگی‌های استخراج‌شده و شاخص‌های KPI",
    subtitle: "3-Step Job, Competency & KPI Architecture",
    iconName: "Award",
    color: "from-violet-600 to-purple-600",
    desc: "فرآیند سه‌گانه و منطقی: ۱) شناسنامه و شرح وظایف مصوب مشاغل کلانتری و فراجا ← ۲) شایستگی‌های دانشی، مهارتی و رفتاری استخراج‌شده از دل هر وظیفه شغلی (با سطح تسلط ۱ تا ۵) ← ۳) شاخص‌های کمّی ارزیابی عملکرد مرتبط (KPI) همراه با فرمول محاسبه، هدف مصوب و ماتریس پیشرفته ۵×۴.",
    details: [
      "گام ۱: شناسنامه مشاغل کلانتری و فهرست شماره‌گذاری‌شده وظایف مصوب",
      "گام ۲: استخراج مستقیم شایستگی‌ها از هر وظیفه شغلی با تعیین سطح تسلط (۱ تا ۵)",
      "گام ۳: اتصال هر شایستگی به شاخص‌های کمّی ارزیابی عملکرد (KPI)، فرمول و هدف مصوب",
      "بخش تکمیلی: ماتریس ۵×۴، درختواره پویا، چارت کلانتری و کارتابل ارزیابی میدانی"
    ],
    link: "/evaluator/competency-management"
  },
  {
    id: "step-2",
    stepNumber: 2,
    title: "ارزیابی عملکرد و بهره‌وری کل عوامل (TFP)",
    subtitle: "Performance Evaluation & TFP Productivity Dashboard",
    iconName: "TrendingUp",
    color: "from-blue-600 to-indigo-600",
    desc: "گردش کار ۳ مرحله‌ای ارزیابی (خوداظهاری شرح وظایف ← ارزیابی فرمانده و تلفیق سیستمی ← کمیسیون رسیدگی به اعتراضات) به همراه داشبورد جامع بهره‌وری عملیاتی کل عوامل (TFP)، تحلیل زمان واکنش فوریت‌های ۱۱۰، نرخ کشف سرقت، ماتریس کارایی مأموریت‌ها و شبیه‌ساز راهبردی متغیرهای رشد.",
    details: [
      "گردش کار ۳ مرحله‌ای: خوداظهاری، ارزیابی مستقیم و کمیسیون رسیدگی به اعتراضات",
      "۶ شاخص کلیدی بهره‌وری (TFP): زمان حضور ۱۱۰ (۶.۸ دقیقه)، نرخ کشف سرقت (۷۴.۵٪) و رضایت ۱۹۷",
      "۵ نمودار تحلیلی چندبعدی شامل رادار بهره‌وری و منحنی ۲۴ ساعته بار مأموریت در شیفت‌ها",
      "ماتریس کارایی مأموریت‌ها (مقایسه زمان استاندارد مصوب و زمان واقعی اجرا)",
      "شبیه‌ساز راهبردی رشد بهره‌وری (What-If Simulator) و خروجی اکسل ۳ شیتی"
    ],
    link: "/performance"
  },
  {
    id: "step-3",
    stepNumber: 3,
    title: "ارزیابی ۴ سطحی فرهنگ، آموزش سجا و فرم بینش سامانه هادی",
    subtitle: "4-Level Organizational Culture & Hadi Insight Form",
    iconName: "Shield",
    color: "from-emerald-600 to-teal-600",
    desc: "سنجش ۳۶۰ درجه فرهنگ سازمانی از ۴ زاویه (ارزیابی رئیس از کارمندان ۴۰٪، ارزیابی مردم و مراجعان ۳۰٪، ارزیابی همکار از همکار ۱۵٪ و خوداظهاری کارمند ۱۵٪)، استخراج نقاط قوت و کانون‌های نیازمند توانمندسازی برای هر شخص و واحد مربوطه، ساخت دوره‌های حضوری و ویدیویی (LMS سجا) و ابلاغ رسمی «فرم بینش ۵ بخشی (گام ۱)» به سامانه جامع هادی فراجا.",
    details: [
      "فرمول وزنی ۴ سطحی: رئیس (۴۰٪) + مردم و مراجعان (۳۰٪) + همکار (۱۵٪) + خوداظهاری (۱۵٪)",
      "پشتیبانی از ۴ یگان (کلانتری ۱۰۳ گاندی، ۱۲ چمران، ۱۳۴ شهرک قدس و راهور) و ۵ واحد تخصصی",
      "تشخیص همزمان نقاط قوت شاخص و کانون‌های نیازمند توانمندسازی برای هر فرد و واحد مربوطه‌اش",
      "طراحی دوره‌های آموزشی با تعیین مربی، کارگاه عملی و آموزش ویدیویی برخط (LMS سجا)",
      "کارتابل و مودال رسمی «فرم بینش (گام ۱)» ارسالی به سامانه هادی (بخش‌های الف تا ه و قواعد سه‌گانه صیانتی)"
    ],
    link: "/culture?tab=assessment"
  },
  {
    id: "step-4",
    stepNumber: 4,
    title: "آموزش و توسعه فردی و یگانی (سجا)",
    subtitle: "Personalized Training & Saja E-Learning",
    iconName: "GraduationCap",
    color: "from-cyan-600 to-blue-600",
    desc: "شناسایی شکاف شایستگی شغلی و کانون‌های توانمندسازی فرهنگی و ارائه مدل یادگیری فردی و یگانی، دوره‌های ویدیویی برخط سجا، شبیه‌ساز تیراندازی فاتح و آزمون‌های سناریومحور.",
    details: [
      "کشف هوشمند شکاف‌های مهارتی و رفتاری متناسب با شغل، رسته و واحد کلانتری",
      "دوره‌های ویدیویی برخط (LMS سجا)، کارگاه‌های عملی و سمینارهای تخصصی با مربی مشخص",
      "آزمون‌های سناریومحور پایان دوره و ثبت گواهینامه در کارنامه ترفیع درجه و سامانه هادی"
    ],
    link: "/training"
  },
  {
    id: "step-5",
    stepNumber: 5,
    title: "جبران خدمات، امور رفاهی حکمت و مسکن سازمانی",
    subtitle: "Welfare, Hekmat Benefits & Organizational Housing",
    iconName: "Gift",
    color: "from-rose-500 to-pink-600",
    desc: "اتصال مستقیم نمره عملکرد، بهره‌وری و فرهنگ به پاداش و فرصت‌های رفاهی، سهمیه اماکن اقامتی و زیارتی، حکمت‌کارت و نوبت‌بندی شفاف منازل سازمانی بر پایه فرمول ریاضی ۶ متغیره.",
    details: [
      "اتصال مستقیم نمره کارنامه عملکرد و بهره‌وری به دریافت امتیازات رفاهی",
      "فرمول ریاضی ۶ متغیره نوبت مسکن سازمانی با شفافیت کامل رتبه در صف",
      "رزرو آنلاین مراکز اقامتی، سیاحتی و زیارتی فراجا و تسهیلات حکمت‌کارت"
    ],
    link: "/benefits"
  },
  {
    id: "step-6",
    stepNumber: 6,
    title: "مسیر شغلی، ترفیع درجه و جانشین‌پروری",
    subtitle: "Career Path, Rank Promotion & Succession Planning",
    iconName: "Compass",
    color: "from-indigo-600 to-violet-600",
    desc: "گانت‌چارت زمان‌بندی ارتقای درجه از ستوان سومی تا سرتیپی، پایش سنوات توقف قانونی، ماتریس ۹ بخشی استعدادها (9-Box) و شناسایی افسران نخبه جهت تصدی سمت‌های حساس فرماندهی کلانتری و یگان‌ها.",
    details: [
      "گانت‌چارت پیشرفت شغلی و پایش پیش‌نیازهای ترفیع درجه و دوره دافوس",
      "ماتریس ۹ بخشی استعدادها (9-Box) بر پایه عملکرد فعلی و پتانسیل فرماندهی",
      "بانک کاندیداهای جانشین‌پروری برای پست‌های حساس با درصد آمادگی مشخص"
    ],
    link: "/performance/career-path"
  },
  {
    id: "step-7",
    stepNumber: 7,
    title: "حقوق، پاداش کارایی و فیش الکترونیک",
    subtitle: "Payroll, Performance Bonus & Deduction Certificate",
    iconName: "CreditCard",
    color: "from-amber-500 to-orange-600",
    desc: "شفاف‌سازی اقلام فیش حقوقی، محاسبه پاداش کارایی فصلی بر اساس فرمول مصوب ستاد کل (متصل به نمره عملکرد، ضریب درجه و ضریب رسته عملیاتی) و صدور آنی گواهی کسر از حقوق.",
    details: [
      "مشاهده فیش حقوقی الکترونیک با تفکیک اقلام حکمی، عملیاتی و کسورات",
      "شبیه‌ساز و محاسبه‌گر فرمول پاداش کارایی فصلی متصل به کارنامه عملکرد",
      "صدور آنی گواهی کسر از حقوق دیجیتال با کد رهگیری و QR Code اصالت‌سنجی"
    ],
    link: "/salary"
  }
];

export const DEFAULT_OTHER_STEPS: StepInfo[] = [
  {
    id: "other-1",
    title: "پیشخوان خانه و کارت پاسداری هوشمند",
    subtitle: "Home Dashboard & Smart Guard ID",
    iconName: "Home",
    color: "from-blue-500 to-indigo-600",
    desc: "میز فرماندهی فردی مأمور شامل کارت شناسایی پاسداری هوشمند، استوری‌های افتخارات گشت، هاب شایستگی اشرف و خلاصه وضعیت عملکرد، بهره‌وری و فرهنگ.",
    details: [
      "کارت هویتی پاسداری هوشمند و وضعیت استقرار شیفت",
      "استوری‌های افتخارات گشت ۱۱۰ و مدال‌های هاب شایستگی اشرف",
      "رادار شخصی ۵ گانه انطباق با استاندارد شغلی و دسترسی سریع به درگاه‌ها"
    ],
    link: "/home"
  },
  {
    id: "other-2",
    title: "پایش کلان فرهنگ (مدل ۳ لایه شاین و اکسل)",
    subtitle: "Macro Culture Analytics & Excel Studio",
    iconName: "BookOpen",
    color: "from-emerald-600 to-teal-700",
    desc: "کارنامه کلان فرهنگ بر پایه ۳ لایه ادگار شاین، استودیو واکاوی فایل‌های اکسل، مقایسه تطبیقی دو یگان/استان، گزارش راهبردی فرماندهی و صندوق مشارکت ناشناس پرسنل.",
    details: [
      "تراز ۳ لایه شاین (مصنوعات، ارزش‌ها، مفروضات بنیادین) و تیپولوژی فرهنگ غالب",
      "استودیو بارگذاری و واکاوی برخط شیت‌های اکسل پرسشنامه‌های فرهنگی",
      "مقایسه تطبیقی شکاف فرهنگی یگان‌ها و صندوق مشارکت ناشناس کارکنان"
    ],
    link: "/culture"
  },
  {
    id: "other-3",
    title: "سامانه هوشمند انتقالات (غربالگری EWS و تصمیم‌یار DSS)",
    subtitle: "Smart Transfers, Burnout EWS & Pair-Matching DSS",
    iconName: "Activity",
    color: "from-purple-600 to-indigo-700",
    desc: "میز متقاضی ثبت درخواست انتقال با ۳ اولویت، الگوریتم هشدار زودهنگام فرسودگی شغلی (EWS) و موتور تصمیم‌یار فرماندهی (DSS) جهت جابجایی جفتی هم‌تراز بدون افت چارت سازمانی.",
    details: [
      "ثبت تقاضای انتقال با بارگذاری مدارک تکفل والدین و پرونده‌های درمانی بهداری",
      "فرمول غربالگری ریسک فرسودگی شغلی (EWS Score) در سه سطح سبز، زرد و قرمز",
      "الگوریتم جایابی جفتی هم‌تراز (Pair-Matching) و موازنه ورودی/خروجی ۳۱ استان"
    ],
    link: "/transfers"
  },
  {
    id: "other-4",
    title: "آمایش سرزمینی سرمایه انسانی فراجا (نقشه GIS)",
    subtitle: "Territorial Human Capital GIS (31 Provinces)",
    iconName: "Target",
    color: "from-teal-600 to-emerald-700",
    desc: "اجرای مصوبه بند ۳-۷ سند تحول فراجا بر روی نقشه تعاملی ۳۱ استان کشور با ۷ لایه حرارتی چوروپلت، داشبورد عمیق استانی، هرم درجات و پروتکل هشدار مرزهای رده الف.",
    details: [
      "۷ لایه حرارتی: تراکم چارت، عملکرد و ۱۹۷، تیراندازی، بومی‌گزینی، تراز انتقالات، آموزش و سختی منطقه",
      "داشبورد عمیق استانی (Provincial Deep-Dive) و تحلیل هرم درجات و رسته‌ها",
      "پروتکل هشدار قرمز ستادی برای پاسگاه‌های مرزی رده الف با پرشدگی زیر ۸۵٪"
    ],
    link: "/geographic-analysis"
  },
  {
    id: "other-5",
    title: "سامانه جذب و گزینش ۵ مرحله‌ای داوطلبان",
    subtitle: "5-Stage Recruitment & Selection Funnel",
    iconName: "CheckCircle2",
    color: "from-indigo-600 to-blue-700",
    desc: "پایش داوطلبان استخدام مقاطع افسری و درجه‌داری در قیف ۵ مرحله‌ای (ثبت‌نام، بهداری تخصصی، آزمون ورزشی و علمی، مصاحبه عقیدتی و حفاظت، و کمیسیون نهایی جذب).",
    details: [
      "قیف ۵ مرحله‌ای گزینش همراه با راهنمای جامع ضوابط و معیارهای استخدامی فراجا",
      "پایش معاینات تخصصی بهداری، تست‌های روانپزشکی و آمادگی جسمانی",
      "کمیسیون نهایی جذب و صدور الکترونیک کد پرسنلی و امریه اعزام"
    ],
    link: "/recruitment"
  },
  {
    id: "other-6",
    title: "حضور، غیاب، شیفت‌ها و مرخصی الکترونیک",
    subtitle: "Attendance, Operational Shifts & E-Leave",
    iconName: "Clock",
    color: "from-slate-600 to-slate-800",
    desc: "ثبت تردد هوشمند، مدیریت الگوهای شیفت پاسگاهی (۲۴-۴۸) و گشت ۱۱۰ (۱۲-۲۴)، و ثبت و پیگیری درخواست مرخصی استحقاقی، تشویقی و استعلاجی.",
    details: [
      "ثبت ورود و خروج برخط و درخواست اصلاح تردد",
      "ثبت انواع مرخصی (استحقاقی، استعلاجی با پیوست گواهی بهداری، تشویقی)",
      "تقویم شیفت‌های عملیاتی و ساعات اضافه‌کار موظفی"
    ],
    link: "/attendance"
  },
  {
    id: "other-7",
    title: "میز خدمت الکترونیک (۵ مرحله‌ای) و طب کار",
    subtitle: "E-Service Desk & Occupational Health",
    iconName: "FileText",
    color: "from-red-500 to-rose-600",
    desc: "گردش کار ۵ مرحله‌ای درخواست‌های اداری با صدور گواهی دیجیتال، به همراه پرونده سلامت شغلی، معاینات دوره‌ای طب کار و پایش سلامت روان و آمادگی جسمانی.",
    details: [
      "ثبت درخواست‌های اداری، گواهی اشتغال و کسر اقساط با QR Code اصالت‌سنجی",
      "پایش سلامت ارگونومیک، BMI، تست‌های روان‌سنجی و صلاحیت حمل سلاح",
      "ارجاع الکترونیک به بهداری و کمیسیون پزشکی فراجا"
    ],
    link: "/service-desk"
  },
  {
    id: "other-8",
    title: "پشتیبانی، کمیسیون اعتراضات و پرونده هویتی",
    subtitle: "Support, Appeal Committee & Personnel Dossier",
    iconName: "Headphones",
    color: "from-amber-500 to-orange-600",
    desc: "پایگاه دانش، ثبت تیکت مستقیم در کمیسیون رسیدگی به اعتراضات کارنامه، پرونده جامع کارگزینی و مرکز پیام‌ها و اعلان‌های عملیاتی.",
    details: [
      "ثبت تیکت اعتراض به نمره کارنامه عملکرد یا ارزیابی با بارگذاری مستندات",
      "مشاهده پرونده هویتی، سوابق خدمتی، مدارک تحصیلی و تقدیرنامه‌ها",
      "مرکز اعلان‌های طبقه‌بندی‌شده (عملیاتی، آموزشی، رفاهی و مدیریتی)"
    ],
    link: "/support"
  }
];

const STORAGE_KEY_MAIN = "faraja_custom_main_steps_v3";
const STORAGE_KEY_OTHER = "faraja_custom_other_steps_v3";

export function getStoredMainSteps(): StepInfo[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY_MAIN);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error("Error reading main steps from localStorage", err);
  }
  return DEFAULT_MAIN_STEPS;
}

export function getStoredOtherSteps(): StepInfo[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY_OTHER);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error("Error reading other steps from localStorage", err);
  }
  return DEFAULT_OTHER_STEPS;
}

export function saveStoredMainSteps(steps: StepInfo[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_MAIN, JSON.stringify(steps));
  } catch (err) {
    console.error("Error saving main steps to localStorage", err);
  }
}

export function saveStoredOtherSteps(steps: StepInfo[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_OTHER, JSON.stringify(steps));
  } catch (err) {
    console.error("Error saving other steps to localStorage", err);
  }
}

export function resetAllStepsToDefault(): { main: StepInfo[]; other: StepInfo[] } {
  try {
    localStorage.removeItem(STORAGE_KEY_MAIN);
    localStorage.removeItem(STORAGE_KEY_OTHER);
  } catch (err) {
    console.error("Error resetting steps in localStorage", err);
  }
  return {
    main: DEFAULT_MAIN_STEPS,
    other: DEFAULT_OTHER_STEPS
  };
}

export function getIconComponent(iconName: string): LucideIcon {
  const match = ICON_OPTIONS.find(item => item.name === iconName);
  return match ? match.icon : Award;
}
