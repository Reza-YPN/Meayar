import { useState } from "react";
import {
  Bell,
  Settings,
  Gift,
  GraduationCap,
  ShieldAlert,
  CheckCircle2,
  Clock,
  Search,
  Trash2,
  CheckCheck,
  ChevronRight,
  ChevronDown,
  Building2,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";
import { cn } from "../lib/utils";

interface NotificationItem {
  id: string;
  category: "all" | "system" | "welfare" | "manager" | "training" | "operational";
  title: string;
  sender: string;
  description: string;
  date: string;
  time: string;
  isRead: boolean;
  priority: "urgent" | "important" | "normal";
  actionLabel?: string;
  actionPath?: string;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    category: "operational",
    title: "ابلاغ مأموریت راهبردی جدید یگانی",
    sender: "فرماندهی انتظامی کل / قرارگاه عملیات",
    description:
      "یک مأموریت جدید با عنوان «تحقق ۲۰ گشت‌زنی هدفمند شبانه در مناطق مستعد جرم» با اولویت بالا برای شما تعیین شده است.",
    date: "۱۴۰۵/۰۲/۱۸",
    time: "۰۹:۴۵",
    isRead: false,
    priority: "urgent",
    actionLabel: "مشاهده جزئیات مأموریت",
    actionPath: "/performance",
  },
  {
    id: "notif-2",
    category: "training",
    title: "پیشنهاد دوره هوشمند: ارتقای مهارت ارتباط مؤثر",
    sender: "مرکز آموزش و توسعه مهارت‌های هوشمند فراجا",
    description:
      "بر اساس تحلیل ماتریس شایستگی و شناسایی شکاف مهارتی در شاخص ارتباطی، دوره ۱۶ ساعته «مهارت گوش دادن فعال و مذاکره در صحنه» به شما پیشنهاد شده است.",
    date: "۱۴۰۵/۰۲/۱۷",
    time: "۱۴:۲۰",
    isRead: false,
    priority: "important",
    actionLabel: "مشاهده و ثبت‌نام در دوره",
    actionPath: "/training",
  },
  {
    id: "notif-3",
    category: "welfare",
    title: "واریز امتیاز عملکردی و بازگشایی ظرفیت زائرسرا",
    sender: "معاونت خدمات رفاهی و معیشتی",
    description:
      "با توجه به کسب نمره ۸۸ در ارزیابی فصل پاییز، ۳۲ امتیاز رفاهی به موجودی شما افزوده شد و دسترسی به ویلاهای ساحلی خزرآباد و زائرسرای مشهد فعال گردید.",
    date: "۱۴۰۵/۰۲/۱۵",
    time: "۱۱:۱۰",
    isRead: false,
    priority: "normal",
    actionLabel: "رزرو اقامتگاه رفاهی",
    actionPath: "/benefits",
  },
  {
    id: "notif-4",
    category: "manager",
    title: "پاسخ کمیسیون رسیدگی به اعتراض عملکرد",
    sender: "کمیسیون تخصصی ارزیابی عملکرد فراجا",
    description:
      "اعتراض شما به شاخص «میانگین مدت زمان رسیدن سر صحنه» بررسی و با ثبت مستندات ترافیکی، نمره شاخص از ۵۰ به ۷۲ اصلاح گردید.",
    date: "۱۴۰۵/۰۲/۱۲",
    time: "۱۶:۳۰",
    isRead: true,
    priority: "important",
    actionLabel: "مشاهده کارنامه اصلاح‌شده",
    actionPath: "/performance/improvements",
  },
  {
    id: "notif-5",
    category: "system",
    title: "تأیید صدور گواهی کسر از حقوق در میز خدمت",
    sender: "میز خدمت الکترونیک / دبیرخانه مرکزی",
    description:
      "درخواست شماره ۱۵۰۰۲۵۸۹۶ مبنی بر صدور گواهی کسر از حقوق برای بانک سپه توسط کارشناس تأیید و امضای الکترونیک صادر شد.",
    date: "۱۴۰۵/۰۲/۱۰",
    time: "۰۸:۱۵",
    isRead: true,
    priority: "normal",
    actionLabel: "دانلود گواهی مهر شده",
    actionPath: "/service-desk/requests",
  },
  {
    id: "notif-6",
    category: "system",
    title: "به‌روزرسانی امنیتی رمز عبور سامانه",
    sender: "مرکز فاوا و امنیت سایبری فراجا",
    description:
      "رمز عبور سازمانی شما با موفقیت تغییر یافت. در صورت عدم اقدام از جانب شما، فوراً به پشتیبانی اطلاع دهید.",
    date: "۱۴۰۵/۰۲/۰۸",
    time: "۱۹:۰۲",
    isRead: true,
    priority: "normal",
    actionLabel: "بررسی تنظیمات امنیتی",
    actionPath: "/profile",
  },
  {
    id: "notif-7",
    category: "operational",
    title: "ارزیابی دوره‌ای سلامت و طب کار",
    sender: "بهداری کل فراجا / اداره بهداشت و روان",
    description:
      "نوبت چک‌آپ دوره‌ای قلب و بینایی‌سنجی شما برای تاریخ ۲۵ اسفند در درمانگاه مرکزی ثبت شده است.",
    date: "۱۴۰۵/۰۲/۰۵",
    time: "۱۰:۰۰",
    isRead: true,
    priority: "important",
    actionLabel: "مشاهده پرونده سلامت",
    actionPath: "/health",
  },
];

export function NotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [filterReadStatus, setFilterReadStatus] = useState<"all" | "unread" | "urgent">("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>("notif-1");
  const navigate = useNavigate();

  const filteredNotifications = notifications.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch =
      item.title.includes(searchTerm) ||
      item.description.includes(searchTerm) ||
      item.sender.includes(searchTerm);

    let matchesStatus = true;
    if (filterReadStatus === "unread") matchesStatus = !item.isRead;
    if (filterReadStatus === "urgent") matchesStatus = item.priority === "urgent";

    return matchesCategory && matchesSearch && matchesStatus;
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, isRead: true })));
  };

  const toggleReadStatus = (id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isRead: !item.isRead } : item))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "system":
        return <Settings className="w-4 h-4 text-slate-600" />;
      case "welfare":
        return <Gift className="w-4 h-4 text-emerald-600" />;
      case "manager":
        return <Building2 className="w-4 h-4 text-slate-700" />;
      case "training":
        return <GraduationCap className="w-4 h-4 text-amber-600" />;
      case "operational":
        return <ShieldAlert className="w-4 h-4 text-rose-600" />;
      default:
        return <Bell className="w-4 h-4 text-slate-600" />;
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "system":
        return "سیستمی";
      case "welfare":
        return "رفاهی";
      case "manager":
        return "مدیریتی";
      case "training":
        return "آموزشی";
      case "operational":
        return "عملیاتی";
      default:
        return "";
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right" dir="rtl">
      {/* Calm Header */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/90 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-black text-slate-900">
              مرکز پیام‌ها و اطلاع‌رسانی‌ها
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              اطلاع‌رسانی‌های یکپارچه سیستمی، رفاهی، مدیریتی، آموزشی و عملیاتی
            </p>
          </div>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 font-bold rounded-xl text-xs transition-colors border border-emerald-200/80 cursor-pointer whitespace-nowrap"
          >
            <CheckCheck className="w-4 h-4" />
            علامت‌گذاری همه به عنوان خوانده‌شده ({unreadCount})
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/90 space-y-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {[
            { id: "all", label: "همه پیام‌ها" },
            { id: "operational", label: "عملیاتی و یگانی" },
            { id: "training", label: "آموزشی و مهارت" },
            { id: "welfare", label: "رفاهی و امتیازات" },
            { id: "manager", label: "مدیریتی و کمیسیون" },
            { id: "system", label: "سیستمی و میز خدمت" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={cn(
                "px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer",
                selectedCategory === tab.id
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="جستجو در عنوان، متن یا فرستنده..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-3 pr-9 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-full sm:w-auto justify-center">
            {[
              { id: "all", label: "همه" },
              { id: "unread", label: "خوانده‌نشده" },
              { id: "urgent", label: "فوری" },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterReadStatus(f.id as "all" | "unread" | "urgent")}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer",
                  filterReadStatus === f.id
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Collapsible Notifications Accordion List */}
      <div className="bg-white rounded-2xl border border-slate-200/90 divide-y divide-slate-100 overflow-hidden">
        {filteredNotifications.length === 0 ? (
          <div className="p-10 text-center">
            <Bell className="w-7 h-7 text-slate-300 mx-auto mb-2" />
            <h3 className="font-bold text-slate-700 text-xs">هیچ پیامی یافت نشد</h3>
            <p className="text-xs text-slate-400 mt-1">با معیارهای فعلی پیامی وجود ندارد.</p>
          </div>
        ) : (
          filteredNotifications.map((notif) => {
            const isOpen = expandedId === notif.id;
            return (
              <div
                key={notif.id}
                className={cn(
                  "transition-colors",
                  notif.isRead ? "bg-white" : "bg-emerald-50/25"
                )}
              >
                <div className="p-4 sm:px-5 flex items-start justify-between gap-3">
                  <button
                    onClick={() => setExpandedId(isOpen ? null : notif.id)}
                    className="flex items-start gap-3 text-right flex-1 min-w-0 cursor-pointer"
                  >
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-slate-400 transition-transform mt-1 shrink-0",
                        isOpen && "rotate-180 text-emerald-600"
                      )}
                    />
                    <div className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center shrink-0">
                      {getCategoryIcon(notif.category)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3
                          className={cn(
                            "text-xs sm:text-sm",
                            notif.isRead ? "font-semibold text-slate-700" : "font-black text-slate-900"
                          )}
                        >
                          {notif.title}
                        </h3>
                        {notif.priority === "urgent" && (
                          <span className="text-[11px] font-bold text-rose-700">· فوری</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 flex-wrap text-[11px] text-slate-500 mt-1">
                        <span>{getCategoryLabel(notif.category)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{notif.sender}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {notif.date} ({notif.time})
                        </span>
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => toggleReadStatus(notif.id)}
                      className={cn(
                        "p-2 rounded-lg transition-colors cursor-pointer",
                        notif.isRead
                          ? "text-slate-400 hover:text-emerald-600 hover:bg-slate-50"
                          : "text-emerald-700 bg-emerald-50 hover:bg-emerald-100"
                      )}
                      title={notif.isRead ? "علامت‌گذاری به عنوان خوانده‌نشده" : "خوانده شد"}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteNotification(notif.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                      title="حذف پیام"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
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
                      <div className="px-11 sm:pr-16 pb-4 pt-2 border-t border-slate-100/80 space-y-3">
                        <p className="text-xs text-slate-600 leading-relaxed">{notif.description}</p>
                        {notif.actionLabel && notif.actionPath && (
                          <button
                            onClick={() => navigate(notif.actionPath!)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3.5 py-1.5 rounded-xl transition-colors cursor-pointer"
                          >
                            <span>{notif.actionLabel}</span>
                            <ChevronRight className="w-3.5 h-3.5 rotate-180" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
