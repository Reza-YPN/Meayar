import React, { useState } from "react";
import {
  Phone,
  Clock,
  MessageSquare,
  CheckCircle,
  X,
  BookOpen,
  PlayCircle,
  HelpCircle,
  Compass,
  FileText,
  ShieldCheck,
  Send,
  ChevronDown,
  Video,
  Edit3,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { StepsGuideModal } from "../components/StepsGuideModal";
import { cn } from "../lib/utils";

export function SupportPage() {
  const [activeTab, setActiveTab] = useState<"ticket" | "guides" | "faq">("ticket");
  const [subject, setSubject] = useState("ارتباط با پشتیبانی");
  const [text, setText] = useState("");
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const [showTicketHistory, setShowTicketHistory] = useState(true);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);

  const [tickets, setTickets] = useState([
    {
      id: "TCK-8841",
      subject: "مغایرت در کارنامه پاییز - شاخص حضور در صحنه",
      date: "۱۴۰۵/۱۱/۱۵",
      status: "پاسخ داده شده توسط کمیسیون",
      isResolved: true,
    },
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    const newTicket = {
      id: `TCK-${Math.floor(1000 + Math.random() * 9000)}`,
      subject,
      date: "۱۴۰۵/۱۲/۱۸",
      status: "در حال بررسی توسط کارشناس پشتیبانی",
      isResolved: false,
    };

    setTickets((prev) => [newTicket, ...prev]);
    setShowSuccessToast(true);
    setText("");
    setTimeout(() => setShowSuccessToast(false), 5000);
  };

  const FAQS = [
    {
      q: "فرآیند ارزیابی عملکرد و نحوه اعتراض چگونه است؟",
      a: "فرآیند ارزیابی صرفاً نمره‌دهی نیست؛ در صورت وجود شاخص نیازمند بهبود، ابتدا مرحله خوداظهاری، سپس بررسی مربی و ارزیابی مجدد انجام می‌شود. در صورت تداوم مشکل، پرونده در کمیسیون تخصصی بررسی می‌گردد. همچنین در هر زمان امکان ثبت اعتراض رسمی در صفحه کارنامه وجود دارد.",
    },
    {
      q: "چگونه امتیازات عملکردی به خدمات رفاهی متصل می‌شوند؟",
      a: "با کسب نمرات بالا در شاخص‌های نتیجه‌محور و شرکت در دوره‌های مهارتی، امتیاز رفاهی به حساب شما منظور شده و مستقیماً اولویت رزرو اماکن اقامتی، تسهیلات بانکی و کارت حکمت را افزایش می‌دهد.",
    },
    {
      q: "مسیر شغلی بر چه اساسی تعیین می‌شود؟",
      a: "مسیر شغلی یک نقشه ثابت نیست، بلکه بر اساس سمت فعلی، سمت‌های قابل دستیابی (متصدی، کاردان، کارشناس، متخصص، مدیریتی) و شایستگی‌های موردنیاز، مسیر رشد و ارتقای فردی را ترسیم می‌کند.",
    },
    {
      q: "چرا برخی اطلاعات هویتی و پرسنلی در صفحه حساب کاربری قفل هستند؟",
      a: "به دلیل الزامات حقوقی و اسناد کارکنان، اطلاعات استخدامی و هویتی قفل هستند و هرگونه تغییر از طریق ثبت درخواست اصلاح اطلاعات در کارتابل میز خدمت انجام می‌شود.",
    },
  ];

  const SYSTEM_GUIDES = [
    {
      step: "گام ۱",
      title: "راهنمای پیشخوان و نمای کلی وضعیت",
      type: "ویدئوی ۳ دقیقه‌ای",
      icon: Video,
      desc: "آموزش گشت‌وگذار در سامانه، کارت‌های دسترسی سریع و پایش لحظه‌ای وضعیت فردی.",
    },
    {
      step: "گام ۲",
      title: "ارزیابی عملکرد، خوداظهاری و کمیسیون",
      type: "راهنمای تعاملی و متنی",
      icon: FileText,
      desc: "آشنایی با گردش کار ارتقای عملکرد: خوداظهاری، مربی، ارزیابی مجدد و اعتراض به شاخص‌ها.",
    },
    {
      step: "گام ۴",
      title: "آموزش هوشمند و رفع شکاف شایستگی",
      type: "ویدئوی ۵ دقیقه‌ای",
      icon: Video,
      desc: "چگونگی اتصال عملکرد به دوره‌های پیشنهادی و شرکت در آزمون‌های مهارتی.",
    },
    {
      step: "گام ۷",
      title: "میز خدمت الکترونیک و گردش کار درخواست‌ها",
      type: "راهنمای مصور",
      icon: BookOpen,
      desc: "نحوه ثبت ۵ مرحله‌ای درخواست‌ها، استعلامات اداری و دریافت گواهی‌های مهر شده دیجیتال.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right relative" dir="rtl">
      <AnimatePresence>
        {showSuccessToast && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-6 left-4 right-4 md:left-auto md:right-8 md:w-[440px] bg-white border border-emerald-200 rounded-2xl shadow-lg p-4 z-50 flex items-start gap-3"
          >
            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 text-xs">تیکت شما با موفقیت ثبت شد</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                پیام به کارتابل دبیرخانه پشتیبانی منتقل و کد پیگیری در تاریخچه ثبت گردید.
              </p>
            </div>
            <button
              onClick={() => setShowSuccessToast(false)}
              className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Calm Header */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <h1 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-emerald-600" />
              مرکز پشتیبانی و راهنمای جامع سامانه
            </h1>
            <p className="text-slate-500 text-xs flex items-center gap-1.5 mt-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              دبیرخانه کمیسیون شنبه تا چهارشنبه از ساعت ۷ الی ۱۴ پاسخگوی کارکنان است.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5 flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] text-slate-500 font-medium">تلفن پشتیبانی ۲۴ ساعته</div>
              <div className="text-sm font-black text-slate-900 font-mono tabular-nums">
                ۰۲۱ - ۹۱۰۳۰۰۰۰
              </div>
            </div>
          </div>
        </div>

        {/* Calm Segmented Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-fit">
          {[
            { id: "ticket", label: "ارسال تیکت و پیام", icon: MessageSquare },
            { id: "guides", label: "راهنماهای سامانه", icon: PlayCircle },
            { id: "faq", label: "پرسش‌های متداول", icon: HelpCircle },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as "ticket" | "guides" | "faq")}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap",
                  isActive
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                )}
              >
                <Icon className="w-4 h-4 text-emerald-600" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Ticket Form */}
        {activeTab === "ticket" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-2">
            <div className="lg:col-span-7 space-y-5">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    موضوع درخواست یا گزارش مغایرت <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 font-semibold"
                  >
                    <option value="ارتباط با پشتیبانی">ارتباط با پشتیبانی عمومی</option>
                    <option value="مغایرت در کارنامه عملکردی">مغایرت در کارنامه عملکردی و امتیازات</option>
                    <option value="گزارش خطا در میز خدمت">گزارش خطا یا عدم دریافت گواهی در میز خدمت</option>
                    <option value="درخواست بررسی کمیسیون">درخواست بررسی مجدد کمیسیون تخصصی</option>
                    <option value="پیشنهاد و انتقاد">پیشنهاد بهبود برای سکوی هوشمند</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    متن پیام و شرح مستندات <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="متن پیام خود را با جزئیات بنویسید..."
                    rows={5}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 placeholder-slate-400 leading-relaxed"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={!text.trim()}
                    className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-bold px-6 py-2.5 rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>ارسال به کمیسیون پشتیبانی</span>
                  </button>
                </div>
              </form>

              {/* Collapsible Ticket History */}
              <div className="border border-slate-200/80 rounded-xl overflow-hidden">
                <button
                  onClick={() => setShowTicketHistory((prev) => !prev)}
                  className="w-full p-3.5 bg-slate-50/70 flex items-center justify-between text-xs font-bold text-slate-800 cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-emerald-600" />
                    تاریخچه تیکت‌های ارسالی ({tickets.length})
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-slate-400 transition-transform",
                      showTicketHistory && "rotate-180"
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {showTicketHistory && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="divide-y divide-slate-100 overflow-hidden"
                    >
                      {tickets.map((t) => (
                        <div
                          key={t.id}
                          className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs bg-white"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-slate-500">{t.id}</span>
                              <span className="font-bold text-slate-800">{t.subject}</span>
                            </div>
                            <div className="text-[11px] text-slate-400 mt-1 font-mono tabular-nums">
                              {t.date}
                            </div>
                          </div>
                          <span
                            className={cn(
                              "text-[11px] font-bold shrink-0",
                              t.isResolved ? "text-emerald-700" : "text-amber-700"
                            )}
                          >
                            {t.status}
                          </span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-50/70 p-5 rounded-2xl border border-slate-200/80 space-y-4">
              <h3 className="font-black text-slate-900 text-sm">پشتیبانی و کمیسیون ارزیابی</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                ارتباط مستقیم میان کارکنان، ارزیابان و کمیسیون عالی برقرار است. تیکت‌های ثبت‌شده حداکثر ظرف ۴۸ ساعت اداری بررسی و نتیجه در مرکز اعلان‌ها اطلاع‌رسانی می‌شود.
              </p>
              <div className="pt-3 border-t border-slate-200/70 space-y-2 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>پیگیری محرمانه و منظم درخواست‌ها</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>امکان ارجاع مستقیم به کمیسیون تخصصی</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: System Guides */}
        {activeTab === "guides" && (
          <div className="space-y-5 pt-2">
            <div className="bg-slate-50 border border-slate-200/80 p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-emerald-700 shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-slate-900 text-sm">راهنمای فرآیندها و گام‌های سامانه</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    مشاهده مراحل، شایستگی‌ها و گردش کار ارزیابی با امکان ویرایش متون راهنما
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsGuideModalOpen(true)}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-colors shrink-0 cursor-pointer"
              >
                <Edit3 className="w-4 h-4" />
                <span>مشاهده و ویرایش راهنما</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SYSTEM_GUIDES.map((guide, i) => {
                const Icon = guide.icon;
                return (
                  <div
                    key={i}
                    className="bg-white p-5 rounded-2xl border border-slate-200/90 hover:border-emerald-300 transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-slate-500">
                        <span className="font-bold text-emerald-700">{guide.step}</span>
                        <span className="flex items-center gap-1">
                          <Icon className="w-3.5 h-3.5 text-slate-400" /> {guide.type}
                        </span>
                      </div>
                      <h4 className="font-black text-slate-900 text-sm">{guide.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{guide.desc}</p>
                    </div>

                    <button
                      onClick={() => setIsGuideModalOpen(true)}
                      className="flex items-center justify-center gap-2 w-full py-2 bg-slate-50 hover:bg-emerald-50 text-emerald-700 font-bold text-xs rounded-xl border border-slate-200 transition-colors cursor-pointer"
                    >
                      <PlayCircle className="w-4 h-4" />
                      <span>مشاهده راهنما و ویرایش متون</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 3: FAQ Accordion */}
        {activeTab === "faq" && (
          <div className="space-y-2.5 pt-2">
            {FAQS.map((faq, i) => {
              const isExpanded = expandedFaq === i;
              return (
                <div
                  key={i}
                  className="bg-white rounded-xl border border-slate-200/90 overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(isExpanded ? null : i)}
                    className="w-full p-4 flex items-center justify-between text-right text-xs font-bold text-slate-900 hover:bg-slate-50/70 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-slate-400 shrink-0 transition-transform",
                        isExpanded && "rotate-180 text-emerald-600"
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 pt-2 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/40">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <StepsGuideModal isOpen={isGuideModalOpen} onClose={() => setIsGuideModalOpen(false)} />
    </div>
  );
}
