import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { PerformancePrintPreviewModal, PrintPreviewButton } from "../components/performance/PerformancePrintPreviewModal";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  GraduationCap,
  ShieldAlert,
  X,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

const IMPROVEMENTS_DATA = [
  { name: "کاهش وقوع جرم در زمان هدف", بهار: 57, تابستان: 70, پاییز: 30 },
  { name: "رضایت شاکیان از مامور گشت", بهار: 18, تابستان: 55, پاییز: 85 },
  { name: "تماس‌های خبری پاسخ داده‌شده", بهار: 65, تابستان: 50, پاییز: 22 },
  { name: "زمان رسیدن سر صحنه", بهار: 38, تابستان: 78, پاییز: 68 },
  { name: "صحت گزارش‌های اولیه", بهار: 21, تابستان: 57, پاییز: 85 },
];

const METRICS = [
  {
    id: 1,
    title: "میانگین مدت زمان رسیدن سر صحنه از زمان تایید هدف",
    priority: "۳",
    unit: "دقیقه",
    weight: "۲۰٪",
    result: "۵۰",
    lastSeason: "۰٪",
    normal: "۱۰۰",
    orgAvg: "۱۸",
    effect: "کاهشی",
    effectDir: "down",
    score: "۵۰",
    welfarePoints: "۳",
    criteria: "نتیجه‌ای",
    action: "خود اظهاری"
  },
  {
    id: 2,
    title: "تعداد جرایم ثبت شده در محدوده",
    priority: "۴",
    unit: "تعداد",
    weight: "۳۵٪",
    result: "۵",
    lastSeason: "+۴۰٪",
    normal: "۵۰",
    orgAvg: "۱۵",
    effect: "کاهشی",
    effectDir: "down",
    score: "۴۷",
    welfarePoints: "۱",
    criteria: "عملکردی",
    action: "خود اظهاری"
  },
  {
    id: 3,
    title: "درصد وقوع جرم در منطقه",
    priority: "۴",
    unit: "درصد",
    weight: "۱۲٪",
    result: "۲۰",
    lastSeason: "-۱۰٪",
    normal: "۵۰",
    orgAvg: "۴۰",
    effect: "افزایشی",
    effectDir: "up",
    score: "۲۵",
    welfarePoints: "۰",
    criteria: "نتیجه‌ای",
    action: "کمیسیون"
  },
  {
    id: 4,
    title: "مهارت ارتباط موثر",
    priority: "۱",
    unit: "تعداد",
    weight: "۱۰٪",
    result: "۱۵",
    lastSeason: "۰٪",
    normal: "۲۴",
    orgAvg: "۱۸",
    effect: "افزایشی",
    effectDir: "up",
    score: "۱۲",
    welfarePoints: "۰",
    criteria: "رفتاری",
    action: "کمیسیون"
  },
  {
    id: 5,
    title: "درصد صحت گزارش اولیه",
    priority: "۲",
    unit: "درصد",
    weight: "۳۵٪",
    result: "۱۸",
    lastSeason: "-۲۰٪",
    normal: "۳۰",
    orgAvg: "۲۵",
    effect: "کاهشی",
    effectDir: "down",
    score: "۱۴",
    welfarePoints: "۰",
    criteria: "رفتاری",
    action: "کمیسیون"
  },
];

export function PerformanceImprovementsPage() {
  const [selectedMetricForFeedback, setSelectedMetricForFeedback] = useState<any>(null);
  const [expandedMetricId, setExpandedMetricId] = useState<number | null>(1);
  const [isObjectionOpen, setIsObjectionOpen] = useState(false);
  const [objectionToast, setObjectionToast] = useState(false);
  const [objectionScope, setObjectionScope] = useState("کل عملکرد");
  const [objectionReason, setObjectionReason] = useState("کمبود یا خرابی تجهیزات");
  const [objectionDetails, setObjectionDetails] = useState("");
  const printableRef = useRef<HTMLDivElement>(null);
  const [isPrintPreviewOpen, setIsPrintPreviewOpen] = useState(false);

  return (
    <div ref={printableRef} dir="rtl" className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200">
      {objectionToast && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl flex items-center justify-between gap-3 font-medium text-xs">
          <span>اعتراض شما با موفقیت ثبت شد.</span>
          <button onClick={() => setObjectionToast(false)} className="text-emerald-700 hover:text-emerald-900 font-bold px-2 cursor-pointer">×</button>
        </div>
      )}

      {/* Summary Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-base sm:text-lg font-bold text-slate-900">
              تحلیل نقاط نیازمند بهبود فصل گذشته
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              پایش شاخص‌های نیازمند ارتقا، بازخورد کمیسیون و دوره‌های جبرانی مرتبط
            </p>
          </div>
          <div className="flex items-center gap-2 print:hidden">
            <PrintPreviewButton onClick={() => setIsPrintPreviewOpen(true)} />
            <button
              onClick={() => setIsObjectionOpen(true)}
              className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>ثبت اعتراض</span>
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
          در فصل گذشته در شاخص‌هایی از جمله مهارت ارتباط موثر، درصد تحقق گشت‌زنی و دقت ثبت گزارش‌ها پایین‌تر از حد انتظار ارزیابی شده‌اید؛ پیشنهاد می‌شود با تکمیل اهداف تعیین‌شده و گذراندن دوره‌های مهارتی متناظر، امتیازات این محورها را ارتقا دهید.
        </p>
      </div>

      {/* Collapsible Accordion Metrics List */}
      <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-900">فهرست شاخص‌های نیازمند بهبود ({METRICS.length} مورد)</h2>
            <p className="text-xs text-slate-500 mt-0.5">برای مشاهده جزئیات وزن، حد معمول، میانگین سازمان و ثبت خوداظهاری روی هر ردیف کلیک کنید.</p>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {METRICS.map((row, idx) => {
            const isOpen = expandedMetricId === row.id;
            const numericScore = Number(row.score.replace(/[۰-۹]/g, d => "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(d)]));
            return (
              <div key={row.id}>
                <button
                  type="button"
                  onClick={() => setExpandedMetricId(isOpen ? null : row.id)}
                  className="w-full p-4 flex items-center justify-between gap-4 text-right hover:bg-slate-50/70 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs font-mono tabular-nums text-slate-400 w-5 shrink-0">{idx + 1}.</span>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-semibold text-slate-900 truncate">{row.title}</div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5 flex-wrap">
                        <span>ملاک: {row.criteria}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">وزن: {row.weight}</span>
                        <span aria-hidden="true">·</span>
                        <span>اقدام: {row.action}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`font-mono tabular-nums text-sm font-bold ${numericScore >= 50 ? "text-amber-700" : "text-rose-700"}`}>
                      نمره {row.score}
                    </span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 bg-slate-50/40 px-5 py-4 space-y-4 text-xs">
                    <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
                      <div>
                        <span className="text-[11px] text-slate-400 block">نتیجه</span>
                        <span className="font-mono tabular-nums font-semibold text-slate-800">{row.result} {row.unit}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-400 block">تغییر فصل قبل</span>
                        <span className={`font-mono tabular-nums font-semibold inline-flex items-center gap-0.5 ${row.lastSeason.includes("+") ? "text-emerald-700" : row.lastSeason === "۰٪" ? "text-slate-600" : "text-rose-600"}`}>
                          {row.lastSeason.includes("+") ? <ArrowUpRight className="w-3.5 h-3.5" /> : row.lastSeason !== "۰٪" ? <ArrowDownRight className="w-3.5 h-3.5" /> : null}
                          {row.lastSeason}
                        </span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-400 block">حد معمول / متوسط سازمان</span>
                        <span className="font-mono tabular-nums font-semibold text-slate-800">{row.normal} / {row.orgAvg}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-400 block">اثرگذاری و اولویت</span>
                        <span className="font-medium text-slate-700">{row.effect} · اولویت {row.priority}</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-400 block">امتیاز رفاهی</span>
                        <span className="font-mono tabular-nums font-semibold text-slate-800">{row.welfarePoints}</span>
                      </div>
                      <div className="flex items-center justify-end gap-2 col-span-2 sm:col-span-1">
                        <Link
                          to="/training?tab=remediation"
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold transition whitespace-nowrap"
                        >
                          آموزش
                        </Link>
                        <button
                          type="button"
                          onClick={() => setSelectedMetricForFeedback(row)}
                          className={`px-3 py-1.5 rounded-lg text-white font-semibold transition cursor-pointer whitespace-nowrap ${
                            row.action === "کمیسیون" ? "bg-rose-600 hover:bg-rose-700" : "bg-emerald-600 hover:bg-emerald-700"
                          }`}
                        >
                          {row.action}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Chart Card */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">نمودار مقایسه فصلی نقاط نیازمند بهبود</h3>
          <p className="text-xs text-slate-500 mt-0.5">روند تغییرات در فصول بهار، تابستان و پاییز</p>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={IMPROVEMENTS_DATA} margin={{ top: 16, right: 16, left: -12, bottom: 16 }} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#64748b" }} dy={8} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#64748b" }} />
              <Tooltip
                cursor={{ fill: "#f8fafc" }}
                contentStyle={{
                  backgroundColor: "#ffffff",
                  borderRadius: "12px",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)",
                  textAlign: "right",
                  direction: "rtl",
                  fontSize: "12px",
                }}
              />
              <Legend verticalAlign="top" height={36} formatter={(v) => <span className="text-xs font-medium text-slate-700 mx-2">{v}</span>} />
              <Bar dataKey="بهار" fill="#94a3b8" name="بهار" radius={[6, 6, 0, 0]} maxBarSize={24} />
              <Bar dataKey="تابستان" fill="#059669" name="تابستان" radius={[6, 6, 0, 0]} maxBarSize={24} />
              <Bar dataKey="پاییز" fill="#d97706" name="پاییز" radius={[6, 6, 0, 0]} maxBarSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Remediation Training CTA */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 text-right">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <h4 className="font-bold text-slate-900 text-sm">دوره‌های جبرانی و مهارت‌افزایی</h4>
            <p className="text-xs text-slate-500">
              تمامی دوره‌های ویدیویی، متنی و کارگاه‌های بهبود عملکرد در بخش آموزش و توسعه فردی متمرکز شده‌اند.
            </p>
          </div>
        </div>

        <Link
          to="/training?tab=remediation"
          className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2.5 rounded-lg transition shrink-0 whitespace-nowrap"
        >
          <span>مشاهده دوره‌های جبرانی</span>
          <ChevronLeft className="w-4 h-4" />
        </Link>
      </div>

      {/* Feedback Modal */}
      {selectedMetricForFeedback && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4" dir="rtl">
          <div className="bg-white rounded-2xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-sm">
                <span className="text-slate-500">{selectedMetricForFeedback.action} · </span>
                {selectedMetricForFeedback.title}
              </h3>
              <button onClick={() => setSelectedMetricForFeedback(null)} className="p-1.5 hover:bg-slate-100 rounded-lg transition cursor-pointer">
                <X className="w-4 h-4 text-slate-500" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto flex-1 space-y-4 text-xs">
              <div className="text-slate-600 leading-relaxed">
                ریشه‌های شناسایی‌شده: <strong className="text-rose-700">عدم طراحی مسیر گشت بر اساس جرم‌خیزی · نگرش واکنشی به مأموریت</strong>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-bold text-slate-900">نتیجه کمیسیون عالی ماده ۱۴۳</h4>
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 text-slate-700 leading-relaxed">
                  کمیسیون پس از تطبیق گزارش‌های سامانه با عملکرد واقعی، لزوم تغییر نگرش به حالت پیشگیرانه و طراحی مسیرهای گشت مبتنی بر تحلیل داده را پیش‌شرط ارتقای امتیاز دوره آتی می‌داند.
                </div>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-bold text-slate-900">نظر ارزیاب مستقیم</h4>
                <div className="border border-slate-200 p-3.5 rounded-xl text-slate-700 leading-relaxed">
                  نیاز به بازنگری در نظم کاری و ارتقای سرعت واکنش میدانی وجود دارد.
                </div>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-bold text-slate-900">دفاعیات و توضیحات شما</h4>
                <textarea
                  rows={3}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:outline-none focus:border-emerald-600 resize-none"
                  placeholder="توضیحات و ادله خود را جهت طرح در کمیسیون بنویسید..."
                />
              </div>

              <div className="border border-slate-200 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">سابقه خوداظهاری قبلی</span>
                  <span className="text-slate-400 font-mono" dir="ltr">۱۴۰۵/۷/۱۵ - ۱۲:۰۲</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  علت اصلی افت شاخص زمان رسیدن، ترافیک ساعات پیک و نیاز به شناسایی مسیرهای جایگزین بوده است.
                </p>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 flex items-center justify-end gap-2">
              <button
                onClick={() => setSelectedMetricForFeedback(null)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer"
              >
                انصراف
              </button>
              <button
                onClick={() => setSelectedMetricForFeedback(null)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg text-xs font-semibold transition cursor-pointer"
              >
                ذخیره
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Objection Modal */}
      {isObjectionOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4" dir="rtl">
          <div className="bg-white rounded-2xl border border-slate-200 w-full max-w-lg overflow-hidden">
            <div className="border-b border-slate-100 py-4 px-5 flex justify-between items-center">
              <h3 className="font-bold text-slate-900 text-sm">ثبت اعتراض</h3>
              <button onClick={() => setIsObjectionOpen(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-3 leading-relaxed">
                در هر فصل تنها ثبت یک اعتراض مجاز است و اعتراضات در کمیسیون بررسی می‌شوند.
              </p>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">محل اعتراض عملکردی</label>
                <select
                  value={objectionScope}
                  onChange={(e) => setObjectionScope(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs font-medium text-slate-800 focus:outline-none"
                >
                  <option value="کل عملکرد">کل عملکرد</option>
                  <option value="شاخص‌های رفتاری">شاخص‌های رفتاری</option>
                  <option value="شاخص‌های عملکردی">شاخص‌های عملکردی</option>
                  <option value="شاخص‌های نتیجه‌ای">شاخص‌های نتیجه‌ای</option>
                  <option value="میانگین مدت زمان رسیدن سر صحنه">میانگین مدت زمان رسیدن سر صحنه</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">علت اعتراض</label>
                <select
                  value={objectionReason}
                  onChange={(e) => setObjectionReason(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs font-medium text-slate-800 focus:outline-none"
                >
                  <option value="کمبود یا خرابی تجهیزات">کمبود یا خرابی تجهیزات</option>
                  <option value="ترافیک سنگین منطقه">ترافیک سنگین منطقه</option>
                  <option value="نقص در سامانه هوشمند GPS">نقص در سامانه هوشمند GPS</option>
                  <option value="دلایل شخصی و خانوادگی">دلایل شخصی و خانوادگی</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">جزئیات اعتراض</label>
                <textarea
                  rows={3}
                  value={objectionDetails}
                  onChange={(e) => setObjectionDetails(e.target.value)}
                  placeholder="جزئیات اعتراض خود را وارد نمایید..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none resize-none"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  onClick={() => setIsObjectionOpen(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg text-xs font-semibold transition cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  onClick={() => {
                    setIsObjectionOpen(false);
                    setObjectionToast(true);
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg text-xs font-semibold transition cursor-pointer"
                >
                  ذخیره
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <PerformancePrintPreviewModal
        isOpen={isPrintPreviewOpen}
        onClose={() => setIsPrintPreviewOpen(false)}
        sourceRef={printableRef}
        title="کارنامه عملکردی و تحلیل نقاط نیازمند بهبود"
        subtitle="پایش شاخص‌های نیازمند ارتقاء، دوره‌های آموزشی پیشنهادی و بازخوردهای فصلی"
      />
    </div>
  );
}
