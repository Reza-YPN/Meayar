import { useState } from "react";
import {
  Gift,
  Plane,
  ShoppingBag,
  CreditCard,
  ChevronDown,
  Search,
  Users,
  Award,
  BarChart as BarChartIcon,
  CheckCircle,
  Zap,
  Sparkles,
} from "lucide-react";
import { useRole } from "../context/RoleContext";
import { motion, AnimatePresence } from "motion/react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { cn } from "../lib/utils";

const INITIAL_HIGHLIGHT_REWARDS = [
  {
    id: 101,
    title: "سفر زیارتی همراه با خانواده به مشهد مقدس",
    category: "سفر",
    points: 12,
    claimed: false,
  },
  {
    id: 102,
    title: "وام ۱۰۰ میلیون تومانی ازدواج با بازپرداخت ۶۰ ماهه",
    category: "وام",
    points: 25,
    claimed: false,
  },
  {
    id: 103,
    title: "تخفیف ۴ میلیون تومانی خرید لوازم خانگی از فروشگاه‌های طرف قرارداد",
    category: "بن خرید",
    points: 14,
    claimed: false,
  },
  {
    id: 104,
    title: "وام ۷۰ میلیون تومانی بازپرداخت ۳۶ ماهه بهره ۲ درصد",
    category: "وام",
    points: 16,
    claimed: false,
  },
];

const INITIAL_SHOPPING_REWARDS = [
  { id: 1, title: "شارژ دو میلیون تومانی حکمت کارت", category: "بن خرید", points: 10, claimed: false },
  { id: 2, title: "بن خرید دو میلیون تومانی از فروشگاه‌های زنجیره اتکا", category: "بن خرید", points: 20, claimed: false },
  { id: 3, title: "تخفیف ۴ میلیون تومانی خرید لوازم خانگی از فروشگاه‌های طرف قرارداد", category: "بن خرید", points: 14, claimed: false },
  { id: 4, title: "کد تخفیف ۳۰ درصدی در نرم‌افزار خرید اعتباری سیبچه", category: "بن خرید", points: 8, claimed: true },
];

const INITIAL_LOAN_REWARDS = [
  { id: 5, title: "وام ۳۰۰ میلیون تومانی خرید خودرو با بازپرداخت ۶۰ ماهه", category: "وام", points: 50, claimed: false },
  { id: 6, title: "وام ۱۰۰ میلیون تومانی نگین فراپویا بانک سپه", category: "وام", points: 30, claimed: false },
  { id: 7, title: "وام ۱۰۰ میلیون تومانی ازدواج با بازپرداخت ۶۰ ماهه", category: "وام", points: 25, claimed: false },
  { id: 8, title: "وام ۲۵ میلیون تومانی بازپرداخت ۱۲ ماهه بهره ۴ درصد", category: "وام", points: 10, claimed: true },
];

const INITIAL_TRAVEL_REWARDS = [
  { id: 9, title: "سفر زیارتی همراه با خانواده به مشهد مقدس", category: "سفر", points: 12, claimed: false },
  { id: 10, title: "تور سه روزه سفر به شمال ایران", category: "سفر", points: 18, claimed: false },
  { id: 11, title: "کمک هزینه سفر زیارتی به کربلا برای اربعین حسینی", category: "سفر", points: 15, claimed: false },
  { id: 12, title: "تور ۵ روزه سفر به کیش", category: "سفر", points: 24, claimed: true },
];

const UNIT_POINTS_DISTRIBUTION = [
  { name: "عالی (بالای ۵۰)", value: 15, color: "#059669" },
  { name: "خوب (۳۰ تا ۵۰)", value: 25, color: "#475569" },
  { name: "متوسط (۱۰ تا ۳۰)", value: 35, color: "#d97706" },
  { name: "نیاز به تلاش (زیر ۱۰)", value: 25, color: "#94a3b8" },
];

const REWARDS_CLAIMED_DATA = [
  { name: "فروردین", بن_خرید: 12, وام: 2, سفر: 5 },
  { name: "اردیبهشت", بن_خرید: 15, وام: 3, سفر: 8 },
  { name: "خرداد", بن_خرید: 20, وام: 5, سفر: 12 },
  { name: "تیر", بن_خرید: 18, وام: 4, سفر: 15 },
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

function RewardCard({
  title,
  points,
  claimed,
  category,
  onClaim,
}: {
  title: string;
  points: number;
  claimed: boolean;
  category?: string;
  onClaim: () => void;
  key?: number;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border p-4 flex flex-col justify-between transition-colors min-h-[152px]",
        claimed
          ? "bg-slate-50/70 border-slate-200/80"
          : "bg-white border-slate-200/90 hover:border-emerald-300"
      )}
    >
      <div>
        <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2">
          <span className="font-semibold text-slate-600">{category}</span>
          <span className="font-mono tabular-nums font-bold text-amber-700">
            {points} امتیاز
          </span>
        </div>
        <h4 className="font-bold text-slate-800 text-xs leading-relaxed text-right">
          {title}
        </h4>
      </div>

      <div className="border-t border-slate-100 pt-3 mt-4 flex items-center justify-between">
        <span className="text-[11px] text-slate-500">
          {claimed ? "وضعیت: تخصیص‌یافته" : "قابل دریافت"}
        </span>

        {claimed ? (
          <span className="inline-flex items-center gap-1 text-emerald-700 text-[11px] font-bold">
            <CheckCircle className="w-3.5 h-3.5" />
            دریافت شده
          </span>
        ) : (
          <button
            onClick={onClaim}
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            دریافت پاداش
          </button>
        )}
      </div>
    </div>
  );
}

function EmployeeView() {
  const [score, setScore] = useState(128);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("همه");
  const [statusFilter, setStatusFilter] = useState("همه");
  const [sortBy, setSortBy] = useState("default");

  const [highlightRewards, setHighlightRewards] = useState(INITIAL_HIGHLIGHT_REWARDS);
  const [shoppingRewards, setShoppingRewards] = useState(INITIAL_SHOPPING_REWARDS);
  const [loanRewards, setLoanRewards] = useState(INITIAL_LOAN_REWARDS);
  const [travelRewards, setTravelRewards] = useState(INITIAL_TRAVEL_REWARDS);

  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);
  const [completedMissions, setCompletedMissions] = useState<number[]>([]);
  const [showMissions, setShowMissions] = useState(true);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    highlights: true,
    shopping: true,
    loans: false,
    travel: false,
  });

  const toggleSection = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const showToast = (message: string, type: "success" | "error" | "info") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4500);
  };

  const handleClaimReward = (id: number, title: string, costPoints: number) => {
    const allRewards = [...highlightRewards, ...shoppingRewards, ...loanRewards, ...travelRewards];
    const target = allRewards.find((r) => r.id === id);
    if (target?.claimed) {
      showToast("این جایزه قبلاً توسط شما دریافت شده است.", "info");
      return;
    }

    if (score < costPoints) {
      showToast(
        `امتیاز شما کافی نیست. برای این پاداش نیاز به ${costPoints} امتیاز دارید. (امتیاز فعلی شما: ${score})`,
        "error"
      );
      return;
    }

    setScore((prev) => prev - costPoints);

    const updateClaimed = (list: typeof INITIAL_HIGHLIGHT_REWARDS) =>
      list.map((r) => (r.id === id ? { ...r, claimed: true } : r));

    setHighlightRewards(updateClaimed);
    setShoppingRewards(updateClaimed);
    setLoanRewards(updateClaimed);
    setTravelRewards(updateClaimed);

    showToast(
      `درخواست شما برای «${title}» ثبت شد و حواله الکترونیکی به پرونده شما الصاق گردید.`,
      "success"
    );
  };

  const handleCompleteMission = (id: number, rewardPoints: number, name: string) => {
    if (completedMissions.includes(id)) return;
    setCompletedMissions((prev) => [...prev, id]);
    setScore((prev) => prev + rewardPoints);
    showToast(`مأموریت رفاهی «${name}» انجام شد و +${rewardPoints} امتیاز به حساب شما افزوده گردید.`, "success");
  };

  const processList = (list: typeof INITIAL_HIGHLIGHT_REWARDS) => {
    let result = list.filter((r) => r.title.toLowerCase().includes(searchTerm.toLowerCase()));

    if (statusFilter === "received") {
      result = result.filter((r) => r.claimed);
    } else if (statusFilter === "not_received") {
      result = result.filter((r) => !r.claimed);
    }

    if (sortBy === "points_asc") {
      result = [...result].sort((a, b) => a.points - b.points);
    } else if (sortBy === "points_desc") {
      result = [...result].sort((a, b) => b.points - a.points);
    }

    return result;
  };

  const rewardSections = [
    {
      key: "highlights",
      visible:
        categoryFilter === "همه" ||
        categoryFilter === "سفر" ||
        categoryFilter === "بن خرید" ||
        categoryFilter === "وام",
      title: "مزایای پیشنهادی بر اساس ارزیابی فصلی",
      icon: Gift,
      items: processList(highlightRewards),
    },
    {
      key: "shopping",
      visible: categoryFilter === "همه" || categoryFilter === "بن خرید",
      title: "بن‌های خرید و کمک‌هزینه‌های معیشتی کارکنان",
      icon: ShoppingBag,
      items: processList(shoppingRewards),
    },
    {
      key: "loans",
      visible: categoryFilter === "همه" || categoryFilter === "وام",
      title: "تسهیلات ویژه، وام‌های عقود اسلامی و کوثر",
      icon: CreditCard,
      items: processList(loanRewards),
    },
    {
      key: "travel",
      visible: categoryFilter === "همه" || categoryFilter === "سفر",
      title: "سفرهای زیارتی و مجتمع‌های تفریحی خزرآباد و ثامن‌الائمه",
      icon: Plane,
      items: processList(travelRewards),
    },
  ];

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right" dir="rtl">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-4 left-4 right-4 md:left-auto md:right-6 md:w-[440px] bg-white border border-slate-200 rounded-2xl shadow-lg p-4 z-50 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm shrink-0",
                  toast.type === "success"
                    ? "bg-emerald-50 text-emerald-700"
                    : toast.type === "error"
                    ? "bg-rose-50 text-rose-700"
                    : "bg-slate-100 text-slate-700"
                )}
              >
                {toast.type === "success" ? "✓" : toast.type === "error" ? "!" : "i"}
              </div>
              <p className="text-xs font-bold text-slate-800 leading-relaxed">{toast.message}</p>
            </div>
            <button
              onClick={() => setToast(null)}
              className="text-slate-400 hover:text-slate-600 text-xs font-bold p-1 cursor-pointer"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Calm Header & Active Welfare Score */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-700 flex items-center justify-center font-black text-base shrink-0">
            م‌ی
          </div>
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-black text-slate-900">
              جبران خدمات، امتیازات و امور رفاهی
            </h1>
            <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500 mt-1">
              <span>ستوان‌دوم محمدرضا یزدان‌پناه</span>
              <span aria-hidden="true">·</span>
              <span>کلانتری ۱۰۳ گاندی</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-700 font-semibold font-mono tabular-nums">
                ضریب عملکرد ۱.۲۴ (ممتاز)
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-3 shrink-0">
          <div>
            <div className="text-[11px] text-slate-500 font-medium">امتیاز رفاهی فعال شما</div>
            <div className="text-2xl font-black text-emerald-700 font-mono tabular-nums mt-0.5">
              {score} <span className="text-xs font-semibold text-slate-600">امتیاز</span>
            </div>
          </div>
          <Sparkles className="w-6 h-6 text-amber-500 shrink-0" />
        </div>
      </div>

      {/* Competency Conversion Info Strip */}
      <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-700">
        <div className="flex items-start sm:items-center gap-2.5">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 sm:mt-0" />
          <p className="leading-relaxed">
            <strong className="text-slate-900">اتصال مستقیم نمره عملکرد به رفاهیات:</strong> نمره{" "}
            <span className="font-mono font-bold">۹۳.۵٪</span> در ماتریس شایستگی‌ها به{" "}
            <span className="font-mono font-bold">۸۵ امتیاز</span> رفاهی و اولویت وام و سفر تبدیل شده است.
          </p>
        </div>
        <span className="text-[11px] font-semibold text-emerald-800 whitespace-nowrap shrink-0">
          تأیید فرماندهی کلانتری
        </span>
      </div>

      {/* Collapsible Micro Missions */}
      <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <button
          onClick={() => setShowMissions((prev) => !prev)}
          className="w-full p-4 sm:p-5 flex items-center justify-between text-right hover:bg-slate-50/70 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <Zap className="w-4 h-4 text-emerald-600 shrink-0" />
            <div>
              <h2 className="text-sm font-black text-slate-900">کسب امتیازهای فوری (مأموریت‌های فوق‌برنامه)</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                با تکمیل هر فعالیت، امتیاز رفاهی بلافاصله به موجودی شما اضافه می‌شود.
              </p>
            </div>
          </div>
          <ChevronDown
            className={cn(
              "w-4 h-4 text-slate-400 transition-transform shrink-0",
              showMissions && "rotate-180"
            )}
          />
        </button>

        <AnimatePresence initial={false}>
          {showMissions && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-slate-100"
            >
              <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    id: 1,
                    title: "شرکت در نظرسنجی سلامت روان یگان",
                    sub: "مدت زمان حدودی: ۳ دقیقه",
                    pts: 15,
                    actionLabel: "شروع نظرسنجی",
                    toastName: "نظرسنجی سلامت روان",
                  },
                  {
                    id: 2,
                    title: "ثبت پیشنهاد برتر بهبود فرآیند گشت",
                    sub: "تأیید خودکار دایره فناوری فراجا",
                    pts: 30,
                    actionLabel: "ارسال ایده",
                    toastName: "پیشنهاد بهبود گشت",
                  },
                  {
                    id: 3,
                    title: "مطالعه آیین‌نامه انضباطی جدید",
                    sub: "آشنایی با حقوق اداری و امتیازات کارکنان",
                    pts: 10,
                    actionLabel: "تأیید مطالعه",
                    toastName: "مطالعه آیین‌نامه انضباطی",
                  },
                ].map((m) => {
                  const done = completedMissions.includes(m.id);
                  return (
                    <div
                      key={m.id}
                      className="border border-slate-200/80 rounded-xl p-4 bg-slate-50/50 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <h3 className="font-bold text-slate-800 text-xs">{m.title}</h3>
                        <p className="text-[11px] text-slate-500 mt-1">{m.sub}</p>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        <span className="text-xs font-bold text-amber-700 font-mono tabular-nums">
                          +{m.pts} امتیاز
                        </span>
                        <button
                          disabled={done}
                          onClick={() => handleCompleteMission(m.id, m.pts, m.toastName)}
                          className={cn(
                            "text-xs font-bold px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer",
                            done
                              ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                              : "bg-emerald-600 text-white hover:bg-emerald-700"
                          )}
                        >
                          {done ? "تکمیل شده" : m.actionLabel}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label className="text-[11px] font-bold text-slate-600 block mb-1.5">دسته‌بندی جوایز</label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/30 cursor-pointer"
          >
            <option value="همه">همه دسته‌ها</option>
            <option value="سفر">سفر زیارتی و سیاحتی</option>
            <option value="وام">تسهیلات و وام‌ها</option>
            <option value="بن خرید">بن خرید و کارت معیشت</option>
          </select>
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-600 block mb-1.5">وضعیت دریافت</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/30 cursor-pointer"
          >
            <option value="همه">همه موارد</option>
            <option value="received">دریافت شده</option>
            <option value="not_received">قابل دریافت</option>
          </select>
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-600 block mb-1.5">مرتب‌سازی بر اساس</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/30 cursor-pointer"
          >
            <option value="default">پیش‌فرض</option>
            <option value="points_asc">امتیاز (کم به زیاد)</option>
            <option value="points_desc">امتیاز (زیاد به کم)</option>
          </select>
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-600 block mb-1.5">جستجوی پاداش رفاهی</label>
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="مثلاً: وام، مشهد، سفر..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pr-3 pl-9 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>
        </div>
      </div>

      {/* Collapsible Welfare Sections */}
      <div className="space-y-3 pb-8">
        {rewardSections
          .filter((s) => s.visible)
          .map((section) => {
            const Icon = section.icon;
            const isOpen = !!openSections[section.key];
            return (
              <div
                key={section.key}
                className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden"
              >
                <button
                  onClick={() => toggleSection(section.key)}
                  className="w-full p-4 sm:p-5 flex items-center justify-between text-right hover:bg-slate-50/70 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-sm font-black text-slate-900">{section.title}</span>
                    <span className="text-xs text-slate-400 font-mono tabular-nums">
                      ({section.items.length} مورد)
                    </span>
                  </div>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-slate-400 transition-transform shrink-0",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden border-t border-slate-100"
                    >
                      <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {section.items.length > 0 ? (
                          section.items.map((reward) => (
                            <RewardCard
                              key={reward.id}
                              category={reward.category}
                              title={reward.title}
                              points={reward.points}
                              claimed={reward.claimed}
                              onClaim={() =>
                                handleClaimReward(reward.id, reward.title, reward.points)
                              }
                            />
                          ))
                        ) : (
                          <div className="col-span-full py-6 text-center text-xs text-slate-500 bg-slate-50 rounded-xl">
                            موردی با این فیلتر یافت نشد.
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
      </div>
    </div>
  );
}

function ManagerView() {
  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right" dir="rtl">
      {/* Calm Manager Header */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5">
        <h1 className="text-base sm:text-lg font-black text-slate-900">
          پایش امتیازات و بسته‌های رفاهی یگان
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          نمای تجمیعی تخصیص امتیازات تشویقی، بهره‌مندی کارکنان و روند استفاده از خدمات رفاهی
        </p>
      </div>

      {/* 3 Calm Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-slate-500 text-xs font-medium">مجموع امتیازات تخصیصی یگان</div>
            <div className="text-2xl font-black text-slate-900 font-mono tabular-nums mt-2">
              ۲,۴۵۰
            </div>
          </div>
          <div className="w-11 h-11 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-slate-500 text-xs font-medium">پاداش‌های دریافت‌شده (ماه جاری)</div>
            <div className="text-2xl font-black text-slate-900 font-mono tabular-nums mt-2">
              ۳۷ مورد
            </div>
          </div>
          <div className="w-11 h-11 bg-slate-100 text-slate-700 rounded-xl flex items-center justify-center">
            <Gift className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-slate-500 text-xs font-medium">کارکنان ممتاز و شایسته تشویق</div>
            <div className="text-2xl font-black text-emerald-700 font-mono tabular-nums mt-2">
              ۱۵ نفر
            </div>
          </div>
          <div className="w-11 h-11 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Clean Recharts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5">
          <h3 className="font-black text-slate-900 text-sm flex items-center gap-2 mb-5">
            <BarChartIcon className="w-4 h-4 text-emerald-600" />
            روند استفاده از خدمات رفاهی در ماه‌های اخیر
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REWARDS_CLAIMED_DATA} margin={{ top: 16, right: 16, left: -16, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#64748b" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#64748b" }} />
                <Tooltip cursor={{ fill: "#f8fafc" }} contentStyle={TOOLTIP_STYLE} />
                <Bar dataKey="بن_خرید" name="بن خرید" stackId="a" fill="#059669" radius={[0, 0, 4, 4]} />
                <Bar dataKey="سفر" name="سفر زیارتی/تفریحی" stackId="a" fill="#d97706" />
                <Bar dataKey="وام" name="وام و تسهیلات" stackId="a" fill="#475569" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5">
          <h3 className="font-black text-slate-900 text-sm flex items-center gap-2 mb-5">
            <Users className="w-4 h-4 text-emerald-600" />
            توزیع امتیازات کارکنان یگان تحت فرماندهی
          </h3>
          <div className="h-72 flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={UNIT_POINTS_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  innerRadius={68}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {UNIT_POINTS_DISTRIBUTION.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={TOOLTIP_STYLE} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-black text-slate-900 font-mono tabular-nums">۱۰۰٪</span>
              <span className="text-[11px] font-medium text-slate-500">پوشش آماری کارکنان</span>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-2">
            {UNIT_POINTS_DISTRIBUTION.map((item, index) => (
              <div key={index} className="flex items-center gap-2 text-xs text-slate-600">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function BenefitsPage() {
  const { role } = useRole();
  if (role === "manager") return <ManagerView />;
  return <EmployeeView />;
}
