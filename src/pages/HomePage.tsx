import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  TrendingUp,
  Compass,
  GraduationCap,
  CreditCard,
  Edit3,
  ChevronLeft,
  Calendar,
  Clock,
  FileText,
  Bell,
  BookOpen,
  Users,
  BarChart3,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useRole } from "../context/RoleContext";
import { HISTORICAL_PERIODS } from "../data/productivityData";
import { cn } from "../lib/utils";

const CORE_INDICATORS = [
  { id: 1, title: "چابکی و سرعت حضور صحنه ۱۱۰", value: "۳.۴ دقیقه", target: "سقف ۵.۰", score: 96 },
  { id: 2, title: "شاخص رضایتمندی مردمی (۱۹۷)", value: "۹۷.۲٪", target: "هدف ۹۰٪", score: 97 },
  { id: 3, title: "مأموریت‌های ضربتی و مهار سر صحنه", value: "۱۸ فقره", target: "هدف ۱۵", score: 100 },
  { id: 4, title: "حضور به موقع در گشت‌های ابلاغی", value: "۹۲۰ ساعت", target: "هدف ۱۰۰۰", score: 92 },
  { id: 5, title: "صحت گزارش‌ها و مستندسازی صحنه", value: "۸۸٪", target: "هدف ۹۰٪", score: 88 },
];

export function HomePage() {
  const { role } = useRole();
  const [chartTab, setChartTab] = useState<"trend" | "indicators">("trend");

  const currentPeriod = HISTORICAL_PERIODS[HISTORICAL_PERIODS.length - 1];

  const roleTitle =
    role === "manager"
      ? "فرمانده یگان"
      : role === "evaluator"
      ? "ارزیاب ارشد"
      : "مأمور عملیات ۱۱۰";

  const quickTiles = [
    {
      title: "کارنامه و بهره‌وری",
      subtitle: "جزئیات نمرات و تحلیل رشد",
      to: "/performance?tab=productivity_growth",
      icon: TrendingUp,
      iconWrap: "bg-emerald-50 border-emerald-200/80 text-emerald-700 group-hover:bg-emerald-100/80",
    },
    {
      title: "فرهنگ سازمانی",
      subtitle: "پایش، سنجش ۴ سطحی و منشور",
      to: "/culture",
      icon: Compass,
      iconWrap: "bg-teal-50 border-teal-200/80 text-teal-700 group-hover:bg-teal-100/80",
    },
    {
      title: "آموزش و توسعه",
      subtitle: "۲۸ ساعت · ۱ دوره فعال",
      to: "/training",
      icon: GraduationCap,
      iconWrap: "bg-sky-50 border-sky-200/80 text-sky-700 group-hover:bg-sky-100/80",
    },
    role === "employee"
      ? {
          title: "فیش حقوقی",
          subtitle: "ماه جاری با پاداش عملکرد",
          to: "/salary",
          icon: CreditCard,
          iconWrap: "bg-slate-100 border-slate-200 text-slate-700 group-hover:bg-slate-200/70",
        }
      : {
          title: "پایش بهره‌وری کارکنان",
          subtitle: "گزارش تحلیلی تیم و یگان",
          to: "/evaluator/employee-evaluation",
          icon: Users,
          iconWrap: "bg-slate-100 border-slate-200 text-slate-700 group-hover:bg-slate-200/70",
        },
  ];

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      {/* Compact Header Strip with Faraja Logo & Direct Actions */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-12 h-12 rounded-xl bg-white border border-slate-200/90 p-1.5 flex items-center justify-center shrink-0">
            <img
              src="/src/assets/images/faraja_logo.png"
              alt="نشان سامانه معیار فراجا"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-black text-slate-900 truncate">
              محمدرضا یزدان‌پناه
            </h1>
            <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500 mt-0.5 tabular-nums">
              <span className="font-semibold text-emerald-700">{roleTitle}</span>
              <span aria-hidden="true">·</span>
              <span>کلانتری ۱۰۳ گاندی</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">کد ۱۲۴۵۶۷</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <Link
            to="/performance"
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition whitespace-nowrap"
          >
            کارنامه کامل
          </Link>
          <Link
            to="/performance/improvements"
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>ثبت خوداظهاری</span>
          </Link>
        </div>
      </div>

      {/* 4 Clean Performance & Productivity KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">امتیاز عملکرد فصلی</span>
            <span className="text-[11px] font-bold text-emerald-700">بسیار خوب</span>
          </div>
          <div className="flex items-baseline gap-1.5 tabular-nums">
            <span className="text-2xl font-black font-mono text-slate-900">۸۸.۴</span>
            <span className="text-xs text-slate-400">از ۱۰۰</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-600 h-full rounded-full" style={{ width: "88.4%" }} />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">بهره‌وری کل (TFP)</span>
            <span className="text-[11px] font-bold text-emerald-700 tabular-nums">+۸.۲٪</span>
          </div>
          <div className="flex items-baseline gap-1.5 tabular-nums">
            <span className="text-2xl font-black font-mono text-slate-900">۹۱.۴٪</span>
            <span className="text-[11px] text-slate-400">میانگین یگان ۸۱.۸٪</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-600 h-full rounded-full" style={{ width: "91.4%" }} />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">سرعت حضور صحنه ۱۱۰</span>
            <span className="text-[11px] font-bold text-slate-500 tabular-nums">حدنصاب ۵.۰</span>
          </div>
          <div className="flex items-baseline gap-1.5 tabular-nums">
            <span className="text-2xl font-black font-mono text-slate-900">۳.۴</span>
            <span className="text-xs text-slate-500">دقیقه</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-slate-700 h-full rounded-full" style={{ width: "96%" }} />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">رضایتمندی مردمی (۱۹۷)</span>
            <span className="text-[11px] font-bold text-emerald-700">رتبه ممتاز</span>
          </div>
          <div className="flex items-baseline gap-1.5 tabular-nums">
            <span className="text-2xl font-black font-mono text-slate-900">۹۷.۲٪</span>
            <span className="text-[11px] text-slate-400">هدف ۹۰٪</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-600 h-full rounded-full" style={{ width: "97.2%" }} />
          </div>
        </div>
      </div>

      {/* Main 2-Column Focused Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Right Column: Visual Productivity Trend & Key Metrics (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-black text-slate-900">
                نمای عملکرد و بهره‌وری
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                مقایسه روند فردی با میانگین کلانتری در ۵ فصل اخیر
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-slate-100/90 rounded-xl">
              <button
                type="button"
                onClick={() => setChartTab("trend")}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap",
                  chartTab === "trend"
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                )}
              >
                روند ۵ فصل
              </button>
              <button
                type="button"
                onClick={() => setChartTab("indicators")}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap",
                  chartTab === "indicators"
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                )}
              >
                شاخص‌های کلیدی
              </button>
            </div>
          </div>

          {chartTab === "trend" ? (
            <div className="h-64 w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={HISTORICAL_PERIODS}
                  margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="homeScoreGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#059669" stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis
                    dataKey="period"
                    tick={{ fill: "#64748b", fontSize: 11, fontWeight: 600 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[70, 100]}
                    tick={{ fill: "#64748b", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    width={32}
                  />
                  <Tooltip
                    formatter={(value: any, name: any) => [
                      `${value}٪`,
                      name === "overallScore" ? "امتیاز شما" : "میانگین یگان",
                    ]}
                    contentStyle={{
                      backgroundColor: "#ffffff",
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      direction: "rtl",
                      textAlign: "right",
                      fontSize: "12px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="stationAverage"
                    name="stationAverage"
                    stroke="#94a3b8"
                    strokeWidth={1.75}
                    strokeDasharray="4 4"
                    fill="none"
                  />
                  <Area
                    type="monotone"
                    dataKey="overallScore"
                    name="overallScore"
                    stroke="#059669"
                    strokeWidth={2.5}
                    fill="url(#homeScoreGrad)"
                    dot={{ r: 4, fill: "#059669", strokeWidth: 2, stroke: "#ffffff" }}
                    activeDot={{ r: 6 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="space-y-3.5 py-1">
              {CORE_INDICATORS.map((item) => (
                <div key={item.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-bold text-slate-800 truncate">{item.title}</span>
                    <div className="flex items-center gap-2 shrink-0 tabular-nums">
                      <span className="text-[11px] text-slate-400">{item.target}</span>
                      <span className="font-mono font-black text-emerald-700">
                        {item.value}
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-600 h-full rounded-full"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quiet Summary Footer */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
            <div className="flex items-center gap-3 flex-wrap">
              <span>
                مأموریت‌های فصل جاری:{" "}
                <strong className="text-slate-900 font-mono">
                  {currentPeriod.missionsCount} فقره
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                ضریب پاداش بهره‌وری:{" "}
                <strong className="text-emerald-700 font-mono">
                  {currentPeriod.bonusMultiplier}×
                </strong>
              </span>
            </div>

            <Link
              to="/performance?tab=productivity_growth"
              className="text-emerald-700 hover:text-emerald-800 font-bold inline-flex items-center gap-1"
            >
              <span>تحلیل کامل بهره‌وری</span>
              <ChevronLeft className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Left Column: Minimal Square-Style Quick Access & Essential Tasks (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          {/* 2x2 Clean Shortcut Tiles (Culture Launcher Style) */}
          <div className="grid grid-cols-2 gap-3 flex-1">
            {quickTiles.map((tile) => {
              const Icon = tile.icon;
              return (
                <Link
                  key={tile.to}
                  to={tile.to}
                  className="bg-white rounded-2xl border border-slate-200/90 hover:border-emerald-500/70 hover:shadow-sm transition-all duration-200 p-4 flex flex-col items-center justify-center text-center gap-2.5 group"
                >
                  <div
                    className={cn(
                      "w-11 h-11 rounded-2xl border flex items-center justify-center transition-transform duration-200 group-hover:scale-105",
                      tile.iconWrap
                    )}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-xs font-black text-slate-900 group-hover:text-emerald-800 block">
                      {tile.title}
                    </span>
                    <span className="text-[11px] text-slate-500 block leading-snug">
                      {tile.subtitle}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Essential Action Card & Everyday Links */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Calendar className="w-4 h-4 text-emerald-600 shrink-0" />
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-900 block truncate">
                    خوداظهاری کارنامه تابستان ۱۴۰۵ فعال است
                  </span>
                  <span className="text-[11px] text-slate-500 block">
                    مهلت تکمیل تا پایان ماه جاری
                  </span>
                </div>
              </div>
              <Link
                to="/performance/improvements"
                className="text-xs font-bold text-emerald-700 hover:underline shrink-0"
              >
                تکمیل
              </Link>
            </div>

            <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap text-[11px] text-slate-600">
              <Link
                to="/attendance/leave"
                className="inline-flex items-center gap-1 hover:text-emerald-700 font-semibold transition-colors"
              >
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>ثبت مرخصی</span>
              </Link>
              <Link
                to="/service-desk"
                className="inline-flex items-center gap-1 hover:text-emerald-700 font-semibold transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-slate-400" />
                <span>میز خدمت</span>
              </Link>
              <Link
                to="/notifications"
                className="inline-flex items-center gap-1 hover:text-emerald-700 font-semibold transition-colors"
              >
                <Bell className="w-3.5 h-3.5 text-slate-400" />
                <span>اعلان‌ها (۳)</span>
              </Link>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-system-walkthrough"))}
                className="inline-flex items-center gap-1 hover:text-emerald-700 font-semibold transition-colors cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                <span>سند راهنما</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
