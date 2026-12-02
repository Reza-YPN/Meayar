import React, { useState, useEffect, useMemo, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Target,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Users,
  Activity,
  Search,
  X,
  ChevronRight,
  FileText,
  ArrowDownRight,
  ArrowUpRight,
  Award,
  ArrowLeft,
  TrendingUp,
  ShieldAlert,
  Clock,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useRole } from "../context/RoleContext";
import { ProductivityGrowthDashboard } from "../components/ProductivityGrowthDashboard";
import { PerformancePrintPreviewModal, PrintPreviewButton } from "../components/performance/PerformancePrintPreviewModal";

interface MetricRow {
  id: number;
  title: string;
  priority: string;
  unit: string;
  weight: string;
  result: string;
  lastSeason: string;
  lastSeasonTrend: "up" | "down" | "neutral";
  target: string;
  orgAvg: string;
  effect: "افزایشی" | "کاهشی";
  effectTrend: "up" | "down";
  score: string;
  criterion: "نتیجه‌ای" | "عملکردی" | "رفتاری";
  selfAssessed?: boolean;
  selfAssessmentNote?: string;
  hasObjection?: boolean;
}

const INITIAL_METRICS: MetricRow[] = [
  {
    id: 1,
    title: "حضور و استقرار به موقع در گشت‌های ابلاغی ۱۱۰",
    priority: "۱",
    unit: "ساعت",
    weight: "٪۱۵",
    result: "۹۲۰",
    lastSeason: "+۱۵٪",
    lastSeasonTrend: "up",
    target: "۱۰۰۰",
    orgAvg: "۸۵۰",
    effect: "افزایشی",
    effectTrend: "up",
    score: "۹۲",
    criterion: "نتیجه‌ای",
    selfAssessed: true,
    selfAssessmentNote: "پوشش کامل شیفت‌های شبانه در محور گاندی و بلوار میرداماد."
  },
  {
    id: 2,
    title: "میانگین مدت زمان رسیدن سر صحنه از زمان اعلام ۱۱۰",
    priority: "۱",
    unit: "دقیقه",
    weight: "٪۲۰",
    result: "۳.۸",
    lastSeason: "-۲۵٪",
    lastSeasonTrend: "up",
    target: "۵.۰",
    orgAvg: "۶.۲",
    effect: "کاهشی",
    effectTrend: "down",
    score: "۹۶",
    criterion: "عملکردی",
    selfAssessed: false
  },
  {
    id: 3,
    title: "تعداد ماموریت‌های ضربتی و دستگیری سارقین سر صحنه",
    priority: "۲",
    unit: "فقره",
    weight: "٪۱۵",
    result: "۱۸",
    lastSeason: "+۲۰٪",
    lastSeasonTrend: "up",
    target: "۱۵",
    orgAvg: "۱۲",
    effect: "افزایشی",
    effectTrend: "up",
    score: "۱۰۰",
    criterion: "نتیجه‌ای",
    selfAssessed: false
  },
  {
    id: 4,
    title: "صحت گزارش‌های اولیه و مستندسازی صحنه جرم",
    priority: "۲",
    unit: "درصد",
    weight: "٪۱۰",
    result: "۸۸٪",
    lastSeason: "+۵٪",
    lastSeasonTrend: "up",
    target: "۹۰٪",
    orgAvg: "۸۲٪",
    effect: "افزایشی",
    effectTrend: "up",
    score: "۸۸",
    criterion: "عملکردی",
    selfAssessed: false
  },
  {
    id: 5,
    title: "میزان رضایت شهروندان و شاکیان از رفتار مامور گشت",
    priority: "۲",
    unit: "درصد",
    weight: "٪۱۵",
    result: "۹۴٪",
    lastSeason: "+۸٪",
    lastSeasonTrend: "up",
    target: "۸۵٪",
    orgAvg: "۸۰٪",
    effect: "افزایشی",
    effectTrend: "up",
    score: "۹۵",
    criterion: "رفتاری",
    selfAssessed: false
  },
  {
    id: 6,
    title: "انضباط ظاهری، نگهداری تجهیزات و سلاح و سلامت موتور",
    priority: "۳",
    unit: "نمره",
    weight: "٪۱۰",
    result: "۹۲",
    lastSeason: "۰٪",
    lastSeasonTrend: "neutral",
    target: "۹۰",
    orgAvg: "۸۴",
    effect: "افزایشی",
    effectTrend: "up",
    score: "۹۲",
    criterion: "رفتاری",
    selfAssessed: false
  },
  {
    id: 7,
    title: "انتقال فوری گزارش‌های امنیتی مشکوک به دایره تجسس",
    priority: "۳",
    unit: "تعداد",
    weight: "٪۱۵",
    result: "۱۱",
    lastSeason: "-۱۰٪",
    lastSeasonTrend: "down",
    target: "۱۴",
    orgAvg: "۱۰",
    effect: "افزایشی",
    effectTrend: "up",
    score: "۷۸",
    criterion: "نتیجه‌ای",
    selfAssessed: false
  }
];

interface QuarterlyHistory {
  season: string;
  score: number;
  status: string;
  resultScore: number;
  performanceScore: number;
  behaviorScore: number;
  multiplier: number;
  commissionStatus: string;
  hasBonus: boolean;
}

const HISTORICAL_QUARTERS: QuarterlyHistory[] = [
  {
    season: "بهار ۱۴۰۵",
    score: 70,
    status: "عملکرد خوب",
    resultScore: 72,
    performanceScore: 68,
    behaviorScore: 70,
    multiplier: 1.10,
    commissionStatus: "تایید بدون اعتراض",
    hasBonus: true
  },
  {
    season: "تابستان ۱۴۰۵",
    score: 58,
    status: "عملکرد متوسط",
    resultScore: 55,
    performanceScore: 60,
    behaviorScore: 59,
    multiplier: 1.00,
    commissionStatus: "بررسی در کمیسیون بدوی",
    hasBonus: false
  },
  {
    season: "پاییز ۱۴۰۵",
    score: 70,
    status: "عملکرد خوب",
    resultScore: 71,
    performanceScore: 69,
    behaviorScore: 70,
    multiplier: 1.15,
    commissionStatus: "تایید نهایی کمیسیون",
    hasBonus: true
  },
  {
    season: "زمستان ۱۴۰۵ (فصل جاری)",
    score: 78,
    status: "عملکرد خیلی خوب (ممتاز)",
    resultScore: 80,
    performanceScore: 76,
    behaviorScore: 82,
    multiplier: 1.24,
    commissionStatus: "تایید عالی و اعمال ارشدیت تشویقی",
    hasBonus: true
  }
];

interface ObjectionItem {
  id: string;
  metricTitle: string;
  reason: string;
  details: string;
  date: string;
  status: "در حال بررسی کمیسیون" | "تایید شده و اصلاح نمره" | "رد شده با ذکر مستندات";
  resolutionNote?: string;
}

const INITIAL_OBJECTIONS: ObjectionItem[] = [
  {
    id: "OBJ-103-882",
    metricTitle: "انتقال فوری گزارش‌های امنیتی مشکوک به دایره تجسس",
    reason: "اختلال در لینک بی‌سیم شبکه حوزه تجسس در دهه اول بهمن‌ماه",
    details: "سه مورد گزارش کتباً به افسر نگهبان تحویل شد اما به دلیل خرابی خط ثبت سامانه‌ای با تاخیر مواجه گردید.",
    date: "۱۴۰۵/۱۱/۱۵",
    status: "در حال بررسی کمیسیون"
  },
  {
    id: "OBJ-103-754",
    metricTitle: "صحت گزارش‌های اولیه و مستندسازی صحنه جرم",
    reason: "ازدحام شدید مراجعین در حادثه چهارراه جهان‌کودک",
    details: "بررسی دوربین‌های شهری صحت کروکی و گزارش اولیه را به طور کامل تایید نمود.",
    date: "۱۴۰۵/۰۹/۲۰",
    status: "تایید شده و اصلاح نمره",
    resolutionNote: "با استعلام از مرکز پیام، نمره شاخص از ۸۲ به ۸۸ ارتقا یافت."
  }
];

export type PerformanceTabType = "scorecard" | "productivity_growth" | "objections" | "history";

export function EmployeeView() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get("tab") as PerformanceTabType | null;

  const resolveTab = (t: string | null): PerformanceTabType => {
    if (t === "productivity_growth" || t === "objections" || t === "history") {
      return t;
    }
    return "scorecard";
  };

  const [activeTab, setActiveTab] = useState<PerformanceTabType>(() => resolveTab(rawTab));

  useEffect(() => {
    const t = searchParams.get("tab");
    if (t) {
      setActiveTab(resolveTab(t));
    }
  }, [searchParams]);

  const handleTabSwitch = (t: PerformanceTabType) => {
    setActiveTab(t);
    setSearchParams({ tab: t });
  };

  const [activeQuarter, setActiveQuarter] = useState<"winter" | "autumn" | "summer" | "spring">("winter");
  const [metricsList, setMetricsList] = useState<MetricRow[]>(INITIAL_METRICS);
  const [criterionFilter, setCriterionFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedMetricId, setExpandedMetricId] = useState<number | null>(1);
  const [expandedQuarterIdx, setExpandedQuarterIdx] = useState<number | null>(3);

  // Objections State
  const [objections, setObjections] = useState<ObjectionItem[]>(INITIAL_OBJECTIONS);
  const [expandedObjectionId, setExpandedObjectionId] = useState<string | null>(INITIAL_OBJECTIONS[0].id);
  const [isObjectionModalOpen, setIsObjectionModalOpen] = useState<boolean>(false);
  const [selectedMetricForObjection, setSelectedMetricForObjection] = useState<string>(INITIAL_METRICS[0].title);
  const [objectionReasonCategory, setObjectionReasonCategory] = useState<string>("خرابی تجهیزات یا قطعی ارتباط بی‌سیم");
  const [objectionText, setObjectionText] = useState<string>("");

  // Self-Assessment Modal State
  const [selfAssessmentMetric, setSelfAssessmentMetric] = useState<MetricRow | null>(null);
  const [selfAssessmentText, setSelfAssessmentText] = useState<string>("");

  // Print Preview State
  const printableRef = useRef<HTMLDivElement>(null);
  const [isPrintPreviewOpen, setIsPrintPreviewOpen] = useState<boolean>(false);

  // Toast Feedback State
  const [toastMessage, setToastMessage] = useState<{ text: string; type: "success" | "info" } | null>(null);

  const showToast = (text: string, type: "success" | "info" = "success") => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const filteredMetrics = useMemo(() => {
    return metricsList.filter(m => {
      const matchSearch = m.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCriterion = criterionFilter === "all" || m.criterion === criterionFilter;
      return matchSearch && matchCriterion;
    });
  }, [metricsList, searchQuery, criterionFilter]);

  const quarterStats = {
    winter: { score: 78, status: "عملکرد خیلی خوب (ممتاز)", color: "text-emerald-700", multiplier: "۱.۲۴", rank: "۳ از ۴۶", bonusAmount: "۱۴,۸۸۰,۰۰۰ تومان" },
    autumn: { score: 70, status: "عملکرد خوب", color: "text-emerald-700", multiplier: "۱.۱۵", rank: "۵ از ۴۶", bonusAmount: "۱۰,۵۰۰,۰۰۰ تومان" },
    summer: { score: 58, status: "عملکرد متوسط", color: "text-amber-700", multiplier: "۱.۰۰", rank: "۱۲ از ۴۶", bonusAmount: "بدون پاداش" },
    spring: { score: 70, status: "عملکرد خوب", color: "text-emerald-700", multiplier: "۱.۱۰", rank: "۶ از ۴۶", bonusAmount: "۸,۲۰۰,۰۰۰ تومان" }
  };
  const activeStats = quarterStats[activeQuarter];

  const componentScores = [
    { name: "عملکرد ماموریتی و صفی", score: 85, weight: "۳۵٪", target: 80 },
    { name: "انضباط رفتاری و حضور", score: 92, weight: "۲۵٪", target: 85 },
    { name: "نتایج عملیاتی و کشف", score: 88, weight: "۲۵٪", target: 80 },
    { name: "سرعت عمل واکنش ۱۱۰", score: 96, weight: "۱۵٪", target: 85 }
  ];

  const handleSaveSelfAssessment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selfAssessmentMetric) return;

    setMetricsList(prev => prev.map(m => {
      if (m.id === selfAssessmentMetric.id) {
        return {
          ...m,
          selfAssessed: true,
          selfAssessmentNote: selfAssessmentText || "توضیحات و مستندات خوداظهاری ثبت شد."
        };
      }
      return m;
    }));

    showToast(`خوداظهاری برای شاخص «${selfAssessmentMetric.title}» ثبت شد.`);
    setSelfAssessmentMetric(null);
    setSelfAssessmentText("");
  };

  const handleSaveObjection = (e: React.FormEvent) => {
    e.preventDefault();
    const newObjection: ObjectionItem = {
      id: `OBJ-103-${Math.floor(100 + Math.random() * 900)}`,
      metricTitle: selectedMetricForObjection,
      reason: objectionReasonCategory,
      details: objectionText || "تقاضای بازنگری در سوابق مرکز پیام و کمیسیون ارزیابی.",
      date: "۱۴۰۵/۱۱/۲۸",
      status: "در حال بررسی کمیسیون"
    };

    setObjections(prev => [newObjection, ...prev]);
    setExpandedObjectionId(newObjection.id);
    setIsObjectionModalOpen(false);
    setObjectionText("");
    showToast(`اعتراض با کد پیگیری ${newObjection.id} ثبت و ارجاع شد.`);
  };

  return (
    <div ref={printableRef} className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      {/* Calm Header Identity & Navigation */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-emerald-700">کارنامه رسمی عملکرد</span>
              <span aria-hidden="true">·</span>
              <span>ستوان‌دوم محمدرضا یزدان‌پناه</span>
              <span aria-hidden="true">·</span>
              <span>کلانتری ۱۰۳ گاندی</span>
            </div>
            <h1 className="text-base sm:text-lg font-bold text-slate-900">
              ارزیابی عملکرد، شاخص‌های بهره‌وری و کمیسیون اعتراضات
            </h1>
          </div>

          <div className="flex items-center gap-3 flex-wrap shrink-0">
            <div className="flex items-center gap-4 text-xs border-l border-slate-200 pl-3">
              <div>
                <span className="text-[11px] text-slate-400 block">ضریب پاداش</span>
                <span className="font-mono tabular-nums font-bold text-emerald-700 text-sm">{activeStats.multiplier}×</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">رتبه در یگان</span>
                <span className="font-mono tabular-nums font-bold text-slate-900 text-sm">{activeStats.rank}</span>
              </div>
            </div>
            <div className="print:hidden">
              <PrintPreviewButton onClick={() => setIsPrintPreviewOpen(true)} />
            </div>
          </div>
        </div>

        {/* Clean Segmented Tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-100/90 rounded-xl overflow-x-auto print:hidden">
          {[
            { id: "scorecard", title: "کارنامه فصلی و شاخص‌ها", icon: Activity },
            { id: "productivity_growth", title: "داشبورد تحلیلی بهره‌وری", icon: TrendingUp },
            { id: "objections", title: "خوداظهاری و اعتراضات", icon: ShieldAlert },
            { id: "history", title: "مقایسه ۴ فصل", icon: Clock },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabSwitch(tab.id as PerformanceTabType)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs transition cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? "bg-white text-slate-900 font-bold shadow-xs"
                    : "text-slate-600 hover:text-slate-900 font-medium"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-emerald-600" : "text-slate-400"}`} />
                <span>{tab.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Global Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-xs font-medium flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{toastMessage.text}</span>
            </div>
            <button onClick={() => setToastMessage(null)} className="text-emerald-600 hover:text-emerald-800 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TAB 1: SEASONAL SCORECARD & COLLAPSIBLE KPI ACCORDION */}
      {activeTab === "scorecard" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Gauge Card */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-slate-200/90 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Award className="w-4 h-4 text-emerald-600" />
                    <span>نمره کارنامه فصلی</span>
                  </h3>

                  <div className="flex bg-slate-100 p-0.5 rounded-lg text-[11px]">
                    {[
                      { id: "spring", name: "بهار" },
                      { id: "summer", name: "تابستان" },
                      { id: "autumn", name: "پاییز" },
                      { id: "winter", name: "زمستان" }
                    ].map(q => (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setActiveQuarter(q.id as any)}
                        className={`px-2.5 py-1 rounded-md transition cursor-pointer whitespace-nowrap ${
                          activeQuarter === q.id
                            ? "bg-white text-slate-900 font-bold shadow-xs"
                            : "text-slate-600 hover:text-slate-900 font-medium"
                        }`}
                      >
                        {q.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative flex flex-col items-center justify-center pt-2">
                  <svg width="200" height="106" viewBox="0 0 200 110" className="overflow-visible">
                    <path d="M 15 100 A 85 85 0 0 1 185 100" fill="none" stroke="#f1f5f9" strokeWidth="14" strokeLinecap="round" />
                    <path d="M 15 100 A 85 85 0 0 1 70 45" fill="none" stroke="#e11d48" strokeWidth="14" strokeLinecap="round" />
                    <path d="M 70 45 A 85 85 0 0 1 130 45" fill="none" stroke="#d97706" strokeWidth="14" />
                    <path d="M 130 45 A 85 85 0 0 1 185 100" fill="none" stroke="#059669" strokeWidth="14" strokeLinecap="round" />
                    <g transform="translate(100, 100)">
                      <line
                        x1="0" y1="0" x2="0" y2="-76"
                        stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round"
                        transform={`rotate(${-90 + (activeStats.score / 100) * 180})`}
                        className="transition-transform duration-500 ease-out"
                      />
                      <circle cx="0" cy="0" r="6" fill="#0f172a" />
                    </g>
                  </svg>

                  <div className="text-center -mt-1">
                    <span className="text-3xl font-bold text-slate-900 font-mono tabular-nums block">
                      {activeStats.score} <span className="text-xs font-normal text-slate-400">از ۱۰۰</span>
                    </span>
                    <span className={`text-xs font-semibold ${activeStats.color} mt-0.5 block`}>
                      {activeStats.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[11px] text-slate-400 block">پاداش مصوب</span>
                  <strong className="text-slate-800 font-semibold font-mono tabular-nums">{activeStats.bonusAmount}</strong>
                </div>
                <div className="text-left">
                  <span className="text-[11px] text-slate-400 block">ضریب فصلی</span>
                  <strong className="text-emerald-700 font-mono tabular-nums font-bold">{activeStats.multiplier}×</strong>
                </div>
              </div>
            </div>

            {/* 4 Pillars */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-5 border border-slate-200/90 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Target className="w-4 h-4 text-emerald-600" />
                    <span>ابعاد چهارگانه ارزیابی عملکرد</span>
                  </h3>
                  <span className="text-xs text-slate-500 font-mono tabular-nums">حدنصاب قبولی: ۸۰٪</span>
                </div>

                <div className="space-y-3.5 mt-4">
                  {componentScores.map((c, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-800 font-medium">
                          {c.name} <span className="text-slate-400">· وزن {c.weight}</span>
                        </span>
                        <div className="flex items-center gap-2 font-mono tabular-nums">
                          <span className="text-[11px] text-slate-400">هدف {c.target}</span>
                          <span className={`font-bold ${c.score >= c.target ? "text-emerald-700" : "text-amber-700"}`}>
                            {c.score}
                          </span>
                        </div>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            c.score >= c.target ? "bg-emerald-600" : "bg-amber-500"
                          }`}
                          style={{ width: `${c.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <span>دوره‌های مهارتی متناسب با شاخص‌ها در بخش آموزش دسترس‌پذیر است.</span>
                <Link
                  to="/training?tab=remediation"
                  className="font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 shrink-0"
                >
                  <span>مشاهده دوره‌ها</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Collapsible KPI Accordion List */}
          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  فهرست شاخص‌های ارزیابی عملکرد ({filteredMetrics.length} شاخص)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  برای مشاهده جزئیات، مقایسه با میانگین کلانتری و ثبت خوداظهاری روی هر شاخص کلیک کنید.
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <div className="relative w-full sm:w-52">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="جستجوی شاخص..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-3 pr-8 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg">
                  {[
                    { id: "all", label: "همه" },
                    { id: "نتیجه‌ای", label: "نتیجه‌ای" },
                    { id: "عملکردی", label: "عملکردی" },
                    { id: "رفتاری", label: "رفتاری" },
                  ].map(tab => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCriterionFilter(tab.id)}
                      className={`text-[11px] px-2.5 py-1 rounded-md transition cursor-pointer whitespace-nowrap ${
                        criterionFilter === tab.id
                          ? "bg-white text-slate-900 font-bold shadow-xs"
                          : "text-slate-600 hover:text-slate-900 font-medium"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setIsObjectionModalOpen(true)}
                  className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>ثبت اعتراض</span>
                </button>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {filteredMetrics.map((row, idx) => {
                const isOpen = expandedMetricId === row.id;
                const numericScore = parseInt(row.score.replace(/[۰-۹]/g, d => "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(d)]), 10) || 0;
                return (
                  <div key={row.id} className="transition-colors">
                    <button
                      type="button"
                      onClick={() => setExpandedMetricId(isOpen ? null : row.id)}
                      className="w-full p-4 flex items-center justify-between gap-4 text-right hover:bg-slate-50/70 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-xs font-mono tabular-nums text-slate-400 w-5 shrink-0">
                          {idx + 1}.
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                            {row.title}
                          </div>
                          <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5 flex-wrap">
                            <span>ملاک: {row.criterion}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">وزن: {row.weight}</span>
                            {row.selfAssessed && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-emerald-700 font-medium">خوداظهاری ثبت‌شده</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <div className="hidden sm:block text-left">
                          <span className="text-[10px] text-slate-400 block">عملکرد واقعی</span>
                          <span className="text-xs font-mono tabular-nums font-semibold text-slate-800">
                            {row.result} {row.unit}
                          </span>
                        </div>
                        <div className="text-left min-w-[52px]">
                          <span className="text-[10px] text-slate-400 block">نمره</span>
                          <span className={`text-sm font-mono tabular-nums font-bold ${
                            numericScore >= 90 ? "text-emerald-700" : numericScore >= 80 ? "text-slate-900" : "text-amber-700"
                          }`}>
                            {row.score}
                          </span>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-100 bg-slate-50/40 px-5 py-4 space-y-4">
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                          <div>
                            <span className="text-[11px] text-slate-400 block">حد هدف</span>
                            <span className="font-mono tabular-nums font-semibold text-slate-800">{row.target} {row.unit}</span>
                          </div>
                          <div>
                            <span className="text-[11px] text-slate-400 block">میانگین کلانتری</span>
                            <span className="font-mono tabular-nums font-semibold text-slate-800">{row.orgAvg} {row.unit}</span>
                          </div>
                          <div>
                            <span className="text-[11px] text-slate-400 block">تغییر نسبت به قبل</span>
                            <span className={`font-mono tabular-nums font-semibold inline-flex items-center gap-0.5 ${
                              row.lastSeasonTrend === "up" ? "text-emerald-700" : row.lastSeasonTrend === "down" ? "text-rose-600" : "text-slate-600"
                            }`}>
                              {row.lastSeasonTrend === "up" && <ArrowUpRight className="w-3.5 h-3.5" />}
                              {row.lastSeasonTrend === "down" && <ArrowDownRight className="w-3.5 h-3.5" />}
                              {row.lastSeason}
                            </span>
                          </div>
                          <div>
                            <span className="text-[11px] text-slate-400 block">اولویت و اثر</span>
                            <span className="text-slate-700 font-medium">اولویت {row.priority} · {row.effect}</span>
                          </div>
                          <div className="flex items-center justify-end gap-2 col-span-2 sm:col-span-1">
                            <button
                              type="button"
                              onClick={() => {
                                setSelfAssessmentMetric(row);
                                setSelfAssessmentText(row.selfAssessmentNote || "");
                              }}
                              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 transition cursor-pointer whitespace-nowrap"
                            >
                              {row.selfAssessed ? "ویرایش خوداظهاری" : "ثبت خوداظهاری"}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedMetricForObjection(row.title);
                                setIsObjectionModalOpen(true);
                              }}
                              className="px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 transition cursor-pointer whitespace-nowrap"
                            >
                              اعتراض
                            </button>
                          </div>
                        </div>

                        {row.selfAssessmentNote && (
                          <div className="text-xs text-slate-600 pt-2 border-t border-slate-200/60">
                            <span className="font-semibold text-slate-800">شرح خوداظهاری: </span>
                            {row.selfAssessmentNote}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {filteredMetrics.length === 0 && (
                <div className="text-center py-8 text-xs text-slate-400">
                  شاخصی با مشخصات جستجو شده یافت نشد.
                </div>
              )}
            </div>

            <div className="p-4 bg-slate-50/50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>نمرات نهایی پس از بررسی در کمیسیون ماده ۱۶۴ قطعی می‌شوند.</span>
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                آخرین به‌روزرسانی: ۲۸ بهمن ۱۴۰۵
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PRODUCTIVITY GROWTH DASHBOARD */}
      {activeTab === "productivity_growth" && (
        <ProductivityGrowthDashboard />
      )}

      {/* TAB 3: SELF-ASSESSMENTS & OBJECTIONS */}
      {activeTab === "objections" && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                <span>کارتابل رسیدگی به اعتراضات و خوداظهاری</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                در صورت بروز عوامل خارج از اراده (خرابی تجهیزات، ترافیک، شرایط بحرانی)، اعتراض مستند ثبت نمایید.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsObjectionModalOpen(true)}
              className="bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs px-4 py-2 rounded-lg transition flex items-center gap-1.5 self-start sm:self-auto cursor-pointer whitespace-nowrap"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>ثبت فرم اعتراض</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-900">
                فهرست اعتراضات ثبت‌شده ({objections.length} مورد)
              </h4>
            </div>

            <div className="divide-y divide-slate-100">
              {objections.map((obj) => {
                const isOpen = expandedObjectionId === obj.id;
                return (
                  <div key={obj.id}>
                    <button
                      type="button"
                      onClick={() => setExpandedObjectionId(isOpen ? null : obj.id)}
                      className="w-full p-4 flex items-center justify-between gap-4 text-right hover:bg-slate-50/70 transition cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                          {obj.metricTitle}
                        </div>
                        <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                          <span className="font-mono">{obj.id}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{obj.date}</span>
                          <span aria-hidden="true">·</span>
                          <span className={
                            obj.status.includes("تایید")
                              ? "text-emerald-700 font-semibold"
                              : obj.status.includes("رد")
                              ? "text-rose-700 font-semibold"
                              : "text-amber-700 font-semibold"
                          }>
                            {obj.status}
                          </span>
                        </div>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-100 bg-slate-50/40 px-5 py-4 space-y-2 text-xs text-slate-700">
                        <div>
                          <span className="font-semibold text-slate-900">علت استنادی: </span>
                          {obj.reason}
                        </div>
                        <p className="text-slate-600 leading-relaxed">{obj.details}</p>
                        {obj.resolutionNote && (
                          <div className="pt-2 border-t border-slate-200/60 text-emerald-700 font-semibold">
                            نتیجه کمیسیون: {obj.resolutionNote}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-3">
            <h4 className="text-xs font-bold text-slate-900">
              شاخص‌های دارای خوداظهاری ثبت‌شده در زمستان ۱۴۰۵
            </h4>
            <div className="divide-y divide-slate-100">
              {metricsList.filter(m => m.selfAssessed).map(m => (
                <div key={m.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-900">{m.title}</span>
                    <span className="font-mono tabular-nums font-bold text-emerald-700">نمره: {m.score}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{m.selfAssessmentNote}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: HISTORICAL 4-QUARTER COMPARISON */}
      {activeTab === "history" && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 space-y-1">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-600" />
              <span>کارنامه تطبیقی ۴ فصل سال ۱۴۰۵</span>
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              طبق ماده ۱۶۴ قانون استخدام، کسب عملکرد ممتاز در ۳ دوره متوالی موجب اعمال حداکثر ضریب پاداش و ارشدیت تشویقی می‌شود.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 divide-y divide-slate-100">
            {HISTORICAL_QUARTERS.map((q, idx) => {
              const isOpen = expandedQuarterIdx === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => setExpandedQuarterIdx(isOpen ? null : idx)}
                    className="w-full p-4 flex items-center justify-between gap-4 text-right hover:bg-slate-50/70 transition cursor-pointer"
                  >
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-slate-900">{q.season}</div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                        <span className={q.score >= 75 ? "text-emerald-700 font-semibold" : "text-slate-600"}>{q.status}</span>
                        <span aria-hidden="true">·</span>
                        <span>ضریب {q.multiplier}×</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="text-sm font-mono tabular-nums font-bold text-slate-900">
                        {q.score} از ۱۰۰
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 bg-slate-50/40 px-5 py-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div>
                        <span className="text-[11px] text-slate-400 block">شاخص نتیجه‌ای</span>
                        <span className="font-mono tabular-nums font-semibold text-slate-800">{q.resultScore}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-400 block">شاخص عملکردی</span>
                        <span className="font-mono tabular-nums font-semibold text-slate-800">{q.performanceScore}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-400 block">شاخص رفتاری</span>
                        <span className="font-mono tabular-nums font-semibold text-slate-800">{q.behaviorScore}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-400 block">مصوبه کمیسیون</span>
                        <span className="font-semibold text-emerald-700">{q.commissionStatus}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODAL 1: SELF-ASSESSMENT MODAL */}
      {selfAssessmentMetric && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4" dir="rtl">
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            className="bg-white rounded-2xl border border-slate-200 w-full max-w-lg overflow-hidden text-right"
          >
            <div className="border-b border-slate-100 py-4 px-5 flex justify-between items-center">
              <div>
                <span className="text-[11px] font-semibold text-emerald-700">فرم ثبت خوداظهاری پرسنل</span>
                <h3 className="font-bold text-slate-900 text-sm mt-0.5">{selfAssessmentMetric.title}</h3>
              </div>
              <button onClick={() => setSelfAssessmentMetric(null)} className="text-slate-400 hover:text-slate-700 cursor-pointer p-1">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveSelfAssessment} className="p-5 space-y-4">
              <p className="text-xs text-slate-500 leading-relaxed">
                لطفاً اقدامات میدانی، مستندات، و توضیحات خود را پیرامون تحقق این شاخص وارد نمایید.
              </p>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  شرح ماموریت‌های انجام‌شده و مستندات:
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="مثال: پوشش کامل محدوده گشت در ساعات شبانه و حضور به موقع..."
                  value={selfAssessmentText}
                  onChange={(e) => setSelfAssessmentText(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:outline-none focus:border-emerald-600 text-slate-800 resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelfAssessmentMetric(null)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-4 py-2 rounded-lg transition cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-5 py-2 rounded-lg transition cursor-pointer"
                >
                  ثبت نهایی خوداظهاری
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* MODAL 2: FORMAL OBJECTION MODAL */}
      {isObjectionModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4" dir="rtl">
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            className="bg-white rounded-2xl border border-slate-200 w-full max-w-lg overflow-hidden text-right"
          >
            <div className="border-b border-slate-100 py-4 px-5 flex justify-between items-center">
              <div>
                <span className="text-[11px] font-semibold text-rose-700">ارجاع به کمیسیون ماده ۱۶۴ فراجا</span>
                <h3 className="font-bold text-slate-900 text-sm mt-0.5">ثبت اعتراض رسمی به نمره شاخص</h3>
              </div>
              <button onClick={() => setIsObjectionModalOpen(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer p-1">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveObjection} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">انتخاب شاخص مورد اعتراض:</label>
                <select
                  value={selectedMetricForObjection}
                  onChange={(e) => setSelectedMetricForObjection(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs focus:outline-none focus:border-emerald-600 font-semibold"
                >
                  {metricsList.map(m => (
                    <option key={m.id} value={m.title}>{m.title} (نمره: {m.score})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">علت استنادی:</label>
                <select
                  value={objectionReasonCategory}
                  onChange={(e) => setObjectionReasonCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs focus:outline-none focus:border-emerald-600"
                >
                  <option value="خرابی تجهیزات یا قطعی ارتباط بی‌سیم">خرابی تجهیزات، قطعی بی‌سیم یا تاخیر سرور</option>
                  <option value="ترافیک سنگین معابر در ساعات پیک">ترافیک سنگین معابر حوزه استحفاظی</option>
                  <option value="تراکم همزمان کدهای ۱۱۰ و ماموریت همپوشان">تراکم همزمان تماس‌های مردمی ۱۱۰</option>
                  <option value="شرایط نامساعد جوی و حوادث قهری">شرایط نامساعد جوی</option>
                  <option value="مغایرت آماری در گزارش اولیه دیسپچ">مغایرت آماری در گزارش مرکز پیام</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">شرح تفصیلی لایحه دفاعیه:</label>
                <textarea
                  rows={4}
                  required
                  placeholder="شماره گزارش‌های ۱۱۰، تاریخ و شرح واقعه را قید فرمایید..."
                  value={objectionText}
                  onChange={(e) => setObjectionText(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:outline-none focus:border-emerald-600 text-slate-800 resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsObjectionModalOpen(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-4 py-2 rounded-lg transition cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold px-5 py-2 rounded-lg transition cursor-pointer"
                >
                  ارسال به کمیسیون
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      <PerformancePrintPreviewModal
        isOpen={isPrintPreviewOpen}
        onClose={() => setIsPrintPreviewOpen(false)}
        sourceRef={printableRef}
        title="کارنامه جامع ارزیابی عملکرد و شاخص‌های KPI"
        subtitle={`نمای پرسنلی · دوره انتخابی: ${activeQuarter === "winter" ? "زمستان ۱۴۰۵" : activeQuarter === "autumn" ? "پاییز ۱۴۰۵" : activeQuarter === "summer" ? "تابستان ۱۴۰۵" : "بهار ۱۴۰۵"}`}
      />
    </div>
  );
}

// Evaluator View Component
function EvaluatorView() {
  const [searchTerm, setSearchTerm] = useState("");
  const [evaluatingEmployee, setEvaluatingEmployee] = useState<any | null>(null);
  const [expandedEmpId, setExpandedEmpId] = useState<number | null>(1);
  const [evaluatorSuccess, setEvaluatorSuccess] = useState<string | null>(null);
  const printableRef = useRef<HTMLDivElement>(null);
  const [isPrintPreviewOpen, setIsPrintPreviewOpen] = useState(false);

  const [evaluationList, setEvaluationList] = useState([
    { id: 1, name: "علی کریمی", code: "۴۵۸۹۶۲", status: "pending", statusText: "در انتظار ارزیابی", lastScore: "-", rank: "گروهبان یکم", unit: "گشت خودرویی" },
    { id: 2, name: "محمد حسینی", code: "۱۲۴۵۶۷", status: "completed", statusText: "تکمیل شده", lastScore: "۸۸", rank: "استوار دوم", unit: "گشت موتوری" },
    { id: 3, name: "رضا احمدی", code: "۹۸۷۶۵۴", status: "in_progress", statusText: "در حال ارزیابی", lastScore: "۷۵", rank: "استوار یکم", unit: "دایره تجسس" },
    { id: 4, name: "حسین مرادی", code: "۳۴۵۶۷۸", status: "pending", statusText: "در انتظار ارزیابی", lastScore: "-", rank: "گروهبان یکم", unit: "خدمات قضایی" },
    { id: 5, name: "مهدی طارمی", code: "۴۵۶۷۸۹", status: "completed", statusText: "تکمیل شده", lastScore: "۹۲", rank: "ستوان سوم", unit: "گشت ۱۱۰" },
  ]);

  const [sliderScores, setSliderScores] = useState<Record<string, number>>({
    "رعایت نظم و حضور در شیفت": 4,
    "نحوه برخورد با شهروندان و ارباب رجوع": 5,
    "آراستگی ظاهری و انضباط نظامی": 4,
    "سرعت عمل در انجام ماموریت‌های فوریتی": 5,
    "کیفیت صورتجلسه و مستندسازی صحنه": 4,
    "مهارت‌های تاکتیکی و مهار متهم": 4
  });

  const filteredList = useMemo(() => {
    return evaluationList.filter(emp =>
      emp.name.includes(searchTerm) || emp.code.includes(searchTerm) || emp.unit.includes(searchTerm)
    );
  }, [evaluationList, searchTerm]);

  const handleSliderChange = (item: string, val: number) => {
    setSliderScores(prev => ({ ...prev, [item]: val }));
  };

  const handleSaveEvaluation = () => {
    if (!evaluatingEmployee) return;

    const values = Object.values(sliderScores);
    const sum = values.reduce((a, b) => a + b, 0);
    const scoreVal = Math.round((sum / (values.length * 5)) * 100);

    setEvaluationList(prev => prev.map(emp => {
      if (emp.id === evaluatingEmployee.id) {
        return {
          ...emp,
          status: "completed",
          statusText: "تکمیل شده",
          lastScore: String(scoreVal)
        };
      }
      return emp;
    }));

    setEvaluatorSuccess(`ارزیابی عملکرد «${evaluatingEmployee.name}» با نمره ${scoreVal} از ۱۰۰ ثبت گردید.`);
    setEvaluatingEmployee(null);
    setTimeout(() => setEvaluatorSuccess(null), 5000);
  };

  return (
    <div ref={printableRef} className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      {evaluatorSuccess && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl flex items-center gap-2.5 text-xs font-medium print:hidden">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{evaluatorSuccess}</span>
        </div>
      )}

      {evaluatingEmployee ? (
        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setEvaluatingEmployee(null)}
                className="p-2 hover:bg-slate-100 rounded-lg transition cursor-pointer print:hidden"
              >
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </button>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-slate-900">
                  ثبت ارزیابی عملکرد میدانی · {evaluatingEmployee.name}
                </h2>
                <span className="text-xs text-slate-500">
                  {evaluatingEmployee.rank} · کد پرسنلی {evaluatingEmployee.code} · {evaluatingEmployee.unit}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-500">زمستان ۱۴۰۵</span>
              <PrintPreviewButton onClick={() => setIsPrintPreviewOpen(true)} variant="subtle" />
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {Object.keys(sliderScores).map((item) => (
              <div key={item} className="py-3.5 first:pt-0 last:pb-0 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-slate-800">{item}</span>
                  <span className="font-mono tabular-nums font-bold text-emerald-700">
                    {sliderScores[item]} از ۵
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={sliderScores[item]}
                  onChange={(e) => handleSliderChange(item, parseInt(e.target.value, 10))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100 print:hidden">
            <button
              onClick={() => setEvaluatingEmployee(null)}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-4 py-2 rounded-lg transition cursor-pointer"
            >
              انصراف
            </button>
            <button
              onClick={handleSaveEvaluation}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-5 py-2 rounded-lg transition cursor-pointer"
            >
              ثبت و نهایی‌سازی ارزیابی
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-600" />
                <span>کارتابل ارزیابی عملکرد پرسنل ({filteredList.length} نفر)</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                جهت ثبت یا ویرایش نمرات فصلی روی ردیف مورد نظر کلیک کنید.
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap print:hidden">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-2.5" />
                <input
                  type="text"
                  placeholder="جستجوی پرسنل یا کد..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="text-xs bg-slate-50 border border-slate-200 rounded-lg pr-8 pl-3 py-1.5 focus:outline-none focus:border-emerald-600"
                />
              </div>
              <PrintPreviewButton onClick={() => setIsPrintPreviewOpen(true)} />
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredList.map((emp) => {
              const isOpen = expandedEmpId === emp.id;
              return (
                <div key={emp.id}>
                  <button
                    type="button"
                    onClick={() => setExpandedEmpId(isOpen ? null : emp.id)}
                    className="w-full p-4 flex items-center justify-between gap-4 text-right hover:bg-slate-50/70 transition cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-slate-900">{emp.name}</div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5 flex-wrap">
                        <span>{emp.rank}</span>
                        <span aria-hidden="true">·</span>
                        <span>{emp.unit}</span>
                        <span aria-hidden="true">·</span>
                        <span className={emp.status === "completed" ? "text-emerald-700 font-semibold" : "text-amber-700 font-semibold"}>
                          {emp.statusText}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono tabular-nums text-xs font-bold text-slate-800">
                        نمره: {emp.lastScore}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 bg-slate-50/40 px-5 py-3.5 flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-4 text-slate-600">
                        <span>کد پرسنلی: <strong className="font-mono text-slate-800">{emp.code}</strong></span>
                        <span>رده: <strong className="text-slate-800">{emp.unit}</strong></span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEvaluatingEmployee(emp)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-3.5 py-1.5 rounded-lg transition cursor-pointer whitespace-nowrap"
                      >
                        {emp.status === "completed" ? "ویرایش نمره" : "ثبت ارزیابی"}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <PerformancePrintPreviewModal
        isOpen={isPrintPreviewOpen}
        onClose={() => setIsPrintPreviewOpen(false)}
        sourceRef={printableRef}
        title={evaluatingEmployee ? `برگه ارزیابی عملکرد میدانی — ${evaluatingEmployee.name}` : "فهرست کارتابل ارزیاب شایستگی و عملکرد"}
        subtitle="کارتابل رسمی ارزیاب کلانتری ۱۰۳ گاندی"
      />
    </div>
  );
}

// Manager View Component
function ManagerView() {
  const printableRef = useRef<HTMLDivElement>(null);
  const [isPrintPreviewOpen, setIsPrintPreviewOpen] = useState(false);

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200/90 px-5 py-4 print:hidden">
        <div>
          <h2 className="text-sm sm:text-base font-bold text-slate-900">پایش عملکرد و بهره‌وری یگان</h2>
          <p className="text-xs text-slate-500 mt-0.5">نمای تجمیعی بهره‌وری، مقایسه کلانتری‌ها و شاخص‌های عملکردی</p>
        </div>
        <PrintPreviewButton onClick={() => setIsPrintPreviewOpen(true)} />
      </div>

      <div ref={printableRef} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-1">
            <span className="text-xs text-slate-500 block">میانگین بهره‌وری یگان (فصل جاری)</span>
            <span className="text-2xl font-bold font-mono tabular-nums text-slate-900 block">
              ۷۸.۴ <span className="text-xs font-normal text-slate-400">از ۱۰۰</span>
            </span>
            <span className="text-xs text-emerald-700 font-medium block">+۵.۲٪ رشد نسبت به فصل قبل</span>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-1">
            <span className="text-xs text-slate-500 block">کارکنان ارزیابی‌شده</span>
            <span className="text-2xl font-bold font-mono tabular-nums text-slate-900 block">
              ۴۲ <span className="text-xs font-normal text-slate-400">از ۴۶ نفر</span>
            </span>
            <span className="text-xs text-slate-600 font-medium block">۹۱٪ تکمیل فرآیند</span>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-1">
            <span className="text-xs text-slate-500 block">رتبه کلانتری ۱۰۳ در سرکلانتری</span>
            <span className="text-2xl font-bold font-mono tabular-nums text-slate-900 block">
              رتبه ۲ <span className="text-xs font-normal text-slate-400">از ۸ کلانتری</span>
            </span>
            <span className="text-xs text-emerald-700 font-medium block">ناحیه برتر عملیات واکنش سریع</span>
          </div>
        </div>

        <ProductivityGrowthDashboard />
      </div>

      <PerformancePrintPreviewModal
        isOpen={isPrintPreviewOpen}
        onClose={() => setIsPrintPreviewOpen(false)}
        sourceRef={printableRef}
        title="گزارش مدیریتی بهره‌وری و عملکرد یگان"
        subtitle="نمای فرماندهی کلانتری ۱۰۳ گاندی · داشبورد بهره‌وری کل عوامل (TFP)"
      />
    </div>
  );
}

// Master Page Routing
export function PerformancePage() {
  const { role } = useRole();
  if (role === "evaluator") return <EvaluatorView />;
  if (role === "manager") return <ManagerView />;
  return <EmployeeView />;
}
