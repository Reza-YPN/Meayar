import { useState, useRef } from "react";
import { TrendingUp, TrendingDown, ChevronDown, ChevronUp } from "lucide-react";
import { PerformancePrintPreviewModal, PrintPreviewButton } from "../components/performance/PerformancePrintPreviewModal";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const COMPARISON_SECTIONS = [
  {
    id: 1,
    title: "حضور و غیاب سیستمی",
    type: "نتیجه‌ای",
    unit: "ساعت",
    emp1Data: { priority: 1, weight: "۲٪", score: 900, change: "+۵۰٪", effect: "-۱۰٪", effectUp: false, finalScore: 125, level: 5 },
    emp2Data: { priority: 2, weight: "۲٪", score: 800, change: "+۵۰٪", effect: "+۵۰٪", effectUp: true, finalScore: 125, level: 4 },
  },
  {
    id: 2,
    title: "تعداد هدف‌های انجام شده",
    type: "عملکردی",
    unit: "تعداد",
    emp1Data: { priority: 1, weight: "۲٪", score: 900, change: "+۵۰٪", effect: "-۱۰٪", effectUp: false, finalScore: 125, level: 4 },
    emp2Data: { priority: 2, weight: "۲٪", score: 800, change: "+۵۰٪", effect: "+۵۰٪", effectUp: true, finalScore: 125, level: 5 },
  },
  {
    id: 3,
    title: "میانگین مدت زمان رسیدن سر صحنه",
    type: "رفتاری",
    unit: "دقیقه",
    emp1Data: { priority: 1, weight: "۲٪", score: 900, change: "+۵۰٪", effect: "-۱۰٪", effectUp: false, finalScore: 125, level: 5 },
    emp2Data: { priority: 2, weight: "۲٪", score: 800, change: "+۵۰٪", effect: "+۵۰٪", effectUp: true, finalScore: 125, level: 4 },
  },
];

export function ManagerComparePage() {
  const [emp1, setEmp1] = useState("سجاد فرج پور");
  const [emp2, setEmp2] = useState("محمدرضا یزدان پناه");
  const [expandedId, setExpandedId] = useState<number | null>(1);
  const printableRef = useRef<HTMLDivElement>(null);
  const [isPrintPreviewOpen, setIsPrintPreviewOpen] = useState(false);

  const chartData = [
    { season: "بهار ۱۴۰۵", [emp1]: 38, [emp2]: 82 },
    { season: "تابستان ۱۴۰۵", [emp1]: 58, [emp2]: 95 },
  ];

  return (
    <div ref={printableRef} dir="rtl" className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900">مقایسه تطبیقی دو نیرو</h2>
          <p className="text-xs text-slate-500 mt-0.5">بررسی همزمان شاخص‌های کلیدی عملکرد و روند فصلی</p>
        </div>
        <div className="print:hidden">
          <PrintPreviewButton onClick={() => setIsPrintPreviewOpen(true)} />
        </div>
      </div>

      {/* Selectors */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">نیروی اول</label>
          <select
            value={emp1}
            onChange={(e) => setEmp1(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-600 cursor-pointer"
          >
            <option value="سجاد فرج پور">سجاد فرج پور</option>
            <option value="بهار رستمی">بهار رستمی</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">نیروی دوم</label>
          <select
            value={emp2}
            onChange={(e) => setEmp2(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-600 cursor-pointer"
          >
            <option value="محمدرضا یزدان پناه">محمدرضا یزدان پناه</option>
            <option value="محمد رمضانی">محمد رمضانی</option>
          </select>
        </div>
      </div>

      {/* Insight */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 space-y-1">
        <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
          خلاصه تحلیل مقایسه بین {emp1} و {emp2}
        </h4>
        <p className="text-xs text-slate-600 leading-relaxed">
          {emp1} عملکرد بالاتری از متوسط در شاخص‌های وقوع جرم و پشتیبانی نشان داده و {emp2} در سرعت عمل و حضور به موقع سر صحنه پیشتاز است.
        </p>
      </div>

      {/* Collapsible Comparison Sections */}
      <div className="bg-white rounded-2xl border border-slate-200/90 divide-y divide-slate-100 overflow-hidden">
        {COMPARISON_SECTIONS.map((sec) => {
          const isOpen = expandedId === sec.id;
          return (
            <div key={sec.id}>
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : sec.id)}
                className="w-full p-4 flex items-center justify-between gap-4 text-right hover:bg-slate-50/70 transition cursor-pointer"
              >
                <div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900">{sec.title}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    ملاک: {sec.type} · واحد: {sec.unit}
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0 text-xs font-mono tabular-nums">
                  <span className="text-slate-700 font-semibold">{emp1}: {sec.emp1Data.score}</span>
                  <span className="text-emerald-700 font-semibold">{emp2}: {sec.emp2Data.score}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-slate-100 bg-slate-50/40 p-5 grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                  {[
                    { name: emp1, data: sec.emp1Data },
                    { name: emp2, data: sec.emp2Data },
                  ].map((side, i) => (
                    <div key={i} className="bg-white rounded-xl border border-slate-200/80 p-4 space-y-2.5">
                      <div className="font-bold text-slate-900 border-b border-slate-100 pb-2">{side.name}</div>
                      <div className="grid grid-cols-2 gap-y-2">
                        <span className="text-slate-500">اولویت و وزن</span>
                        <span className="font-mono tabular-nums font-semibold text-slate-800">{side.data.priority} · {side.data.weight}</span>
                        <span className="text-slate-500">عملکرد و تغییر</span>
                        <span className="font-mono tabular-nums font-semibold text-emerald-700 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" /> {side.data.score} ({side.data.change})
                        </span>
                        <span className="text-slate-500">اثرگذاری</span>
                        <span className={`font-mono tabular-nums font-semibold flex items-center gap-1 ${side.data.effectUp ? "text-emerald-700" : "text-rose-600"}`}>
                          {side.data.effectUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {side.data.effect}
                        </span>
                        <span className="text-slate-500">نمره نهایی و رفاهی</span>
                        <span className="font-mono tabular-nums font-bold text-slate-900">{side.data.finalScore} · امتیاز {side.data.level}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Clean Recharts Comparison Chart */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-sm">نمودار بهره‌وری ادوار گذشته</h3>
          <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> روند صعودی
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 12, right: 16, left: 0, bottom: 8 }} barGap={8}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="season" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
              <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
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
              <Legend verticalAlign="top" height={32} formatter={(v) => <span className="text-xs text-slate-700 mx-2">{v}</span>} />
              <Bar dataKey={emp1} fill="#64748b" radius={[6, 6, 0, 0]} maxBarSize={42} />
              <Bar dataKey={emp2} fill="#059669" radius={[6, 6, 0, 0]} maxBarSize={42} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <PerformancePrintPreviewModal
        isOpen={isPrintPreviewOpen}
        onClose={() => setIsPrintPreviewOpen(false)}
        sourceRef={printableRef}
        title={`مقایسه تطبیقی عملکرد: ${emp1} و ${emp2}`}
        subtitle="تحلیل شاخص‌های کارنامه عملکردی و روند بهره‌وری ادوار گذشته"
      />
    </div>
  );
}
