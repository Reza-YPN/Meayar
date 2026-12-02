import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  HeartPulse,
  Activity,
  UserCheck,
  AlertTriangle,
  ClipboardList,
  CheckCircle2,
  PieChart as PieChartIcon,
  Plus,
  Calendar,
  Clock,
  ShieldAlert,
  FileText,
  ChevronRight,
  ChevronDown,
  Search,
  Check,
  X,
  Timer,
  AlertCircle,
  Brain,
} from "lucide-react";
import { useRole } from "../context/RoleContext";
import { motion, AnimatePresence } from "motion/react";
import { PoliceEmotionalIntelligenceTab } from "../components/health/PoliceEmotionalIntelligenceTab";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { cn } from "../lib/utils";

const INITIAL_HEALTH_REQUESTS = [
  {
    id: 1,
    type: "معاینات ادواری سالانه",
    date: "۱۴۰۵/۰۵/۲۵",
    time: "۰۹:۳۰",
    status: "approved",
    statusText: "تأیید شده",
    doctor: "دکتر مهدوی (پزشک یگان)",
  },
  {
    id: 2,
    type: "کمیسیون عالی پزشکی (ارزیابی محدودیت خدمت)",
    date: "۱۴۰۵/۰۶/۱۰",
    time: "۱۱:۰۰",
    status: "pending",
    statusText: "در انتظار بررسی مدارک",
    doctor: "-",
  },
];

const HEALTH_STATUS_DATA = [
  { name: "سلامت کامل", value: 65, color: "#059669" },
  { name: "نیازمند مراقبت دوره‌ای", value: 25, color: "#d97706" },
  { name: "نیازمند اقدام درمانی", value: 10, color: "#e11d48" },
];

const HEALTH_ISSUES_DATA = [
  { name: "اسکلتی عضلانی", تعداد: 15 },
  { name: "بینایی", تعداد: 12 },
  { name: "قلبی عروقی", تعداد: 8 },
  { name: "شنوایی", تعداد: 5 },
  { name: "تنفسی", تعداد: 3 },
];

const SURVEY_QUESTIONS = [
  {
    id: "q1",
    category: "جسمانی",
    text: "در طول هفته چقدر احساس درد در ناحیه گردن، کمر یا مچ دست دارید؟",
    options: [
      { text: "اصلاً یا خیلی کم", score: 5 },
      { text: "گاهی اوقات به صورت خفیف", score: 3 },
      { text: "بسیار زیاد و آزاردهنده", score: 1 },
    ],
  },
  {
    id: "q2",
    category: "روانی",
    text: "میزان استرس و فشار روانی ناشی از محیط و حجم کار چقدر است؟",
    options: [
      { text: "کاملاً قابل مدیریت و مناسب", score: 5 },
      { text: "متوسط و گاهی آزاردهنده", score: 3 },
      { text: "بسیار شدید و فرساینده", score: 1 },
    ],
  },
  {
    id: "q3",
    category: "ارگونومی",
    text: "وضعیت نشستن، صندلی و ارگونومی میز کار خود را چگونه ارزیابی می‌کنید؟",
    options: [
      { text: "کاملاً استاندارد و راحت", score: 5 },
      { text: "نسبتاً مناسب ولی نیاز به بهبود", score: 3 },
      { text: "غیراستاندارد و آسیب‌رسان", score: 1 },
    ],
  },
  {
    id: "q4",
    category: "بینایی/شنوایی",
    text: "آیا علائمی نظیر خشکی چشم، تاری دید یا سنگینی شنوایی بعد از شیفت کاری دارید؟",
    options: [
      { text: "خیر، اصلاً علائمی ندارم", score: 5 },
      { text: "بله، گاهی خشکی یا خستگی خفیف", score: 3 },
      { text: "بله، علائم مداوم و آزاردهنده", score: 1 },
    ],
  },
];

const OFFICE_DRILLS = [
  {
    id: 1,
    title: "کشش گردن و رهاسازی شانه",
    issue: "درد گردن و شانه",
    duration: "۳۰ ثانیه",
    steps: [
      "سر را به آرامی به سمت راست خم کنید تا گوش به شانه نزدیک شود.",
      "پنج ثانیه نگه دارید، سپس برای سمت چپ تکرار کنید.",
      "شانه‌ها را به صورت دایره‌ای به سمت عقب بچرخانید.",
    ],
  },
  {
    id: 2,
    title: "ورزش مچ دست (سندرم تونل کارپال)",
    issue: "پیشگیری از درد مچ دست",
    duration: "۴۰ ثانیه",
    steps: [
      "دست خود را به جلو بکشید، انگشتان را به سمت بالا نگه دارید.",
      "با دست دیگر انگشتان را به آرامی به عقب بکشید تا کشش را حس کنید.",
      "سپس انگشتان را رو به پایین قرار داده و تمرین را تکرار کنید.",
    ],
  },
  {
    id: 3,
    title: "قاعده ۲۰-۲۰-۲۰ (استراحت چشم)",
    issue: "خستگی و تاری دید",
    duration: "۲۰ ثانیه",
    steps: [
      "هر ۲۰ دقیقه کار با مانیتور را متوقف کنید.",
      "به مدت ۲۰ ثانیه به نقطه‌ای در فاصله ۶ متری نگاه کنید.",
      "چند بار به آرامی پلک بزنید تا خشکی چشم برطرف شود.",
    ],
  },
];

const TOOLTIP_STYLE = {
  backgroundColor: "#ffffff",
  borderRadius: "12px",
  border: "1px solid #e2e8f0",
  boxShadow: "0 4px 12px -2px rgb(15 23 42 / 0.08)",
  fontSize: "12px",
  direction: "rtl" as const,
  textAlign: "right" as const,
};

function EmployeeView() {
  const [showSurvey, setShowSurvey] = useState(false);
  const [surveyStep, setSurveyStep] = useState(0);
  const [surveyAnswers, setSurveyAnswers] = useState<Record<string, number>>({});
  const [surveyResult, setSurveyResult] = useState<{
    score: number;
    level: string;
    color: string;
    desc: string;
  } | null>(null);
  const [lastSurveyText, setLastSurveyText] = useState("۳ ماه پیش");

  const [activeDrill, setActiveDrill] = useState<(typeof OFFICE_DRILLS)[0] | null>(null);
  const [drillTimer, setDrillTimer] = useState<number | null>(null);
  const [intervalId, setIntervalId] = useState<ReturnType<typeof setInterval> | null>(null);
  const [showDrills, setShowDrills] = useState(true);

  const [showRequestModal, setShowRequestModal] = useState(false);
  const [requestsList, setRequestsList] = useState(INITIAL_HEALTH_REQUESTS);
  const [newRequestType, setNewRequestType] = useState("معاینات ادواری سالانه");
  const [newRequestDate, setNewRequestDate] = useState("");
  const [newRequestTime, setNewRequestTime] = useState("");
  const [newRequestDesc, setNewRequestDesc] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 5000);
  };

  const handleAnswerSurvey = (score: number) => {
    const qId = SURVEY_QUESTIONS[surveyStep].id;
    const newAnswers = { ...surveyAnswers, [qId]: score };
    setSurveyAnswers(newAnswers);

    if (surveyStep < SURVEY_QUESTIONS.length - 1) {
      setSurveyStep(surveyStep + 1);
    } else {
      const totalScore = Object.values(newAnswers).reduce((a, b) => a + b, 0);
      const maxScore = SURVEY_QUESTIONS.length * 5;
      const pct = Math.round((totalScore / maxScore) * 100);

      let level = "عالی و ایده‌آل";
      let color = "text-emerald-700 bg-emerald-50 border-emerald-200";
      let desc =
        "وضعیت شاخص سلامت جسمانی و روانی شما در رده عالی قرار دارد. به همین روند خودمراقبتی ادامه دهید.";

      if (pct < 60) {
        level = "نیازمند اقدام درمانی فوری";
        color = "text-rose-700 bg-rose-50 border-rose-200";
        desc =
          "نتایج نشان‌دهنده فشارهای بالای ارگونومیک یا استرس شغلی است. توصیه می‌شود یک نوبت معاینه حضوری طب کار در کادر درمان یگان ثبت کنید.";
      } else if (pct < 85) {
        level = "مراقبت دوره‌ای و تمرینات اصلاحی";
        color = "text-amber-700 bg-amber-50 border-amber-200";
        desc =
          "سلامت عمومی شما در وضعیت متوسط قرار دارد. انجام تمرینات کششی روزانه و رعایت ارگونومی نشستن توصیه می‌شود.";
      }

      setSurveyResult({ score: pct, level, color, desc });
      setLastSurveyText("امروز (ثبت‌شده)");
    }
  };

  const resetSurvey = () => {
    setSurveyStep(0);
    setSurveyAnswers({});
    setSurveyResult(null);
    setShowSurvey(false);
  };

  const startDrillTimer = (drill: (typeof OFFICE_DRILLS)[0]) => {
    if (intervalId) clearInterval(intervalId);
    setActiveDrill(drill);

    const secs = drill.duration.includes("۳۰") ? 30 : drill.duration.includes("۴۰") ? 40 : 20;
    setDrillTimer(secs);

    const id = setInterval(() => {
      setDrillTimer((prev) => {
        if (prev !== null && prev > 1) {
          return prev - 1;
        } else {
          clearInterval(id);
          triggerToast(`تمرین «${drill.title}» با موفقیت به پایان رسید.`);
          return 0;
        }
      });
    }, 1000);
    setIntervalId(id);
  };

  const stopDrillTimer = () => {
    if (intervalId) clearInterval(intervalId);
    setIntervalId(null);
    setDrillTimer(null);
    setActiveDrill(null);
  };

  const handleAddRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRequestDate || !newRequestTime) {
      triggerToast("لطفاً تاریخ و ساعت مراجعه را انتخاب کنید.");
      return;
    }

    const newReq = {
      id: Date.now(),
      type: newRequestType,
      date: newRequestDate.replace(/-/g, "/"),
      time: newRequestTime,
      status: "pending",
      statusText: "در انتظار بررسی مدارک",
      doctor: "-",
    };

    setRequestsList([newReq, ...requestsList]);
    setShowRequestModal(false);
    setNewRequestDate("");
    setNewRequestTime("");
    setNewRequestDesc("");
    triggerToast(`درخواست نوبت «${newRequestType}» شما با موفقیت ثبت شد.`);
  };

  return (
    <div className="space-y-5" dir="rtl">
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white py-3 px-5 rounded-xl shadow-lg flex items-center gap-3 text-xs font-bold min-w-[300px] max-w-md justify-between"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{toastMessage}</span>
            </div>
            <button onClick={() => setToastMessage(null)} className="text-slate-400 hover:text-white p-1 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Calm Header */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <HeartPulse className="w-5 h-5 text-emerald-600" />
            سلامت و طب کار کارکنان
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            پایش خوداظهاری سلامت جسمانی، تمرینات اصلاحی ارگونومی و مدیریت نوبت‌های کمیسیون بهداری
          </p>
        </div>
        <button
          onClick={() => setShowRequestModal(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl font-bold text-xs transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          ثبت درخواست کمیسیون / نوبت معاینه
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          {/* Self-Assessment Survey */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center shrink-0">
                  <ClipboardList className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-black text-slate-900 text-sm">نظرسنجی خوداظهاری دوره‌ای سلامت</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    آخرین غربالگری ثبت‌شده: <span className="font-semibold text-emerald-700">{lastSurveyText}</span>
                  </p>
                </div>
              </div>
              {!showSurvey && (
                <button
                  onClick={() => {
                    setShowSurvey(true);
                    setSurveyStep(0);
                    setSurveyResult(null);
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl font-bold text-xs transition-colors cursor-pointer whitespace-nowrap"
                >
                  شروع ارزیابی جدید
                </button>
              )}
            </div>

            {showSurvey && !surveyResult && (
              <div className="bg-slate-50 border border-slate-200/80 p-5 rounded-xl">
                <div className="flex justify-between items-center mb-3 text-xs">
                  <span className="font-bold text-emerald-700">
                    بخش {SURVEY_QUESTIONS[surveyStep].category}
                  </span>
                  <span className="text-slate-500 font-mono tabular-nums">
                    سوال {surveyStep + 1} از {SURVEY_QUESTIONS.length}
                  </span>
                </div>

                <div className="w-full bg-slate-200 h-1.5 rounded-full mb-5 overflow-hidden">
                  <div
                    className="bg-emerald-600 h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${((surveyStep + 1) / SURVEY_QUESTIONS.length) * 100}%` }}
                  />
                </div>

                <p className="text-sm font-bold text-slate-800 mb-4 leading-relaxed">
                  {SURVEY_QUESTIONS[surveyStep].text}
                </p>

                <div className="grid grid-cols-1 gap-2.5">
                  {SURVEY_QUESTIONS[surveyStep].options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      onClick={() => handleAnswerSurvey(opt.score)}
                      className="w-full bg-white border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/30 p-3.5 rounded-xl text-right text-xs font-semibold text-slate-700 transition-colors flex justify-between items-center group cursor-pointer"
                    >
                      <span>{opt.text}</span>
                      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 rotate-180 transition-colors" />
                    </button>
                  ))}
                </div>

                <div className="flex justify-end mt-4">
                  <button
                    onClick={resetSurvey}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    انصراف و بستن
                  </button>
                </div>
              </div>
            )}

            {surveyResult && (
              <div className="bg-slate-50 border border-slate-200/80 p-5 rounded-xl space-y-4">
                <h4 className="font-black text-slate-900 text-sm">نتیجه خوداظهاری سلامت ثبت شد</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-white p-4 rounded-xl border border-slate-200/80 text-center">
                    <span className="text-[11px] text-slate-500 block mb-1">امتیاز کل سلامت</span>
                    <span className="text-2xl font-black text-emerald-700 font-mono tabular-nums">
                      {surveyResult.score}%
                    </span>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200/80 flex flex-col items-center justify-center sm:col-span-2 text-center">
                    <span className="text-[11px] text-slate-500 block mb-1">طبقه‌بندی وضعیت</span>
                    <span className={cn("text-xs font-bold px-3 py-1 rounded-lg border", surveyResult.color)}>
                      {surveyResult.level}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed bg-white p-4 rounded-xl border border-slate-200/80">
                  {surveyResult.desc}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                    <Check className="w-4 h-4" />
                    ذخیره‌شده در سوابق پزشکی یگان
                  </span>
                  <button
                    onClick={resetSurvey}
                    className="bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    تأیید و بستن
                  </button>
                </div>
              </div>
            )}

            {!showSurvey && !surveyResult && (
              <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-4 flex gap-3 text-xs text-slate-600 leading-relaxed">
                <AlertCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <p>
                  <strong className="text-slate-800">درباره خوداظهاری سلامت:</strong> این ارزیابی با هماهنگی بهداری فراجا طراحی شده و امکان تطبیق مأموریت‌های سنگین با وضعیت توانمندی جسمانی کارکنان را فراهم می‌کند.
                </p>
              </div>
            )}
          </div>

          {/* Collapsible Office Corrective Drills */}
          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
            <button
              onClick={() => setShowDrills((prev) => !prev)}
              className="w-full p-5 flex items-center justify-between text-right hover:bg-slate-50/60 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center shrink-0">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-black text-slate-900 text-sm">حرکات اصلاحی و نرمش‌های ارگونومیک اداری</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    تمرینات ۳۰ ثانیه‌ای برای پیشگیری از آسیب‌های اسکلتی و خستگی چشم
                  </p>
                </div>
              </div>
              <ChevronDown
                className={cn(
                  "w-4 h-4 text-slate-400 transition-transform shrink-0",
                  showDrills && "rotate-180"
                )}
              />
            </button>

            <AnimatePresence initial={false}>
              {showDrills && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden border-t border-slate-100"
                >
                  <div className="p-5">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {OFFICE_DRILLS.map((drill) => {
                        const isSelected = activeDrill?.id === drill.id;
                        return (
                          <div
                            key={drill.id}
                            className={cn(
                              "border rounded-xl p-4 flex flex-col justify-between transition-colors",
                              isSelected
                                ? "bg-emerald-50/50 border-emerald-300"
                                : "bg-slate-50/70 border-slate-200/80"
                            )}
                          >
                            <div>
                              <div className="flex justify-between items-center text-[11px] text-slate-500 mb-2">
                                <span className="font-medium">{drill.issue}</span>
                                <span className="font-mono tabular-nums flex items-center gap-1 text-emerald-700 font-semibold">
                                  <Timer className="w-3 h-3" /> {drill.duration}
                                </span>
                              </div>
                              <h3 className="font-bold text-slate-800 text-xs leading-relaxed">
                                {drill.title}
                              </h3>
                            </div>

                            {isSelected && drillTimer !== null ? (
                              <div className="mt-4 bg-white rounded-xl border border-emerald-200 p-3 space-y-2.5">
                                <div className="flex justify-between items-center text-xs">
                                  <span className="font-bold text-emerald-700">زمان باقی‌مانده</span>
                                  <span className="text-base font-black text-emerald-700 font-mono tabular-nums">
                                    {drillTimer}s
                                  </span>
                                </div>
                                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                  <div
                                    className="bg-emerald-600 h-1.5 rounded-full transition-all"
                                    style={{
                                      width: `${
                                        (drillTimer /
                                          (drill.duration.includes("۳۰")
                                            ? 30
                                            : drill.duration.includes("۴۰")
                                            ? 40
                                            : 20)) *
                                        100
                                      }%`,
                                    }}
                                  />
                                </div>
                                <button
                                  onClick={stopDrillTimer}
                                  className="w-full bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-bold py-1.5 rounded-lg transition-colors cursor-pointer"
                                >
                                  توقف تمرین
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => startDrillTimer(drill)}
                                className="w-full bg-white border border-slate-200 hover:border-emerald-300 hover:text-emerald-700 text-slate-700 text-xs font-bold py-2 rounded-xl transition-colors mt-4 cursor-pointer"
                              >
                                شروع مربی هوشمند
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {activeDrill && (
                      <div className="mt-4 bg-emerald-50/50 border border-emerald-200/80 p-4 rounded-xl">
                        <h4 className="font-bold text-emerald-900 text-xs mb-2.5 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          راهنمای گام‌به‌گام تمرین فعال:
                        </h4>
                        <ul className="space-y-2">
                          {activeDrill.steps.map((step, sIdx) => (
                            <li key={sIdx} className="text-xs text-slate-700 flex gap-2 items-start">
                              <span className="font-mono font-bold text-emerald-700">{sIdx + 1}.</span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5">
            <h3 className="font-black text-slate-900 text-sm flex items-center gap-2 mb-4">
              <UserCheck className="w-4 h-4 text-emerald-600" />
              مشخصات فیزیکی و بیومتریک
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/70">
                <span className="text-[11px] text-slate-500 block mb-1">گروه خونی</span>
                <span className="text-sm font-black text-slate-900 font-mono">O+</span>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/70">
                <span className="text-[11px] text-slate-500 block mb-1">قد و وزن</span>
                <span className="text-sm font-black text-slate-900 font-mono tabular-nums">182cm / 78kg</span>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/70 col-span-2 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-500 block mb-1">شاخص توده بدنی (BMI)</span>
                  <span className="text-sm font-black text-slate-900 font-mono tabular-nums">
                    23.5 <span className="text-emerald-700 text-xs font-sans font-semibold">(نرمال)</span>
                  </span>
                </div>
                <Activity className="w-5 h-5 text-emerald-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-5">
            <h3 className="font-black text-slate-900 text-sm mb-1 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-600" />
              نوبت‌ها و سوابق کمیسیون پزشکی
            </h3>
            <p className="text-xs text-slate-500 mb-4">مراجعات ثبت‌شده در بهداری یگان</p>

            <div className="space-y-3">
              {requestsList.map((req) => (
                <div key={req.id} className="bg-slate-50/70 border border-slate-200/80 p-3.5 rounded-xl space-y-2.5">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-bold text-slate-800 text-xs leading-relaxed">{req.type}</h4>
                    <span
                      className={cn(
                        "text-[11px] font-bold shrink-0",
                        req.status === "approved" ? "text-emerald-700" : "text-amber-700"
                      )}
                    >
                      {req.statusText}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-[11px] text-slate-500 font-mono tabular-nums pt-2 border-t border-slate-200/60">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" /> {req.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> {req.time}
                    </span>
                  </div>

                  {req.doctor !== "-" && (
                    <div className="text-[11px] text-slate-600 flex items-center justify-between pt-1">
                      <span>پزشک مسئول:</span>
                      <span className="font-bold text-slate-900">{req.doctor}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 space-y-2.5">
            <h4 className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-amber-600" />
              راهنمای کمیسیون بهداشت و درمان
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              کارکنان دارای محدودیت خدمتی موقت، موظف به ثبت درخواست ارزیابی مجدد در سامانه طب کار با پیوست مدارک بیمارستانی و معرفی فرماندهی مستقیم هستند.
            </p>
          </div>
        </div>
      </div>

      {/* Appointment Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-md overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-black text-sm text-slate-900 flex items-center gap-2">
                <HeartPulse className="w-4 h-4 text-emerald-600" />
                ثبت درخواست نوبت طب کار / کمیسیون
              </h3>
              <button
                onClick={() => setShowRequestModal(false)}
                className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddRequest} className="p-5 space-y-4 text-right">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  نوع معاینه / خدمت درمانی
                </label>
                <select
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                  value={newRequestType}
                  onChange={(e) => setNewRequestType(e.target.value)}
                >
                  <option value="معاینات ادواری سالانه">معاینات ادواری سالانه</option>
                  <option value="کمیسیون عالی پزشکی (ارزیابی محدودیت خدمت)">
                    کمیسیون عالی پزشکی (ارزیابی محدودیت خدمت)
                  </option>
                  <option value="تایید استعلاجی پزشک بیمارستان ناجا">
                    تایید استعلاجی پزشک بیمارستان ناجا
                  </option>
                  <option value="بررسی بینایی سنجی و دندانپزشکی تخصصی">
                    بررسی بینایی سنجی و دندانپزشکی تخصصی
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">تاریخ ترجیحی</label>
                  <input
                    type="date"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-mono"
                    value={newRequestDate}
                    onChange={(e) => setNewRequestDate(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">ساعت ترجیحی</label>
                  <input
                    type="time"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-mono"
                    value={newRequestTime}
                    onChange={(e) => setNewRequestTime(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">توضیحات (اختیاری)</label>
                <textarea
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30 resize-none min-h-[84px]"
                  placeholder="خلاصه سوابق یا درخواست..."
                  value={newRequestDesc}
                  onChange={(e) => setNewRequestDesc(e.target.value)}
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowRequestModal(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  ثبت درخواست
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function ManagerView() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [expandedEmpId, setExpandedEmpId] = useState<number | null>(2);

  const [personnelList, setPersonnelList] = useState([
    { id: 1, name: "سرگرد علی مرادی", code: "۱۲۴۵۸۹", squad: "دسته یکم عملیاتی", healthScore: "۷۲%", status: "needs_care", statusText: "نیاز به مراقبت دوره‌ای", issue: "فشارخون و عارضه قلبی خفیف", lastCheck: "۱ ماه پیش" },
    { id: 2, name: "ستوان دوم حسین احمدی", code: "۴۵۶۷۸۹", squad: "دسته دوم تدارکات", healthScore: "۴۵%", status: "needs_action", statusText: "نیازمند اقدام درمانی فوری", issue: "دیسک کمر شدید و محدودیت خدمتی", lastCheck: "۲ هفته پیش" },
    { id: 3, name: "استوار یکم مهدی کریمی", code: "۹۸۷۶۵۴", squad: "دسته سوم گشت", healthScore: "۹۵%", status: "healthy", statusText: "سلامت کامل", issue: "ندارد", lastCheck: "۳ ماه پیش" },
    { id: 4, name: "گروهبان یکم رضا عابدینی", code: "۳۴۵۶۷۸", squad: "دسته یکم عملیاتی", healthScore: "۸۸%", status: "healthy", statusText: "سلامت کامل", issue: "ندارد", lastCheck: "۴ ماه پیش" },
    { id: 5, name: "ستوان سوم علیرضا رضایی", code: "۵۶۷۸۹۰", squad: "پشتیبانی ستاد", healthScore: "۵۸%", status: "needs_action", statusText: "نیازمند اقدام درمانی فوری", issue: "عارضه شنوایی گوش چپ", lastCheck: "۱ هفته پیش" },
  ]);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedEmpForAction, setSelectedEmpForAction] = useState<(typeof personnelList)[0] | null>(null);
  const [referralHospital, setReferralHospital] = useState("بیمارستان ولیعصر ناجا");
  const [referralReason, setReferralReason] = useState("جهت درمان ارتوپدی تخصصی و ارزیابی کمیسیون عالی");

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 5000);
  };

  const handleSendReferral = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmpForAction) return;

    triggerToast(`برگه ارجاع الکترونیک برای «${selectedEmpForAction.name}» به «${referralHospital}» صادر شد.`);

    setPersonnelList((prev) =>
      prev.map((p) =>
        p.id === selectedEmpForAction.id
          ? { ...p, statusText: "ارجاع‌شده به بیمارستان", lastCheck: "امروز (ارجاع)" }
          : p
      )
    );

    setSelectedEmpForAction(null);
  };

  const handleApproveSickLeave = (emp: (typeof personnelList)[0]) => {
    triggerToast(`استعلاجی پزشکی ۷ روزه برای «${emp.name}» در کارتکس کارگزینی ثبت شد.`);
  };

  const filteredPersonnel = personnelList.filter((item) => {
    const matchesSearch =
      item.name.includes(searchTerm) || item.code.includes(searchTerm) || item.issue.includes(searchTerm);
    const matchesFilter = filterCategory === "all" || item.status === filterCategory;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-5" dir="rtl">
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white py-3 px-5 rounded-xl shadow-lg flex items-center gap-3 text-xs font-bold min-w-[300px] max-w-md justify-between"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{toastMessage}</span>
            </div>
            <button onClick={() => setToastMessage(null)} className="text-slate-400 hover:text-white p-1 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Calm Header */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5">
        <h1 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
          <HeartPulse className="w-5 h-5 text-emerald-600" />
          پنل پایش و بهداشت سلامت یگان
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          پایش نرخ غیبت استعلاجی، موارد نیازمند مراقبت ارگونومیک و صدور ارجاع تخصصی بیمارستانی
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-slate-500 text-xs font-medium">مجموع کارکنان ارزیابی‌شده</div>
            <div className="text-2xl font-black text-slate-900 font-mono tabular-nums mt-1.5">۱۴۵ نفر</div>
          </div>
          <div className="w-11 h-11 bg-slate-100 text-slate-700 rounded-xl flex items-center justify-center">
            <UserCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-slate-500 text-xs font-medium">نیازمند معاینه دوره‌ای</div>
            <div className="text-2xl font-black text-amber-600 font-mono tabular-nums mt-1.5">۳۶ نفر</div>
          </div>
          <div className="w-11 h-11 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
            <Activity className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-slate-500 text-xs font-medium">موارد پرخطر (اقدام درمانی)</div>
            <div className="text-2xl font-black text-rose-600 font-mono tabular-nums mt-1.5">۱۴ نفر</div>
          </div>
          <div className="w-11 h-11 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 lg:col-span-1">
          <h3 className="font-black text-slate-900 flex items-center gap-2 mb-5 text-sm">
            <PieChartIcon className="w-4 h-4 text-emerald-600" />
            تفکیک وضعیت سلامت یگان
          </h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={HEALTH_STATUS_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={78}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {HEALTH_STATUS_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={TOOLTIP_STYLE} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-2">
            {HEALTH_STATUS_DATA.map((item, index) => (
              <div key={index} className="flex items-center gap-1.5 text-[11px] text-slate-600">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 lg:col-span-2">
          <h3 className="font-black text-slate-900 flex items-center gap-2 mb-5 text-sm">
            <Activity className="w-4 h-4 text-emerald-600" />
            فراوانی علائم گزارش‌شده (طب کار)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={HEALTH_ISSUES_DATA} layout="vertical" margin={{ top: 0, right: 12, left: 16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#475569" }} width={95} />
                <Tooltip cursor={{ fill: "#f8fafc" }} contentStyle={TOOLTIP_STYLE} />
                <Bar dataKey="تعداد" radius={[0, 4, 4, 0]} barSize={20} fill="#059669" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Collapsible Personnel Health Accordion List */}
      <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3">
          <h3 className="font-black text-slate-900 text-sm flex items-center gap-2">
            <HeartPulse className="w-4 h-4 text-emerald-600" />
            فهرست پایش سلامت کارکنان
          </h3>

          <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full lg:w-auto">
            <div className="relative w-full sm:w-60">
              <input
                type="text"
                placeholder="جستجوی نام، کد یا عارضه..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pr-3 pl-9 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30 text-right"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>

            <select
              className="w-full sm:w-auto bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs font-medium cursor-pointer focus:outline-none"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="all">همه دسته‌ها</option>
              <option value="healthy">سلامت کامل</option>
              <option value="needs_care">نیازمند مراقبت دوره‌ای</option>
              <option value="needs_action">نیازمند اقدام درمانی</option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredPersonnel.map((emp) => {
            const isOpen = expandedEmpId === emp.id;
            return (
              <div key={emp.id} className="hover:bg-slate-50/50 transition-colors">
                <button
                  onClick={() => setExpandedEmpId(isOpen ? null : emp.id)}
                  className="w-full p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-right cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-slate-400 transition-transform mt-0.5 shrink-0",
                        isOpen && "rotate-180 text-emerald-600"
                      )}
                    />
                    <div>
                      <div className="font-bold text-slate-900 text-xs sm:text-sm">{emp.name}</div>
                      <div className="flex items-center gap-2 flex-wrap text-[11px] text-slate-500 mt-1">
                        <span className="font-mono tabular-nums">کد {emp.code}</span>
                        <span aria-hidden="true">·</span>
                        <span>{emp.squad}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={cn(
                            "font-semibold",
                            emp.status === "healthy"
                              ? "text-emerald-700"
                              : emp.status === "needs_care"
                              ? "text-amber-700"
                              : "text-rose-700"
                          )}
                        >
                          {emp.statusText}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                    <span className="text-xs font-black font-mono tabular-nums text-slate-800">
                      شاخص {emp.healthScore}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="overflow-hidden"
                    >
                      <div className="px-11 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs border-t border-slate-100/80 pt-3 bg-slate-50/40">
                        <div className="space-y-1 text-slate-600">
                          <div>
                            <strong className="text-slate-800">عارضه گزارش‌شده:</strong> {emp.issue}
                          </div>
                          <div>
                            <strong className="text-slate-800">آخرین غربالگری:</strong> {emp.lastCheck}
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => setSelectedEmpForAction(emp)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
                          >
                            صدور برگه ارجاع
                          </button>
                          {emp.status === "needs_action" && (
                            <button
                              onClick={() => handleApproveSickLeave(emp)}
                              className="bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 font-bold text-xs px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
                            >
                              تأیید استعلاجی
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {filteredPersonnel.length === 0 && (
            <div className="p-8 text-center text-slate-500 text-xs">
              هیچ موردی با این مشخصات یافت نشد.
            </div>
          )}
        </div>
      </div>

      {/* Hospital Referral Modal */}
      {selectedEmpForAction && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-md overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-black text-sm text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-600" />
                صدور برگه ارجاع پزشکی الکترونیکی
              </h3>
              <button
                onClick={() => setSelectedEmpForAction(null)}
                className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSendReferral} className="p-5 space-y-4 text-right">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 text-xs space-y-1.5">
                <div>
                  <span className="text-slate-500">نام همکار: </span>
                  <strong className="text-slate-900">{selectedEmpForAction.name}</strong>
                </div>
                <div>
                  <span className="text-slate-500">کد پرسنلی: </span>
                  <span className="font-mono tabular-nums text-slate-800">{selectedEmpForAction.code}</span>
                </div>
                <div>
                  <span className="text-slate-500">عارضه اصلی: </span>
                  <span className="font-semibold text-rose-700">{selectedEmpForAction.issue}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">بیمارستان مقصد ناجا</label>
                <select
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                  value={referralHospital}
                  onChange={(e) => setReferralHospital(e.target.value)}
                >
                  <option value="بیمارستان ولیعصر ناجا">بیمارستان ولیعصر ناجا (بخش قلب و عروق)</option>
                  <option value="بیمارستان الغدیر ناجا">بیمارستان الغدیر ناجا (بخش ارتوپدی و ستون فقرات)</option>
                  <option value="بیمارستان خانواده ناجا">بیمارستان خانواده ناجا (کلینیک گوش و حلق و بینی)</option>
                  <option value="کلینیک بهداری یگان امام علی (ع)">کلینیک بهداری یگان امام علی (ع)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">علت ارجاع و دستورات تشخیصی</label>
                <textarea
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30 resize-none min-h-[84px]"
                  value={referralReason}
                  onChange={(e) => setReferralReason(e.target.value)}
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedEmpForAction(null)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  تأیید و صدور ارجاع
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function HealthPage() {
  const { role } = useRole();
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get("tab") as "records" | "eq" | "appointments" | null;
  const currentTab = rawTab || "records";

  const handleTabChange = (newTab: "records" | "eq" | "appointments") => {
    setSearchParams({ tab: newTab });
  };

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5" dir="rtl">
      {/* Calm Segmented Sub-Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-1.5 grid grid-cols-1 sm:grid-cols-3 gap-1.5">
        <button
          onClick={() => handleTabChange("records")}
          className={cn(
            "flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap",
            currentTab === "records"
              ? "bg-emerald-600 text-white"
              : "text-slate-600 hover:bg-slate-100"
          )}
        >
          <HeartPulse className="w-4 h-4 shrink-0" />
          <span>۱. پرونده سلامت و بیومتریک</span>
        </button>

        <button
          onClick={() => handleTabChange("eq")}
          className={cn(
            "flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap",
            currentTab === "eq"
              ? "bg-emerald-600 text-white"
              : "text-slate-600 hover:bg-slate-100"
          )}
        >
          <Brain className="w-4 h-4 shrink-0" />
          <span>۲. هوش هیجانی و پایش روان‌شناختی</span>
        </button>

        <button
          onClick={() => handleTabChange("appointments")}
          className={cn(
            "flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap",
            currentTab === "appointments"
              ? "bg-emerald-600 text-white"
              : "text-slate-600 hover:bg-slate-100"
          )}
        >
          <Calendar className="w-4 h-4 shrink-0" />
          <span>۳. نوبت‌ها و کمیسیون بهداری</span>
        </button>
      </div>

      {currentTab === "eq" ? (
        <PoliceEmotionalIntelligenceTab />
      ) : role === "manager" ? (
        <ManagerView />
      ) : (
        <EmployeeView />
      )}
    </div>
  );
}
