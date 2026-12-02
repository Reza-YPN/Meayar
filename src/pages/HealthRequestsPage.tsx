import { useState } from "react";
import { ClipboardList, Search, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

const REQUESTS = [
  {
    id: "۱۵۰۰۲۵۸۹۶",
    date: "۱۴۰۵/۱۲/۰۸",
    subject: "ارزیابی‌های سلامت کارکنان",
    unit: "طب کار",
    status: "تأیید شده",
    note: "نتیجه معاینات سالانه در پرونده الکترونیک بهداری ثبت و تأیید گردید.",
  },
  {
    id: "۱۵۰۰۲۲۳۵۸",
    date: "۱۴۰۵/۱۱/۰۶",
    subject: "سلامت روان کارکنان",
    unit: "روانشناسی",
    status: "در حال پیگیری",
    note: "پرونده جهت بررسی تخصصی و تعیین نوبت مشاوره به واحد روانشناسی ارجاع شده است.",
  },
];

export function HealthRequestsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [expandedId, setExpandedId] = useState<string | null>("۱۵۰۰۲۵۸۹۶");

  const filtered = REQUESTS.filter((item) => {
    const matchesSearch =
      item.id.includes(searchTerm) ||
      item.subject.includes(searchTerm) ||
      item.unit.includes(searchTerm);
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "approved" && item.status === "تأیید شده") ||
      (statusFilter === "pending" && item.status === "در حال پیگیری");
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right" dir="rtl">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5">
        <h1 className="text-base sm:text-lg font-black text-slate-900">
          درخواست‌های پزشکی و طب کار
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          پیگیری درخواست‌های ارزیابی سلامت، مشاوره روانشناسی و ارجاعات بهداری
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-black text-slate-900 text-sm flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-emerald-600" />
            لیست درخواست‌های ثبت‌شده
          </h2>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
              {[
                { id: "all", label: "همه" },
                { id: "approved", label: "تأیید شده" },
                { id: "pending", label: "در حال پیگیری" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setStatusFilter(tab.id)}
                  className={cn(
                    "px-3 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap",
                    statusFilter === tab.id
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
                placeholder="جستجو شماره یا موضوع..."
                className="bg-slate-50 border border-slate-200 rounded-xl py-2 pr-3 pl-8 text-xs w-52 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            </div>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filtered.map((row) => {
            const isOpen = expandedId === row.id;
            return (
              <div key={row.id} className="hover:bg-slate-50/50 transition-colors">
                <button
                  onClick={() => setExpandedId(isOpen ? null : row.id)}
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
                      <div className="font-bold text-slate-900 text-xs sm:text-sm">
                        {row.subject}
                      </div>
                      <div className="flex items-center gap-2 flex-wrap text-[11px] text-slate-500 mt-1">
                        <span className="font-mono tabular-nums">کد {row.id}</span>
                        <span aria-hidden="true">·</span>
                        <span>بخش: {row.unit}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{row.date}</span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={cn(
                      "text-xs font-bold shrink-0 self-end sm:self-center",
                      row.status === "تأیید شده" ? "text-emerald-700" : "text-amber-700"
                    )}
                  >
                    {row.status}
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
              درخواستی با این معیارها یافت نشد.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
