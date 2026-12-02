import { Award, Flag, ChevronDown, ChevronRight, ChevronLeft, Search, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

const EARN_METHODS = [
  { id: 1, title: "آموزش آداب همسرداری", category: "آموزشی", points: 16, pointsLabel: "۱۶ امتیاز", status: "جدید", desc: "تکمیل ماژول خانواده و سلامت رفتاری با آزمون پایانی." },
  { id: 2, title: "آموزش گشت شبانه همراه با نکات ایمنی", category: "ماموریتی", points: 12, pointsLabel: "۱۲ امتیاز", status: "جدید", desc: "مرور دستورالعمل ایمنی گشت‌های خودرویی و موتوری شبانه." },
  { id: 3, title: "بازدید حداقل ۳ بار در هفته از پیشخوان ارزیابی عملکرد", category: "ماموریتی", points: 8, pointsLabel: "۸ امتیاز", status: "در حال انجام", desc: "رصد مستمر شاخص‌ها و وضعیت بهره‌وری فردی در طول هفته." },
  { id: 4, title: "حضور در رویداد اربعین حسینی", category: "عقیدتی", points: 10, pointsLabel: "۱۰ امتیاز", status: "در حال انجام", desc: "مشارکت فعال در برنامه‌های فرهنگی و خدماتی موکب یگان." },
  { id: 5, title: "دیدن راهنمای استفاده داشبورد ارزیابی عملکرد", category: "آموزشی", points: 4, pointsLabel: "۴ امتیاز", status: "در حال انجام", desc: "مطالعه راهنمای گام‌به‌گام تفسیر کارنامه و هدف‌گذاری." },
  { id: 6, title: "مشارکت اجتماعی به مبلغ ۱۰۰ هزار تومان", category: "سیستمی", points: 2, pointsLabel: "۲ امتیاز", status: "در حال انجام", desc: "حمایت از طرح‌های همیاری و مسئولیت اجتماعی فراجا." },
  { id: 7, title: "شارژ دو میلیون تومانی حکمت کارت", category: "رفاهی", points: 26, pointsLabel: "۲۶ امتیاز", status: "دریافت شده", desc: "امتیاز اختصاص‌یافته بابت فعالیت‌های رفاهی دوره قبل." },
  { id: 8, title: "آموزش گشت شبانه همراه با نکات تکمیلی", category: "آموزشی", points: 32, pointsLabel: "۳۲ امتیاز", status: "دریافت شده", desc: "گذراندن کارگاه تکمیلی تاکتیک گشت‌زنی و تعامل با شهروندان." },
  { id: 9, title: "کد هدیه پاداش فصل بهار (نوروز)", category: "تشویقی", points: 20, pointsLabel: "۲۰ امتیاز", status: "دریافت شده", desc: "امتیاز ویژه قدردانی فرماندهی در فصل بهار." },
  { id: 10, title: "ثبت بازخورد بهبود سیستم", category: "سیستمی", points: 1, pointsLabel: "۱ امتیاز", status: "دریافت شده", desc: "ارائه پیشنهاد اصلاحی برای تجربه کاربری پیشخوان معیار." },
];

export function BenefitsEarnPage() {
  const [claimedRows, setClaimedRows] = useState<number[]>([]);
  const [categoryFilter, setCategoryFilter] = useState("همه");
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(1);
  const [score, setScore] = useState(56);
  const [codeInput, setCodeInput] = useState("");
  const [showCodeBox, setShowCodeBox] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const handleClaim = (id: number, pts: number, title: string) => {
    if (claimedRows.includes(id)) return;
    setClaimedRows((prev) => [...prev, id]);
    setScore((prev) => prev + pts);
    setToast(`امتیاز «${title}» (+${pts}) با موفقیت ثبت شد.`);
    setTimeout(() => setToast(null), 4000);
  };

  const handleRedeemCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    setScore((prev) => prev + 10);
    setToast(`کد امتیاز «${codeInput.trim()}» تأیید شد (+۱۰ امتیاز).`);
    setCodeInput("");
    setShowCodeBox(false);
    setTimeout(() => setToast(null), 4000);
  };

  const filtered = EARN_METHODS.filter((row) => {
    const matchesCat = categoryFilter === "همه" || row.category === categoryFilter;
    const matchesSearch =
      row.title.includes(searchTerm) || row.category.includes(searchTerm);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right" dir="rtl">
      {toast && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-3.5 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Calm User Header */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-700 flex items-center justify-center font-black text-base shrink-0">
            م‌ی
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-black text-slate-900">
              کسب امتیازهای رفاهی و فعالیت‌های تشویقی
            </h1>
            <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500 mt-1">
              <span>محمدرضا یزدان‌پناه</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-700 font-semibold">ممتاز در شاخص نتیجه‌ای</span>
              <span aria-hidden="true">·</span>
              <span>کلانتری ۱۰۳ گاندی</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200/80 px-4 py-2.5 rounded-xl shrink-0">
          <div>
            <div className="text-[11px] text-slate-500 font-medium">موجودی امتیاز شما</div>
            <div className="font-black text-emerald-700 text-xl font-mono tabular-nums mt-0.5">
              {score}
            </div>
          </div>
        </div>
      </div>

      {/* 3 Calm Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-2xl font-black text-slate-900 font-mono tabular-nums">۵۴۱</div>
            <div className="text-slate-500 text-xs mt-1 font-medium">امتیازهای دریافت‌شده کل</div>
          </div>
          <div className="w-11 h-11 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-2xl font-black text-emerald-700 font-mono tabular-nums">
              {6 + claimedRows.length}
            </div>
            <div className="text-slate-500 text-xs mt-1 font-medium">هدف‌های انجام‌شده</div>
          </div>
          <div className="w-11 h-11 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center">
            <Flag className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-2xl font-black text-slate-900 font-mono tabular-nums">
              {Math.max(0, 6 - claimedRows.length)}
            </div>
            <div className="text-slate-500 text-xs mt-1 font-medium">هدف‌های در حال انجام</div>
          </div>
          <div className="w-11 h-11 bg-slate-100 text-slate-600 rounded-xl flex items-center justify-center">
            <Flag className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Collapsible Accordion List */}
      <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-600" />
            <h2 className="font-black text-slate-900 text-sm">فهرست فرصت‌های دریافت امتیاز</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="جستجو در عنوان..."
                className="bg-slate-50 border border-slate-200 rounded-xl py-2 pr-3 pl-8 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30 w-44"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium cursor-pointer focus:outline-none"
            >
              <option value="همه">همه دسته‌ها</option>
              <option value="آموزشی">آموزشی</option>
              <option value="ماموریتی">ماموریتی</option>
              <option value="عقیدتی">عقیدتی</option>
              <option value="سیستمی">سیستمی</option>
              <option value="رفاهی">رفاهی</option>
              <option value="تشویقی">تشویقی</option>
            </select>

            <button
              onClick={() => setShowCodeBox((prev) => !prev)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              ثبت کد امتیاز
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {showCodeBox && (
            <motion.form
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              onSubmit={handleRedeemCode}
              className="border-b border-slate-100 bg-slate-50/70 px-5 py-3 flex flex-col sm:flex-row items-center gap-3 overflow-hidden"
            >
              <input
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder="کد تشویقی دریافت‌شده از فرماندهی را وارد کنید..."
                className="flex-1 w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-2 rounded-xl transition-colors cursor-pointer shrink-0"
              >
                اعمال کد
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="divide-y divide-slate-100">
          {filtered.map((row) => {
            const isClaimed = row.status === "دریافت شده" || claimedRows.includes(row.id);
            const isOpen = expandedId === row.id;
            return (
              <div key={row.id} className="transition-colors hover:bg-slate-50/50">
                <div className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <button
                    onClick={() => setExpandedId(isOpen ? null : row.id)}
                    className="flex items-start gap-3 text-right flex-1 cursor-pointer"
                  >
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-slate-400 transition-transform mt-0.5 shrink-0",
                        isOpen && "rotate-180 text-emerald-600"
                      )}
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-slate-800 text-xs sm:text-sm">{row.title}</div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-1">
                        <span>{row.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums text-amber-700 font-bold">
                          {row.pointsLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={cn(
                            "font-semibold",
                            isClaimed
                              ? "text-slate-500"
                              : row.status === "جدید"
                              ? "text-emerald-700"
                              : "text-amber-700"
                          )}
                        >
                          {isClaimed ? "دریافت شده" : row.status}
                        </span>
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center justify-end shrink-0">
                    {isClaimed ? (
                      <span className="text-xs font-semibold text-slate-400 px-3 py-1.5 bg-slate-100 rounded-lg">
                        دریافت شده
                      </span>
                    ) : (
                      <button
                        onClick={() => handleClaim(row.id, row.points, row.title)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-1.5 rounded-lg transition-colors cursor-pointer"
                      >
                        دریافت امتیاز
                      </button>
                    )}
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="overflow-hidden"
                    >
                      <div className="px-11 pb-4 text-xs text-slate-600 leading-relaxed">
                        {row.desc}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between p-4 text-xs text-slate-500 gap-3 border-t border-slate-100 bg-slate-50/40">
          <span className="font-mono tabular-nums">نمایش ۱ تا {filtered.length} مورد</span>
          <div className="flex items-center gap-1.5">
            <button className="p-1.5 rounded-lg border border-slate-200 hover:bg-white transition disabled:opacity-40" disabled>
              <ChevronRight className="w-4 h-4" />
            </button>
            <span className="w-7 h-7 rounded-lg flex items-center justify-center bg-emerald-50 text-emerald-700 font-bold font-mono">
              ۱
            </span>
            <button className="p-1.5 rounded-lg border border-slate-200 hover:bg-white transition">
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
