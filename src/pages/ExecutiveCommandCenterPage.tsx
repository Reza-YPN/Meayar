import React, { useState } from "react";
import {
  Layers,
  Database,
  Activity,
  BrainCircuit,
  ShieldCheck,
  AlertTriangle,
  FileSpreadsheet,
  Download,
  Upload,
  CheckCircle2,
  Users,
  Send,
  Check,
  RefreshCw,
  Bot,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useDecisionSupport } from "../hooks/useDecisionSupport";
import { ExcelDataIngestionModal } from "../components/ExcelDataIngestionModal";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const ARCHITECTURE_LAYERS = [
  {
    id: 1,
    title: "لایه اول: سرمایه انسانی",
    subtitle: "Human Capital Dossiers",
    desc: "پرونده جامع ۳۶۰ درجه کارکنان، مهارت‌ها، سوابق یگانی، رسته و پروفایل هویتی یکپارچه.",
    icon: Users,
    stats: "۱۲۴,۵۰۰ نفر فعال"
  },
  {
    id: 2,
    title: "لایه دوم: فرآیندهای منابع انسانی",
    subtitle: "HR Core Workflows",
    desc: "ارزیابی عملکرد، ماتریس شایستگی، مسیر شغلی، آموزش و توسعه، جبران خدمات و سلامت.",
    icon: Layers,
    stats: "۸ فرآیند متصل"
  },
  {
    id: 3,
    title: "لایه سوم: داده و یکپارچگی",
    subtitle: "Data Catalog & Ingestion",
    desc: "دیتا کاتالوگ، اتصال به وب‌سرویس‌ها (API) و ورود مستقیم داده‌ها از سامانه‌ها و اکسل.",
    icon: Database,
    stats: "۹۹.۸٪ همگام‌سازی"
  },
  {
    id: 4,
    title: "لایه چهارم: موتور تحلیل داده",
    subtitle: "Multi-Factor Analytics",
    desc: "شاخص‌های کلیدی عملکرد (KPI)، تحلیل همبستگی چندعاملی، روندهای فصلی و نقشه جغرافیایی.",
    icon: Activity,
    stats: "۴۲ شاخص ارزیابی"
  },
  {
    id: 5,
    title: "لایه پنجم: هوش مصنوعی و تصمیم‌یار",
    subtitle: "AI Root-Cause & Recommendations",
    desc: "شناسایی الگوها، ریشه‌یابی افت عملکرد، پیش‌بینی شکاف مهارتی و ارائه پیشنهادات به مدیر.",
    icon: BrainCircuit,
    stats: "دقت ۹۴٪ کشف الگو"
  },
  {
    id: 6,
    title: "لایه ششم: مرکز فرماندهی و مدیریت",
    subtitle: "Executive Command Center",
    desc: "داشبورد کلان تصمیم‌گیری سلسله‌مراتبی با امکان کاوش از سطح کلان به سطح خرد یگان.",
    icon: ShieldCheck,
    stats: "دید کلان به خرد"
  }
];

const UNIT_PERFORMANCE_DATA = [
  { unit: "کلانتری ۱۰۱ تجریش", performance: 88, trainingHours: 42, turnover: 4, satisfaction: 91, overtimeHours: 24 },
  { unit: "کلانتری ۱۰۳ قلهک", performance: 62, trainingHours: 18, turnover: 26, satisfaction: 68, overtimeHours: 64 },
  { unit: "کلانتری ۱۰۵ سنایی", performance: 84, trainingHours: 38, turnover: 8, satisfaction: 87, overtimeHours: 30 },
  { unit: "یگان امداد فاتب", performance: 92, trainingHours: 48, turnover: 5, satisfaction: 94, overtimeHours: 28 },
  { unit: "پلیس راهور منطقه ۱", performance: 79, trainingHours: 32, turnover: 12, satisfaction: 80, overtimeHours: 45 },
  { unit: "کلانتری ۱۰۶ نامجو", performance: 71, trainingHours: 22, turnover: 18, satisfaction: 74, overtimeHours: 52 },
];

const ROOT_CAUSE_SCENARIOS = [
  {
    id: "sc-1",
    question: "چرا عملکرد کلانتری ۱۰۳ در فصل پاییز ۱۲٪ افت کرده است؟",
    unit: "کلانتری ۱۰۳ قلهک",
    primaryFactors: [
      { label: "افت نمرات عملکردی", value: "-۱۲٪", status: "negative" },
      { label: "شکاف مهارتی در ۳ شاخص کلیدی", value: "ارتباطی، تعقیب، صورتجلسه", status: "negative" },
      { label: "کاهش پوشش آموزش‌های ضمن خدمت", value: "-۵۵٪", status: "negative" },
      { label: "افزایش جابه‌جایی و انتقال نیروها", value: "+۳۵٪", status: "negative" },
      { label: "اضافه‌کار بیش از حد و خستگی مزمن", value: "+۶۴ ساعت/ماه", status: "negative" }
    ],
    aiAnalysis: "کاهش عملکرد این کلانتری حاصل همبستگی ۳ عامل زنجیره‌ای است: ۱) جابه‌جایی ناگهانی ۷ نیروی باتجربه و ورود نیروهای جدید بدون طی دوره بدو ورود. ۲) شیفت‌های فشرده و اضافه‌کار سنگین که مانع شرکت کارکنان در دوره‌های ارتباط موثر و مستندسازی شده است. ۳) در نتیجه، درصد رضایت شاکیان و سرعت حضور در صحنه کاهش یافته است.",
    aiRecommendations: [
      { id: "rec-1", title: "تثبیت فوری کادر و توقف انتقالات غیرضروری تا پایان فصل", priority: "فوری", approved: false },
      { id: "rec-2", title: "برگزاری کارگاه فشرده مهارتی ۳ روزه در محل کلانتری", priority: "اولویت بالا", approved: false },
      { id: "rec-3", title: "تعدیل شیفت‌های شبانه با تزریق نیروهای کمکی از یگان امداد", priority: "متوسط", approved: false }
    ]
  },
  {
    id: "sc-2",
    question: "پیش‌بینی نیازهای آموزشی اولویت‌دار پلیس راهور در ۶ ماه آینده چیست؟",
    unit: "پلیس راهور و گشت جاده‌ای",
    primaryFactors: [
      { label: "تغییر سامانه ثبت تخلفات و هوشمندسازی", value: "سامانه جدید نسخه ۴", status: "neutral" },
      { label: "شکاف شایستگی تخصصی کشف شده", value: "کاربری تجهیزات الکترونیکی", status: "negative" },
      { label: "پیش‌بینی اضافه بار ترافیکی", value: "+۲۰٪ در سفرهای نوروزی", status: "neutral" }
    ],
    aiAnalysis: "ماتریس شایستگی نشان می‌دهد ۶۴٪ از افسران راهور در بخش کاربری دوربین‌های پلاک‌خوان هوشمند و سامانه‌های کروکی الکترونیک نیازمند مهارت‌افزایی هستند. عدم برگزاری دوره پیش از تعطیلات منجر به کندی صدور کروکی خواهد شد.",
    aiRecommendations: [
      { id: "rec-4", title: "تصویب دوره ۲۴ ساعته «کروکی الکترونیک و سامانه کنترل ترافیک»", priority: "فوری", approved: false },
      { id: "rec-5", title: "اعطای امتیاز رفاهی تشویقی به افسران گذراننده دوره", priority: "اولویت بالا", approved: false }
    ]
  }
];

export function ExecutiveCommandCenterPage() {
  const { setIsIngestionModalOpen, downloadSampleTemplate } = useDecisionSupport();

  const [selectedTab, setSelectedTab] = useState<"layers" | "diagnostic" | "units" | "data">("diagnostic");
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>("sc-1");
  const [scenarios, setScenarios] = useState(ROOT_CAUSE_SCENARIOS);
  const [customQuestion, setCustomQuestion] = useState("");
  const [isProcessingAI, setIsProcessingAI] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [expandedUnitIdx, setExpandedUnitIdx] = useState<number | null>(1);

  const activeScenario = scenarios.find(s => s.id === selectedScenarioId) || scenarios[0];

  const handleApproveRecommendation = (recId: string) => {
    setScenarios(prev => prev.map(s => {
      if (s.id !== activeScenario.id) return s;
      return {
        ...s,
        aiRecommendations: s.aiRecommendations.map(r => r.id === recId ? { ...r, approved: !r.approved } : r)
      };
    }));

    setToastMessage("دستور اجرایی به معاونت مربوطه ابلاغ و در کارتابل سازمانی ثبت گردید.");
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleAskAI = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuestion.trim()) return;

    setIsProcessingAI(true);
    setTimeout(() => {
      setIsProcessingAI(false);
      const newScenario = {
        id: `sc-${Date.now()}`,
        question: customQuestion,
        unit: "تحلیل یکپارچه یگانی فراجا",
        primaryFactors: [
          { label: "همبستگی عملکرد با آموزش", value: "ضریب ۰.۷۸", status: "positive" },
          { label: "تاثیر اضافه‌کار بر خطاها", value: "+۴۲٪ احتمال خطا در شیفت بالای ۱۲ ساعت", status: "negative" },
          { label: "شاخص رضایت شهروندی", value: "۸۴٪ میانگین", status: "neutral" }
        ],
        aiAnalysis: `سامانه با تجمیع داده‌های پرونده انسانی، ساعات حضور، ارزیابی عملکرد و ماتریس شایستگی نشان می‌دهد پرسش «${customQuestion}» مستقیماً به الگوی توزیع ساعات آموزشی و مدیریت شیفت‌های ممتد وابسته است.`,
        aiRecommendations: [
          { id: `rec-${Date.now()}-1`, title: "تنظیم مجدد تقویم آموزشی یگان بر پایه زمان‌های کم‌فشار", priority: "اولویت بالا", approved: false },
          { id: `rec-${Date.now()}-2`, title: "تخصیص بسته انگیزشی رفاهی به نفرات ممتاز در شاخص‌های نتیجه‌محور", priority: "متوسط", approved: false }
        ]
      };

      setScenarios(prev => [newScenario, ...prev]);
      setSelectedScenarioId(newScenario.id);
      setCustomQuestion("");
    }, 900);
  };

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl flex items-center gap-2.5 text-xs font-medium"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Calm Header & Navigation */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-slate-500 flex-wrap">
              <span className="font-semibold text-emerald-700">سکوی تصمیم‌یار سرمایه انسانی</span>
              <span aria-hidden="true">·</span>
              <span>معماری ۶ لایه</span>
              <span aria-hidden="true">·</span>
              <span>محوریت تصمیم انسانی</span>
            </div>
            <h1 className="text-base sm:text-lg font-bold text-slate-900">
              مرکز فرماندهی و تصمیم‌یار هوشمند مدیران
            </h1>
            <p className="text-xs text-slate-500 max-w-3xl">
              تجمیع داده‌های عملکرد، شایستگی، آموزش، حضور و جابه‌جایی نیروها برای کشف الگوها و ریشه‌یابی مسائل سازمانی.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100/90 rounded-xl overflow-x-auto">
          {[
            { id: "diagnostic", label: "موتور ریشه‌یابی هوشمند", icon: BrainCircuit },
            { id: "units", label: "تحلیل مقایسه‌ای یگان‌ها", icon: Activity },
            { id: "layers", label: "معماری ۶ لایه سکو", icon: Layers },
            { id: "data", label: "ورود داده (اکسل و وب‌سرویس)", icon: Database },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = selectedTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs transition cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? "bg-white text-slate-900 font-bold shadow-xs"
                    : "text-slate-600 hover:text-slate-900 font-medium"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-emerald-600" : "text-slate-400"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab 1: AI Root-Cause Diagnostic */}
      {selectedTab === "diagnostic" && (
        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                موتور ریشه‌یابی چندعاملی
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                پیوند همزمان داده‌های عملکرد، شایستگی، آموزش، تردد و جابه‌جایی
              </p>
            </div>

            <select
              value={selectedScenarioId}
              onChange={(e) => setSelectedScenarioId(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 focus:outline-none focus:border-emerald-600 cursor-pointer max-w-full"
            >
              {scenarios.map(sc => (
                <option key={sc.id} value={sc.id}>{sc.question}</option>
              ))}
            </select>
          </div>

          <form onSubmit={handleAskAI} className="flex flex-col sm:flex-row items-center gap-2.5">
            <div className="relative flex-1 w-full">
              <Bot className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="پرسش تحلیلی از داده‌های یگان (مثال: چرا نرخ غیبت در یگان امداد افزایش یافته؟)"
                value={customQuestion}
                onChange={(e) => setCustomQuestion(e.target.value)}
                className="w-full pl-3 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-600"
              />
            </div>
            <button
              type="submit"
              disabled={isProcessingAI || !customQuestion.trim()}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-semibold rounded-xl text-xs transition cursor-pointer whitespace-nowrap"
            >
              {isProcessingAI ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              <span>{isProcessingAI ? "در حال تحلیل..." : "تحلیل و ریشه‌یابی"}</span>
            </button>
          </form>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
            <div className="lg:col-span-4 space-y-3">
              <h3 className="text-xs font-bold text-slate-700">عوامل همبسته شناسایی‌شده</h3>
              <div className="divide-y divide-slate-100 border border-slate-200/80 rounded-xl bg-slate-50/40">
                {activeScenario.primaryFactors.map((fac, idx) => (
                  <div key={idx} className="p-3 flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-700">{fac.label}</span>
                    <span className={`font-mono tabular-nums font-bold ${
                      fac.status === "negative" ? "text-rose-700" :
                      fac.status === "positive" ? "text-emerald-700" :
                      "text-slate-800"
                    }`}>
                      {fac.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200/80 text-xs text-amber-900 leading-relaxed flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>تحلیل هوشمند صرفاً روابط داده‌ها را شفاف می‌کند و تصمیم نهایی با مدیر است.</span>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div className="bg-slate-50/60 border border-slate-200/80 p-4 rounded-xl space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900">تحلیل ریشه‌ای · {activeScenario.unit}</span>
                  <span className="text-slate-500">تطبیق ۵ منبع داده‌ای</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{activeScenario.aiAnalysis}</p>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-xs font-bold text-slate-700">پیشنهادات اجرایی جهت تصویب مدیر</h4>
                <div className="divide-y divide-slate-100 border border-slate-200/80 rounded-xl overflow-hidden">
                  {activeScenario.aiRecommendations.map((rec) => (
                    <div
                      key={rec.id}
                      className={`p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        rec.approved ? "bg-emerald-50/40" : "bg-white"
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="text-xs font-semibold text-slate-900">{rec.title}</div>
                        <div className="text-[11px] text-slate-500 flex items-center gap-2">
                          <span>اولویت: {rec.priority}</span>
                          {rec.approved && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-emerald-700 font-semibold">مصوب و ابلاغ شد</span>
                            </>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleApproveRecommendation(rec.id)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap ${
                          rec.approved
                            ? "bg-slate-100 hover:bg-slate-200 text-slate-700"
                            : "bg-emerald-600 hover:bg-emerald-700 text-white"
                        }`}
                      >
                        {rec.approved ? <Check className="w-3.5 h-3.5" /> : <Send className="w-3.5 h-3.5" />}
                        <span>{rec.approved ? "لغو ابلاغ" : "تصویب و ابلاغ"}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: 6 Architectural Layers */}
      {selectedTab === "layers" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ARCHITECTURE_LAYERS.map((layer) => {
            const Icon = layer.icon;
            return (
              <div
                key={layer.id}
                className="bg-white rounded-2xl p-5 border border-slate-200/90 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-emerald-600" />
                    </div>
                    <span className="text-[11px] font-medium text-slate-500">{layer.stats}</span>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{layer.title}</h3>
                    <div className="text-[11px] font-mono text-slate-400 mt-0.5">{layer.subtitle}</div>
                    <p className="text-xs text-slate-600 leading-relaxed mt-2">{layer.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 3: Multi-Factor Comparative Unit Analysis */}
      {selectedTab === "units" && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 space-y-4">
            <div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                تحلیل همبستگی چندعاملی یگان‌های منتخب
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                مقایسه نمره عملکرد با ساعات آموزش و نرخ جابه‌جایی نیرو
              </p>
            </div>

            <div className="h-76 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={UNIT_PERFORMANCE_DATA} margin={{ top: 16, right: 10, left: 0, bottom: 16 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="unit" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#ffffff",
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)",
                      direction: "rtl",
                      textAlign: "right",
                      fontSize: "12px",
                    }}
                  />
                  <Legend verticalAlign="top" height={36} formatter={(val) => <span className="text-xs text-slate-700 mx-2">{val}</span>} />
                  <Bar name="نمره عملکرد" dataKey="performance" fill="#059669" radius={[6, 6, 0, 0]} maxBarSize={26} />
                  <Bar name="ساعات آموزش" dataKey="trainingHours" fill="#64748b" radius={[6, 6, 0, 0]} maxBarSize={26} />
                  <Bar name="نرخ جابه‌جایی (٪)" dataKey="turnover" fill="#e11d48" radius={[6, 6, 0, 0]} maxBarSize={26} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Collapsible Unit Accordion */}
          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
            <div className="p-4 border-b border-slate-100">
              <h4 className="text-xs font-bold text-slate-900">وضعیت تفکیکی یگان‌ها</h4>
            </div>
            <div className="divide-y divide-slate-100">
              {UNIT_PERFORMANCE_DATA.map((row, idx) => {
                const isOpen = expandedUnitIdx === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setExpandedUnitIdx(isOpen ? null : idx)}
                      className="w-full p-4 flex items-center justify-between gap-4 text-right hover:bg-slate-50/70 transition cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold text-slate-900">{row.unit}</div>
                        <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                          <span className={row.turnover > 20 ? "text-rose-700 font-semibold" : row.turnover > 10 ? "text-amber-700 font-semibold" : "text-emerald-700 font-semibold"}>
                            {row.turnover > 20 ? "ریسک بحرانی" : row.turnover > 10 ? "نیاز به پایش" : "مطلوب"}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">رضایت: {row.satisfaction}٪</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-sm font-mono tabular-nums font-bold text-slate-900">{row.performance}</span>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-100 bg-slate-50/40 px-5 py-3.5 grid grid-cols-3 gap-3 text-xs">
                        <div>
                          <span className="text-[11px] text-slate-400 block">پوشش آموزشی</span>
                          <span className="font-mono tabular-nums font-semibold text-emerald-700">{row.trainingHours} ساعت</span>
                        </div>
                        <div>
                          <span className="text-[11px] text-slate-400 block">نرخ جابه‌جایی</span>
                          <span className="font-mono tabular-nums font-semibold text-rose-700">{row.turnover}٪</span>
                        </div>
                        <div>
                          <span className="text-[11px] text-slate-400 block">اضافه‌کار ماهانه</span>
                          <span className="font-mono tabular-nums font-semibold text-slate-800">{row.overtimeHours} ساعت</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Data Ingestion */}
      {selectedTab === "data" && (
        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                ورود و همگام‌سازی داده‌ها
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                بارگذاری فایل‌های اکسل شاخص‌ها و وضعیت اتصال به وب‌سرویس‌های سازمانی
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => downloadSampleTemplate("personnel")}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>قالب کارکنان</span>
              </button>
              <button
                onClick={() => downloadSampleTemplate("unit_kpis")}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>قالب یگان‌ها</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="border border-dashed border-slate-300 rounded-2xl p-6 text-center space-y-3 bg-slate-50/40 flex flex-col items-center justify-center">
              <FileSpreadsheet className="w-8 h-8 text-emerald-600" />
              <div>
                <h4 className="font-bold text-slate-900 text-sm">بارگذاری فایل اکسل شاخص‌ها</h4>
                <p className="text-xs text-slate-500 mt-1">فرمت‌های مجاز: XLSX, XLS, CSV</p>
              </div>
              <button
                onClick={() => setIsIngestionModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg transition cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>بارگذاری و پردازش داده‌ها</span>
              </button>
            </div>

            <div className="divide-y divide-slate-100 border border-slate-200/80 rounded-2xl bg-white">
              {[
                { name: "سامانه ارزیابی عملکرد و شایستگی", status: "متصل", records: "۴۵,۲۰۰ رکورد" },
                { name: "سامانه آموزش و آزمون‌های هوشمند", status: "متصل", records: "۱۸,۷۰۰ دوره" },
                { name: "سامانه حضور و غیاب کارکنان", status: "متصل", records: "لحظه‌ای" },
                { name: "سامانه احکام و جابه‌جایی یگانی", status: "متصل", records: "روزانه" },
              ].map((conn, i) => (
                <div key={i} className="p-3.5 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-slate-900">{conn.name}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{conn.records}</div>
                  </div>
                  <span className="font-semibold text-emerald-700">{conn.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <ExcelDataIngestionModal />
    </div>
  );
}
