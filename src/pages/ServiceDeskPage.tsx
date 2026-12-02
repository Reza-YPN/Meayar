import { useState } from "react";
import {
  Stethoscope,
  FileText,
  FileCheck,
  Users,
  Gift,
  Clock,
  Activity,
  BarChart as BarChartIcon,
  ChevronDown,
  ChevronLeft,
  Search,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useRole } from "../context/RoleContext";
import { motion, AnimatePresence } from "motion/react";
import { GenericServiceModal } from "../components/GenericServiceModal";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { cn } from "../lib/utils";

interface ServiceItem {
  id: number;
  title: string;
  subtitle?: string;
  badge?: string;
}

interface ServiceSection {
  key: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  items: ServiceItem[];
}

const SERVICES: ServiceSection[] = [
  {
    key: "medical",
    category: "خدمات پزشکی و طب کار",
    icon: Stethoscope,
    items: [
      { id: 1, title: "ارزیابی‌های سلامت کارکنان", subtitle: "طب کار" },
      { id: 2, title: "سلامت روان کارکنان" },
      { id: 3, title: "دریافت نوبت درمانگاه" },
      { id: 4, title: "مشاهده تعرفه‌های درمانی" },
      { id: 5, title: "دریافت نوبت اهدای خون" },
      { id: 6, title: "مشاهده نسخه پزشک" },
      { id: 7, title: "مشاهده جواب آزمایشات" },
      { id: 8, title: "مشاهده سوابق پزشکی" },
    ],
  },
  {
    key: "hr",
    category: "خدمات نیروی انسانی و اداری",
    icon: Users,
    items: [
      { id: 9, title: "درخواست درج مدرک تحصیلی" },
      { id: 10, title: "بازنشستگی پیش از موعد" },
      { id: 11, title: "مشخص کردن محل اولیه خدمت" },
      { id: 12, title: "تغییر رسته" },
      { id: 13, title: "درخواست ابقا / تمدید خدمت" },
      { id: 14, title: "درخواست بخشش تخلفات" },
      { id: 15, title: "درخواست استعفا" },
      { id: 16, title: "درخواست انتقال" },
      { id: 17, title: "درخواست نامه کسر از حقوق", badge: "گردش کار ۵ مرحله‌ای" },
      { id: 18, title: "درخواست گواهی‌های شغلی" },
      { id: 19, title: "ارتباط با دبیرخانه" },
      { id: 20, title: "اعتراض به رای کمیسیون" },
    ],
  },
  {
    key: "welfare",
    category: "مزایای رفاهی و اسکان",
    icon: Gift,
    items: [
      { id: 21, title: "منازل سازمانی", badge: "فرآیند گام‌به‌گام" },
      { id: 22, title: "وام و تسهیلات" },
    ],
  },
];

const REQUESTS_TREND_DATA = [
  { name: "فروردین", موفق: 120, در_انتظار: 25, رد_شده: 10 },
  { name: "اردیبهشت", موفق: 135, در_انتظار: 20, رد_شده: 12 },
  { name: "خرداد", موفق: 150, در_انتظار: 30, رد_شده: 15 },
  { name: "تیر", موفق: 180, در_انتظار: 15, رد_شده: 8 },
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

function EmployeeView() {
  const [selectedService, setSelectedService] = useState<{
    title: string;
    subtitle?: string;
    category: string;
    icon: React.ComponentType<{ className?: string }>;
  } | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
    medical: true,
    hr: true,
    welfare: true,
  });
  const navigate = useNavigate();

  const toggleCategory = (key: string) => {
    setOpenCategories((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right" dir="rtl">
      {/* Calm Header + Search */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-base sm:text-lg font-black text-slate-900">
            میز خدمت الکترونیک کارکنان
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            ثبت سریع درخواست‌های پزشکی، اداری، گواهی کسر از حقوق و منازل سازمانی
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="جستجوی خدمت..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pr-3 pl-9 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </div>
      </div>

      {/* Collapsible Service Categories */}
      <div className="space-y-3">
        {SERVICES.map((section) => {
          const Icon = section.icon;
          const items = section.items.filter(
            (item) =>
              item.title.includes(searchTerm) ||
              (item.subtitle && item.subtitle.includes(searchTerm))
          );
          if (searchTerm && items.length === 0) return null;
          const isOpen = searchTerm ? true : !!openCategories[section.key];

          return (
            <div
              key={section.key}
              className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden"
            >
              <button
                onClick={() => toggleCategory(section.key)}
                className="w-full p-4 sm:p-5 flex items-center justify-between text-right hover:bg-slate-50/70 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="font-black text-slate-900 text-sm">{section.category}</span>
                  <span className="text-xs text-slate-400 font-mono tabular-nums">
                    ({items.length} خدمت)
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
                    <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {items.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => {
                            if (item.id === 17) {
                              navigate("/service-desk/salary-deduction");
                            } else if (item.id === 21) {
                              navigate("/service-desk/organizational-house");
                            } else {
                              setSelectedService({
                                title: item.title,
                                subtitle: item.subtitle,
                                category: section.category,
                                icon: section.icon,
                              });
                            }
                          }}
                          className="group text-right bg-slate-50/70 hover:bg-white border border-slate-200/80 hover:border-emerald-300 rounded-xl p-4 transition-colors flex flex-col justify-between gap-3 cursor-pointer"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-bold text-slate-800 text-xs leading-relaxed group-hover:text-emerald-800">
                              {item.title}
                            </span>
                            <ChevronLeft className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 shrink-0 mt-0.5 transition-colors" />
                          </div>
                          {(item.subtitle || ("badge" in item && item.badge)) && (
                            <span className="text-[11px] text-slate-500">
                              {item.subtitle || ("badge" in item ? item.badge : "")}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <GenericServiceModal
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
        service={selectedService}
      />
    </div>
  );
}

function ManagerView() {
  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right" dir="rtl">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5">
        <h1 className="text-base sm:text-lg font-black text-slate-900">
          پایش درخواست‌های میز خدمت یگان
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          نمای مدیریتی حجم درخواست‌های ثبت‌شده، پرونده‌های در انتظار تأیید و نرخ انجام خدمات
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-slate-500 text-xs font-medium">کل درخواست‌های یگان (ماه جاری)</div>
            <div className="text-2xl font-black text-slate-900 font-mono tabular-nums mt-1.5">۲۰۳</div>
          </div>
          <div className="w-11 h-11 bg-slate-100 text-slate-700 rounded-xl flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-slate-500 text-xs font-medium">درخواست‌های در انتظار تأیید</div>
            <div className="text-2xl font-black text-amber-600 font-mono tabular-nums mt-1.5">۱۵</div>
          </div>
          <div className="w-11 h-11 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-slate-500 text-xs font-medium">درخواست‌های انجام‌شده</div>
            <div className="text-2xl font-black text-emerald-700 font-mono tabular-nums mt-1.5">۱۸۰</div>
          </div>
          <div className="w-11 h-11 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center">
            <FileCheck className="w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5">
          <h3 className="font-black text-slate-900 text-sm flex items-center gap-2 mb-5">
            <BarChartIcon className="w-4 h-4 text-emerald-600" />
            روند درخواست‌های ثبت‌شده در ماه‌های اخیر
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REQUESTS_TREND_DATA} margin={{ top: 16, right: 16, left: -16, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#64748b" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#64748b" }} />
                <Tooltip cursor={{ fill: "#f8fafc" }} contentStyle={TOOLTIP_STYLE} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }} />
                <Bar dataKey="موفق" stackId="a" fill="#059669" radius={[0, 0, 4, 4]} />
                <Bar dataKey="در_انتظار" name="در انتظار" stackId="a" fill="#d97706" />
                <Bar dataKey="رد_شده" name="رد شده" stackId="a" fill="#e11d48" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5">
          <h3 className="font-black text-slate-900 text-sm flex items-center gap-2 mb-5">
            <Activity className="w-4 h-4 text-emerald-600" />
            دسته‌بندی درخواست‌های یگان
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={[
                  { name: "نیروی انسانی", value: 45 },
                  { name: "پزشکی (طب کار)", value: 35 },
                  { name: "مزایای رفاهی", value: 20 },
                ]}
                layout="vertical"
                margin={{ top: 0, right: 0, left: 24, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#475569" }} width={95} />
                <Tooltip cursor={{ fill: "#f8fafc" }} contentStyle={TOOLTIP_STYLE} />
                <Bar dataKey="value" name="درصد" radius={[0, 4, 4, 0]} barSize={28} fill="#059669" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServiceDeskPage() {
  const { role } = useRole();
  if (role === "manager") return <ManagerView />;
  return <EmployeeView />;
}
