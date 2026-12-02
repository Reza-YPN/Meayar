import { useState } from "react";
import { History, Search, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

const HISTORY = [
  {
    id: 1,
    title: "آموزش آداب همسرداری",
    category: "آموزش توسعه‌محور",
    date: "۱۴۰۵/۱۲/۰۸",
    points: "+۵۰",
    issuer: "سیستمی",
    note: "اعمال خودکار پس از تکمیل آزمون پایانی دوره خانواده",
  },
  {
    id: 2,
    title: "دریافت بن خرید دو میلیون تومانی",
    category: "رفاهی (کمک‌هزینه)",
    date: "۱۴۰۵/۱۱/۰۶",
    points: "-۱۰",
    issuer: "مهدی احمدی",
    note: "کد تخفیف خرید از فروشگاه‌های زنجیره اتکا صادر و ارسال شد.",
  },
  {
    id: 3,
    title: "کد امتیاز تشویقی پاداش مدیر",
    category: "تشویقات",
    date: "۱۴۰۵/۱۱/۰۵",
    points: "+۲۰",
    issuer: "مدیر واحد",
    note: "قدردانی بابت مأموریت موفق گشت ویژه در محور شمال تهران",
  },
  {
    id: 4,
    title: "تور سه روزه سفر به شمال ایران",
    category: "رفاهی (سفر)",
    date: "۱۴۰۵/۱۱/۰۴",
    points: "-۲۰۰",
    issuer: "مهدی احمدی",
    note: "رزرو قطعی مجتمع اقامتی خزرآباد برای خانواده",
  },
];

export function BenefitsHistoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "earn" | "spend">("all");
  const [expandedId, setExpandedId] = useState<number | null>(1);

  const filtered = HISTORY.filter((item) => {
    const matchesSearch =
      item.title.includes(searchTerm) ||
      item.category.includes(searchTerm) ||
      item.issuer.includes(searchTerm);
    const matchesType =
      typeFilter === "all" ||
      (typeFilter === "earn" && item.points.startsWith("+")) ||
      (typeFilter === "spend" && item.points.startsWith("-"));
    return matchesSearch && matchesType;
  });

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right" dir="rtl">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5">
        <h1 className="text-base sm:text-lg font-black text-slate-900">
          تاریخچه تراکنش‌ها و امتیازات رفاهی
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          گزارش کامل امتیازات کسب‌شده و مزایای مصرف‌شده در کارنامه رفاهی
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-slate-500 text-xs font-medium">امتیازهای دریافت‌شده</div>
            <div className="text-2xl font-black text-slate-900 font-mono tabular-nums mt-1.5">
              ۵۴۱
            </div>
          </div>
          <span className="text-xs font-semibold text-emerald-700">تراکنش‌های مثبت</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-slate-500 text-xs font-medium">مزیت‌های استفاده‌شده</div>
            <div className="text-2xl font-black text-emerald-700 font-mono tabular-nums mt-1.5">
              ۵
            </div>
          </div>
          <span className="text-xs font-semibold text-slate-500">سفارش و تسهیلات</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-black text-slate-900 text-sm flex items-center gap-2">
            <History className="w-4 h-4 text-emerald-600" />
            سوابق ثبت‌شده
          </h2>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
              {[
                { id: "all", label: "همه" },
                { id: "earn", label: "دریافت امتیاز" },
                { id: "spend", label: "مصرف امتیاز" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setTypeFilter(tab.id as "all" | "earn" | "spend")}
                  className={cn(
                    "px-3 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap",
                    typeFilter === tab.id
                      ? "bg-white text-slate-900 shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="جستجو..."
                className="bg-slate-50 border border-slate-200 rounded-xl py-2 pr-3 pl-8 text-xs w-48 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            </div>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filtered.map((row) => {
            const isPositive = row.points.startsWith("+");
            const isOpen = expandedId === row.id;
            return (
              <div key={row.id} className="hover:bg-slate-50/50 transition-colors">
                <button
                  onClick={() => setExpandedId(isOpen ? null : row.id)}
                  className="w-full p-4 sm:px-5 flex items-center justify-between gap-4 text-right cursor-pointer"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-slate-400 transition-transform mt-0.5 shrink-0",
                        isOpen && "rotate-180 text-emerald-600"
                      )}
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-slate-800 text-xs sm:text-sm truncate">
                        {row.title}
                      </div>
                      <div className="flex items-center gap-2 flex-wrap text-[11px] text-slate-500 mt-1">
                        <span>{row.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{row.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>ثبت‌کننده: {row.issuer}</span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={cn(
                      "text-sm font-black font-mono tabular-nums shrink-0",
                      isPositive ? "text-emerald-700" : "text-rose-600"
                    )}
                  >
                    {row.points}
                  </span>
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
                      <div className="px-11 pb-4 text-xs text-slate-600 leading-relaxed">
                        {row.note}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="p-8 text-center text-xs text-slate-500">
              موردی با این مشخصات یافت نشد.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
