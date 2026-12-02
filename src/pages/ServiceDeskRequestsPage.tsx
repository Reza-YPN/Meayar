import { useState } from "react";
import {
  ClipboardList,
  Search,
  Filter,
  X,
  CheckCircle2,
  Clock,
  Check,
  Download,
  RefreshCw,
  ChevronDown,
  FileText,
  History,
  Paperclip,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

const REQUESTS = [
  {
    id: "۱۵۰۰۲۵۸۹۶",
    date: "۱۴۰۵/۱۲/۰۸",
    subject: "نامه اشتغال به کار",
    unit: "دبیرخانه",
    status: "درخواست شده",
    desc: "صدور گواهی اشتغال به کار خطاب به بانک سپه جهت امور تسهیلات مسکن.",
  },
  {
    id: "۱۵۰۰۲۳۲۵۸",
    date: "۱۴۰۵/۱۱/۰۶",
    subject: "درخواست وام ضروری",
    unit: "خدمات رفاهی",
    status: "در حال پیگیری",
    desc: "پرونده پس از تأیید فرماندهی کلانتری در صف بررسی اعتبارسنجی رفاهی قرار دارد.",
  },
  {
    id: "۱۵۰۰۰۲۵۸۶",
    date: "۱۴۰۵/۱۱/۰۵",
    subject: "تغییر شماره حساب واریز حقوق",
    unit: "پشتیبان پیشخوان",
    status: "رد شده",
    desc: "نقص مدرک: تصویر تأییدیه شبا به نام شخص متقاضی در پیوست بارگذاری نشده است.",
  },
  {
    id: "۱۵۰۰۰۱۲۵۸",
    date: "۱۴۰۵/۱۱/۰۴",
    subject: "تغییر کلمه عبور",
    unit: "پشتیبان پیشخوان",
    status: "تأیید شده",
    desc: "بازنشانی گذرواژه سامانه معیار انجام و پیامک فعال‌سازی ارسال گردید.",
  },
];

export function ServiceDeskRequestsPage() {
  const [modalState, setModalState] = useState<"none" | "history" | "attachments">("none");
  const [selectedReqId, setSelectedReqId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>("۱۵۰۰۲۵۸۹۶");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [toast, setToast] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const filtered = REQUESTS.filter((row) => {
    const matchesSearch =
      row.id.includes(searchTerm) ||
      row.subject.includes(searchTerm) ||
      row.unit.includes(searchTerm);
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "approved" && row.status === "تأیید شده") ||
      (statusFilter === "pending" &&
        (row.status === "در حال پیگیری" || row.status === "درخواست شده")) ||
      (statusFilter === "rejected" && row.status === "رد شده");
    return matchesSearch && matchesStatus;
  });

  const getStatusStyle = (status: string) => {
    if (status === "تأیید شده") return "text-emerald-700";
    if (status === "رد شده") return "text-rose-700";
    return "text-amber-700";
  };

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right" dir="rtl">
      {toast && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-3.5 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Calm Header */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5">
        <h1 className="text-base sm:text-lg font-black text-slate-900">
          پیگیری درخواست‌های میز خدمت
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          مشاهده وضعیت، تاریخچه گردش کار و پیوست‌های پرونده‌های ثبت‌شده
        </p>
      </div>

      {/* 3 Calm Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 font-medium">تأیید شده</div>
            <div className="text-2xl font-black text-emerald-700 font-mono tabular-nums mt-1">۵</div>
          </div>
          <div className="w-10 h-10 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 font-medium">در حال پیگیری</div>
            <div className="text-2xl font-black text-amber-600 font-mono tabular-nums mt-1">۶</div>
          </div>
          <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 font-medium">رد شده</div>
            <div className="text-2xl font-black text-rose-600 font-mono tabular-nums mt-1">۲</div>
          </div>
          <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center">
            <X className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Collapsible Requests List */}
      <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-black text-slate-900 text-sm flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-emerald-600" />
            فهرست پرونده‌ها
          </h2>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
              {[
                { id: "all", label: "همه" },
                { id: "approved", label: "تأیید شده" },
                { id: "pending", label: "در حال پیگیری" },
                { id: "rejected", label: "رد شده" },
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
                placeholder="جستجوی شماره یا موضوع..."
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
                        <span className="font-mono tabular-nums">شماره {row.id}</span>
                        <span aria-hidden="true">·</span>
                        <span>واحد: {row.unit}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{row.date}</span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={cn(
                      "text-xs font-bold shrink-0 self-end sm:self-center",
                      getStatusStyle(row.status)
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
                      <div className="px-11 pb-4 pt-3 border-t border-slate-100/80 bg-slate-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                        <p className="text-slate-600 leading-relaxed">{row.desc}</p>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => {
                              setSelectedReqId(row.id);
                              setModalState("history");
                            }}
                            className="inline-flex items-center gap-1.5 bg-white border border-slate-200 hover:border-emerald-300 text-slate-700 font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <History className="w-3.5 h-3.5 text-emerald-600" />
                            تاریخچه گردش کار
                          </button>
                          <button
                            onClick={() => {
                              setSelectedReqId(row.id);
                              setModalState("attachments");
                            }}
                            className="inline-flex items-center gap-1.5 bg-white border border-slate-200 hover:border-emerald-300 text-slate-700 font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <Paperclip className="w-3.5 h-3.5 text-slate-500" />
                            پیوست‌ها
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="p-8 text-center text-xs text-slate-500">
              درخواستی با این مشخصات یافت نشد.
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {modalState === "history" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4"
            onClick={() => setModalState("none")}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl w-full max-w-lg shadow-xl border border-slate-200 overflow-hidden"
            >
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-black text-slate-900">
                    تاریخچه گردش کار درخواست {selectedReqId}
                  </h2>
                  <p className="text-slate-500 text-xs mt-0.5">مراحل بررسی و تأیید پرونده</p>
                </div>
                <button
                  onClick={() => setModalState("none")}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6">
                <div className="relative border-r border-slate-200 pr-6 space-y-5 mr-2">
                  {[
                    { title: "۱. ثبت درخواست کارکنان", date: "۱۴۰۵/۰۵/۱۰", done: true, active: false },
                    { title: "۲. تأیید واحد منابع انسانی", date: "۱۴۰۵/۰۶/۱۰", done: true, active: false },
                    { title: "۳. تأیید فرماندهی کل", date: "۱۴۰۵/۰۶/۲۶", done: false, active: true },
                    { title: "۴. ارجاع به واحد خدمات رفاهی برای اجرا", date: "-", done: false, active: false },
                    { title: "۵. تکمیل درخواست و ارجاع به بایگانی", date: "-", done: false, active: false },
                  ].map((s, idx) => (
                    <div key={idx} className="relative flex items-center justify-between">
                      <div
                        className={cn(
                          "absolute -right-[31px] w-4 h-4 rounded-full flex items-center justify-center border-2",
                          s.done
                            ? "bg-emerald-600 border-emerald-600 text-white"
                            : s.active
                            ? "bg-white border-emerald-600"
                            : "bg-white border-slate-300"
                        )}
                      >
                        {s.done && <Check className="w-2.5 h-2.5" />}
                      </div>
                      <span
                        className={cn(
                          "text-xs font-bold",
                          s.done || s.active ? "text-slate-900" : "text-slate-400"
                        )}
                      >
                        {s.title}
                      </span>
                      <span className="text-slate-500 text-[11px] font-mono tabular-nums">{s.date}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setModalState("none")}
                  className="w-full bg-slate-900 text-white py-2.5 rounded-xl text-xs font-bold mt-7 hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  بستن
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {modalState === "attachments" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4"
            onClick={() => setModalState("none")}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl w-full max-w-2xl shadow-xl border border-slate-200 overflow-hidden"
            >
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-black text-slate-900">فایل‌های پیوست درخواست</h2>
                  <p className="text-slate-500 text-xs mt-0.5">مدارک بارگذاری‌شده در پرونده</p>
                </div>
                <button
                  onClick={() => setModalState("none")}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: "تعهدنامه_درخواست.pdf", type: "PDF · ۲۴۰ کیلوبایت" },
                    { name: "تأییدیه_فرماندهی.png", type: "PNG · ۱۸۵ کیلوبایت" },
                  ].map((f, i) => (
                    <div
                      key={i}
                      className="border border-slate-200/90 rounded-xl p-4 flex flex-col justify-between gap-4 bg-slate-50/50"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-emerald-700 shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-slate-800 text-xs truncate">{f.name}</h4>
                          <span className="text-[11px] text-slate-500 font-mono">{f.type}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => triggerToast(`دریافت فایل «${f.name}» آغاز شد.`)}
                          className="flex-1 bg-emerald-600 text-white py-2 rounded-lg text-xs font-bold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          دانلود
                        </button>
                        <button
                          onClick={() => triggerToast(`درخواست جایگزینی فایل «${f.name}» ثبت شد.`)}
                          className="flex-1 bg-white border border-slate-200 text-slate-700 py-2 rounded-lg text-xs font-bold hover:bg-slate-100 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          تغییر فایل
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setModalState("none")}
                  className="w-full bg-slate-900 text-white py-2.5 rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  بستن
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
