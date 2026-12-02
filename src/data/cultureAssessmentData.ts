export interface AssessmentQuestion {
  id: string;
  indicator: string; // شاخص رفتاری قابل سنجش
  managerQuestion: string; // سؤال ارزیابی مدیر
  employeeQuestion: string; // سؤال خوداظهاری کارمند
  peerQuestion: string; // سؤال ارزیابی همکار از همکار
  description?: string;
  weight: number;
}

export interface CitizenQuestion {
  id: string;
  indicator: string; // شاخص
  citizenQuestion: string; // سؤال شهروند
  weight: number;
  isReverseScored?: boolean; // مانند سؤال ۲-۱ سلامت اداری
}

export interface AssessmentDimension {
  id: string;
  orderNumber: string; // e.g. "محور اول"
  title: string; // e.g. "سلامت اداری و پاکدستی"
  iconName: string;
  badge: string;
  color: string;
  estimatedTimeSec: number;
  description: string;
  note?: string;
  questions: AssessmentQuestion[];
}

export interface CitizenDimension {
  id: string;
  orderNumber: string;
  title: string;
  iconName: string;
  badge: string;
  color: string;
  estimatedTimeSec: number;
  description: string;
  note?: string;
  questions: CitizenQuestion[];
}

export interface LikertOption {
  value: number;
  label: string;
  desc: string;
  colorClass: string;
}

// مقیاس تک‌کلمه‌ای تأکیدی (ارزیابی رئیس، ارزیابی همکاران و خوداظهاری)
export const LIKERT_SCALE_MANAGER_EMPLOYEE: LikertOption[] = [
  { value: 1, label: "هرگز", desc: "عدم مشاهده رفتار یا نقض ضابطه", colorClass: "text-rose-600 bg-rose-50 border-rose-200" },
  { value: 2, label: "به‌ندرت", desc: "مشاهده بسیار اندک و غیرمستمر", colorClass: "text-amber-600 bg-amber-50 border-amber-200" },
  { value: 3, label: "گاهی", desc: "در نیمی از موقعیت‌های کاری", colorClass: "text-yellow-600 bg-yellow-50 border-yellow-200" },
  { value: 4, label: "اغلب", desc: "پای‌بندی در اکثر مأموریت‌ها", colorClass: "text-emerald-600 bg-emerald-50 border-emerald-200" },
  { value: 5, label: "همیشه", desc: "رفتار الگو، پایدار و مستمر", colorClass: "text-teal-600 bg-teal-50 border-teal-200" },
];

// مقیاس پنج‌درجه‌ای شهروندان و مراجعان
export const LIKERT_SCALE_CITIZEN: LikertOption[] = [
  { value: 1, label: "کاملاً مخالفم", desc: "تجربه بسیار ضعیف یا عدم مشاهده", colorClass: "text-rose-600 bg-rose-50 border-rose-200" },
  { value: 2, label: "مخالفم", desc: "پایین‌تر از حد انتظار", colorClass: "text-amber-600 bg-amber-50 border-amber-200" },
  { value: 3, label: "میانه", desc: "متوسط و معمولی", colorClass: "text-yellow-600 bg-yellow-50 border-yellow-200" },
  { value: 4, label: "موافقم", desc: "رضایت‌بخش و استاندارد", colorClass: "text-emerald-600 bg-emerald-50 border-emerald-200" },
  { value: 5, label: "کاملاً موافقم", desc: "بسیار عالی و فراتر از انتظار", colorClass: "text-teal-600 bg-teal-50 border-teal-200" },
];

export const CULTURAL_UNITS_LIST = [
  "کلانتری ۱۴ ابوریحان",
  "کلانتری ۱۲ چمران",
  "پلیس راهور منطقه ۳",
  "کلانتری ۱۰۳ گاندی",
  "فرماندهی انتظامی شهرستان",
] as const;

export const SUBORDINATE_PERSONNEL_LIST = [
  // کلانتری ۱۴ ابوریحان
  { id: "p1", name: "ستوان یکم رضا یزدان‌پناه", role: "افسر تحقیق و بازجویی", code: "۹۸۱۲۰۴۲۱", unit: "کلانتری ۱۴ ابوریحان", avatarBg: "from-blue-600 to-indigo-700", peerId: "peer1", citizenId: "cit1" },
  { id: "p3", name: "سروان علی محمدی", role: "رئیس دایره تجسس و پیشگیری", code: "۹۴۱۱۲۸۹۰", unit: "کلانتری ۱۴ ابوریحان", avatarBg: "from-violet-600 to-purple-700", peerId: "peer3", citizenId: "cit3" },
  { id: "p6", name: "ستوان دوم وحید مرادی", role: "افسر گشت انتظامی و واکنش سریع", code: "۹۸۳۲۰۱۱۱", unit: "کلانتری ۱۴ ابوریحان", avatarBg: "from-sky-600 to-blue-700", peerId: "peer6", citizenId: "cit6" },
  { id: "p7", name: "استوار یکم مهرداد کاظمی", role: "متصدی پذیرش و ثبت شکوائیه", code: "۹۷۲۲۰۹۴۱", unit: "کلانتری ۱۴ ابوریحان", avatarBg: "from-cyan-600 to-teal-700", peerId: "peer7", citizenId: "cit7" },

  // کلانتری ۱۲ چمران
  { id: "p2", name: "استوار یکم محمد رضایی", role: "متصدی پذیرش و ابلاغ قضایی", code: "۹۷۳۰۱۵۶۴", unit: "کلانتری ۱۲ چمران", avatarBg: "from-emerald-600 to-teal-700", peerId: "peer2", citizenId: "cit2" },
  { id: "p8", name: "ستوان یکم حمیدرضا احمدی", role: "افسر تجسس و اجرای احکام", code: "۹۶۱۴۰۸۷۲", unit: "کلانتری ۱۲ چمران", avatarBg: "from-green-600 to-emerald-700", peerId: "peer8", citizenId: "cit8" },
  { id: "p9", name: "استوار دوم سعید حسینی", role: "متصدی مددکاری و مشاوره اجتماعی", code: "۹۷۴۰۲۹۸۱", unit: "کلانتری ۱۲ چمران", avatarBg: "from-teal-600 to-cyan-700", peerId: "peer9", citizenId: "cit9" },
  { id: "p10", name: "سروان مرتضی جعفری", role: "معاون اجرایی و جانشین کلانتری", code: "۹۳۱۵۵۴۲۹", unit: "کلانتری ۱۲ چمران", avatarBg: "from-emerald-700 to-green-800", peerId: "peer10", citizenId: "cit10" },

  // پلیس راهور منطقه ۳
  { id: "p4", name: "ستوان دوم سجاد کاظمی", role: "کارشناس راهنمایی و امور انتظامی", code: "۹۹۲۳۴۱۱۵", unit: "پلیس راهور منطقه ۳", avatarBg: "from-amber-600 to-orange-700", peerId: "peer4", citizenId: "cit4" },
  { id: "p11", name: "ستوان یکم پیمان اکبری", role: "افسر کارشناس تصادفات و کروکی", code: "۹۶۱۰۴۴۱۲", unit: "پلیس راهور منطقه ۳", avatarBg: "from-orange-600 to-amber-700", peerId: "peer11", citizenId: "cit11" },
  { id: "p12", name: "سرگرد فرامرز رستمی", role: "سرپرست تیم کنترل هوشمند معابر", code: "۹۲۰۹۱۱۸۴", unit: "پلیس راهور منطقه ۳", avatarBg: "from-yellow-600 to-amber-700", peerId: "peer12", citizenId: "cit12" },
  { id: "p13", name: "استوار یکم کامران خدابنده", role: "مأمور انضباط ترافیکی و روان‌سازی", code: "۹۸۰۱۷۷۶۵", unit: "پلیس راهور منطقه ۳", avatarBg: "from-amber-700 to-orange-800", peerId: "peer13", citizenId: "cit13" },

  // کلانتری ۱۰۳ گاندی
  { id: "p14", name: "سروان امید پیروزفر", role: "رئیس دایره مبارزه با سرقت", code: "۹۴۰۸۸۱۲۰", unit: "کلانتری ۱۰۳ گاندی", avatarBg: "from-indigo-600 to-purple-700", peerId: "peer14", citizenId: "cit14" },
  { id: "p15", name: "ستوان دوم دانیال صبوری", role: "افسر تحقیق و پذیرش پرونده", code: "۹۸۴۱۲۲۹۰", unit: "کلانتری ۱۰۳ گاندی", avatarBg: "from-purple-600 to-pink-700", peerId: "peer15", citizenId: "cit15" },
  { id: "p16", name: "استوار یکم احسان کریمی", role: "ضابط قضایی و گشت انتظامی", code: "۹۷۵۰۳۳۱۸", unit: "کلانتری ۱۰۳ گاندی", avatarBg: "from-violet-600 to-indigo-700", peerId: "peer16", citizenId: "cit16" },
  { id: "p17", name: "ستوان یکم بهنام رستگار", role: "متصدی صیانت و حقوق شهروندی", code: "۹۶۲۲۸۹۰۱", unit: "کلانتری ۱۰۳ گاندی", avatarBg: "from-blue-600 to-violet-700", peerId: "peer17", citizenId: "cit17" },

  // فرماندهی انتظامی شهرستان
  { id: "p5", name: "استوار دوم مهدی عباسی", role: "پلیس اطلاعات و ثبت مدارک", code: "۹۸۵۵۰۴۱۲", unit: "فرماندهی انتظامی شهرستان", avatarBg: "from-rose-600 to-red-700", peerId: "peer5", citizenId: "cit5" },
  { id: "p18", name: "سرگرد مسعود فیاض‌بخش", role: "رئیس بازرسی و نظارت انتظامی", code: "۹۱۹۰۴۴۵۰", unit: "فرماندهی انتظامی شهرستان", avatarBg: "from-red-600 to-rose-700", peerId: "peer18", citizenId: "cit18" },
  { id: "p19", name: "ستوان یکم بهرام صادقی", role: "کارشناس ارزیابی عملکرد و داده‌های آماری", code: "۹۷۸۸۱۲۰۹", unit: "فرماندهی انتظامی شهرستان", avatarBg: "from-slate-600 to-zinc-700", peerId: "peer19", citizenId: "cit19" },
];

export const PEER_COWORKERS_LIST = [
  // کلانتری ۱۴ ابوریحان
  { id: "peer1", name: "ستوان دوم وحید مرادی (ارزیاب هم‌ردیف رضا یزدان‌پناه)", role: "همکار شیفت الف - دایره اجرای احکام", code: "۹۸۳۲۰۱۱۱", unit: "کلانتری ۱۴ ابوریحان", targetPersonnelId: "p1" },
  { id: "peer3", name: "سروان قاسم نوری (ارزیاب هم‌ردیف علی محمدی)", role: "افسر گشت انتظامی و عملیات", code: "۹۳۲۱۸۹۴۵", unit: "کلانتری ۱۴ ابوریحان", targetPersonnelId: "p3" },
  { id: "peer6", name: "ستوان یکم رضا یزدان‌پناه (ارزیاب هم‌ردیف وحید مرادی)", role: "افسر تحقیق و بازجویی", code: "۹۸۱۲۰۴۲۱", unit: "کلانتری ۱۴ ابوریحان", targetPersonnelId: "p6" },
  { id: "peer7", name: "سروان علی محمدی (ارزیاب هم‌ردیف مهرداد کاظمی)", role: "رئیس دایره تجسس و پیشگیری", code: "۹۴۱۱۲۸۹۰", unit: "کلانتری ۱۴ ابوریحان", targetPersonnelId: "p7" },

  // کلانتری ۱۲ چمران
  { id: "peer2", name: "استوار یکم سعید حسینی (ارزیاب هم‌ردیف محمد رضایی)", role: "همکار دایره مددکاری و مشاوره", code: "۹۷۴۰۲۹۸۱", unit: "کلانتری ۱۲ چمران", targetPersonnelId: "p2" },
  { id: "peer8", name: "استوار یکم محمد رضایی (ارزیاب هم‌ردیف حمیدرضا احمدی)", role: "متصدی پذیرش و ابلاغ قضایی", code: "۹۷۳۰۱۵۶۴", unit: "کلانتری ۱۲ چمران", targetPersonnelId: "p8" },
  { id: "peer9", name: "سروان مرتضی جعفری (ارزیاب هم‌ردیف سعید حسینی)", role: "معاون اجرایی و جانشین کلانتری", code: "۹۳۱۵۵۴۲۹", unit: "کلانتری ۱۲ چمران", targetPersonnelId: "p9" },
  { id: "peer10", name: "ستوان یکم حمیدرضا احمدی (ارزیاب هم‌ردیف مرتضی جعفری)", role: "افسر تجسس و اجرای احکام", code: "۹۶۱۴۰۸۷۲", unit: "کلانتری ۱۲ چمران", targetPersonnelId: "p10" },

  // پلیس راهور منطقه ۳
  { id: "peer4", name: "ستوان یکم پیمان اکبری (ارزیاب هم‌ردیف سجاد کاظمی)", role: "افسر کارشناس تصادفات", code: "۹۶۱۰۴۴۱۲", unit: "پلیس راهور منطقه ۳", targetPersonnelId: "p4" },
  { id: "peer11", name: "ستوان دوم سجاد کاظمی (ارزیاب هم‌ردیف پیمان اکبری)", role: "کارشناس راهنمایی و امور انتظامی", code: "۹۹۲۳۴۱۱۵", unit: "پلیس راهور منطقه ۳", targetPersonnelId: "p11" },
  { id: "peer12", name: "استوار یکم کامران خدابنده (ارزیاب هم‌ردیف فرامرز رستمی)", role: "مأمور انضباط ترافیکی", code: "۹۸۰۱۷۷۶۵", unit: "پلیس راهور منطقه ۳", targetPersonnelId: "p12" },
  { id: "peer13", name: "سرگرد فرامرز رستمی (ارزیاب هم‌ردیف کامران خدابنده)", role: "سرپرست تیم کنترل هوشمند معابر", code: "۹۲۰۹۱۱۸۴", unit: "پلیس راهور منطقه ۳", targetPersonnelId: "p13" },

  // کلانتری ۱۰۳ گاندی
  { id: "peer14", name: "ستوان دوم دانیال صبوری (ارزیاب هم‌ردیف امید پیروزفر)", role: "افسر تحقیق و پذیرش پرونده", code: "۹۸۴۱۲۲۹۰", unit: "کلانتری ۱۰۳ گاندی", targetPersonnelId: "p14" },
  { id: "peer15", name: "سروان امید پیروزفر (ارزیاب هم‌ردیف دانیال صبوری)", role: "رئیس دایره مبارزه با سرقت", code: "۹۴۰۸۸۱۲۰", unit: "کلانتری ۱۰۳ گاندی", targetPersonnelId: "p15" },
  { id: "peer16", name: "ستوان یکم بهنام رستگار (ارزیاب هم‌ردیف احسان کریمی)", role: "متصدی صیانت و حقوق شهروندی", code: "۹۶۲۲۸۹۰۱", unit: "کلانتری ۱۰۳ گاندی", targetPersonnelId: "p16" },
  { id: "peer17", name: "استوار یکم احسان کریمی (ارزیاب هم‌ردیف بهنام رستگار)", role: "ضابط قضایی و گشت انتظامی", code: "۹۷۵۰۳۳۱۸", unit: "کلانتری ۱۰۳ گاندی", targetPersonnelId: "p17" },

  // فرماندهی انتظامی شهرستان
  { id: "peer5", name: "استوار یکم بهرام صادقی (ارزیاب هم‌ردیف مهدی عباسی)", role: "متصدی بایگانی و استعلامات", code: "۹۷۸۸۱۲۰۹", unit: "فرماندهی انتظامی شهرستان", targetPersonnelId: "p5" },
  { id: "peer18", name: "ستوان یکم بهرام صادقی (ارزیاب هم‌ردیف مسعود فیاض‌بخش)", role: "کارشناس ارزیابی عملکرد و داده‌ها", code: "۹۷۸۸۱۲۰۹", unit: "فرماندهی انتظامی شهرستان", targetPersonnelId: "p18" },
  { id: "peer19", name: "سرگرد مسعود فیاض‌بخش (ارزیاب هم‌ردیف بهرام صادقی)", role: "رئیس بازرسی و نظارت انتظامی", code: "۹۱۹۰۴۴۵۰", unit: "فرماندهی انتظامی شهرستان", targetPersonnelId: "p19" },
];

export const CITIZEN_SAMPLE_REFERRALS = [
  // کلانتری ۱۴ ابوریحان
  { id: "cit1", citizenName: "مراجعه‌کننده ۱ (پرونده تصادف خسارتی)", date: "امروز - ۱۰:۳۰", unit: "کلانتری ۱۴ ابوریحان", officerInCharge: "ستوان یکم رضا یزدان‌پناه", targetPersonnelId: "p1" },
  { id: "cit3", citizenName: "مراجعه‌کننده ۲ (پیگیری پرونده سرقت منزل)", date: "دیروز - ۱۴:۰۰", unit: "کلانتری ۱۴ ابوریحان", officerInCharge: "سروان علی محمدی", targetPersonnelId: "p3" },
  { id: "cit6", citizenName: "مراجعه‌کننده ۳ (تماس ۱۱۰ و گشت فوریت)", date: "امروز - ۰۸:۱۵", unit: "کلانتری ۱۴ ابوریحان", officerInCharge: "ستوان دوم وحید مرادی", targetPersonnelId: "p6" },
  { id: "cit7", citizenName: "مراجعه‌کننده ۴ (ثبت اولیه دادخواست و شکوائیه)", date: "امروز - ۱۱:۴۵", unit: "کلانتری ۱۴ ابوریحان", officerInCharge: "استوار یکم مهرداد کاظمی", targetPersonnelId: "p7" },

  // کلانتری ۱۲ چمران
  { id: "cit2", citizenName: "مراجعه‌کننده ۵ (درخواست گواهی سوءپیشینه)", date: "دیروز - ۱۱:۱۵", unit: "کلانتری ۱۲ چمران", officerInCharge: "استوار یکم محمد رضایی", targetPersonnelId: "p2" },
  { id: "cit8", citizenName: "مراجعه‌کننده ۶ (پرونده جلب و احضار قضایی)", date: "۲ روز پیش - ۱۰:۰۰", unit: "کلانتری ۱۲ چمران", officerInCharge: "ستوان یکم حمیدرضا احمدی", targetPersonnelId: "p8" },
  { id: "cit9", citizenName: "مراجعه‌کننده ۷ (جلسه مشاوره خانوادگی و صلح)", date: "دیروز - ۱۶:۳۰", unit: "کلانتری ۱۲ چمران", officerInCharge: "استوار دوم سعید حسینی", targetPersonnelId: "p9" },
  { id: "cit10", citizenName: "مراجعه‌کننده ۸ (ملاقات با جانشین و شکایت مردمی)", date: "امروز - ۰۹:۰۰", unit: "کلانتری ۱۲ چمران", officerInCharge: "سروان مرتضی جعفری", targetPersonnelId: "p10" },

  // پلیس راهور منطقه ۳
  { id: "cit4", citizenName: "مراجعه‌کننده ۹ (ترخیص خودرو و کروکی)", date: "۲ روز پیش - ۰۹:۲۰", unit: "پلیس راهور منطقه ۳", officerInCharge: "ستوان دوم سجاد کاظمی", targetPersonnelId: "p4" },
  { id: "cit11", citizenName: "مراجعه‌کننده ۱۰ (اعتراض به کروکی تصادف فوتی/جرحی)", date: "دیروز - ۱۳:۱۰", unit: "پلیس راهور منطقه ۳", officerInCharge: "ستوان یکم پیمان اکبری", targetPersonnelId: "p11" },
  { id: "cit12", citizenName: "مراجعه‌کننده ۱۱ (استعلام دوربین ثبت تخلف سرعت)", date: "۳ روز پیش - ۱۱:۰۰", unit: "پلیس راهور منطقه ۳", officerInCharge: "سرگرد فرامرز رستمی", targetPersonnelId: "p12" },
  { id: "cit13", citizenName: "مراجعه‌کننده ۱۲ (رفع توقیف موتورسیکلت در معبر)", date: "امروز - ۱۲:۳۰", unit: "پلیس راهور منطقه ۳", officerInCharge: "استوار یکم کامران خدابنده", targetPersonnelId: "p13" },

  // کلانتری ۱۰۳ گاندی
  { id: "cit14", citizenName: "مراجعه‌کننده ۱۳ (شناسایی سارق خودرو و تحویل اموال)", date: "دیروز - ۱۰:۴۵", unit: "کلانتری ۱۰۳ گاندی", officerInCharge: "سروان امید پیروزفر", targetPersonnelId: "p14" },
  { id: "cit15", citizenName: "مراجعه‌کننده ۱۴ (درخواست صورت‌مجلس سرقت مغازه)", date: "امروز - ۰۹:۱۵", unit: "کلانتری ۱۰۳ گاندی", officerInCharge: "ستوان دوم دانیال صبوری", targetPersonnelId: "p15" },
  { id: "cit16", citizenName: "مراجعه‌کننده ۱۵ (اعزام گشت به محل نزاع تجاری)", date: "دیروز - ۱۸:۲۰", unit: "کلانتری ۱۰۳ گاندی", officerInCharge: "استوار یکم احسان کریمی", targetPersonnelId: "p16" },
  { id: "cit17", citizenName: "مراجعه‌کننده ۱۶ (پیگیری وضعیت حقوقی متهم تحت‌نظر)", date: "امروز - ۱۰:۱۰", unit: "کلانتری ۱۰۳ گاندی", officerInCharge: "ستوان یکم بهنام رستگار", targetPersonnelId: "p17" },

  // فرماندهی انتظامی شهرستان
  { id: "cit5", citizenName: "مراجعه‌کننده ۱۷ (استعلام گذرنامه و سوابق اداری)", date: "۳ روز پیش - ۱۲:۱۰", unit: "فرماندهی انتظامی شهرستان", officerInCharge: "استوار دوم مهدی عباسی", targetPersonnelId: "p5" },
  { id: "cit18", citizenName: "مراجعه‌کننده ۱۸ (ثبت گزارش در سامانه بازرسی ۱۹۷)", date: "امروز - ۱۱:۰۰", unit: "فرماندهی انتظامی شهرستان", officerInCharge: "سرگرد مسعود فیاض‌بخش", targetPersonnelId: "p18" },
  { id: "cit19", citizenName: "مراجعه‌کننده ۱۹ (درخواست آمار و تأییدیه یگانی)", date: "دیروز - ۱۲:۰۰", unit: "فرماندهی انتظامی شهرستان", officerInCharge: "ستوان یکم بهرام صادقی", targetPersonnelId: "p19" },
];

// پرسشنامه ارزیابی سازمانی (شامل ارزیابی رئیس، ارزیابی همکار و خوداظهاری کارمند)
export const CULTURE_DIMENSIONS: AssessmentDimension[] = [
  {
    id: "dim1",
    orderNumber: "محور اول",
    title: "سلامت اداری و پاکدستی",
    iconName: "ShieldCheck",
    badge: "صیانت و انضباط مالی",
    color: "emerald",
    estimatedTimeSec: 60,
    description: "سنجش پای‌بندی به مقررات قانونی، پرهیز از امتیازخواهی خارج از ضابطه و تعهد به شفافیت کاری.",
    questions: [
      {
        id: "q1_1",
        indicator: "رعایت مقررات در انجام وظایف",
        managerQuestion: "آیا کارمند در انجام وظایف، ضوابط را رعایت می‌کند؛ حتی وقتی نظارت مستقیم وجود ندارد؟",
        employeeQuestion: "آیا در انجام وظایف، ضوابط و مقررات را رعایت می‌کنم؛ حتی وقتی نظارت مستقیم وجود ندارد؟",
        peerQuestion: "آیا این همکار در انجام وظایف محوله، حتی در غیاب نظارت مستقیم مافوق، ضوابط را رعایت می‌کند؟",
        weight: 1.2,
      },
      {
        id: "q1_2",
        indicator: "پرهیز از استفاده شخصی از امکانات سازمانی",
        managerQuestion: "آیا از امکانات، اطلاعات و اختیارات سازمانی خارج از حدود مجاز استفاده نمی‌کند؟",
        employeeQuestion: "آیا از امکانات، اطلاعات و اختیارات سازمانی خارج از حدود مجاز استفاده نمی‌کنم؟",
        peerQuestion: "آیا از امکانات، اطلاعات و اختیارات سازمانی خارج از حدود مجاز اداری استفاده نمی‌کند؟",
        weight: 1.0,
      },
      {
        id: "q1_3",
        indicator: "خودداری از دریافت امتیاز نامتعارف",
        managerQuestion: "آیا در مواجهه با پیشنهادها یا درخواست‌های خارج از ضابطه، رفتار حرفه‌ای و منطبق با مقررات دارد؟",
        employeeQuestion: "آیا در مواجهه با پیشنهادها یا درخواست‌های خارج از ضابطه، رفتار حرفه‌ای و منطبق با مقررات دارم؟",
        peerQuestion: "آیا در مواجهه با پیشنهادها، امتیازها یا درخواست‌های خارج از ضابطه، رفتار حرفه‌ای و منطبق با قانون دارد؟",
        weight: 1.4,
      },
      {
        id: "q1_4",
        indicator: "شفافیت در ثبت اقدامات",
        managerQuestion: "آیا گزارش‌ها، اقدامات و اطلاعات مرتبط با وظایف خود را دقیق و بدون دستکاری ثبت می‌کند؟",
        employeeQuestion: "آیا گزارش‌ها، اقدامات و اطلاعات مرتبط با وظایف خود را دقیق و بدون دستکاری ثبت می‌کنم؟",
        peerQuestion: "آیا گزارش‌ها، صورت‌جلسات و اطلاعات مرتبط با مأموریت‌های خود را دقیق و بدون دستکاری ثبت می‌نماید؟",
        weight: 1.0,
      },
      {
        id: "q1_5",
        indicator: "گزارش تخلف و تعارض منافع",
        managerQuestion: "آیا در موارد مرتبط با وظیفه خود، تخلف یا تعارض منافع را مطابق ضوابط گزارش می‌کند؟",
        employeeQuestion: "آیا در موارد مرتبط با وظیفه خود، تخلف یا تعارض منافع را مطابق ضوابط گزارش می‌کنم؟",
        peerQuestion: "آیا در موارد مرتبط با وظایف یگان، تخلف یا تعارض منافع را مطابق با رویه‌های قانونی گزارش می‌کند؟",
        weight: 1.1,
      },
    ],
  },
  {
    id: "dim2",
    orderNumber: "محور دوم",
    title: "مردم‌محوری و اعتماد عمومی",
    iconName: "Users",
    badge: "تکریم ارباب‌رجوع",
    color: "sky",
    estimatedTimeSec: 60,
    description: "میزان کرامت‌بخشی به شهروندان، سعه‌صدر در شنیدن و بی‌طرفی مطلق در خدمات‌رسانی.",
    questions: [
      {
        id: "q2_1",
        indicator: "رعایت احترام در برخورد با مراجعان",
        managerQuestion: "آیا با شهروندان، فارغ از جایگاه اجتماعی یا نوع مراجعه، محترمانه برخورد می‌کند؟",
        employeeQuestion: "آیا با شهروندان، فارغ از جایگاه اجتماعی یا نوع مراجعه، محترمانه برخورد می‌کنم؟",
        peerQuestion: "آیا در مواجهه با شهروندان، فارغ از جایگاه اجتماعی یا نوع مراجعه، محترمانه و مؤدبانه برخورد می‌کند؟",
        weight: 1.2,
      },
      {
        id: "q2_2",
        indicator: "شنیدن کامل اظهارات مردم",
        managerQuestion: "آیا پیش از قضاوت یا اقدام، فرصت کافی برای بیان موضوع به مراجعه‌کننده می‌دهد؟",
        employeeQuestion: "آیا پیش از قضاوت یا اقدام، فرصت کافی برای بیان موضوع به مراجعه‌کننده می‌دهم؟",
        peerQuestion: "آیا پیش از قضاوت یا پاسخ‌دهی، فرصت کافی و باحوصله برای بیان موضوع به مراجعه‌کننده می‌دهد؟",
        weight: 1.0,
      },
      {
        id: "q2_3",
        indicator: "رعایت بی‌طرفی در ارائه خدمت",
        managerQuestion: "آیا در رسیدگی به درخواست‌ها از ترجیح دادن افراد بر مبنای رابطه، موقعیت یا نفوذ پرهیز می‌کند؟",
        employeeQuestion: "آیا در رسیدگی به درخواست‌ها از ترجیح دادن افراد بر مبنای رابطه، موقعیت یا نفوذ پرهیز می‌کنم؟",
        peerQuestion: "آیا در رسیدگی به درخواست‌ها و پرونده‌ها، از ترجیح دادن افراد بر مبنای رابطه، آشنایی یا نفوذ پرهیز دارد؟",
        weight: 1.3,
      },
      {
        id: "q2_4",
        indicator: "توضیح روشن مراحل رسیدگی",
        managerQuestion: "آیا اقدامات، الزامات و محدودیت‌های قانونی مرتبط با خدمت را به‌روشنی توضیح می‌دهد؟",
        employeeQuestion: "آیا اقدامات، الزامات و محدودیت‌های قانونی مرتبط با خدمت را به‌روشنی توضیح می‌دهم؟",
        peerQuestion: "آیا مراحل رسیدگی، الزامات و محدودیت‌های قانونی خدمت را به‌روشنی و صبورانه برای مردم توضیح می‌دهد؟",
        weight: 1.0,
      },
      {
        id: "q2_5",
        indicator: "حفظ کرامت و محرمانگی مردم",
        managerQuestion: "آیا اطلاعات شخصی و شرایط خصوصی مراجعه‌کنندگان را مطابق ضوابط حفظ می‌کند؟",
        employeeQuestion: "آیا اطلاعات شخصی و شرایط خصوصی مراجعه‌کنندگان را مطابق ضوابط حفظ می‌کنم؟",
        peerQuestion: "آیا اطلاعات شخصی، سوابق و حریم خصوصی مراجعه‌کنندگان را مطابق ضوابط صیانتی حفظ می‌کند؟",
        weight: 1.2,
      },
    ],
  },
  {
    id: "dim3",
    orderNumber: "محور سوم",
    title: "توسعه سرمایه انسانی و یادگیری مستمر",
    iconName: "GraduationCap",
    badge: "رشد و ارتقای مهارت",
    color: "indigo",
    estimatedTimeSec: 60,
    description: "اشتیاق به فراگیری دانش جدید انتظامی، انتقال تجربه به همکاران و پویایی در پذیرش بازخورد.",
    questions: [
      {
        id: "q3_1",
        indicator: "مشارکت در آموزش‌های مرتبط",
        managerQuestion: "آیا آموزش‌های مرتبط با وظایف خود را پیگیری و در آن‌ها مشارکت می‌کند؟",
        employeeQuestion: "آیا آموزش‌های مرتبط با وظایف خود را پیگیری و در آن‌ها مشارکت می‌کنم؟",
        peerQuestion: "آیا آموزش‌ها و دوره‌های ارتقای مهارت مرتبط با وظایف شغلی را با جدیت پیگیری می‌کند؟",
        weight: 1.0,
      },
      {
        id: "q3_2",
        indicator: "به‌کارگیری آموخته‌ها",
        managerQuestion: "آیا آموخته‌های آموزشی را در انجام وظایف و برخورد با موقعیت‌های واقعی به کار می‌گیرد؟",
        employeeQuestion: "آیا آموخته‌های آموزشی را در انجام وظایف و برخورد با موقعیت‌های واقعی به کار می‌گیرم؟",
        peerQuestion: "آیا آموخته‌ها و دستورالعمل‌های جدید را در انجام وظایف روزمره و موقعیت‌های واقعی به کار می‌بندد؟",
        weight: 1.1,
      },
      {
        id: "q3_3",
        indicator: "پذیرش بازخورد",
        managerQuestion: "آیا بازخوردهای اصلاحی مدیر را می‌پذیرد و برای بهبود عملکرد خود اقدام می‌کند؟",
        employeeQuestion: "آیا بازخوردهای اصلاحی مدیر را می‌پذیرم و برای بهبود عملکرد خود اقدام می‌کنم؟",
        peerQuestion: "آیا بازخوردهای اصلاحی و نظرات سازنده همکاران و سرپرستان را می‌پذیرد و برای اصلاح اقدام می‌نماید؟",
        weight: 1.2,
      },
      {
        id: "q3_4",
        indicator: "انتقال تجربه",
        managerQuestion: "آیا تجربه‌ها و آموخته‌های مفید را با همکاران به اشتراک می‌گذارد؟",
        employeeQuestion: "آیا تجربه‌ها و آموخته‌های مفید را با همکاران به اشتراک می‌گذارم؟",
        peerQuestion: "آیا تجربه‌ها و آموخته‌های مفید کاری را بدون بخل دانشی با سایر همکاران یگان به اشتراک می‌گذارد؟",
        weight: 1.0,
      },
      {
        id: "q3_5",
        indicator: "شناسایی و اصلاح خطا",
        managerQuestion: "آیا پس از شناسایی اشتباه، برای اصلاح آن و جلوگیری از تکرارش اقدام می‌کند؟",
        employeeQuestion: "آیا پس از شناسایی اشتباه، برای اصلاح آن و جلوگیری از تکرارش اقدام می‌کنم؟",
        peerQuestion: "آیا در صورت بروز اشتباه یا خطا در مأموریت، برای رفع آن و جلوگیری از تکرار مجدد سریعاً اقدام می‌کند؟",
        weight: 1.1,
      },
    ],
  },
  {
    id: "dim4",
    orderNumber: "محور چهارم",
    title: "عدالت سازمانی و شایسته‌سالاری",
    iconName: "Scale",
    badge: "انصاف و برابری رویه‌ای",
    color: "purple",
    estimatedTimeSec: 60,
    description: "رعایت بی‌طرفی، استناد به مدارک متقن، پرهیز از پیش‌داوری و حفظ حق پاسخگویی پرسنل.",
    questions: [
      {
        id: "q4_1",
        indicator: "رعایت ضوابط در برخورد با افراد",
        managerQuestion: "آیا در برخورد با همکاران و مردم، معیارهای یکسان و ضوابط مربوط را رعایت می‌کند؟",
        employeeQuestion: "آیا در برخورد با همکاران و مردم، معیارهای یکسان و ضوابط مربوط را رعایت می‌کنم؟",
        peerQuestion: "آیا در برخورد با سایر همکاران و مراجعان، معیارهای یکسان و ضوابط یکنواخت را رعایت می‌کند؟",
        weight: 1.1,
      },
      {
        id: "q4_2",
        indicator: "پرهیز از تبعیض",
        managerQuestion: "آیا از رفتار تبعیض‌آمیز بر اساس روابط شخصی یا ویژگی‌های نامرتبط با وظیفه پرهیز می‌کند؟",
        employeeQuestion: "آیا از رفتار تبعیض‌آمیز بر اساس روابط شخصی یا ویژگی‌های نامرتبط با وظیفه پرهیز می‌کنم؟",
        peerQuestion: "آیا از رفتارهای تبعیض‌آمیز بر اساس روابط شخصی، جناح‌بندی یا ویژگی‌های نامرتبط پرهیز دارد؟",
        weight: 1.3,
      },
      {
        id: "q4_3",
        indicator: "توزیع منصفانه وظایف در حوزه اختیار",
        managerQuestion: "آیا در تقسیم کار یا ارجاع امور، معیارهای مرتبط با وظیفه و ظرفیت افراد را رعایت می‌کند؟",
        employeeQuestion: "آیا در تقسیم کار یا ارجاع امور در حدود اختیارم، معیارهای مرتبط با وظیفه و ظرفیت افراد را رعایت می‌کنم؟",
        peerQuestion: "آیا در تقسیم کار، کشیک‌ها و همکاری‌های مشترک، ظرفیت و توان افراد را منصفانه رعایت می‌کند؟",
        weight: 1.0,
      },
      {
        id: "q4_4",
        indicator: "استناد به شواهد در اظهارنظر حرفه‌ای",
        managerQuestion: "آیا ارزیابی‌ها و گزارش‌های خود درباره عملکرد دیگران را بر شواهد و واقعیت‌های قابل بررسی مبتنی می‌کند؟",
        employeeQuestion: "آیا ارزیابی‌ها و گزارش‌های خود درباره عملکرد دیگران را بر شواهد و واقعیت‌های قابل بررسی مبتنی می‌کنم؟",
        peerQuestion: "آیا اظهارنظرهای رسمی وی درباره عملکرد دیگران متکی بر ادله مستند و شواهد عینی است؟",
        weight: 1.2,
      },
      {
        id: "q4_5",
        indicator: "رعایت حق پاسخگویی و شنیده‌شدن",
        managerQuestion: "آیا در موارد اختلاف یا گزارش خطا، فرصت بیان توضیحات را مطابق رویه‌های مربوط رعایت می‌کند؟",
        employeeQuestion: "آیا در موارد اختلاف یا گزارش خطا، فرصت بیان توضیحات را مطابق رویه‌های مربوط رعایت می‌کنم؟",
        peerQuestion: "آیا در زمان بروز اختلاف‌نظر یا چالش کاری، به همکاران اجازه توضیح و دفاع منصفانه می‌دهد؟",
        weight: 1.0,
      },
    ],
  },
  {
    id: "dim5",
    orderNumber: "محور پنجم",
    title: "چابکی، مسئولیت‌پذیری و نتیجه‌گرایی",
    iconName: "Zap",
    badge: "سرعت عمل و پاسخگویی",
    color: "amber",
    estimatedTimeSec: 60,
    description: "انجام به‌موقع وظایف، پیگیری تا حصول نتیجه و پاسخگویی درباره اقدامات انجام‌شده.",
    questions: [
      {
        id: "q5_1",
        indicator: "انجام به‌موقع وظایف",
        managerQuestion: "آیا وظایف محوله را در مهلت مقرر و بدون تأخیر غیرموجه انجام می‌دهد؟",
        employeeQuestion: "آیا وظایف محوله را در مهلت مقرر و بدون تأخیر غیرموجه انجام می‌دهم؟",
        peerQuestion: "آیا وظایف محوله و هماهنگی‌های تیمی را در مهلت مقرر و بدون معطلی به انجام می‌رساند؟",
        weight: 1.2,
      },
      {
        id: "q5_2",
        indicator: "پیگیری تا حصول نتیجه",
        managerQuestion: "آیا موضوعات ارجاع‌شده را تا تعیین تکلیف نهایی پیگیری می‌کند؟",
        employeeQuestion: "آیا موضوعات ارجاع‌شده را تا تعیین تکلیف نهایی پیگیری می‌کنم؟",
        peerQuestion: "آیا پرونده‌ها و مأموریت‌های مشترک را تا تعیین تکلیف نهایی و حصول نتیجه پیگیری می‌نماید؟",
        weight: 1.2,
      },
      {
        id: "q5_3",
        indicator: "پاسخ‌گویی درباره اقدامات",
        managerQuestion: "آیا درباره اقدامات انجام‌شده، تأخیرها و نتایج کار خود توضیح روشن و مستند ارائه می‌کند؟",
        employeeQuestion: "آیا درباره اقدامات انجام‌شده، تأخیرها و نتایج کار خود توضیح روشن و مستند ارائه می‌کنم؟",
        peerQuestion: "آیا نسبت به اقدامات، تصمیم‌ها و نتایج کار خود، توضیحی روشن و مسئولانه ارائه می‌دهد؟",
        weight: 1.1,
      },
      {
        id: "q5_4",
        indicator: "اقدام متناسب در شرایط فوری",
        managerQuestion: "آیا در موقعیت‌های فوری، در حدود اختیار و ضوابط، به‌موقع اقدام می‌کند؟",
        employeeQuestion: "آیا در موقعیت‌های فوری، در حدود اختیار و ضوابط، به‌موقع اقدام می‌کنم؟",
        peerQuestion: "آیا در موقعیت‌های اضطراری یا عملیات فوری، تصمیم‌گیری به‌موقع و اقدام مناسبی دارد؟",
        weight: 1.3,
      },
      {
        id: "q5_5",
        indicator: "هماهنگی و حل مسئله",
        managerQuestion: "آیا برای حل مسائل کاری، به‌موقع با واحدها و همکاران مرتبط هماهنگ می‌شود؟",
        employeeQuestion: "آیا برای حل مسائل کاری، به‌موقع با واحدها و همکاران مرتبط هماهنگ می‌شوم؟",
        peerQuestion: "آیا برای حل چالش‌ها و گره‌های کاری، با روحیه‌ای هم‌افزا با سایر دوایر و همکاران هماهنگ می‌گردد؟",
        weight: 1.0,
      },
    ],
  },
  {
    id: "dim6",
    orderNumber: "محور ششم",
    title: "رهبری خانواده‌محور و حمایت از سرمایه انسانی",
    iconName: "HeartHandshake",
    badge: "تعادل کار و زندگی",
    color: "rose",
    estimatedTimeSec: 60,
    note: "این محور در ارزیابی کارکنان باید با توجه به نقش واقعی هر فرد سنجیده شود؛ بنابراین برای کارکنان فاقد مسئولیت مدیریتی، نباید شاخص‌هایی تعریف کرد که صرفاً در اختیار فرماندهان است.",
    description: "رعایت حریم خصوصی خانوادگی، درک نیازهای اضطراری و پرهیز از فشارهای کاری غیرضروری.",
    questions: [
      {
        id: "q6_1",
        indicator: "رعایت ضوابط مرتبط با شرایط خانوادگی کارکنان",
        managerQuestion: "آیا در مواردی که وظیفه دارد، درخواست‌های مرتبط با شرایط خانوادگی را مطابق مقررات بررسی می‌کند؟",
        employeeQuestion: "آیا در مواردی که وظیفه دارم، درخواست‌های مرتبط با شرایط خانوادگی را مطابق مقررات بررسی می‌کنم؟",
        peerQuestion: "آیا به شرایط ویژه خانوادگی همکاران در تنظیم برنامه‌ها و شیفت‌ها توجه و همدلی نشان می‌دهد؟",
        weight: 1.0,
      },
      {
        id: "q6_2",
        indicator: "رعایت حریم خصوصی خانوادگی",
        managerQuestion: "آیا اطلاعات مربوط به مسائل خانوادگی کارکنان را محرمانه نگه می‌دارد؟",
        employeeQuestion: "آیا اطلاعات مربوط به مسائل خانوادگی کارکنان یا مراجعان را محرمانه نگه می‌دارم؟",
        peerQuestion: "آیا اسرار شخصی و اطلاعات مربوط به مسائل خانوادگی همکاران را کاملاً محرمانه نگه می‌دارد؟",
        weight: 1.4,
      },
      {
        id: "q6_3",
        indicator: "برخورد حرفه‌ای با نیازهای ضروری",
        managerQuestion: "آیا در حدود اختیار خود، نیازهای ضروری و شرایط خاص کارکنان را با رعایت ضوابط بررسی می‌کند؟",
        employeeQuestion: "آیا در حدود اختیار خود، نیازهای ضروری و شرایط خاص کارکنان یا مراجعان را با رعایت ضوابط بررسی می‌کنم؟",
        peerQuestion: "آیا در مواقع بروز اضطرار، بیماری یا گرفتاری‌های حاد همکاران، روحیه همکاری و تعاون دارد؟",
        weight: 1.1,
      },
      {
        id: "q6_4",
        indicator: "رعایت انصاف در تقسیم کار و شیفت",
        managerQuestion: "آیا در حدود اختیار خود، تقسیم وظایف و شیفت‌ها را بر اساس ضوابط و ملاحظات مرتبط انجام می‌دهد؟",
        employeeQuestion: "آیا در حدود اختیار خود، تقسیم وظایف و شیفت‌ها را بر اساس ضوابط و ملاحظات مرتبط انجام می‌دهم؟",
        peerQuestion: "آیا در هماهنگی شیفت‌ها، کشیک‌های تعطیلات و جابجایی مأموریت‌ها، جانب انصاف را رعایت می‌کند؟",
        weight: 1.2,
      },
      {
        id: "q6_5",
        indicator: "حمایت از تعادل کار و زندگی",
        managerQuestion: "آیا در حدود اختیار خود، از تحمیل فشار کاری غیرضروری و قابل پیشگیری پرهیز می‌کند؟",
        employeeQuestion: "آیا در حدود اختیار خود، از تحمیل فشار کاری غیرضروری و قابل پیشگیری پرهیز می‌کنم؟",
        peerQuestion: "آیا از ایجاد استرس غیرضروری یا تحمیل فشار مضاعف کاری در ساعات غیرخدمتی دوری می‌نماید؟",
        weight: 1.1,
      },
    ],
  },
];

// پرسشنامه شهروندان و متقاضیان خدمات
export const CITIZEN_DIMENSIONS: CitizenDimension[] = [
  {
    id: "cit_dim1",
    orderNumber: "محور اول مراجعان",
    title: "سلامت اداری و پاکدستی (از نگاه مردم)",
    iconName: "ShieldCheck",
    badge: "شفافیت اداری",
    color: "emerald",
    estimatedTimeSec: 50,
    note: "نکته اجرایی مصوب: سؤال ۲-۱ باید معکوس امتیازدهی شود؛ پاسخ منفی به وقوع درخواست غیرمجاز، بیانگر امتیاز سلامت اداری حداکثری است.",
    description: "شفافیت در هزینه‌ها، پرهیز قاطع از درخواست وجه خارج از ضابطه و اعلام روشن وضعیت پرونده.",
    questions: [
      {
        id: "cit_q1_1",
        indicator: "شفافیت در هزینه‌ها و الزامات قانونی",
        citizenQuestion: "آیا هزینه‌ها و الزامات قانونی مرتبط با خدمت، در صورت وجود، به شما روشن و شفاف اعلام شد؟",
        weight: 1.2,
      },
      {
        id: "cit_q1_2",
        indicator: "پرهیز از درخواست وجه یا امتیاز خارج از ضابطه",
        citizenQuestion: "آیا کسی برای انجام یا تسریع خدمت، از شما وجه یا امتیازی خارج از ضوابط رسمی درخواست کرد؟",
        weight: 1.5,
        isReverseScored: true, // نمره معکوس
      },
      {
        id: "cit_q1_3",
        indicator: "رعایت ترتیب و ضوابط رسیدگی",
        citizenQuestion: "آیا درخواست شما بدون پیشنهاد یا پرداخت امتیاز غیررسمی، مطابق روال اعلام‌شده پیگیری شد؟",
        weight: 1.2,
      },
      {
        id: "cit_q1_4",
        indicator: "شفافیت در اعلام وضعیت پرونده",
        citizenQuestion: "آیا درباره وضعیت درخواست یا اقدام انجام‌شده، اطلاعات قابل فهم و متناسب با ضوابط به شما داده شد؟",
        weight: 1.1,
      },
    ],
  },
  {
    id: "cit_dim2",
    orderNumber: "محور دوم مراجعان",
    title: "مردم‌محوری و اعتماد عمومی (از نگاه مردم)",
    iconName: "Users",
    badge: "تکریم و رفتار حرفه‌ای",
    color: "sky",
    estimatedTimeSec: 60,
    description: "احترام، فرصت بیان موضوع، توجه به شرایط مراجعه‌کننده و رفتار بدون تبعیض.",
    questions: [
      {
        id: "cit_q2_1",
        indicator: "احترام در برخورد",
        citizenQuestion: "آیا کارکنان با شما محترمانه برخورد کردند؟",
        weight: 1.3,
      },
      {
        id: "cit_q2_2",
        indicator: "فرصت بیان موضوع",
        citizenQuestion: "آیا فرصت کافی داشتید موضوع و درخواست خود را بیان کنید؟",
        weight: 1.1,
      },
      {
        id: "cit_q2_3",
        indicator: "توجه به شرایط مراجعه‌کننده",
        citizenQuestion: "آیا کارکنان به شرایط و نیازهای مرتبط با درخواست شما توجه کردند؟",
        weight: 1.1,
      },
      {
        id: "cit_q2_4",
        indicator: "توضیح قابل فهم",
        citizenQuestion: "آیا مراحل رسیدگی، اقدامات لازم یا دلیل محدودیت‌های اعلام‌شده برای شما روشن شد؟",
        weight: 1.0,
      },
      {
        id: "cit_q2_5",
        indicator: "حفظ حریم خصوصی",
        citizenQuestion: "آیا هنگام ارائه اطلاعات شخصی، حریم خصوصی شما تا حد امکان و مطابق ضوابط رعایت شد؟",
        weight: 1.2,
      },
      {
        id: "cit_q2_6",
        indicator: "رفتار بدون تبعیض",
        citizenQuestion: "آیا احساس کردید بدون توجه ناموجه به روابط، موقعیت اجتماعی یا نفوذ افراد با شما برخورد شد؟",
        weight: 1.3,
      },
    ],
  },
  {
    id: "cit_dim3",
    orderNumber: "محور سوم مراجعان",
    title: "توسعه سرمایه انسانی و یادگیری (از نگاه مردم)",
    iconName: "GraduationCap",
    badge: "تسلط و راهنمایی صحیح",
    color: "indigo",
    estimatedTimeSec: 50,
    note: "شهروند نشانه‌های قابل مشاهده حرفه‌ای‌بودن، دقت در راهنمایی و تسلط مأمور بر مقررات را ارزیابی می‌کند.",
    description: "میزان تسلط کارکنان بر قوانین و رویه‌ها و پرهیز از سردرگم کردن شهروندان.",
    questions: [
      {
        id: "cit_q3_1",
        indicator: "تسلط بر روند خدمت",
        citizenQuestion: "آیا کارمند در حدود وظیفه خود، مراحل انجام کار را به‌درستی می‌دانست؟",
        weight: 1.2,
      },
      {
        id: "cit_q3_2",
        indicator: "ارائه راهنمایی صحیح",
        citizenQuestion: "آیا راهنمایی‌های ارائه‌شده روشن، مرتبط و تا حد امکان دقیق بود؟",
        weight: 1.2,
      },
      {
        id: "cit_q3_3",
        indicator: "مدیریت پرسش‌های مراجعه‌کننده",
        citizenQuestion: "آیا به پرسش‌های شما پاسخ مناسب داده شد یا در صورت نیاز، شما را به فرد مسئول ارجاع دادند؟",
        weight: 1.0,
      },
      {
        id: "cit_q3_4",
        indicator: "پرهیز از سردرگم‌کردن مراجعه‌کننده",
        citizenQuestion: "آیا از ارجاع‌های غیرضروری یا ارائه راهنمایی‌های متناقض پرهیز شد؟",
        weight: 1.3,
      },
    ],
  },
  {
    id: "cit_dim4",
    orderNumber: "محور چهارم مراجعان",
    title: "عدالت سازمانی و شایسته‌سالاری (از نگاه مردم)",
    iconName: "Scale",
    badge: "انصاف و بی‌طرفی",
    color: "purple",
    estimatedTimeSec: 50,
    note: "شهروندان عدالت در برخورد، رعایت صف و بی‌طرفی در ارائه خدمت انتظامی را ارزیابی می‌نمایند.",
    description: "برخورد برابر با همه، بی‌طرفی در رسیدگی و رعایت نوبت مراجعان.",
    questions: [
      {
        id: "cit_q4_1",
        indicator: "برخورد برابر",
        citizenQuestion: "آیا با شما و سایر مراجعه‌کنندگان، در شرایط مشابه، برخوردی منصفانه صورت گرفت؟",
        weight: 1.2,
      },
      {
        id: "cit_q4_2",
        indicator: "بی‌طرفی در رسیدگی",
        citizenQuestion: "آیا کارکنان بدون جانبداری آشکار از یکی از طرف‌های موضوع با شما برخورد کردند؟",
        weight: 1.3,
      },
      {
        id: "cit_q4_3",
        indicator: "رعایت ترتیب رسیدگی",
        citizenQuestion: "آیا ترتیب مراجعه یا اولویت رسیدگی، تا جایی که برای شما قابل مشاهده بود، منصفانه رعایت شد؟",
        weight: 1.1,
      },
      {
        id: "cit_q4_4",
        indicator: "توضیح تصمیم یا اقدام",
        citizenQuestion: "آیا در صورت رد درخواست، تأخیر یا اتخاذ تصمیمی درباره موضوع شما، توضیح متناسبی دریافت کردید؟",
        weight: 1.0,
      },
      {
        id: "cit_q4_5",
        indicator: "فرصت ارائه اطلاعات",
        citizenQuestion: "آیا فرصت داشتید اطلاعات و توضیحات مرتبط با موضوع خود را ارائه کنید؟",
        weight: 1.0,
      },
    ],
  },
  {
    id: "cit_dim5",
    orderNumber: "محور پنجم مراجعان",
    title: "چابکی، مسئولیت‌پذیری و نتیجه‌گرایی (از نگاه مردم)",
    iconName: "Zap",
    badge: "سرعت و پیگیری شفاف",
    color: "amber",
    estimatedTimeSec: 60,
    description: "مدت انتظار متناسب، سرعت در رسیدگی، تعیین تکلیف روشن و جلوگیری از مراجعات غیرضروری.",
    questions: [
      {
        id: "cit_q5_1",
        indicator: "زمان انتظار",
        citizenQuestion: "آیا مدت انتظار برای دریافت خدمت، متناسب با شرایط و نوع مراجعه بود؟",
        weight: 1.1,
      },
      {
        id: "cit_q5_2",
        indicator: "سرعت رسیدگی",
        citizenQuestion: "آیا درخواست شما بدون تأخیر غیرضروری مورد رسیدگی قرار گرفت؟",
        weight: 1.2,
      },
      {
        id: "cit_q5_3",
        indicator: "تعیین تکلیف روشن",
        citizenQuestion: "آیا در پایان مراجعه مشخص شد درخواست شما به چه نتیجه‌ای رسیده یا مرحله بعد چیست؟",
        weight: 1.3,
      },
      {
        id: "cit_q5_4",
        indicator: "اطلاع‌رسانی درباره تأخیر",
        citizenQuestion: "در صورت تأخیر، آیا علت آن و اقدام بعدی برای شما توضیح داده شد؟",
        weight: 1.0,
      },
      {
        id: "cit_q5_5",
        indicator: "پیگیری موضوع",
        citizenQuestion: "آیا در صورت نیاز به پیگیری، مسیر یا مرجع پیگیری به شما اعلام شد؟",
        weight: 1.0,
      },
      {
        id: "cit_q5_6",
        indicator: "جلوگیری از مراجعات غیرضروری",
        citizenQuestion: "آیا اطلاعات و مدارک موردنیاز به‌گونه‌ای اعلام شد که از مراجعه مجدد غیرضروری جلوگیری شود؟",
        weight: 1.2,
      },
    ],
  },
];

// Helper calculations
export function calculateDimensionScore(
  dimension: AssessmentDimension,
  answers: Record<string, number>
): { score: number; answeredCount: number; totalCount: number } {
  let weightedSum = 0;
  let weightTotal = 0;
  let answeredCount = 0;

  dimension.questions.forEach((q) => {
    const val = answers[q.id];
    if (val !== undefined && val > 0) {
      const pct = (val / 5) * 100;
      weightedSum += pct * q.weight;
      weightTotal += q.weight;
      answeredCount++;
    }
  });

  const score = weightTotal > 0 ? Math.round(weightedSum / weightTotal) : 0;
  return { score, answeredCount, totalCount: dimension.questions.length };
}

export function calculateCitizenDimensionScore(
  dimension: CitizenDimension,
  answers: Record<string, number>
): { score: number; answeredCount: number; totalCount: number } {
  let weightedSum = 0;
  let weightTotal = 0;
  let answeredCount = 0;

  dimension.questions.forEach((q) => {
    const val = answers[q.id];
    if (val !== undefined && val > 0) {
      const effectiveVal = q.isReverseScored ? 6 - val : val;
      const pct = (effectiveVal / 5) * 100;
      weightedSum += pct * q.weight;
      weightTotal += q.weight;
      answeredCount++;
    }
  });

  const score = weightTotal > 0 ? Math.round(weightedSum / weightTotal) : 0;
  return { score, answeredCount, totalCount: dimension.questions.length };
}

export function calculateTotalAssessmentSummary(answers: Record<string, number>): {
  overallScore: number;
  totalAnswered: number;
  totalQuestions: number;
  dimensionScores: { id: string; title: string; score: number; color: string; answeredCount: number; totalCount: number }[];
  status: "عالی و الگو" | "بسیار خوب" | "متوسط و نیازمند تقویت" | "هشدار فرهنگی";
  completionPercentage: number;
} {
  let totalWeightedScore = 0;
  let totalWeight = 0;
  let totalAnswered = 0;
  let totalQuestions = 0;

  const dimensionScores = CULTURE_DIMENSIONS.map((dim) => {
    const res = calculateDimensionScore(dim, answers);
    totalAnswered += res.answeredCount;
    totalQuestions += res.totalCount;

    // Only add to overallScore if at least one question was answered in this dimension
    if (res.answeredCount > 0) {
      totalWeightedScore += res.score;
      totalWeight += 1;
    }

    return {
      id: dim.id,
      title: dim.title,
      score: res.score,
      color: dim.color,
      answeredCount: res.answeredCount,
      totalCount: res.totalCount,
    };
  });

  const overallScore = totalWeight > 0 ? Math.round(totalWeightedScore / totalWeight) : 0;
  const completionPercentage = totalQuestions > 0 ? Math.round((totalAnswered / totalQuestions) * 100) : 0;

  let status: "عالی و الگو" | "بسیار خوب" | "متوسط و نیازمند تقویت" | "هشدار فرهنگی" = "بسیار خوب";
  if (overallScore >= 88) status = "عالی و الگو";
  else if (overallScore >= 75) status = "بسیار خوب";
  else if (overallScore >= 60) status = "متوسط و نیازمند تقویت";
  else status = "هشدار فرهنگی";

  return {
    overallScore,
    totalAnswered,
    totalQuestions,
    dimensionScores,
    status,
    completionPercentage,
  };
}

export function calculateCitizenTotalSummary(answers: Record<string, number>): {
  overallScore: number;
  totalAnswered: number;
  totalQuestions: number;
  dimensionScores: { id: string; title: string; score: number; color: string; answeredCount: number; totalCount: number }[];
  completionPercentage: number;
} {
  let totalWeightedScore = 0;
  let totalWeight = 0;
  let totalAnswered = 0;
  let totalQuestions = 0;

  const dimensionScores = CITIZEN_DIMENSIONS.map((dim) => {
    const res = calculateCitizenDimensionScore(dim, answers);
    totalAnswered += res.answeredCount;
    totalQuestions += res.totalCount;

    if (res.answeredCount > 0) {
      totalWeightedScore += res.score;
      totalWeight += 1;
    }

    return {
      id: dim.id,
      title: dim.title,
      score: res.score,
      color: dim.color,
      answeredCount: res.answeredCount,
      totalCount: res.totalCount,
    };
  });

  const overallScore = totalWeight > 0 ? Math.round(totalWeightedScore / totalWeight) : 0;
  const completionPercentage = totalQuestions > 0 ? Math.round((totalAnswered / totalQuestions) * 100) : 0;

  return {
    overallScore,
    totalAnswered,
    totalQuestions,
    dimensionScores,
    completionPercentage,
  };
}

// تحلیل شکاف ادراکی ۴ وجهی
export interface PerceptionGapAnalysis {
  selfVsCitizenGap: number; // S - C
  selfVsManagerGap: number; // S - M
  peerVsManagerGap: number; // P - M
  alignmentLevel: "همسویی بالا و واقع‌بینانه" | "همسویی متوسط" | "شکاف ادراکی محسوس";
  alignmentColor: string;
  selfVsCitizenDesc: string;
  selfVsManagerDesc: string;
  peerVsManagerDesc: string;
  riskRating: "کم‌خطر و باثبات" | "مراقبت مدیریتی" | "نیازمند مداخله فوری";
}

// سطح‌بندی بلوغ فرهنگی
export interface CulturalMaturityTier {
  tierNumber: 1 | 2 | 3 | 4;
  title: string;
  badgeClass: string;
  description: string;
  promotionStatus: string;
}

export interface PersonnelRosterEntry {
  id: string;
  name: string;
  code: string;
  role: string;
  unit: string;
  compositeScore: number;
  managerScore: number;
  citizenScore: number;
  peerScore: number;
  selfScore: number;
  tierTitle: string;
  alignmentText: string;
  topStrengthTitle: string;
  primaryEmpowermentNeed: string;
  dimensionWeaknessId: string;
}

export interface StrengthEntry {
  title: string;
  score: number;
  dimensionTitle: string;
  evidenceNote: string;
}

export interface EmpowermentEntry {
  id: string;
  title: string;
  score: number;
  dimensionId: string;
  dimensionTitle: string;
  culturalBottleneck: string;
  recommendation: string;
  suggestedCourseTitle: string;
  urgency: "فوری و اولویت اول" | "میان‌مدت و توسعه‌ای";
}

export interface PlatformInsightForm {
  // بخش الف: مشخصات
  id: string; // شناسه فرم
  sender: string; // ارسال‌کننده (سکوی هوش، یا طرح دیگر)
  registeredDate: string; // تاریخ ثبت
  baselineDataDate: string; // تاریخ داده مبنا
  responsibleContactRole: string; // تماس مسئول (نام نقش، نه نام شخص)

  // بخش ب: مسئله
  issueTitle: string; // عنوان مسئله (یک جمله)
  cognitiveGap: string; // شکاف شناختی: برداشت نادرست، ناآگاهی یا باور منفی
  evidenceAggregatedAnonymous: string; // شاهد: داده تجمیعی و بی‌نام که مسئله را نشان می‌دهد
  dataSourcePeriod: string; // منبع و بازه زمانی داده
  aggregatedGeographicScope: string; // حوزه جغرافیایی در سطح تجمیع (بدون مکان ریز)

  // بخش ج: مخاطب و محتوا
  targetAudience: string; // جامعه هدف پیشنهادی (از روی داده)
  initialRisksChapter9: string; // ریسک‌های اولیه حوزه (با توجه به فصل ۹)
  suggestedCorrectiveMessage?: string; // پیام تصحیحی پیشنهادی (اختیاری، پیش‌نویس)

  // بخش د: سنجش
  resolutionIndicator: string; // شاخص رفع مسئله
  baselineMetric: string; // خط مبنا
  controlGroupFeasibility: {
    feasible: boolean; // بله / خیر
    rationale: string; // دلیل امکان یا عدم امکان گروه کنترل
  };

  // بخش ه: کنترل و تأیید
  forbiddenBoundariesChecked: {
    noIndividualData: boolean; // داده فردی (بررسی و تأیید شد)
    noFakeParticipation: boolean; // عدم جعل مشارکت
    noGroundlessFear: boolean; // پرهیز از ایجاد ترس بی‌پشتوانه
    complianceNote: string;
  };
  approverRole: string; // تأیید رئیس پلیس پیشگیری یا نقش معادل (حقوقی)
  status: "پذیرفته‌شده" | "نیازمند اصلاح" | "رد شده" | "در انتظار بررسی";
  statusReason?: string; // دلیل وضعیت
}

export interface CulturalTrainingProgram {
  id: string;
  culturalIssueTitle: string; // عارضه رفتاری-فرهنگی شناسایی‌شده
  culturalIssueRootCause: string; // ریشه‌یابی و تحلیل رفتار
  dimensionId: string;
  dimensionTitle: string;
  courseTitle: string;
  courseCode: string;
  instructorName: string; // نام و رده مربی / استاد دوره
  instructorRole: string; // سمت تخصصی / هیئت علمی
  modality:
    | "آموزش ویدیویی و چندرسانه‌ای برخط (E-Learning)"
    | "کارگاه عملیاتی و شبیه‌ساز میدانی"
    | "دوره مهارتی حضوری"
    | "کوچینگ رفتاری و کلینیک صیانت"
    | "سمینار تخصصی یگانی";
  durationHours: number;
  videoDetails?: {
    totalSessions: number;
    platform: string;
    hasOnlineQuiz: boolean;
    previewVideoUrl?: string;
    sampleLessonTitle: string;
  };
  targetUnits: string[]; // واحدهای مربوطه دارای این عارضه رفتاری
  targetPersonnel: {
    id: string;
    name: string;
    code: string;
    role: string;
    unit: string;
    empowermentNeed: string;
    currentDimScore: number;
  }[];
  syllabusModules: string[];
  expectedUnitImpact: string;
  expectedIndividualImpact: string;
  hadiTrackingCode?: string; // شناسه رهگیری و ارسال به سامانه جامع هادی فراجا
  hadiSyncTimestamp?: string; // زمان ثبت و ابلاغ به سامانه هادی
  status:
    | "پیشنهاد هوشمند سامانه"
    | "ابلاغ‌شده به واحد، پرسنل و سامانه هادی"
    | "در حال برگزاری";
  insightForm?: PlatformInsightForm; // فرم بینش ارسالی از طرف سکو به سامانه هادی (گام ۱ سند)
}

// خروجی تحلیلی و عددی کامل
export interface NumericalCultureMetrics {
  managerEvaluationScore: number;
  peerEvaluationScore: number;
  citizenEvaluationScore: number;
  employeeSelfScore: number;
  individualCompositeScore: number;
  unitCultureScore: number;
  individualFormula: string;
  unitFormula: string;
  maturityTier: CulturalMaturityTier;
  perceptionGap: PerceptionGapAnalysis;
  // الف) نقاط قوت و کانون‌های توانمندسازی شخص انتخاب‌شده
  topStrengths: StrengthEntry[];
  improvementAreas: EmpowermentEntry[];
  // ب) نقاط قوت و کانون‌های توانمندسازی واحد مربوطه
  unitName: string;
  unitDiagnosedSummary: string;
  unitStrengths: StrengthEntry[];
  unitImprovementAreas: EmpowermentEntry[];
  // ج) ماتریس کل پرسنل و برنامه‌های آموزشی پیشنهادی
  personnelRoster: PersonnelRosterEntry[];
  recommendedTrainings: CulturalTrainingProgram[];
}

export const OFFICER_DEFAULT_BENCHMARKS: Record<string, { manager: number; citizen: number; peer: number; self: number }> = {
  // کلانتری ۱۴ ابوریحان
  p1: { manager: 88, citizen: 91, peer: 86, self: 90 },
  p3: { manager: 94, citizen: 92, peer: 91, self: 93 },
  p6: { manager: 86, citizen: 88, peer: 85, self: 89 },
  p7: { manager: 83, citizen: 80, peer: 82, self: 87 },

  // کلانتری ۱۲ چمران
  p2: { manager: 81, citizen: 76, peer: 83, self: 88 },
  p8: { manager: 85, citizen: 82, peer: 84, self: 87 },
  p9: { manager: 89, citizen: 92, peer: 88, self: 91 },
  p10: { manager: 91, citizen: 89, peer: 90, self: 92 },

  // پلیس راهور منطقه ۳
  p4: { manager: 75, citizen: 72, peer: 77, self: 86 },
  p11: { manager: 84, citizen: 81, peer: 83, self: 88 },
  p12: { manager: 92, citizen: 90, peer: 91, self: 93 },
  p13: { manager: 78, citizen: 74, peer: 80, self: 85 },

  // کلانتری ۱۰۳ گاندی
  p14: { manager: 93, citizen: 89, peer: 90, self: 92 },
  p15: { manager: 80, citizen: 77, peer: 82, self: 86 },
  p16: { manager: 87, citizen: 85, peer: 86, self: 89 },
  p17: { manager: 90, citizen: 93, peer: 89, self: 91 },

  // فرماندهی انتظامی شهرستان
  p5: { manager: 85, citizen: 87, peer: 82, self: 87 },
  p18: { manager: 95, citizen: 93, peer: 94, self: 95 },
  p19: { manager: 88, citizen: 86, peer: 89, self: 90 },
};

// تولید خودکار و ۱۰۰٪ کامل تمامی فرم‌ها به صورت پیش‌فرض (۳۰ سؤال سازمانی و ۲۵ سؤال شهروندی برای ۱۹ مأمور در ۵ کلانتری و یگان)
export function buildDefaultAllAnswers(): Record<string, Record<string, number>> {
  const allOrgQuestionIds: string[] = [];
  CULTURE_DIMENSIONS.forEach((dim) => {
    dim.questions.forEach((q) => allOrgQuestionIds.push(q.id));
  });

  const allCitQuestionIds: { id: string; isReverse?: boolean }[] = [];
  CITIZEN_DIMENSIONS.forEach((dim) => {
    dim.questions.forEach((q) => allCitQuestionIds.push({ id: q.id, isReverse: q.isReverseScored }));
  });

  const buildOrgMap = (profile: Record<string, number>, defaultVal: number): Record<string, number> => {
    const map: Record<string, number> = {};
    allOrgQuestionIds.forEach((qid) => {
      map[qid] = profile[qid] !== undefined ? profile[qid] : defaultVal;
    });
    return map;
  };

  const buildCitMap = (profile: Record<string, number>, defaultVal: number): Record<string, number> => {
    const map: Record<string, number> = {};
    allCitQuestionIds.forEach(({ id, isReverse }) => {
      if (profile[id] !== undefined) {
        map[id] = profile[id];
      } else {
        map[id] = isReverse ? 1 : defaultVal;
      }
    });
    return map;
  };

  const answers: Record<string, Record<string, number>> = {};

  // ۱. ارزیابی رئیس از ۱۹ مأمور
  SUBORDINATE_PERSONNEL_LIST.forEach((p) => {
    const b = OFFICER_DEFAULT_BENCHMARKS[p.id] || { manager: 85, citizen: 85, peer: 85, self: 88 };
    const baseVal = b.manager >= 90 ? 5 : b.manager >= 80 ? 4 : 3;

    let overrides: Record<string, number> = {};
    if (p.id === "p1") {
      overrides = { q1_1: 5, q1_2: 5, q1_3: 5, q1_4: 4, q1_5: 5, q2_1: 5, q2_2: 4, q2_3: 5, q2_4: 4, q2_5: 5, q5_1: 3, q5_5: 3 };
    } else if (p.id === "p2") {
      overrides = { q1_1: 5, q1_3: 5, q2_1: 4, q2_2: 3, q2_4: 3, q3_2: 3, q5_1: 3, q5_2: 3, q5_4: 3 };
    } else if (p.id === "p3") {
      overrides = { q1_1: 5, q1_2: 5, q1_3: 5, q1_4: 5, q1_5: 5, q2_1: 5, q2_5: 5, q5_1: 5, q6_4: 3, q6_5: 3 };
    } else if (p.id === "p4") {
      overrides = { q1_1: 4, q1_3: 5, q2_1: 3, q2_2: 3, q2_4: 3, q3_1: 3, q3_4: 3, q5_1: 3, q5_5: 3 };
    } else if (p.id === "p5") {
      overrides = { q1_1: 5, q1_2: 5, q1_4: 5, q4_3: 3, q5_1: 4, q5_4: 3, q5_5: 3 };
    } else if (p.id === "p14") {
      overrides = { q1_1: 5, q1_3: 5, q5_1: 5, q5_2: 5, q5_3: 5, q6_5: 3 };
    } else if (p.id === "p15") {
      overrides = { q1_1: 4, q2_1: 4, q2_2: 3, q2_4: 3, q5_1: 3 };
    }

    answers[`manager:${p.id}`] = buildOrgMap(overrides, baseVal);
  });

  // ۲. ارزیابی همکار به همکار برای ۱۹ مأمور
  PEER_COWORKERS_LIST.forEach((peer) => {
    const b = OFFICER_DEFAULT_BENCHMARKS[peer.targetPersonnelId] || { manager: 85, citizen: 85, peer: 85, self: 88 };
    const baseVal = b.peer >= 90 ? 5 : b.peer >= 80 ? 4 : 3;

    let overrides: Record<string, number> = {};
    if (peer.targetPersonnelId === "p1") {
      overrides = { q1_1: 5, q1_2: 5, q2_1: 5, q4_1: 5, q5_5: 3 };
    } else if (peer.targetPersonnelId === "p2") {
      overrides = { q1_1: 5, q2_2: 3, q2_4: 3, q5_1: 3 };
    } else if (peer.targetPersonnelId === "p3") {
      overrides = { q1_1: 5, q1_3: 5, q4_1: 5, q5_1: 5, q6_4: 3 };
    } else if (peer.targetPersonnelId === "p4") {
      overrides = { q2_1: 3, q2_4: 3, q3_4: 3, q5_1: 3 };
    } else if (peer.targetPersonnelId === "p5") {
      overrides = { q1_1: 5, q1_2: 5, q5_4: 3 };
    }

    answers[`peer:${peer.id}`] = buildOrgMap(overrides, baseVal);
  });

  // ۳. ارزیابی مراجعان و شهروندان برای ۱۹ پرونده
  CITIZEN_SAMPLE_REFERRALS.forEach((cit) => {
    const b = OFFICER_DEFAULT_BENCHMARKS[cit.targetPersonnelId] || { manager: 85, citizen: 85, peer: 85, self: 88 };
    const baseVal = b.citizen >= 90 ? 5 : b.citizen >= 80 ? 4 : 3;

    let overrides: Record<string, number> = { cit_q1_2: 1 }; // همیشه بدون درخواست غیرمجاز (سلامت پاکدستی)
    if (cit.targetPersonnelId === "p1") {
      overrides = { cit_q1_1: 5, cit_q1_2: 1, cit_q1_3: 5, cit_q2_1: 5, cit_q2_2: 5, cit_q2_6: 5, cit_q5_1: 3, cit_q5_4: 3 };
    } else if (cit.targetPersonnelId === "p2") {
      overrides = { cit_q1_1: 5, cit_q1_2: 1, cit_q2_1: 4, cit_q2_2: 3, cit_q2_4: 3, cit_q3_4: 3, cit_q5_1: 3, cit_q5_6: 3 };
    } else if (cit.targetPersonnelId === "p3") {
      overrides = { cit_q1_1: 5, cit_q1_2: 1, cit_q1_3: 5, cit_q2_1: 5, cit_q2_6: 5, cit_q5_1: 5, cit_q5_3: 5 };
    } else if (cit.targetPersonnelId === "p4") {
      overrides = { cit_q1_1: 4, cit_q1_2: 1, cit_q2_1: 3, cit_q2_2: 3, cit_q2_4: 3, cit_q4_4: 3, cit_q5_1: 3 };
    } else if (cit.targetPersonnelId === "p5") {
      overrides = { cit_q1_1: 5, cit_q1_2: 1, cit_q1_3: 5, cit_q2_5: 5, cit_q5_1: 4, cit_q5_4: 4 };
    }

    answers[`citizen:${cit.id}`] = buildCitMap(overrides, baseVal);
  });

  // ۴. خوداظهاری کارکنان
  answers["employee_self:self"] = buildOrgMap(
    {
      q1_1: 5, q1_2: 5, q1_3: 5, q1_4: 4, q1_5: 5,
      q2_1: 5, q2_2: 4, q2_3: 5, q2_4: 4, q2_5: 5,
      q3_1: 4, q3_2: 4, q3_3: 5, q3_4: 4, q3_5: 4,
      q4_1: 5, q4_2: 5, q4_3: 4, q4_4: 4, q4_5: 5,
      q5_1: 4, q5_2: 5, q5_3: 4, q5_4: 5, q5_5: 4,
      q6_1: 5, q6_2: 5, q6_3: 4, q6_4: 4, q6_5: 5,
    },
    5
  );

  return answers;
}

export function getMaturityTier(score: number): CulturalMaturityTier {
  if (score >= 90) {
    return {
      tierNumber: 4,
      title: "فرهنگ متعالی و الگوی شایستگی",
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
      description: "پای‌بندی همه‌جانبه به اصول صیانتی، انضباط کاری و رضایت حداکثری مراجعان و همکاران.",
      promotionStatus: "اولویت ارشدیت تشویقی و انتصاب به مشاغل حساس",
    };
  }
  if (score >= 78) {
    return {
      tierNumber: 3,
      title: "فرهنگ منطبق و باثبات سازمانی",
      badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-300",
      description: "عملکرد استاندارد و منطبق بر منشور اخلاقی پلیس با پایداری رفتاری مطلوب.",
      promotionStatus: "واجد شرایط ترفیع عادی و دوره‌های تکمیلی",
    };
  }
  if (score >= 65) {
    return {
      tierNumber: 2,
      title: "فرهنگ در حال گذار و نیازمند تقویت",
      badgeClass: "bg-amber-100 text-amber-800 border-amber-300",
      description: "وجود نوسان در ارتباط با مراجعان یا انضباط ثبت گزارش‌ها که با بازخورد قابل بهبود است.",
      promotionStatus: "مشروط به گذراندن دوره بازآموزی رفتار حرفه‌ای",
    };
  }
  return {
    tierNumber: 1,
    title: "کانون آسیب‌پذیری و هشدار فرهنگی",
    badgeClass: "bg-rose-100 text-rose-800 border-rose-300",
    description: "شکاف جدی بین انتظارات رفتاری شهروندان یا مافوق و عملکرد واقعی.",
    promotionStatus: "ارجاع به کمیسیون نظارت صیانتی و بازنگری در مأموریت",
  };
}

// پروفایل‌های تخصصی نقاط قوت و کانون‌های نیازمند توانمندسازی به تفکیک هر فرد
const INDIVIDUAL_DIAGNOSTIC_PROFILES: Record<
  string,
  {
    strengths: StrengthEntry[];
    empowermentNeeds: EmpowermentEntry[];
  }
> = {
  p1: {
    strengths: [
      {
        title: "خودداری قاطع از دریافت امتیاز نامتعارف و پاکدستی",
        score: 98,
        dimensionTitle: "سلامت اداری و پاکدستی",
        evidenceNote: "تأیید ۱۰۰٪ توسط مراجعان پرونده‌های تصادف و سرپرست مستقیم کلانتری ۱۴.",
      },
      {
        title: "رعایت احترام و حفظ کرامت مراجعان در تحقیقات",
        score: 94,
        dimensionTitle: "مردم‌محوری و اعتماد عمومی",
        evidenceNote: "ثبت بالاترین رضایت ارباب‌رجوع در نحوه استماع اظهارات طرفین پرونده.",
      },
      {
        title: "حفظ محرمانگی اسرار و اطلاعات خصوصی پرونده‌ها",
        score: 92,
        dimensionTitle: "رهبری خانواده‌محور و حمایت از سرمایه انسانی",
        evidenceNote: "رعایت کامل ضوابط صیانتی در بایگانی و عدم افشای جزئیات پرونده‌ها.",
      },
    ],
    empowermentNeeds: [
      {
        id: "emp_p1_1",
        title: "تسریع در انجام وظایف و کاهش زمان انتظار مراجعان",
        score: 68,
        dimensionId: "dim5",
        dimensionTitle: "چابکی، مسئولیت‌پذیری و نتیجه‌گرایی",
        culturalBottleneck: "وسواس بیش از حد در تنظیم صورت‌جلسات که منجر به طولانی شدن زمان انتظار ارباب‌رجوع در دایره تحقیق می‌شود.",
        recommendation: "به‌کارگیری الگوهای استاندارد و خلاصه‌نویسی حقوقی در ثبت گزارش‌های اولیه.",
        suggestedCourseTitle: "کارگاه چابک‌سازی فرآیندهای تحقیق و مدیریت زمان پاسخگویی به مراجعان",
        urgency: "فوری و اولویت اول",
      },
      {
        id: "emp_p1_2",
        title: "تسهیم دانش و انتقال تجربیات به مأموران جدیدالورود",
        score: 72,
        dimensionId: "dim3",
        dimensionTitle: "توسعه سرمایه انسانی و یادگیری مستمر",
        culturalBottleneck: "تمرکز صرف بر پرونده‌های شخصی و مشارکت کمتر در مربی‌گری همکاران جوان شیفت.",
        recommendation: "تعیین نقش افسر معین (منتور) برای یکی از کارکنان جدید کلانتری ۱۴ ابوریحان.",
        suggestedCourseTitle: "دوره مهارت‌های مربی‌گری (Mentoring) و انتقال تجربه در محیط‌های انتظامی",
        urgency: "میان‌مدت و توسعه‌ای",
      },
    ],
  },
  p2: {
    strengths: [
      {
        title: "رعایت دقیق ضوابط مالی و سلامت اداری در پذیرش",
        score: 95,
        dimensionTitle: "سلامت اداری و پاکدستی",
        evidenceNote: "عدم هرگونه گزارش تخلف اداری و شفافیت کامل در اعلام تعرفه‌های قانونی.",
      },
      {
        title: "انضباط کاری و حفظ حریم خصوصی همکاران",
        score: 89,
        dimensionTitle: "رهبری خانواده‌محور و حمایت از سرمایه انسانی",
        evidenceNote: "همکاری مستمر در پوشش شیفت‌های اضطراری همکاران کلانتری ۱۲ چمران.",
      },
    ],
    empowermentNeeds: [
      {
        id: "emp_p2_1",
        title: "توضیح روشن، صبورانه و بدون ابهام مراحل رسیدگی به مردم",
        score: 64,
        dimensionId: "dim2",
        dimensionTitle: "مردم‌محوری و اعتماد عمومی",
        culturalBottleneck: "پاسخگویی کوتاه و استفاده از اصطلاحات پیچیده اداری در میز پذیرش که موجب سردرگمی و مراجعه مجدد شهروندان می‌شود.",
        recommendation: "استفاده از راهنمای گام‌به‌گام مراجعان و تقویت مهارت ارتباط کلامی همدلانه.",
        suggestedCourseTitle: "کارگاه جامع تکریم ارباب‌رجوع، ارتباط مؤثر و سعه‌صدر در میز خدمت",
        urgency: "فوری و اولویت اول",
      },
      {
        id: "emp_p2_2",
        title: "جلوگیری از مراجعات تکراری و تعیین تکلیف نهایی درخواست‌ها",
        score: 67,
        dimensionId: "dim5",
        dimensionTitle: "چابکی، مسئولیت‌پذیری و نتیجه‌گرایی",
        culturalBottleneck: "عدم اعلام یکپارچه نواقص پرونده در مراجعه اول که باعث رفت‌وآمد غیرضروری شهروند می‌گردد.",
        recommendation: "الزام به چک‌لیست جامع مدارک در بدو پذیرش ارباب‌رجوع.",
        suggestedCourseTitle: "کارگاه استانداردسازی پذیرش قضایی و کاهش زمان چرخه خدمت",
        urgency: "فوری و اولویت اول",
      },
    ],
  },
  p3: {
    strengths: [
      {
        title: "الگوی تمام‌عیار پاکدستی و نظارت بر سلامت دایره تجسس",
        score: 99,
        dimensionTitle: "سلامت اداری و پاکدستی",
        evidenceNote: "کسب نمره کامل از سوی فرمانده یگان، همکاران و مراجعان پرونده‌های حساس.",
      },
      {
        title: "اقدام ضربتی، پیگیری مستمر تا کشف کامل و نتیجه‌گرایی",
        score: 96,
        dimensionTitle: "چابکی، مسئولیت‌پذیری و نتیجه‌گرایی",
        evidenceNote: "پیگیری پرونده‌های سرقت تا تعیین تکلیف نهایی با کمترین تأخیر.",
      },
      {
        title: "استناد به شواهد متقن و عدالت در توزیع مأموریت‌ها",
        score: 94,
        dimensionTitle: "عدالت سازمانی و شایسته‌سالاری",
        evidenceNote: "ارزیابی منصفانه کارکنان زیرمجموعه بر اساس مستندات واقعی.",
      },
    ],
    empowermentNeeds: [
      {
        id: "emp_p3_1",
        title: "مدیریت فشار کاری و حمایت از تعادل کار و خانواده پرسنل",
        score: 74,
        dimensionId: "dim6",
        dimensionTitle: "رهبری خانواده‌محور و حمایت از سرمایه انسانی",
        culturalBottleneck: "به دلیل جدیت بسیار بالا در کشف جرایم، گاهی فشار کاری و اضافه‌کاری‌های پی‌درپی بر تیم تجسس تحمیل می‌گردد.",
        recommendation: "بازتنظیم کشیک‌های شبانه و توجه بیشتر به ظرفیت روانی و خانوادگی مأموران.",
        suggestedCourseTitle: "سمینار رهبری خانواده‌محور، پیشگیری از فرسودگی شغلی و مدیریت شیفت",
        urgency: "میان‌مدت و توسعه‌ای",
      },
    ],
  },
  p4: {
    strengths: [
      {
        title: "پرهیز کامل از دریافت وجه یا امتیاز غیرمجاز در صحنه تصادف",
        score: 92,
        dimensionTitle: "سلامت اداری و پاکدستی",
        evidenceNote: "صحت عمل و پاکدستی کامل در ترسیم کروکی و اعمال قانون.",
      },
      {
        title: "حضور به موقع در صحنه‌های فوری ترافیکی",
        score: 84,
        dimensionTitle: "چابکی، مسئولیت‌پذیری و نتیجه‌گرایی",
        evidenceNote: "واکنش سریع به اعلام‌های مرکز پیام راهور.",
      },
    ],
    empowermentNeeds: [
      {
        id: "emp_p4_1",
        title: "مدیریت خشم، سعه‌صدر و شنیدن کامل اظهارات رانندگان در صحنه",
        score: 61,
        dimensionId: "dim2",
        dimensionTitle: "مردم‌محوری و اعتماد عمومی",
        culturalBottleneck: "بروز واکنش تند کلامی در مواجهه با رانندگان معترض و قطع کردن صحبت مراجعان پیش از اتمام توضیحات.",
        recommendation: "آموزش فوری تکنیک‌های آرام‌سازی صحنه و کنترل هیجان در شرایط پرتنش ترافیکی.",
        suggestedCourseTitle: "کارگاه عملیاتی هوش هیجانی، مدیریت تنش و ارتباط محترمانه در صحنه",
        urgency: "فوری و اولویت اول",
      },
      {
        id: "emp_p4_2",
        title: "پذیرش بازخوردهای اصلاحی مافوق و نقدپذیری حرفه‌ای",
        score: 65,
        dimensionId: "dim3",
        dimensionTitle: "توسعه سرمایه انسانی و یادگیری مستمر",
        culturalBottleneck: "مقاومت اولیه در برابر تذکرات اصلاحی سرپرست و توجیه خطاهای سهوی در گزارش‌نویسی.",
        recommendation: "برگزاری جلسات بازخورد دوسویه (Coaching) و تقویت فرهنگ یادگیری از خطا.",
        suggestedCourseTitle: "دوره توسعه فردی، نقدپذیری حرفه‌ای و یادگیری مستمر سازمانی",
        urgency: "فوری و اولویت اول",
      },
    ],
  },
  p5: {
    strengths: [
      {
        title: "صیانت از اطلاعات طبقه‌بندی‌شده و رازداری مطلق",
        score: 96,
        dimensionTitle: "سلامت اداری و پاکدستی",
        evidenceNote: "دقت بسیار بالا در ثبت استعلامات و حفاظت از داده‌های حساس شهروندان.",
      },
      {
        title: "احترام به حریم خانوادگی و تعاون با همکاران",
        score: 91,
        dimensionTitle: "رهبری خانواده‌محور و حمایت از سرمایه انسانی",
        evidenceNote: "روابط انسانی صمیمانه و حمایت‌گرانه در محیط ستادی.",
      },
    ],
    empowermentNeeds: [
      {
        id: "emp_p5_1",
        title: "هماهنگی چابک بین‌واحدی و حل مسئله در پرونده‌های مشترک",
        score: 69,
        dimensionId: "dim5",
        dimensionTitle: "چابکی، مسئولیت‌پذیری و نتیجه‌گرایی",
        culturalBottleneck: "اتکای صرف به مکاتبات رسمی کاغذی که باعث کندی تبادل اطلاعات با سایر دوایر اجرایی می‌شود.",
        recommendation: "تغییر رویکرد از بوروکراسی اداری به حل مسئله هم‌افزا و ارتباط مستقیم تلفنی/سیستمی.",
        suggestedCourseTitle: "کارگاه هماهنگی درون‌سازمانی، کار تیمی و حل مسئله چابک",
        urgency: "فوری و اولویت اول",
      },
      {
        id: "emp_p5_2",
        title: "رعایت انصاف و شفافیت در نوبت‌دهی و اولویت‌بندی پرونده‌ها",
        score: 73,
        dimensionId: "dim4",
        dimensionTitle: "عدالت سازمانی و شایسته‌سالاری",
        culturalBottleneck: "عدم اطلاع‌رسانی شفاف به مراجعان درباره علت اولویت گرفتن برخی پرونده‌های فوری.",
        recommendation: "شفاف‌سازی ضوابط نوبت‌دهی و توضیح محترمانه علت تأخیرهای سیستمی به مراجعان.",
        suggestedCourseTitle: "دوره عدالت رویه‌ای و شفافیت پاسخگویی در خدمات انتظامی",
        urgency: "میان‌مدت و توسعه‌ای",
      },
    ],
  },
};

// پروفایل‌های تخصصی نقاط قوت و کانون‌های نیازمند توانمندسازی به تفکیک هر واحد سازمانی (کلانتری / یگان)
const UNIT_DIAGNOSTIC_PROFILES: Record<
  string,
  {
    diagnosedSummary: string;
    strengths: StrengthEntry[];
    empowermentNeeds: EmpowermentEntry[];
  }
> = {
  "کلانتری ۱۴ ابوریحان": {
    diagnosedSummary:
      "کلانتری ۱۴ ابوریحان در محور «سلامت اداری و پاکدستی» (۹۶٪) و «مردم‌محوری» (۹۱٪) یکی از یگان‌های الگو است؛ اما عارضه رفتاری-فرهنگی اصلی این واحد، «کندی در تعیین تکلیف نهایی مراجعان در ساعات پیک» و «فشار کاری انباشته بر تیم‌های تجسس و تحقیق» می‌باشد.",
    strengths: [
      {
        title: "فرهنگ غالب پاکدستی و حساسیت بالا نسبت به سلامت اداری",
        score: 96,
        dimensionTitle: "سلامت اداری و پاکدستی (کلانتری ۱۴)",
        evidenceNote: "میانگین رضایت ۹۷٪ شهروندان از عدم هرگونه درخواست غیرمتعارف در سطح کلانتری.",
      },
      {
        title: "رفتار محترمانه و کرامت‌مدار در بدو ورود ارباب‌رجوع",
        score: 91,
        dimensionTitle: "مردم‌محوری و اعتماد عمومی (کلانتری ۱۴)",
        evidenceNote: "نمره بالای دایره تحقیق و تجسس در تکریم شاکیان و مراجعان.",
      },
    ],
    empowermentNeeds: [
      {
        id: "unit_14_1",
        title: "کاهش زمان انتظار شهروندان و چابک‌سازی فرآیند تعیین تکلیف پرونده‌ها",
        score: 71,
        dimensionId: "dim5",
        dimensionTitle: "چابکی، مسئولیت‌پذیری و نتیجه‌گرایی (سطح واحد)",
        culturalBottleneck: "تراکم مراجعان در ساعات ۱۰ الی ۱۴ و طولانی شدن فرآیند ثبت گزارش و ارجاع بین افسر نگهبان و دایره تحقیق.",
        recommendation: "اجرای کارگاه «چابک‌سازی چرخه خدمت کلانتری» برای کلیه افسران تحقیق و پذیرش واحد.",
        suggestedCourseTitle: "کارگاه یگانی مدیریت زمان پاسخگویی و رفع گلوگاه‌های خدمت کلانتری",
        urgency: "فوری و اولویت اول",
      },
      {
        id: "unit_14_2",
        title: "توازن شیفت‌ها و پیشگیری از فرسودگی شغلی و خانوادگی پرسنل",
        score: 74,
        dimensionId: "dim6",
        dimensionTitle: "رهبری خانواده‌محور و حمایت از سرمایه انسانی (سطح واحد)",
        culturalBottleneck: "تحمیل کشیک‌های فشرده به کادر مجرب کلانتری بدون چرخش متوازن بار کاری.",
        recommendation: "برگزاری دوره «رهبری خانواده‌محور و تنظیم هوشمند لوح نگهبانی» ویژه هیئت رئیسه کلانتری ۱۴.",
        suggestedCourseTitle: "سمینار رهبری خانواده‌محور و مهندسی متوازن شیفت‌های عملیاتی",
        urgency: "میان‌مدت و توسعه‌ای",
      },
    ],
  },
  "کلانتری ۱۲ چمران": {
    diagnosedSummary:
      "کلانتری ۱۲ چمران از نظر سلامت مالی و انضباط درونی در وضعیت مطلوبی قرار دارد، اما عارضه رفتاری-فرهنگی محوری این یگان «ضعف در ارتباط کلامی، توضیح ناکافی مراحل قانونی به مردم و مراجعات تکراری شهروندان» است.",
    strengths: [
      {
        title: "رعایت ضوابط قانونی و سلامت مالی کارکنان پذیرش",
        score: 93,
        dimensionTitle: "سلامت اداری و پاکدستی (کلانتری ۱۲)",
        evidenceNote: "انطباق کامل با دستورالعمل‌های صیانتی فراجا.",
      },
      {
        title: "همدلانه بودن فضای داخلی و تعاون بین همکاران هم‌شیفت",
        score: 88,
        dimensionTitle: "رهبری خانواده‌محور و حمایت (کلانتری ۱۲)",
        evidenceNote: "امتیاز بالای ارزیابی همکار به همکار در سطح کلانتری ۱۲.",
      },
    ],
    empowermentNeeds: [
      {
        id: "unit_12_1",
        title: "ارتقای مهارت توضیح روشن مراحل قانونی و سعه‌صدر در میز پذیرش",
        score: 66,
        dimensionId: "dim2",
        dimensionTitle: "مردم‌محوری و اعتماد عمومی (سطح واحد)",
        culturalBottleneck: "شکل‌گیری عادت پاسخگویی کوتاه و اداری در دایره پذیرش که باعث نارضایتی مراجعان از عدم دریافت راهنمایی شفاف شده است.",
        recommendation: "برگزاری اجباری کارگاه عملی «مهارت‌های ارتباطی و تکریم مراجعان» برای کل کادر پذیرش و ابلاغ کلانتری ۱۲.",
        suggestedCourseTitle: "کارگاه جامع تکریم ارباب‌رجوع، ارتباط مؤثر و سعه‌صدر در میز خدمت",
        urgency: "فوری و اولویت اول",
      },
      {
        id: "unit_12_2",
        title: "کاهش رفت‌وآمد غیرضروری مراجعان و راهنمایی دقیق اولیه",
        score: 69,
        dimensionId: "dim3",
        dimensionTitle: "توسعه سرمایه انسانی و یادگیری (سطح واحد)",
        culturalBottleneck: "عدم تسلط کامل برخی متصدیان بر آخرین تغییرات رویه‌های قضایی و استعلامات.",
        recommendation: "آموزش ضمن خدمت قوانین و چک‌لیست‌های جدید قضایی برای پرسنل کلانتری ۱۲.",
        suggestedCourseTitle: "دوره تسلط بر رویه‌های قضایی و پیشگیری از سردرگمی مراجعان",
        urgency: "فوری و اولویت اول",
      },
    ],
  },
  "پلیس راهور منطقه ۳": {
    diagnosedSummary:
      "در پلیس راهور منطقه ۳، پاکدستی مأموران در سطح بالایی قرار دارد؛ لیکن عارضه رفتاری-فرهنگی اصلی واحد، «تنش کلامی در برخوردهای میدانی ترافیکی» و «مقاومت در برابر پذیرش بازخوردهای اصلاحی» است.",
    strengths: [
      {
        title: "پاکدستی و پرهیز از هرگونه شائبه مالی در اعمال قانون",
        score: 92,
        dimensionTitle: "سلامت اداری و پاکدستی (راهور منطقه ۳)",
        evidenceNote: "تأیید بازرسی و شهروندان در پرونده‌های ترخیص و تصادفات.",
      },
    ],
    empowermentNeeds: [
      {
        id: "unit_rah_1",
        title: "مدیریت تنش میدانی و ارتقای هوش هیجانی مأموران راهور",
        score: 63,
        dimensionId: "dim2",
        dimensionTitle: "مردم‌محوری و اعتماد عمومی (سطح واحد)",
        culturalBottleneck: "فرسودگی ناشی از ترافیک و آلودگی صوتی که به کاهش آستانه تحمل مأموران در مواجهه با شهروندان منجر شده است.",
        recommendation: "اجرای فوری کارگاه شبیه‌ساز «کنترل خشم و ارتباط مؤثر در صحنه تصادف» برای تیم‌های گشت راهور منطقه ۳.",
        suggestedCourseTitle: "کارگاه عملیاتی هوش هیجانی، مدیریت تنش و ارتباط محترمانه در صحنه",
        urgency: "فوری و اولویت اول",
      },
      {
        id: "unit_rah_2",
        title: "نهادینه‌سازی فرهنگ نقدپذیری و یادگیری از خطاهای عملیاتی",
        score: 67,
        dimensionId: "dim3",
        dimensionTitle: "توسعه سرمایه انسانی و یادگیری مستمر (سطح واحد)",
        culturalBottleneck: "نگاه تدافعی به گزارش‌های ارزیابی عملکرد و شکاف ۱۴ درصدی بین خوداظهاری و نمره شهروندان.",
        recommendation: "برگزاری نشست‌های هم‌اندیشی و کوچینگ رفتاری در سطح منطقه ۳.",
        suggestedCourseTitle: "دوره توسعه فردی، نقدپذیری حرفه‌ای و یادگیری مستمر سازمانی",
        urgency: "فوری و اولویت اول",
      },
    ],
  },
  "کلانتری ۱۰۳ گاندی": {
    diagnosedSummary:
      "کلانتری ۱۰۳ گاندی در شاخص‌های چابکی عملیاتی و مبارزه با سرقت (۹۴٪) پیشتاز است؛ با این حال عارضه رفتاری-فرهنگی این واحد، «شتاب‌زدگی در استماع اظهارات مالباختگان مضطرب» و «ضرورت بهبود تعادل کار و استراحت کادر عملیات» است.",
    strengths: [
      {
        title: "چابکی عملیاتی و انگیزه در کشف جرم و امنیت محله",
        score: 94,
        dimensionTitle: "چابکی، مسئولیت‌پذیری و اقتدار (کلانتری ۱۰۳)",
        evidenceNote: "سرعت بالا در تشکیل پرونده و اعزام تیم‌های تحقیق و گشت در محدوده.",
      },
      {
        title: "حفظ امانت و سلامت اداری در تحویل اموال مکشوفه",
        score: 93,
        dimensionTitle: "سلامت اداری و پاکدستی (کلانتری ۱۰۳)",
        evidenceNote: "رضایت ۹۵٪ مراجعان از عدم هرگونه سوگیری یا درخواست نامتعارف.",
      },
    ],
    empowermentNeeds: [
      {
        id: "unit_103_1",
        title: "تکریم مراجعان آسیب‌دیده و آرام‌سازی روانی مالباختگان در بدو ورود",
        score: 68,
        dimensionId: "dim2",
        dimensionTitle: "مردم‌محوری و اعتماد عمومی (سطح واحد)",
        culturalBottleneck: "لحن خشک و ضرب‌الاجلی در مواجهه با مالباختگان که نیاز به حمایت عاطفی و توضیحات گام‌به‌گام دارند.",
        recommendation: "گذراندن دوره مجازی و کارگاهی «روانشناسی برخورد با بزه‌دیدگان و تکریم مالباختگان».",
        suggestedCourseTitle: "دوره روانشناسی مواجهه با شاکیان مضطرب و تکریم مالباختگان",
        urgency: "فوری و اولویت اول",
      },
      {
        id: "unit_103_2",
        title: "مدیریت استرس شیفت‌های پرتراکم و مراقبت از سلامت روان پرسنل",
        score: 72,
        dimensionId: "dim6",
        dimensionTitle: "رهبری خانواده‌محور و حمایت از سرمایه انسانی (سطح واحد)",
        culturalBottleneck: "فرسودگی تدریجی ناشی از تعقیب و گریز و شیفت‌های شبانه ممتد بدون ریکاوری روانی.",
        recommendation: "سمینار ارتقای تاب‌آوری روانی و برنامه‌ریزی استراحت دوره‌ای ویژه کادر عملیات کلانتری ۱۰۳.",
        suggestedCourseTitle: "سمینار تاب‌آوری روانی، مدیریت فرسودگی و تعادل زیستی در مأموریت‌های سخت",
        urgency: "میان‌مدت و توسعه‌ای",
      },
    ],
  },
  "فرماندهی انتظامی شهرستان": {
    diagnosedSummary:
      "ستاد فرماندهی انتظامی شهرستان دارای انضباط اداری و صیانت اطلاعاتی بسیار قوی (۹۵٪) است؛ اما عارضه رفتاری-فرهنگی موجود، «بوروکراسی کند در هماهنگی بین دوایر» و «نیاز به شفاف‌سازی اولویت رسیدگی برای مراجعان» است.",
    strengths: [
      {
        title: "صیانت حداکثری از اطلاعات و اسناد طبقه‌بندی‌شده",
        score: 95,
        dimensionTitle: "سلامت اداری و پاکدستی (ستاد شهرستان)",
        evidenceNote: "رعایت دقیق پروتکل‌های حفاظتی و ثبت مستندات.",
      },
      {
        title: "حمایت از معیشت و شرایط خانوادگی کارکنان ستادی",
        score: 90,
        dimensionTitle: "رهبری خانواده‌محور (ستاد شهرستان)",
        evidenceNote: "رضایت بالای پرسنل از رعایت عدالت در مرخصی‌ها و امور رفاهی.",
      },
    ],
    empowermentNeeds: [
      {
        id: "unit_f_1",
        title: "رفع جزیره‌ای عمل کردن دوایر و تقویت هماهنگی افقی",
        score: 70,
        dimensionId: "dim5",
        dimensionTitle: "چابکی، مسئولیت‌پذیری و نتیجه‌گرایی (سطح واحد)",
        culturalBottleneck: "طولانی شدن زمان پاسخ به استعلامات بین‌واحدی به علت تشریفات زائد مکاتباتی.",
        recommendation: "برگزاری کارگاه «حل مسئله مشترک و چابکی ستادی» برای مسئولان و متصدیان دوایر.",
        suggestedCourseTitle: "کارگاه هماهنگی درون‌سازمانی، کار تیمی و حل مسئله چابک",
        urgency: "فوری و اولویت اول",
      },
    ],
  },
};

// بانک جامع پیشنهادهای آموزشی مبتنی بر عارضه‌های رفتاری-فرهنگی شناسایی‌شده
export const INITIAL_CULTURAL_TRAINING_PROGRAMS: CulturalTrainingProgram[] = [
  {
    id: "tr_cult_1",
    culturalIssueTitle: "ضعف در توضیح روشن مراحل قانونی، کم‌حوصلگی در پاسخگویی و بروز تنش کلامی با مراجعان",
    culturalIssueRootCause:
      "بررسی تطبیقی نمرات نشان می‌دهد در برخی یگان‌ها، شکاف محسوسی بین خودپنداره مأمور و تجربه واقعی شهروندان در شاخص‌های «شنیدن کامل اظهارات مردم» و «توضیح قابل فهم مراحل رسیدگی» وجود دارد که ناشی از خستگی شیفت و فقدان مهارت‌های ارتباط در بحران است.",
    dimensionId: "dim2",
    dimensionTitle: "محور دوم: مردم‌محوری و اعتماد عمومی",
    courseTitle: "کارگاه عملیاتی هوش هیجانی، تکریم ارباب‌رجوع و ارتباط مؤثر در شرایط پرفشار انتظامی",
    courseCode: "CULT-TR-201",
    instructorName: "سرهنگ دکتر حمیدرضا شمس",
    instructorRole: "استاد دانشکده علوم و فنون پلیس و متخصص روانشناسی انتظامی",
    modality: "کارگاه عملیاتی و شبیه‌ساز میدانی",
    durationHours: 16,
    targetUnits: ["کلانتری ۱۲ چمران", "پلیس راهور منطقه ۳", "کلانتری ۱۰۳ گاندی"],
    targetPersonnel: [
      {
        id: "p2",
        name: "استوار یکم محمد رضایی",
        code: "۹۷۳۰۱۵۶۴",
        role: "متصدی پذیرش و ابلاغ قضایی",
        unit: "کلانتری ۱۲ چمران",
        empowermentNeed: "توضیح روشن و صبورانه مراحل رسیدگی به مردم (نمره محور: ۶۴٪)",
        currentDimScore: 64,
      },
      {
        id: "p4",
        name: "ستوان دوم سجاد کاظمی",
        code: "۹۹۲۳۴۱۱۵",
        role: "کارشناس راهنمایی و امور انتظامی",
        unit: "پلیس راهور منطقه ۳",
        empowermentNeed: "مدیریت خشم و شنیدن کامل اظهارات رانندگان در صحنه (نمره محور: ۶۱٪)",
        currentDimScore: 61,
      },
      {
        id: "p15",
        name: "ستوان دوم دانیال صبوری",
        code: "۹۸۴۱۲۲۹۰",
        role: "افسر تحقیق و پذیرش پرونده",
        unit: "کلانتری ۱۰۳ گاندی",
        empowermentNeed: "آرام‌سازی مالباختگان مضطرب در بدو مراجعه (نمره محور: ۶۸٪)",
        currentDimScore: 68,
      },
    ],
    syllabusModules: [
      "تکنیک‌های گوش دادن فعال و آرام‌سازی مراجعه‌کننده مضطرب یا معترض در ۳۰ ثانیه اول",
      "ترجمه اصطلاحات پیچیده حقوقی و انتظامی به زبان ساده و شفاف برای شهروندان",
      "شبیه‌سازی عملی (Role-Play) مواجهه با ازدحام مراجعان در میز خدمت کلانتری و صحنه تصادف",
      "مدیریت تله‌های رفتاری و پیشگیری از انتقال استرس شغلی به ارباب‌رجوع",
    ],
    expectedUnitImpact: "+۱۴٪ ارتقای شاخص رضایت شهروندان در کلانتری ۱۲، ۱۰۳ و راهور منطقه ۳",
    expectedIndividualImpact: "+۱۸٪ بهبود نمره مردم‌محوری و رفع شکاف ادراکی فردی",
    status: "پیشنهاد هوشمند سامانه",
  },
  {
    id: "tr_cult_video_1",
    culturalIssueTitle: "خطاهای مکرر در ارتباط کلامی میدانی، ناشکیبایی در استماع شکایت و زبان بدن نامناسب",
    culturalIssueRootCause:
      "تحلیل داده‌های مراجعان نشان می‌دهد بیش از ۶۵٪ نارضایتی‌های ثبت‌شده در سامانه ۱۹۷ ناشی از لحن تند اولیه و زبان بدن خشک است که با دوره‌های تعاملی چندرسانه‌ای و تحلیل ویدیوهای واقعی قابل اصلاح است.",
    dimensionId: "dim2",
    dimensionTitle: "محور دوم: مردم‌محوری و اعتماد عمومی",
    courseTitle: "آموزش ویدیویی چندرسانه‌ای: مهارت‌های پیشرفته ارتباط کلامی، مدیریت خشم و روانشناسی مواجهه با مردم",
    courseCode: "CULT-VID-202",
    instructorName: "سرگرد دکتر مریم سلیمانی",
    instructorRole: "مدرس ارشد سامانه‌های آموزش مجازی فراجا (سجا)",
    modality: "آموزش ویدیویی و چندرسانه‌ای برخط (E-Learning)",
    durationHours: 8,
    videoDetails: {
      totalSessions: 6,
      platform: "سامانه آموزش مجازی سجا فراجا (LMS سازمانی)",
      hasOnlineQuiz: true,
      sampleLessonTitle: "جلسه ۳: تکنیک طلایی ۹۰ ثانیه اول، زبان بدن پلیس و خنثی‌سازی تنش کلامی",
      previewVideoUrl: "/assets/videos/faraja-verbal-deescalation.mp4",
    },
    targetUnits: ["کلانتری ۱۲ چمران", "پلیس راهور منطقه ۳", "کلانتری ۱۴ ابوریحان"],
    targetPersonnel: [
      {
        id: "p4",
        name: "ستوان دوم سجاد کاظمی",
        code: "۹۹۲۳۴۱۱۵",
        role: "کارشناس راهنمایی و امور انتظامی",
        unit: "پلیس راهور منطقه ۳",
        empowermentNeed: "مهار واکنش‌های تکانشی در کنترل ترافیک (نمره محور: ۶۱٪)",
        currentDimScore: 61,
      },
      {
        id: "p8",
        name: "ستوان یکم حمیدرضا احمدی",
        code: "۹۶۱۴۰۸۷۲",
        role: "افسر تجسس و اجرای احکام",
        unit: "کلانتری ۱۲ چمران",
        empowermentNeed: "لحن ارتباطی صبورانه با خانواده متهمان (نمره محور: ۶۹٪)",
        currentDimScore: 69,
      },
      {
        id: "p11",
        name: "ستوان یکم پیمان اکبری",
        code: "۹۶۱۰۴۴۱۲",
        role: "افسر کارشناس تصادفات و کروکی",
        unit: "پلیس راهور منطقه ۳",
        empowermentNeed: "پاسخگویی مستدل و آرام در کروکی‌های اعتراضی (نمره محور: ۷۰٪)",
        currentDimScore: 70,
      },
    ],
    syllabusModules: [
      "قسمت ۱: فیلم‌های واقعی دوربین‌های نظارتی و کالبدشکافی نقاط شکست ارتباطی",
      "قسمت ۲: تکنیک ۵ گام خنثی‌سازی پرخاشگری و آرام‌سازی هیجانات",
      "قسمت ۳: اصول زبان بدن، فاصله ایمن و پیام‌های غیرکلامی اقتدار توأم با احترام",
      "قسمت ۴: آزمون تعاملی برخط با سناریوهای چندگزینه‌ای و تحلیل ویدیو",
    ],
    expectedUnitImpact: "+۲۰٪ کاهش شکایات مردمی در سامانه نظارت همگانی ۱۹۷",
    expectedIndividualImpact: "+۱۶٪ ارتقای نمره شاخص ارزیابی مراجعان و ثبت در شناسنامه سجا",
    status: "پیشنهاد هوشمند سامانه",
  },
  {
    id: "tr_cult_2",
    culturalIssueTitle: "طولانی شدن زمان انتظار مراجعان، کندی در تعیین تکلیف پرونده و بروکراسی بین‌واحدی",
    culturalIssueRootCause:
      "در ارزیابی شهروندان (شاخص زمان انتظار و جلوگیری از مراجعات تکراری) و ارزیابی رئیس (انجام به‌موقع وظایف و هماهنگی)، میانگین محور پنجم به زیر ۷۲٪ رسیده است که بیانگر گلوگاه فرآیندی و عدم چابکی در ارجاعات است.",
    dimensionId: "dim5",
    dimensionTitle: "محور پنجم: چابکی، مسئولیت‌پذیری و نتیجه‌گرایی",
    courseTitle: "دوره تخصصی چابک‌سازی فرآیندهای کلانتری، مدیریت زمان و حل مسئله هم‌افزا",
    courseCode: "CULT-TR-504",
    instructorName: "سرهنگ مهندس علیرضا بهرامی",
    instructorRole: "کارشناس ارشد مهندسی فرآیندها و سیستم‌های ستاد کل فراجا",
    modality: "دوره مهارتی حضوری",
    durationHours: 12,
    targetUnits: ["کلانتری ۱۴ ابوریحان", "کلانتری ۱۲ چمران", "فرماندهی انتظامی شهرستان"],
    targetPersonnel: [
      {
        id: "p1",
        name: "ستوان یکم رضا یزدان‌پناه",
        code: "۹۸۱۲۰۴۲۱",
        role: "افسر تحقیق و بازجویی",
        unit: "کلانتری ۱۴ ابوریحان",
        empowermentNeed: "تسریع در تنظیم صورت‌جلسات و کاهش معطلی ارباب‌رجوع (نمره محور: ۶۸٪)",
        currentDimScore: 68,
      },
      {
        id: "p2",
        name: "استوار یکم محمد رضایی",
        code: "۹۷۳۰۱۵۶۴",
        role: "متصدی پذیرش و ابلاغ قضایی",
        unit: "کلانتری ۱۲ چمران",
        empowermentNeed: "تعیین تکلیف دقیق نواقص پرونده در مراجعه اول (نمره محور: ۶۷٪)",
        currentDimScore: 67,
      },
      {
        id: "p5",
        name: "استوار دوم مهدی عباسی",
        code: "۹۸۵۵۰۴۱۲",
        role: "پلیس اطلاعات و ثبت مدارک",
        unit: "فرماندهی انتظامی شهرستان",
        empowermentNeed: "هماهنگی سریع بین‌واحدی و پرهیز از کاغذبازی زائد (نمره محور: ۶۹٪)",
        currentDimScore: 69,
      },
    ],
    syllabusModules: [
      "استانداردسازی چک‌لیست پذیرش اولیه جهت قطع کامل مراجعات تکراری شهروندان",
      "روش‌های تندنویسی و مستندسازی دقیق اما سریع گزارش‌های تحقیق و بازجویی",
      "پروتکل هماهنگی افقی و حل مسئله مستقیم بین دوایر کلانتری و ستاد بدون اتلاف وقت",
      "پاسخگویی شفاف درباره علت تأخیرهای اجتناب‌ناپذیر قانونی به ارباب‌رجوع",
    ],
    expectedUnitImpact: "-۳۵٪ کاهش زمان انتظار مراجعان و +۱۲٪ رشد شاخص چابکی واحدها",
    expectedIndividualImpact: "+۱۵٪ ارتقای امتیاز نتیجه‌گرایی و بهره‌وری فردی در شیفت",
    status: "پیشنهاد هوشمند سامانه",
  },
  {
    id: "tr_cult_video_2",
    culturalIssueTitle: "نقص در مدارک اولیه پذیرش و سردرگمی مراجعان به دلیل تغییر مکرر بخش‌نامه‌های قضایی",
    culturalIssueRootCause:
      "تحلیل علل مراجعات مکرر نشان داد که ۵۲٪ شهروندان به دلیل نقص مدارک در مراجعه اول، ناچار به مراجعه چندباره می‌شوند که با آموزش استانداردسازی الکترونیکی چک‌لیست‌ها برطرف می‌گردد.",
    dimensionId: "dim3",
    dimensionTitle: "محور سوم: توسعه سرمایه انسانی و یادگیری مستمر",
    courseTitle: "آموزش ویدیویی چندرسانه‌ای: سامانه هوشمند پذیرش، استعلامات الکترونیک و رویه‌های قضایی نوین",
    courseCode: "CULT-VID-305",
    instructorName: "سرگرد قاضی مسعود رستگار",
    instructorRole: "مستشار قضایی و مدرس رویه‌های دادرسی در پلیس پیشگیری",
    modality: "آموزش ویدیویی و چندرسانه‌ای برخط (E-Learning)",
    durationHours: 6,
    videoDetails: {
      totalSessions: 5,
      platform: "سامانه آموزش مجازی سجا فراجا (LMS سازمانی)",
      hasOnlineQuiz: true,
      sampleLessonTitle: "جلسه ۲: نحوه اعتبارسنجی آنی مدارک هویتی و ثبت برخط استعلام بدون بازگرداندن ارباب‌رجوع",
      previewVideoUrl: "/assets/videos/faraja-e-inquiry-workflow.mp4",
    },
    targetUnits: ["کلانتری ۱۲ چمران", "کلانتری ۱۴ ابوریحان", "کلانتری ۱۰۳ گاندی"],
    targetPersonnel: [
      {
        id: "p7",
        name: "استوار یکم مهرداد کاظمی",
        code: "۹۷۲۲۰۹۴۱",
        role: "متصدی پذیرش و ثبت شکوائیه",
        unit: "کلانتری ۱۴ ابوریحان",
        empowermentNeed: "راهنمایی یکپارچه مدارک در بار اول (نمره محور: ۷۱٪)",
        currentDimScore: 71,
      },
      {
        id: "p16",
        name: "استوار یکم احسان کریمی",
        code: "۹۷۵۰۳۳۱۸",
        role: "ضابط قضایی و گشت انتظامی",
        unit: "کلانتری ۱۰۳ گاندی",
        empowermentNeed: "تسلط بر فرم‌های استاندارد دادرسی الکترونیک (نمره محور: ۷۳٪)",
        currentDimScore: 73,
      },
    ],
    syllabusModules: [
      "جلسه ۱: آشنایی با درگاه جدید ثبت شکوائیه‌های ثنا و استعلامات برخط قوه قضائیه",
      "جلسه ۲: چک‌لیست واحد پذیرش و نحوه تحویل رسید رهگیری با شناسه پیامکی",
      "جلسه ۳: آزمون آزمایشی شبیه‌ساز با سناریوهای رفع نقص پرونده",
    ],
    expectedUnitImpact: "حذف کامل مراجعات تکراری غیرضروری به میزان ۴۵٪",
    expectedIndividualImpact: "+۲۰٪ بهبود دقت و سرعت عمل در تشکیل پرونده‌های قضایی",
    status: "پیشنهاد هوشمند سامانه",
  },
  {
    id: "tr_cult_3",
    culturalIssueTitle: "مقاومت در برابر بازخورد اصلاحی و ضعف در انتقال تجربه به همکاران جدید",
    culturalIssueRootCause:
      "بررسی محور سوم (توسعه سرمایه انسانی) نشان می‌دهد برخی کارکنان یا در برابر نقد سازنده سرپرست موضع تدافعی دارند و یا دانش تجربی خود را به صورت فردی نگه داشته و به لایه‌های بعدی یگان منتقل نمی‌کنند.",
    dimensionId: "dim3",
    dimensionTitle: "محور سوم: توسعه سرمایه انسانی و یادگیری مستمر",
    courseTitle: "کلینیک رفتاری نقدپذیری حرفه‌ای، مربی‌گری (Mentoring) و سازمان یادگیرنده",
    courseCode: "CULT-TR-302",
    instructorName: "سرهنگ دوم دکتر احسان نادری",
    instructorRole: "کوچ سازمانی و روانشناس صیانت منابع انسانی فراجا",
    modality: "کوچینگ رفتاری و کلینیک صیانت",
    durationHours: 10,
    targetUnits: ["پلیس راهور منطقه ۳", "کلانتری ۱۴ ابوریحان", "کلانتری ۱۰۳ گاندی"],
    targetPersonnel: [
      {
        id: "p4",
        name: "ستوان دوم سجاد کاظمی",
        code: "۹۹۲۳۴۱۱۵",
        role: "کارشناس راهنمایی و امور انتظامی",
        unit: "پلیس راهور منطقه ۳",
        empowermentNeed: "پذیرش بازخوردهای اصلاحی مافوق و اصلاح خطا (نمره محور: ۶۵٪)",
        currentDimScore: 65,
      },
      {
        id: "p1",
        name: "ستوان یکم رضا یزدان‌پناه",
        code: "۹۸۱۲۰۴۲۱",
        role: "افسر تحقیق و بازجویی",
        unit: "کلانتری ۱۴ ابوریحان",
        empowermentNeed: "انتقال تجربه و اشتراک دانش بازجویی با همکاران جوان (نمره محور: ۷۲٪)",
        currentDimScore: 72,
      },
    ],
    syllabusModules: [
      "بازتعریف بازخورد اصلاحی به عنوان ابزار رشد حرفه‌ای و ارتقای درجه در فراجا",
      "ریشه‌یابی خطای شناختی بیش‌برآورد خود (شکاف خوداظهاری با دیدگاه فرمانده)",
      "تکنیک‌های انتقال تجربه حین کار (On-the-Job Coaching) در تیم‌های گشت و تحقیق",
    ],
    expectedUnitImpact: "+۱۱٪ بهبود همسویی ادراکی یگان و ارتقای تسلط حرفه‌ای کارکنان",
    expectedIndividualImpact: "رفع شکاف ادراکی با مافوق و کسب امتیاز مربی‌گری سازمانی",
    status: "پیشنهاد هوشمند سامانه",
  },
  {
    id: "tr_cult_4",
    culturalIssueTitle: "تحمیل فشار کاری غیرضروری، عدم توازن شیفت‌ها و ریسک فرسودگی خانوادگی",
    culturalIssueRootCause:
      "در یگان‌های عملیاتی پرتراکم، تمرکز صرف بر شاخص‌های کشف جرم گاهی موجب غفلت از محور ششم (رهبری خانواده‌محور و تعادل کار و زندگی) و نارضایتی پنهان در تقسیم کشیک‌های تعطیلات شده است.",
    dimensionId: "dim6",
    dimensionTitle: "محور ششم: رهبری خانواده‌محور و حمایت از سرمایه انسانی",
    courseTitle: "سمینار تخصصی رهبری خانواده‌محور، عدالت در تقسیم شیفت و صیانت روانی پرسنل",
    courseCode: "CULT-TR-601",
    instructorName: "سردار دکتر حسین کمالی",
    instructorRole: "مشاور عالی منابع انسانی و سلامت روان فرماندهی کل فراجا",
    modality: "سمینار تخصصی یگانی",
    durationHours: 8,
    targetUnits: ["کلانتری ۱۴ ابوریحان", "فرماندهی انتظامی شهرستان", "کلانتری ۱۰۳ گاندی"],
    targetPersonnel: [
      {
        id: "p3",
        name: "سروان علی محمدی",
        code: "۹۴۱۱۲۸۹۰",
        role: "رئیس دایره تجسس و پیشگیری",
        unit: "کلانتری ۱۴ ابوریحان",
        empowermentNeed: "ملاحظه تعادل کار و زندگی پرسنل و توزیع متوازن شیفت (نمره محور: ۷۴٪)",
        currentDimScore: 74,
      },
      {
        id: "p5",
        name: "استوار دوم مهدی عباسی",
        code: "۹۸۵۵۰۴۱۲",
        role: "پلیس اطلاعات و ثبت مدارک",
        unit: "فرماندهی انتظامی شهرستان",
        empowermentNeed: "رعایت انصاف رویه‌ای در اولویت‌بندی و تقسیم بار کاری (نمره محور: ۷۳٪)",
        currentDimScore: 73,
      },
      {
        id: "p14",
        name: "سروان امید پیروزفر",
        code: "۹۴۰۸۸۱۲۰",
        role: "رئیس دایره مبارزه با سرقت",
        unit: "کلانتری ۱۰۳ گاندی",
        empowermentNeed: "مدیریت شیفت‌های عملیاتی شبانه و پیشگیری از فرسودگی تیم (نمره محور: ۷۵٪)",
        currentDimScore: 75,
      },
    ],
    syllabusModules: [
      "اصول برنامه‌ریزی عادلانه لوح نگهبانی و کشیک‌ها با لحاظ شرایط خاص خانوادگی پرسنل",
      "شناسایی نشانه‌های اولیه خستگی مفرط و فشار روانی در مأموران عملیاتی",
      "ارتباط مستقیم رضایت خانواده پرسنل با سلامت اداری و کیفیت برخورد با مردم",
    ],
    expectedUnitImpact: "+۱۳٪ افزایش رضایت شغلی درونی و کاهش تنش‌های محیط کار در کلانتری ۱۴ و ۱۰۳",
    expectedIndividualImpact: "ارتقای شایستگی رهبری و تکمیل پروفایل انتصاب به فرماندهی کلانتری",
    hadiTrackingCode: "HADI-1405-TR601",
    hadiSyncTimestamp: "۱۴۰۵/۰۲/۱۴ - ۰۹:۳۰",
    status: "ابلاغ‌شده به واحد، پرسنل و سامانه هادی",
  },
];

export function calculateCultureNumericalScores(
  allAnswers: Record<string, Record<string, number>>,
  selectedSubordinateId: string,
  selectedCitizenId: string,
  selectedPeerId: string
): NumericalCultureMetrics {
  const benchmark = OFFICER_DEFAULT_BENCHMARKS[selectedSubordinateId] || OFFICER_DEFAULT_BENCHMARKS.p1;
  const currentOfficer =
    SUBORDINATE_PERSONNEL_LIST.find((p) => p.id === selectedSubordinateId) || SUBORDINATE_PERSONNEL_LIST[0];

  // ۱. نمره ارزیابی رئیس از کارمند
  const managerAns = allAnswers[`manager:${selectedSubordinateId}`] || {};
  const managerSummary = calculateTotalAssessmentSummary(managerAns);
  const managerEvaluationScore = managerSummary.totalAnswered > 0 ? managerSummary.overallScore : benchmark.manager;

  // ۲. نمره ارزیابی همکار از همکار
  const peerAns = allAnswers[`peer:${selectedPeerId}`] || {};
  const peerSummary = calculateTotalAssessmentSummary(peerAns);
  const peerEvaluationScore = peerSummary.totalAnswered > 0 ? peerSummary.overallScore : benchmark.peer;

  // ۳. نمره ارزیابی مراجعان و مردم
  const citizenAns = allAnswers[`citizen:${selectedCitizenId}`] || {};
  const citizenSummary = calculateCitizenTotalSummary(citizenAns);
  const citizenEvaluationScore = citizenSummary.totalAnswered > 0 ? citizenSummary.overallScore : benchmark.citizen;

  // ۴. نمره خوداظهاری کارمند
  const selfAns = allAnswers["employee_self:self"] || {};
  const selfSummary = calculateTotalAssessmentSummary(selfAns);
  const employeeSelfScore = selfSummary.totalAnswered > 0 ? selfSummary.overallScore : benchmark.self;

  // ۵. امتیاز نهایی کارمند:
  // ۴۰٪ ارزیابی رئیس + ۳۰٪ ارزیابی مراجعان + ۱۵٪ ارزیابی همکاران + ۱۵٪ خوداظهاری
  const individualCompositeScore = Math.round(
    managerEvaluationScore * 0.40 +
    citizenEvaluationScore * 0.30 +
    peerEvaluationScore * 0.15 +
    employeeSelfScore * 0.15
  );

  // ۶. شاخص تطابق فرهنگ واحد سازمانی:
  // ۳۵٪ ارزیابی مراجعان و مردم + ۳۵٪ ارزیابی رئیس از کارکنان + ۱۵٪ ارزیابی همکار به همکار + ۱۵٪ خوداظهاری پرسنل
  const unitCultureScore = Math.round(
    citizenEvaluationScore * 0.35 +
    managerEvaluationScore * 0.35 +
    peerEvaluationScore * 0.15 +
    employeeSelfScore * 0.15
  );

  // تحلیل شکاف ادراکی
  const selfVsCitizenGap = employeeSelfScore - citizenEvaluationScore;
  const selfVsManagerGap = employeeSelfScore - managerEvaluationScore;
  const peerVsManagerGap = peerEvaluationScore - managerEvaluationScore;

  let alignmentLevel: PerceptionGapAnalysis["alignmentLevel"] = "همسویی بالا و واقع‌بینانه";
  let alignmentColor = "text-emerald-700 bg-emerald-50 border-emerald-200";
  let riskRating: PerceptionGapAnalysis["riskRating"] = "کم‌خطر و باثبات";

  const maxGap = Math.max(Math.abs(selfVsCitizenGap), Math.abs(selfVsManagerGap));
  if (maxGap > 14) {
    alignmentLevel = "شکاف ادراکی محسوس";
    alignmentColor = "text-rose-700 bg-rose-50 border-rose-200";
    riskRating = "نیازمند مداخله فوری";
  } else if (maxGap > 7) {
    alignmentLevel = "همسویی متوسط";
    alignmentColor = "text-amber-700 bg-amber-50 border-amber-200";
    riskRating = "مراقبت مدیریتی";
  }

  const selfVsCitizenDesc =
    selfVsCitizenGap > 8
      ? `خوداظهاری کارمند ${selfVsCitizenGap}٪ از ارزیابی شهروندان بالاتر است (بیش‌برآورد فردی نسبت به تجربه مراجعان).`
      : selfVsCitizenGap < -5
      ? `قضاوت شهروندان از خوداظهاری کارمند بهتر است (تواضع کاری مطلوب).`
      : `انطباق و همگرایی کامل بین احساس درونی کارمند و نگاه مراجعان (اختلاف اندک ${Math.abs(selfVsCitizenGap)}٪).`;

  const selfVsManagerDesc =
    selfVsManagerGap > 7
      ? `کارمند نمره خود را ${selfVsManagerGap}٪ بالاتر از ارزیابی فرمانده/رئیس می‌داند (نیاز به جلسه شفاف‌سازی انتظارات).`
      : `دیدگاه فرمانده و خوداظهاری کارمند در یک تراز منسجم قرار دارند.`;

  const peerVsManagerDesc =
    Math.abs(peerVsManagerGap) <= 6
      ? `همکاران هم‌شیفت و سرپرست مافوق دیدگاه یکپارچه و هماهنگی نسبت به رفتار کارمند دارند.`
      : `تفاوت ${Math.abs(peerVsManagerGap)}٪ بین ارزیابی همکار و مدیر مشهود است.`;

  const maturityTier = getMaturityTier(individualCompositeScore);

  // استخراج نقاط قوت و کانون‌های نیازمند توانمندسازی شخص انتخاب‌شده
  const individualProfile = INDIVIDUAL_DIAGNOSTIC_PROFILES[selectedSubordinateId] || INDIVIDUAL_DIAGNOSTIC_PROFILES.p1;
  const topStrengths = individualProfile.strengths;
  const improvementAreas = individualProfile.empowermentNeeds;

  // استخراج نقاط قوت و کانون‌های نیازمند توانمندسازی واحد مربوطه
  const unitProfile =
    UNIT_DIAGNOSTIC_PROFILES[currentOfficer.unit] || UNIT_DIAGNOSTIC_PROFILES["کلانتری ۱۴ ابوریحان"];

  // ماتریس پرسنل یگان با محاسبه زنده از روی پاسخ‌های موجود در سیستم
  const personnelRoster: PersonnelRosterEntry[] = SUBORDINATE_PERSONNEL_LIST.map((p) => {
    const b = OFFICER_DEFAULT_BENCHMARKS[p.id] || OFFICER_DEFAULT_BENCHMARKS.p1;
    const mAns = allAnswers[`manager:${p.id}`] || {};
    const mSum = calculateTotalAssessmentSummary(mAns);
    const mScore = mSum.totalAnswered > 0 ? mSum.overallScore : b.manager;

    const cAns = allAnswers[`citizen:${p.citizenId}`] || {};
    const cSum = calculateCitizenTotalSummary(cAns);
    const cScore = cSum.totalAnswered > 0 ? cSum.overallScore : b.citizen;

    const pAns = allAnswers[`peer:${p.peerId}`] || {};
    const pSum = calculateTotalAssessmentSummary(pAns);
    const pScore = pSum.totalAnswered > 0 ? pSum.overallScore : b.peer;

    const sScore = p.id === selectedSubordinateId ? employeeSelfScore : b.self;
    const comp = Math.round(mScore * 0.4 + cScore * 0.3 + pScore * 0.15 + sScore * 0.15);
    const tier = getMaturityTier(comp);
    const prof = INDIVIDUAL_DIAGNOSTIC_PROFILES[p.id] || INDIVIDUAL_DIAGNOSTIC_PROFILES.p1;

    return {
      id: p.id,
      name: p.name,
      code: p.code,
      role: p.role,
      unit: p.unit,
      compositeScore: comp,
      managerScore: mScore,
      citizenScore: cScore,
      peerScore: pScore,
      selfScore: sScore,
      tierTitle: tier.title,
      alignmentText: comp >= 85 ? "همسویی بالا" : comp >= 75 ? "همسویی متوسط" : "نیازمند پایش",
      topStrengthTitle: prof.strengths[0]?.title || "سلامت اداری و پاکدستی",
      primaryEmpowermentNeed: prof.empowermentNeeds[0]?.title || "مدیریت زمان پاسخگویی",
      dimensionWeaknessId: prof.empowermentNeeds[0]?.dimensionId || "dim5",
    };
  });

  return {
    managerEvaluationScore,
    peerEvaluationScore,
    citizenEvaluationScore,
    employeeSelfScore,
    individualCompositeScore,
    unitCultureScore,
    individualFormula: "نمره انطباق فردی = (۴۰٪ ارزیابی رئیس) + (۳۰٪ مراجعان و مردم) + (۱۵٪ همکار به همکار) + (۱۵٪ خوداظهاری)",
    unitFormula: "شاخص تطابق فرهنگ واحد = (۳۵٪ مراجعان و مردم) + (۳۵٪ ارزیابی رئیس از کارکنان) + (۱۵٪ همکار به همکار) + (۱۵٪ خوداظهاری پرسنل)",
    maturityTier,
    perceptionGap: {
      selfVsCitizenGap,
      selfVsManagerGap,
      peerVsManagerGap,
      alignmentLevel,
      alignmentColor,
      selfVsCitizenDesc,
      selfVsManagerDesc,
      peerVsManagerDesc,
      riskRating,
    },
    topStrengths,
    improvementAreas,
    unitName: currentOfficer.unit,
    unitDiagnosedSummary: unitProfile.diagnosedSummary,
    unitStrengths: unitProfile.strengths,
    unitImprovementAreas: unitProfile.empowermentNeeds,
    personnelRoster: [...personnelRoster].sort((a, b) => {
      if (b.compositeScore !== a.compositeScore) return b.compositeScore - a.compositeScore;
      if (b.managerScore !== a.managerScore) return b.managerScore - a.managerScore;
      return b.citizenScore - a.citizenScore;
    }),
    recommendedTrainings: INITIAL_CULTURAL_TRAINING_PROGRAMS,
  };
}

export function exportCultureAssessmentReportToExcel(
  metrics: NumericalCultureMetrics,
  personnelName: string,
  personnelCode: string,
  unitName: string
) {
  import("xlsx").then((XLSX) => {
    const wb = XLSX.utils.book_new();

    // Sheet 1: خلاصه کارنامه انطباق فردی و یگانی
    const summaryData = [
      ["سامانه ارزیابی چندسطحی فرهنگ سازمانی فراجا (معیار)"],
      ["گزارش تفصیلی ارزیابی ارزش‌های رفتاری، صیانت و مردم‌محوری"],
      ["تاریخ صدور:", new Date().toLocaleDateString("fa-IR"), "یگان خدمت:", unitName],
      ["نام ارزیابی‌شونده:", personnelName, "کد پرسنلی:", personnelCode],
      [],
      ["شاخص‌های کلان", "امتیاز (از ۱۰۰)", "وزن در فرمول", "وضعیت و توصیف"],
      ["ارزیابی رئیس از کارمند", metrics.managerEvaluationScore, "۴۰٪", "دیدگاه سرپرست مستقیم"],
      ["ارزیابی مراجعان و مردم", metrics.citizenEvaluationScore, "۳۰٪", "رضایت‌سنجی از خدمت‌گیرندگان"],
      ["ارزیابی همکار از همکار", metrics.peerEvaluationScore, "۱۵٪", "بازخورد هم‌تیمی‌ها"],
      ["خوداظهاری کارمند", metrics.employeeSelfScore, "۱۵٪", "انطباق درونی و منشور اخلاقی"],
      ["امتیاز نهایی انطباق فردی", metrics.individualCompositeScore, "۱۰۰٪", metrics.maturityTier.title],
      ["شاخص تطابق فرهنگ کلانتری/واحد", metrics.unitCultureScore, "۱۰۰٪", "سنجش همسویی کل یگان"],
      [],
      ["تحلیل شکاف ادراکی"],
      ["فاصله خوداظهاری از نگاه شهروندان", `${metrics.perceptionGap.selfVsCitizenGap}٪`, metrics.perceptionGap.selfVsCitizenDesc],
      ["فاصله خوداظهاری از نگاه سرپرست", `${metrics.perceptionGap.selfVsManagerGap}٪`, metrics.perceptionGap.selfVsManagerDesc],
      ["سطح همسویی کلی", metrics.perceptionGap.alignmentLevel, metrics.perceptionGap.riskRating],
      [],
      ["وضعیت ثبت در سامانه جامع هادی فراجا", "متصل و همگام‌سازی برخط", "شناسه یکتای پروتکل:", `HADI-CULT-${personnelCode}`],
    ];
    const wsSummary = XLSX.utils.aoa_to_sheet(summaryData);
    XLSX.utils.book_append_sheet(wb, wsSummary, "کارنامه_فردی_و_واحد");

    // Sheet 2: ماتریس پرسنل یگان
    const rosterHeaders = [
      ["کد پرسنلی", "نام و رده", "نقش سازمانی", "واحد مربوطه", "ارزیابی رئیس", "ارزیابی مردم", "ارزیابی همکار", "خوداظهاری", "امتیاز نهایی", "نقطه قوت شاخص", "کانون نیازمند توانمندسازی", "وضعیت در سامانه هادی"]
    ];
    const rosterRows = metrics.personnelRoster.map((p) => [
      p.code,
      p.name,
      p.role,
      p.unit,
      p.managerScore,
      p.citizenScore,
      p.peerScore,
      p.selfScore,
      p.compositeScore,
      p.topStrengthTitle,
      p.primaryEmpowermentNeed,
      "ثبت در سوابق هادی",
    ]);
    const wsRoster = XLSX.utils.aoa_to_sheet([...rosterHeaders, ...rosterRows]);
    XLSX.utils.book_append_sheet(wb, wsRoster, "ماتریس_پرسنل_یگان");

    // Sheet 3: نقاط قوت، کانون‌های توانمندسازی و پیشنهاد آموزشی
    const actionsData = [
      [`الف) نقاط قوت رفتاری شخص (${personnelName})`],
      ["عنوان شاخص", "تراز", "محور سازمانی", "شواهد ارزیابی"],
      ...metrics.topStrengths.map((s) => [s.title, s.score, s.dimensionTitle, s.evidenceNote]),
      [],
      [`ب) کانون‌های نیازمند توانمندسازی شخص (${personnelName})`],
      ["عنوان شاخص", "تراز", "محور سازمانی", "عارضه رفتاری-فرهنگی شناسایی‌شده", "دوره آموزشی پیشنهادی"],
      ...metrics.improvementAreas.map((a) => [a.title, a.score, a.dimensionTitle, a.culturalBottleneck, a.suggestedCourseTitle]),
      [],
      [`ج) نقاط قوت فرهنگی واحد مربوطه (${unitName})`],
      ["عنوان شاخص واحد", "تراز واحد", "محور سازمانی", "شواهد"],
      ...metrics.unitStrengths.map((s) => [s.title, s.score, s.dimensionTitle, s.evidenceNote]),
      [],
      [`د) کانون‌های نیازمند توانمندسازی واحد مربوطه (${unitName})`],
      ["عنوان کانون واحد", "تراز واحد", "محور سازمانی", "عارضه رفتاری-فرهنگی واحد", "دوره یگانی پیشنهادی"],
      ...metrics.unitImprovementAreas.map((a) => [a.title, a.score, a.dimensionTitle, a.culturalBottleneck, a.suggestedCourseTitle]),
    ];
    const wsActions = XLSX.utils.aoa_to_sheet(actionsData);
    XLSX.utils.book_append_sheet(wb, wsActions, "توانمندسازی_و_آموزش");

    // Sheet 4: ابلاغ به سامانه جامع هادی فراجا و فرم‌های بینش گام ۱
    const hadiData = [
      ["صورت‌جلسه ابلاغ احکام آموزشی، عارضه‌های رفتاری و فرم‌های بینش (گام ۱) به سامانه جامع هادی فراجا"],
      ["تاریخ استعلام و تبادل وب‌سرویس:", new Date().toLocaleDateString("fa-IR"), "پروتکل امنیتی:", "HADI-REST-API-v2 (زنجیره مسئله-مخاطب-محتوا-سنجش)"],
      [],
      ["کد دوره", "شناسه فرم بینش (گام ۱)", "عنوان دوره آموزشی", "مسئله و عارضه رفتاری مبنا", "مدرس / رده", "وضعیت ابلاغ هادی", "شناسه رهگیری سامانه هادی", "واحدهای هدف", "تعداد مشمولین"],
      ...metrics.recommendedTrainings.map((t) => [
        t.courseCode,
        t.insightForm?.id || `INSIGHT-1405-${t.id.toUpperCase()}`,
        t.courseTitle,
        t.culturalIssueTitle,
        t.instructorName,
        t.status,
        t.hadiTrackingCode || `HADI-1405-TR${t.id.slice(-3)}`,
        t.targetUnits.join(" | "),
        t.targetPersonnel.length,
      ]),
    ];
    const wsHadi = XLSX.utils.aoa_to_sheet(hadiData);
    XLSX.utils.book_append_sheet(wb, wsHadi, "ابلاغ_سامانه_هادی");

    XLSX.writeFile(wb, `Faraja_Culture_Scorecard_${personnelCode}.xlsx`);
  });
}

