/**
 * Comprehensive Faraja Productivity & Operational Performance Analytics Data
 * داده‌ها و شاخص‌های تحلیلی جامع بهره‌وری عملیاتی و سازمانی فراجا
 */

export interface ProductivityKPI {
  id: string;
  title: string;
  category: "کلان" | "عملیاتی" | "منابع" | "انسانی" | "کیفی";
  currentValue: number;
  unit: string;
  targetValue: number;
  stationAverage: number;
  growthPercentage: number;
  trend: "up" | "down" | "stable";
  isPositiveGrowth: boolean;
  statusText: string;
  benchmarkNote: string;
}

export interface HistoricalProductivityPoint {
  period: string;
  periodCode: string;
  overallScore: number;
  operationalProductivity: number;
  laborProductivity: number;
  assetUtilization: number;
  responseTimeMinutes: number;
  theftDiscoveredCount: number;
  satisfactionRate: number;
  missionsCount: number;
  errorRatePercentage: number;
  bonusMultiplier: number;
  stationAverage: number;
  farajaTarget: number;
}

export interface RadarDimension {
  dimension: string;
  officerScore: number;
  stationAvg: number;
  farajaStandard: number;
  fullMark: number;
  description: string;
}

export interface HourlyProductivityData {
  hourRange: string;
  hourNumber: number;
  missionsDensity: number;
  avgResponseMinutes: number;
  effectivenessScore: number;
  shiftName: "شیفت روز (الف)" | "شیفت عصر (ب)" | "شیفت شب (ج)";
}

export interface MissionCategoryEfficiency {
  id: string;
  missionName: string;
  missionType: "فوریت‌های ۱۱۰" | "گشت پیشگیرانه" | "عملیات ویژه" | "امور قضایی" | "کنترل ترافیک";
  standardDurationMin: number;
  actualAvgDurationMin: number;
  efficiencyIndex: number; // 0-100%
  completedCount: number;
  successRate: number;
  variancePercentage: number;
  status: "بسیار مطلوب" | "مطلوب" | "نیازمند اصلاح فرآیند";
}

export interface PrecinctBenchmark {
  id: string;
  precinctName: string;
  division: string;
  productivityIndex: number;
  responseTimeMinutes: number;
  clearanceRate: number;
  officerSatisfaction: number;
  rankInDistrict: number;
  status: "سرآمد" | "پیشرو" | "استاندارد" | "نیازمند مداخله";
}

export interface OfficerProductivityRecord {
  id: string;
  personnelCode: string;
  fullName: string;
  rank: string;
  role: string;
  productivityScore: number;
  responseTimeAvg: number;
  missionsCompleted: number;
  clearanceCount: number;
  satisfactionRate: number;
  bonusMultiplier: number;
  rankInUnit: number;
  badge: "تکاور بهره‌وری" | "ممتاز" | "پیشرو" | "استاندارد";
}

export interface ProductivityActionPlan {
  id: string;
  title: string;
  term: "کوتاه‌مدت (۱ ماهه)" | "میان‌مدت (۳ ماهه)" | "بلندمدت (۶ ماهه)";
  owner: string;
  expectedGrowth: string;
  progressPercentage: number;
  status: "در حال اجرا" | "تکمیل شده" | "در انتظار ابلاغ";
  impactMetric: string;
}

// 1. KPI Cards
export const PRODUCTIVITY_KPIS: ProductivityKPI[] = [
  {
    id: "tfp",
    title: "شاخص بهره‌وری کل عوامل (TFP)",
    category: "کلان",
    currentValue: 91.4,
    unit: "٪",
    targetValue: 85.0,
    stationAverage: 81.8,
    growthPercentage: 8.2,
    trend: "up",
    isPositiveGrowth: true,
    statusText: "سطح A+ (سرآمد استانی)",
    benchmarkNote: "رتبه ۱ در بین ۱۴ کلانتری سرکلانتری سوم فاتب",
  },
  {
    id: "response_speed",
    title: "چابکی و سرعت حضور صحنه ۱۱۰",
    category: "عملیاتی",
    currentValue: 3.4,
    unit: "دقیقه",
    targetValue: 5.0,
    stationAverage: 5.8,
    growthPercentage: -41.3, // کاهش زمان پاسخگویی یعنی رشد مثبت چابکی
    trend: "down",
    isPositiveGrowth: true,
    statusText: "۱.۶ دقیقه زیر سقف مجاز ۵ دقیقه‌ای",
    benchmarkNote: "سریع‌ترین واکنش در گشت‌های موتوری منطقه ونک و گاندی",
  },
  {
    id: "labor_output",
    title: "سرانه مأموریت‌های موفق شیفت",
    category: "انسانی",
    currentValue: 8.7,
    unit: "فقره در شیفت",
    targetValue: 6.5,
    stationAverage: 6.1,
    growthPercentage: 24.3,
    trend: "up",
    isPositiveGrowth: true,
    statusText: "۲.۲ فقره بالاتر از حدنصاب",
    benchmarkNote: "حداکثر بازدهی در تعقیب و مهار سارقین در حال فرار",
  },
  {
    id: "fleet_utilization",
    title: "بهره‌وری و کارایی ناوگان موتوری",
    category: "منابع",
    currentValue: 93.8,
    unit: "٪",
    targetValue: 88.0,
    stationAverage: 82.5,
    growthPercentage: 11.4,
    trend: "up",
    isPositiveGrowth: true,
    statusText: "کاهش استهلاک و مصرف سوخت",
    benchmarkNote: "اجرای منظم چک‌لیست نگهداری روزانه پیش از آغاز گشت",
  },
  {
    id: "time_field_ratio",
    title: "نسبت حضور میدانی به کار دفتری",
    category: "عملیاتی",
    currentValue: 78.5,
    unit: "٪ میدانی",
    targetValue: 70.0,
    stationAverage: 62.0,
    growthPercentage: 16.5,
    trend: "up",
    isPositiveGrowth: true,
    statusText: "کاهش بوروکراسی اداری",
    benchmarkNote: "به‌کارگیری تبلت مأمور برای ثبت آنی کروکی و صورت‌جلسه",
  },
  {
    id: "citizen_trust_197",
    title: "شاخص رضایتمندی مردمی (سامانه ۱۹۷)",
    category: "کیفی",
    currentValue: 97.2,
    unit: "٪",
    targetValue: 90.0,
    stationAverage: 86.4,
    growthPercentage: 7.8,
    trend: "up",
    isPositiveGrowth: true,
    statusText: "رتبه ممتاز بازرسی کل",
    benchmarkNote: "ثبت ۳ فقره پیام تقدیر رسمی و صفر بودن شکایات صیانتی",
  },
];

// 2. 5-Quarter Historical Trend Data
export const HISTORICAL_PERIODS: HistoricalProductivityPoint[] = [
  {
    period: "تابستان ۱۴۰۴",
    periodCode: "1404-Q2",
    overallScore: 78.5,
    operationalProductivity: 76.0,
    laborProductivity: 74.5,
    assetUtilization: 80.0,
    responseTimeMinutes: 6.8,
    theftDiscoveredCount: 8,
    satisfactionRate: 84,
    missionsCount: 162,
    errorRatePercentage: 5.8,
    bonusMultiplier: 1.05,
    stationAverage: 76.0,
    farajaTarget: 80.0,
  },
  {
    period: "پاییز ۱۴۰۴",
    periodCode: "1404-Q3",
    overallScore: 82.0,
    operationalProductivity: 80.5,
    laborProductivity: 79.0,
    assetUtilization: 83.2,
    responseTimeMinutes: 5.9,
    theftDiscoveredCount: 12,
    satisfactionRate: 87,
    missionsCount: 184,
    errorRatePercentage: 4.1,
    bonusMultiplier: 1.10,
    stationAverage: 77.2,
    farajaTarget: 80.0,
  },
  {
    period: "زمستان ۱۴۰۴",
    periodCode: "1404-Q4",
    overallScore: 86.8,
    operationalProductivity: 85.2,
    laborProductivity: 84.0,
    assetUtilization: 87.5,
    responseTimeMinutes: 4.8,
    theftDiscoveredCount: 16,
    satisfactionRate: 90,
    missionsCount: 205,
    errorRatePercentage: 3.2,
    bonusMultiplier: 1.15,
    stationAverage: 79.1,
    farajaTarget: 82.0,
  },
  {
    period: "بهار ۱۴۰۵",
    periodCode: "1405-Q1",
    overallScore: 90.2,
    operationalProductivity: 89.6,
    laborProductivity: 88.5,
    assetUtilization: 90.4,
    responseTimeMinutes: 4.1,
    theftDiscoveredCount: 20,
    satisfactionRate: 94,
    missionsCount: 228,
    errorRatePercentage: 2.1,
    bonusMultiplier: 1.20,
    stationAverage: 80.5,
    farajaTarget: 82.0,
  },
  {
    period: "تابستان ۱۴۰۵ (فصل جاری)",
    periodCode: "1405-Q2",
    overallScore: 94.2,
    operationalProductivity: 94.5,
    laborProductivity: 92.8,
    assetUtilization: 93.8,
    responseTimeMinutes: 3.4,
    theftDiscoveredCount: 26,
    satisfactionRate: 97,
    missionsCount: 254,
    errorRatePercentage: 1.2,
    bonusMultiplier: 1.24,
    stationAverage: 81.8,
    farajaTarget: 85.0,
  },
];

// 3. 6-Dimension Radar Data
export const PRODUCTIVITY_RADAR_DIMENSIONS: RadarDimension[] = [
  {
    dimension: "چابکی و واکنش سریع ۱۱۰",
    officerScore: 96,
    stationAvg: 80,
    farajaStandard: 85,
    fullMark: 100,
    description: "میانگین زمان رسیدن سر صحنه کمتر از ۳.۵ دقیقه",
  },
  {
    dimension: "کشف علمی و مهار مجرمین",
    officerScore: 94,
    stationAvg: 78,
    farajaStandard: 80,
    fullMark: 100,
    description: "دستگیری سارقین سر صحنه و مستندسازی دقیق ادله",
  },
  {
    dimension: "بهره‌وری و پایش تجهیزات",
    officerScore: 92,
    stationAvg: 82,
    farajaStandard: 85,
    fullMark: 100,
    description: "نگهداری حرفه‌ای موتورسیکلت سازمانی، سلاح و بی‌سیم",
  },
  {
    dimension: "بهینگی زمان و حضور میدانی",
    officerScore: 95,
    stationAvg: 75,
    farajaStandard: 80,
    fullMark: 100,
    description: "حداکثر زمان صرف‌شده در معابر پرخطر نسبت به امور اداری",
  },
  {
    dimension: "تکریم مراجعین و اخلاق حرفه‌ای",
    officerScore: 97,
    stationAvg: 84,
    farajaStandard: 88,
    fullMark: 100,
    description: "رضایتمندی حداکثری شهروندان و نظرسنجی سامانه ۱۹۷",
  },
  {
    dimension: "صحت اسناد و تنظیم اوراق قضایی",
    officerScore: 91,
    stationAvg: 79,
    farajaStandard: 82,
    fullMark: 100,
    description: "کاهش نقص پرونده‌ها در دادسرا به کمتر از ۱.۵ درصد",
  },
];

// 4. 24-Hour Hourly Productivity Curve
export const HOURLY_PRODUCTIVITY_DATA: HourlyProductivityData[] = [
  { hourRange: "۰۰ الی ۰۲", hourNumber: 0, missionsDensity: 18, avgResponseMinutes: 3.2, effectivenessScore: 95, shiftName: "شیفت شب (ج)" },
  { hourRange: "۰۲ الی ۰۴", hourNumber: 2, missionsDensity: 12, avgResponseMinutes: 3.0, effectivenessScore: 94, shiftName: "شیفت شب (ج)" },
  { hourRange: "۰۴ الی ۰۶", hourNumber: 4, missionsDensity: 8, avgResponseMinutes: 3.1, effectivenessScore: 92, shiftName: "شیفت شب (ج)" },
  { hourRange: "۰۶ الی ۰۸", hourNumber: 6, missionsDensity: 14, avgResponseMinutes: 3.8, effectivenessScore: 89, shiftName: "شیفت روز (الف)" },
  { hourRange: "۰۸ الی ۱۰", hourNumber: 8, missionsDensity: 22, avgResponseMinutes: 4.2, effectivenessScore: 88, shiftName: "شیفت روز (الف)" },
  { hourRange: "۱۰ الی ۱۲", hourNumber: 10, missionsDensity: 28, avgResponseMinutes: 4.5, effectivenessScore: 87, shiftName: "شیفت روز (الف)" },
  { hourRange: "۱۲ الی ۱۴", hourNumber: 12, missionsDensity: 24, avgResponseMinutes: 4.0, effectivenessScore: 90, shiftName: "شیفت روز (الف)" },
  { hourRange: "۱۴ الی ۱۶", hourNumber: 14, missionsDensity: 19, avgResponseMinutes: 3.9, effectivenessScore: 91, shiftName: "شیفت عصر (ب)" },
  { hourRange: "۱۶ الی ۱۸", hourNumber: 16, missionsDensity: 31, avgResponseMinutes: 4.4, effectivenessScore: 89, shiftName: "شیفت عصر (ب)" },
  { hourRange: "۱۸ الی ۲۰", hourNumber: 18, missionsDensity: 42, avgResponseMinutes: 3.7, effectivenessScore: 96, shiftName: "شیفت عصر (ب)" },
  { hourRange: "۲۰ الی ۲۲", hourNumber: 20, missionsDensity: 48, avgResponseMinutes: 3.4, effectivenessScore: 98, shiftName: "شیفت عصر (ب)" },
  { hourRange: "۲۲ الی ۲۴", hourNumber: 22, missionsDensity: 35, avgResponseMinutes: 3.3, effectivenessScore: 96, shiftName: "شیفت شب (ج)" },
];

// 5. Mission Category Efficiency Matrix
export const MISSION_EFFICIENCY_MATRIX: MissionCategoryEfficiency[] = [
  {
    id: "m1",
    missionName: "فوریت‌های تصادفات جرحی و خسارتی ۱۱۰",
    missionType: "فوریت‌های ۱۱۰",
    standardDurationMin: 25,
    actualAvgDurationMin: 18,
    efficiencyIndex: 96.5,
    completedCount: 68,
    successRate: 98.5,
    variancePercentage: -28.0,
    status: "بسیار مطلوب",
  },
  {
    id: "m2",
    missionName: "مهار سارقین به عنف و کیف‌قاپان در معابر",
    missionType: "عملیات ویژه",
    standardDurationMin: 35,
    actualAvgDurationMin: 24,
    efficiencyIndex: 94.0,
    completedCount: 26,
    successRate: 92.3,
    variancePercentage: -31.4,
    status: "بسیار مطلوب",
  },
  {
    id: "m3",
    missionName: "گشت‌زنی پیشگیرانه در نقاط کور و بانک‌ها",
    missionType: "گشت پیشگیرانه",
    standardDurationMin: 120,
    actualAvgDurationMin: 120,
    efficiencyIndex: 95.0,
    completedCount: 92,
    successRate: 96.0,
    variancePercentage: 0.0,
    status: "بسیار مطلوب",
  },
  {
    id: "m4",
    missionName: "رسیدگی به نزاع‌های دسته‌جمعی و سدمعبر",
    missionType: "فوریت‌های ۱۱۰",
    standardDurationMin: 30,
    actualAvgDurationMin: 22,
    efficiencyIndex: 91.2,
    completedCount: 44,
    successRate: 95.5,
    variancePercentage: -26.7,
    status: "بسیار مطلوب",
  },
  {
    id: "m5",
    missionName: "تنظیم اوراق جلب و ابلاغ قضایی در محل",
    missionType: "امور قضایی",
    standardDurationMin: 45,
    actualAvgDurationMin: 38,
    efficiencyIndex: 88.5,
    completedCount: 35,
    successRate: 91.4,
    variancePercentage: -15.5,
    status: "مطلوب",
  },
  {
    id: "m6",
    missionName: "بدرقه و تحویل متهمان به مراجع قضایی",
    missionType: "امور قضایی",
    standardDurationMin: 60,
    actualAvgDurationMin: 54,
    efficiencyIndex: 86.0,
    completedCount: 19,
    successRate: 100.0,
    variancePercentage: -10.0,
    status: "مطلوب",
  },
];

// 6. Benchmarking Precincts (مقایسه سرکلانتری سوم فاتب)
export const PRECINCT_BENCHMARKS: PrecinctBenchmark[] = [
  {
    id: "p103",
    precinctName: "کلانتری ۱۰۳ گاندی (یگان حاضر)",
    division: "سرکلانتری سوم فاتب",
    productivityIndex: 91.4,
    responseTimeMinutes: 3.4,
    clearanceRate: 88.5,
    officerSatisfaction: 94.2,
    rankInDistrict: 1,
    status: "سرآمد",
  },
  {
    id: "p102",
    precinctName: "کلانتری ۱۰۲ پاسداران",
    division: "سرکلانتری سوم فاتب",
    productivityIndex: 88.0,
    responseTimeMinutes: 4.2,
    clearanceRate: 84.0,
    officerSatisfaction: 89.5,
    rankInDistrict: 2,
    status: "پیشرو",
  },
  {
    id: "p101",
    precinctName: "کلانتری ۱۰۱ تجریش",
    division: "سرکلانتری سوم فاتب",
    productivityIndex: 86.2,
    responseTimeMinutes: 4.8,
    clearanceRate: 81.5,
    officerSatisfaction: 87.0,
    rankInDistrict: 3,
    status: "پیشرو",
  },
  {
    id: "p104",
    precinctName: "کلانتری ۱۰۴ عباس‌آباد",
    division: "سرکلانتری سوم فاتب",
    productivityIndex: 84.5,
    responseTimeMinutes: 5.1,
    clearanceRate: 79.0,
    officerSatisfaction: 85.2,
    rankInDistrict: 4,
    status: "استاندارد",
  },
  {
    id: "p106",
    precinctName: "کلانتری ۱۰۶ نامجو",
    division: "سرکلانتری سوم فاتب",
    productivityIndex: 82.1,
    responseTimeMinutes: 5.6,
    clearanceRate: 77.2,
    officerSatisfaction: 82.4,
    rankInDistrict: 5,
    status: "استاندارد",
  },
];

// 7. Officers of the Unit
export const UNIT_OFFICERS_ROSTER: OfficerProductivityRecord[] = [
  {
    id: "off1",
    personnelCode: "۹۸۱۲۰۴۲۱",
    fullName: "ستوان‌دوم محمدرضا یزدان‌پناه",
    rank: "ستوان‌دوم",
    role: "سرگشت واکنش سریع موتوری شیفت الف",
    productivityScore: 94.2,
    responseTimeAvg: 3.4,
    missionsCompleted: 254,
    clearanceCount: 26,
    satisfactionRate: 97.2,
    bonusMultiplier: 1.24,
    rankInUnit: 1,
    badge: "تکاور بهره‌وری",
  },
  {
    id: "off2",
    personnelCode: "۹۷۳۰۱۵۶۴",
    fullName: "استواریکم محمد رضایی",
    rank: "استواریکم",
    role: "مأمور تعقیب و مراقبت محسوس",
    productivityScore: 89.6,
    responseTimeAvg: 4.1,
    missionsCompleted: 220,
    clearanceCount: 19,
    satisfactionRate: 93.0,
    bonusMultiplier: 1.18,
    rankInUnit: 2,
    badge: "ممتاز",
  },
  {
    id: "off3",
    personnelCode: "۹۴۱۱۲۸۹۰",
    fullName: "سروان علی محمدی",
    rank: "سروان",
    role: "رئیس تیم تجسس و فوریت‌های انتظامی",
    productivityScore: 88.2,
    responseTimeAvg: 4.5,
    missionsCompleted: 205,
    clearanceCount: 22,
    satisfactionRate: 91.5,
    bonusMultiplier: 1.15,
    rankInUnit: 3,
    badge: "پیشرو",
  },
  {
    id: "off4",
    personnelCode: "۹۹۲۳۴۱۱۵",
    fullName: "ستوان‌سوم سجاد کاظمی",
    rank: "ستوان‌سوم",
    role: "راکب گشت عملیاتی ضربت",
    productivityScore: 85.8,
    responseTimeAvg: 4.8,
    missionsCompleted: 192,
    clearanceCount: 14,
    satisfactionRate: 89.0,
    bonusMultiplier: 1.12,
    rankInUnit: 4,
    badge: "استاندارد",
  },
  {
    id: "off5",
    personnelCode: "۹۸۵۵۰۴۱۲",
    fullName: "استواردوم مهدی عباسی",
    rank: "استواردوم",
    role: "مأمور ثبت مدارک و استعلام پلاک سرقتی",
    productivityScore: 83.4,
    responseTimeAvg: 5.2,
    missionsCompleted: 178,
    clearanceCount: 11,
    satisfactionRate: 87.5,
    bonusMultiplier: 1.08,
    rankInUnit: 5,
    badge: "استاندارد",
  },
];

// 8. Productivity Action Plans
export const PRODUCTIVITY_ACTION_PLANS: ProductivityActionPlan[] = [
  {
    id: "act1",
    title: "تجهیز ۱۰۰٪ گشت‌های موتوری به پایانه هوشمند دیسپچ و کروکی آنلاین",
    term: "کوتاه‌مدت (۱ ماهه)",
    owner: "معاونت فناوری اطلاعات و ارتباطات فاتب (فاوا)",
    expectedGrowth: "+۴.۵٪ در سرعت مستندسازی",
    progressPercentage: 85,
    status: "در حال اجرا",
    impactMetric: "کاهش زمان تنظیم صورت‌جلسه از ۲۵ به ۱۲ دقیقه",
  },
  {
    id: "act2",
    title: "کارگاه پیشرفته راکبی تاکتیکی و تیراندازی از روی موتور در شب",
    term: "کوتاه‌مدت (۱ ماهه)",
    owner: "مرکز آموزش و تربیت بدنی کلانتری ۱۰۳",
    expectedGrowth: "+۱۲٪ در مهارت مهار سارقین",
    progressPercentage: 100,
    status: "تکمیل شده",
    impactMetric: "بهبود شاخص مهار سرقت سر صحنه",
  },
  {
    id: "act3",
    title: "بازمهندسی مسیرهای گشت با هوش مکانی (GIS) و تحلیل نقاط جرم‌خیز",
    term: "میان‌مدت (۳ ماهه)",
    owner: "دایره پیشگیری و اطلاعات کلانتری",
    expectedGrowth: "+۱۸٪ در پوشش نقاط کور",
    progressPercentage: 65,
    status: "در حال اجرا",
    impactMetric: "کاهش زمان اعزام به کدهای بحرانی میرداماد و ونک",
  },
  {
    id: "act4",
    title: "طرح نگهداری پیشگیرانه متمرکز (PM) ناوگان موتورسیکلت‌های سنگین",
    term: "بلندمدت (۶ ماهه)",
    owner: "معاونت آماد و پشتیبانی یگان",
    expectedGrowth: "+۸٪ در آماده‌به‌کاری ناوگان",
    progressPercentage: 40,
    status: "در حال اجرا",
    impactMetric: "کاهش زمین‌گیری موتورسیکلت‌ها به صفر در طول شیفت",
  },
];

// 9. Simulator Calculation Logic
export interface SimulatorInputs {
  smartDispatchUsage: number; // 0 to 100%
  trainingHoursPerMonth: number; // 0 to 40 hours
  fleetMaintenanceQuality: number; // 0 to 100%
  paperworkReduction: number; // 0 to 100%
}

export interface SimulatorOutputs {
  predictedProductivityScore: number;
  scoreDifference: number;
  predictedResponseTimeMin: number;
  timeImprovementSec: number;
  hoursSavedPerOfficerMonthly: number;
  estimatedCostSavingMillionTomans: number;
  readinessRating: "عالی و الگو" | "بسیار خوب" | "مطلوب" | "متوسط";
}

export function calculateProductivitySimulation(
  inputs: SimulatorInputs,
  baselineScore: number = 94.2,
  baselineResponseMin: number = 3.4
): SimulatorOutputs {
  // Impact weights
  const dispatchEffect = (inputs.smartDispatchUsage - 60) * 0.04;
  const trainingEffect = (inputs.trainingHoursPerMonth - 12) * 0.15;
  const fleetEffect = (inputs.fleetMaintenanceQuality - 75) * 0.05;
  const paperworkEffect = (inputs.paperworkReduction - 50) * 0.035;

  const totalDelta = dispatchEffect + trainingEffect + fleetEffect + paperworkEffect;
  const predictedScore = Math.min(99.5, Math.max(70.0, Number((baselineScore + totalDelta).toFixed(1))));
  const scoreDiff = Number((predictedScore - baselineScore).toFixed(1));

  // Response time model (seconds improved)
  const timeDeltaMin = (totalDelta * 0.08);
  const predictedResponse = Math.max(2.1, Number((baselineResponseMin - timeDeltaMin).toFixed(2)));
  const timeSavedSec = Math.round(Math.max(0, (baselineResponseMin - predictedResponse) * 60));

  // Hours saved monthly through paperwork reduction and fast dispatch
  const hoursSaved = Math.round(
    (inputs.paperworkReduction * 0.28) + (inputs.smartDispatchUsage * 0.15)
  );

  // Economic efficiency savings
  const costSaving = Math.round(hoursSaved * 0.45 + (inputs.fleetMaintenanceQuality * 0.12));

  let rating: "عالی و الگو" | "بسیار خوب" | "مطلوب" | "متوسط" = "مطلوب";
  if (predictedScore >= 95) rating = "عالی و الگو";
  else if (predictedScore >= 90) rating = "بسیار خوب";
  else if (predictedScore >= 80) rating = "مطلوب";
  else rating = "متوسط";

  return {
    predictedProductivityScore: predictedScore,
    scoreDifference: scoreDiff,
    predictedResponseTimeMin: predictedResponse,
    timeImprovementSec: timeSavedSec,
    hoursSavedPerOfficerMonthly: hoursSaved,
    estimatedCostSavingMillionTomans: costSaving,
    readinessRating: rating,
  };
}
