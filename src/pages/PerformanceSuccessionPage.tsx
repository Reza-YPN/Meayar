import { useState, useRef, useMemo } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { SuccessionReadinessPanel } from "../components/SuccessionReadinessPanel";
import { PerformancePrintPreviewModal, PrintPreviewButton } from "../components/performance/PerformancePrintPreviewModal";

const CURRENT_COMPETENCIES = [
  { id: 1, title: "قاطعیت و اقتدار", importance: "کم", progress: "خیلی خوب", type: "محوری", indicators: ["درصد تحقق گشت زنی", "مدیریت زمان", "نظم در ورود و خروج"] },
  { id: 2, title: "استقامت و پایداری", importance: "زیاد", progress: "خوب", type: "عمومی", indicators: ["درصد تحقق گشت زنی", "دقت در ثبت گزارش", "نظم در ورود و خروج"] },
  { id: 3, title: "آگاهی اجتماعی", importance: "خیلی زیاد", progress: "قابل قبول", type: "تخصصی", indicators: ["نظم در ورود و خروج", "درصد تحقق گشت زنی", "دقت در ثبت گزارش"] },
  { id: 4, title: "مربی گری", importance: "متوسط", progress: "کسب نشده", type: "تخصصی", indicators: ["مهارت ارتباط موثر", "دقت در ثبت گزارش", "درصد تحقق گشت زنی"] },
  { id: 5, title: "نتیجه گرایی", importance: "خیلی کم", progress: "بسیار نیاز به تلاش", type: "محوری", indicators: ["درصد تحقق گشت زنی", "نظم در ورود و خروج", "دقت در ثبت گزارش"] },
  { id: 6, title: "توجه به جزییات", importance: "زیاد", progress: "نیازمند بهبود", type: "عمومی", indicators: ["دقت در ثبت گزارش", "درصد تحقق گشت زنی", "نظم در ورود و خروج"] },
  { id: 7, title: "استقلال", importance: "متوسط", progress: "خوب", type: "عمومی", indicators: ["دقت در ثبت گزارش", "نظم در ورود و خروج", "درصد تحقق گشت زنی"] },
  { id: 8, title: "گزارش کتبی", importance: "خیلی کم", progress: "قابل قبول", type: "محوری", indicators: ["درصد رضایت شاکیان", "دقت در ثبت گزارش", "درصد تحقق گشت زنی"] },
  { id: 9, title: "مدیریت تضاد", importance: "زیاد", progress: "کسب نشده", type: "محوری", indicators: ["دقت در ثبت گزارش", "درصد وقوع جرم در منطقه", "درصد تحقق گشت زنی"] },
  { id: 10, title: "مدیریت استرس", importance: "کم", progress: "خوب", type: "عمومی", indicators: ["دقت در ثبت گزارش", "درصد تحقق گشت زنی", "نظم در ورود و خروج"] },
];

const FUTURE_COMPETENCIES = [
  { id: 1, title: "انتقادپذیری و پذیرش اشتباه", importance: "کم", progress: "خیلی خوب", type: "محوری", indicators: ["درصد تحقق گشت زنی", "دقت در ثبت گزارش", "نظم در ورود و خروج"] },
  { id: 2, title: "فعال و پیگیر بودن", importance: "زیاد", progress: "کسب نشده", type: "عمومی", indicators: ["درصد تحقق گشت زنی", "دقت در ثبت گزارش", "نظم در ورود و خروج"] },
  { id: 3, title: "اعتماد به نفس", importance: "خیلی زیاد", progress: "کسب نشده", type: "تخصصی", indicators: ["نظم در ورود و خروج", "درصد تحقق گشت زنی", "دقت در ثبت گزارش"] },
  { id: 4, title: "صبر، بردباری و خویشتن داری", importance: "متوسط", progress: "کسب نشده", type: "تخصصی", indicators: ["نظم در ورود و خروج", "دقت در ثبت گزارش", "درصد تحقق گشت زنی"] },
  { id: 5, title: "اطاعت پذیری", importance: "خیلی کم", progress: "نیازمند بهبود", type: "محوری", indicators: ["درصد تحقق گشت زنی", "نظم در ورود و خروج", "دقت در ثبت گزارش"] },
  { id: 6, title: "تصمیم گیری", importance: "زیاد", progress: "بسیار نیاز به تلاش", type: "عمومی", indicators: ["دقت در ثبت گزارش", "درصد تحقق گشت زنی", "نظم در ورود و خروج"] },
  { id: 7, title: "نرم خویی و خوش اخلاقی", importance: "متوسط", progress: "کسب نشده", type: "عمومی", indicators: ["دقت در ثبت گزارش", "نظم در ورود و خروج", "درصد تحقق گشت زنی"] },
  { id: 8, title: "وقت شناسی و سرعت عمل", importance: "خیلی کم", progress: "کسب نشده", type: "محوری", indicators: ["نظم در ورود و خروج", "دقت در ثبت گزارش", "درصد تحقق گشت زنی"] },
  { id: 9, title: "نظم و انضباط", importance: "زیاد", progress: "کسب نشده", type: "محوری", indicators: ["دقت در ثبت گزارش", "نظم در ورود و خروج", "درصد تحقق گشت زنی"] },
  { id: 10, title: "توجه به جزئیات", importance: "کم", progress: "خوب", type: "عمومی", indicators: ["دقت در ثبت گزارش", "درصد تحقق گشت زنی", "نظم در ورود و خروج"] },
];

function getProgressTone(progress: string) {
  switch (progress) {
    case "خیلی خوب":
    case "خوب":
      return "text-emerald-700";
    case "قابل قبول":
      return "text-amber-700";
    case "نیازمند بهبود":
    case "بسیار نیاز به تلاش":
      return "text-rose-700";
    default:
      return "text-slate-500";
  }
}

export function PerformanceSuccessionPage() {
  const printableRef = useRef<HTMLDivElement>(null);
  const [isPrintPreviewOpen, setIsPrintPreviewOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState<"current" | "future">("current");
  const [statusFilter, setStatusFilter] = useState<"all" | "achieved" | "gap">("all");
  const [expandedId, setExpandedId] = useState<number | null>(1);

  const activeList = useMemo(() => {
    const base = activeGroup === "current" ? CURRENT_COMPETENCIES : FUTURE_COMPETENCIES;
    if (statusFilter === "achieved") {
      return base.filter((c) => c.progress === "خیلی خوب" || c.progress === "خوب" || c.progress === "قابل قبول");
    }
    if (statusFilter === "gap") {
      return base.filter((c) => c.progress === "کسب نشده" || c.progress === "نیازمند بهبود" || c.progress === "بسیار نیاز به تلاش");
    }
    return base;
  }, [activeGroup, statusFilter]);

  return (
    <div ref={printableRef} className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      {/* Calm Header Identity */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-500 flex-wrap">
            <span className="font-semibold text-emerald-700">شغل مصوب فعلی</span>
            <span aria-hidden="true">·</span>
            <span>ستوان‌دوم محمدرضا یزدان‌پناه</span>
            <span aria-hidden="true">·</span>
            <span>کلانتری ۱۰۳ گاندی</span>
          </div>
          <h1 className="text-base sm:text-lg font-bold text-slate-900">
            مامور ارشد گشت انتظامی و فوریت‌های ۱۱۰ · هدف جانشینی: سرتیم گشت موتوری
          </h1>
        </div>

        <div className="print:hidden shrink-0">
          <PrintPreviewButton onClick={() => setIsPrintPreviewOpen(true)} />
        </div>
      </div>

      {/* Succession Readiness Panel */}
      <SuccessionReadinessPanel />

      {/* Competency Group Switcher + Collapsible Accordion */}
      <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              ارزیابی شایستگی‌های سمت فعلی و جایگاه آینده
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              کسب عملکرد ممتاز در ۳ دوره متوالی زمان دستیابی به سمت آینده را تا ۵۰٪ کوتاه‌تر می‌کند.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs">
              <button
                type="button"
                onClick={() => {
                  setActiveGroup("current");
                  setExpandedId(1);
                }}
                className={`px-3 py-1.5 rounded-lg transition cursor-pointer whitespace-nowrap ${
                  activeGroup === "current" ? "bg-white text-slate-900 font-bold shadow-xs" : "text-slate-600 hover:text-slate-900 font-medium"
                }`}
              >
                شایستگی سمت فعلی ({CURRENT_COMPETENCIES.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveGroup("future");
                  setExpandedId(1);
                }}
                className={`px-3 py-1.5 rounded-lg transition cursor-pointer whitespace-nowrap ${
                  activeGroup === "future" ? "bg-white text-slate-900 font-bold shadow-xs" : "text-slate-600 hover:text-slate-900 font-medium"
                }`}
              >
                شایستگی سمت آینده ({FUTURE_COMPETENCIES.length})
              </button>
            </div>

            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-[11px]">
              {[
                { id: "all", label: "همه" },
                { id: "achieved", label: "کسب‌شده" },
                { id: "gap", label: "نیازمند ارتقا" },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStatusFilter(f.id as any)}
                  className={`px-2.5 py-1 rounded-lg transition cursor-pointer whitespace-nowrap ${
                    statusFilter === f.id ? "bg-white text-slate-900 font-bold shadow-xs" : "text-slate-600 hover:text-slate-900 font-medium"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {activeList.map((row) => {
            const isOpen = expandedId === row.id;
            return (
              <div key={row.id}>
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : row.id)}
                  className="w-full p-4 flex items-center justify-between gap-4 text-right hover:bg-slate-50/70 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs font-mono tabular-nums text-slate-400 w-5 shrink-0">{row.id}.</span>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-semibold text-slate-900 truncate">{row.title}</div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                        <span>نوع: {row.type}</span>
                        <span aria-hidden="true">·</span>
                        <span>اهمیت: {row.importance}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`text-xs font-semibold ${getProgressTone(row.progress)}`}>
                      {row.progress}
                    </span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 bg-slate-50/40 px-5 py-3.5 text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">شاخص‌های عملکردی مرتبط: </span>
                    {row.indicators.join(" · ")}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <PerformancePrintPreviewModal
        isOpen={isPrintPreviewOpen}
        onClose={() => setIsPrintPreviewOpen(false)}
        sourceRef={printableRef}
        title="کارنامه تحلیل شایستگی و مسیر جانشین‌پروری"
        subtitle="ارزیابی آمادگی ارتقای شغلی و شایستگی‌های سمت فعلی و هدف"
      />
    </div>
  );
}
