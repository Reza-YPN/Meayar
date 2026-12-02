import { useState } from "react";
import { Printer, Eye, ChevronDown, ChevronUp, Banknote, Users, Activity, TrendingUp, Clock, ArrowRight, Calendar } from "lucide-react";
import { useRole } from "../context/RoleContext";
import { PerformanceSalarySimulator } from "../components/PerformanceSalarySimulator";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

interface Payslip {
  id: number;
  month: string;
  date: string;
  amount: string;
  multiplier?: string;
  performanceScore?: number;
  earnings: { name: string; val: string }[];
  deductions: { name: string; val: string }[];
  gross: string;
  totalDeductions: string;
  net: string;
}

const PAYSLIPS_DATA: Payslip[] = [
  {
    id: 1,
    month: "مرداد ۱۴۰۵",
    date: "۱۴۰۵/۰۵/۳۰",
    amount: "۱۲۵,۵۰۳,۰۰۰",
    multiplier: "۱.۲۴ (نمره ۹۳.۵٪ - ممتاز)",
    performanceScore: 93.5,
    earnings: [
      { name: "حقوق مبنا (پایه)", val: "۴۸,۵۰۰,۰۰۰" },
      { name: "حق مسکن و بن خواروبار", val: "۱۵,۰۰۰,۰۰۰" },
      { name: "عائله‌مندی و اولاد", val: "۱۲,۵۰۰,۰۰۰" },
      { name: "فوق‌العاده سختی کار و مخاطرات گشت موتوری (ضریب ۱.۳)", val: "۱۸,۹۰۰,۰۰۰" },
      { name: "پاداش بهره‌وری عملکرد (ضریب ۱.۲۴ ارزیابی شایستگی)", val: "۱۴,۸۸۰,۰۰۰" },
      { name: "اضافه کار شایستگی (۵۸ ساعت گشت چابک)", val: "۱۵,۷۲۳,۰۰۰" },
    ],
    deductions: [
      { name: "بیمه سهم کارمند", val: "۸,۷۵۰,۰۰۰" },
      { name: "مالیات بر حقوق", val: "۲,۳۰۰,۰۰۰" },
      { name: "صندوق بازنشستگی", val: "۴,۲۰۰,۰۰۰" },
      { name: "کسر قسط وام ضروری مسکن", val: "۱۰,۰۰۰,۰۰۰" },
    ],
    gross: "۱۲۵,۵۰۳,۰۰۰",
    totalDeductions: "۲۵,۲۵۰,۰۰۰",
    net: "۱۰۰,۲۵۳,۰۰۰",
  },
  {
    id: 2,
    month: "تیر ۱۴۰۵",
    date: "۱۴۰۵/۰۴/۳۰",
    amount: "۱۲۰,۴۵۰,۰۰۰",
    earnings: [
      { name: "حقوق مبنا (پایه)", val: "۴۸,۵۰۰,۰۰۰" },
      { name: "حق مسکن و بن خواروبار", val: "۱۵,۰۰۰,۰۰۰" },
      { name: "عائله‌مندی و اولاد", val: "۱۲,۵۰۰,۰۰۰" },
      { name: "فوق العاده شغل و سختی کار", val: "۱۸,۹۰۰,۰۰۰" },
      { name: "پاداش بهره‌وری عملکرد", val: "۱۰,۰۰۰,۰۰۰" },
      { name: "اضافه کار شایستگی", val: "۱۵,۵۵۰,۰۰۰" },
    ],
    deductions: [
      { name: "بیمه سهم کارمند", val: "۸,۷۵۰,۰۰۰" },
      { name: "مالیات بر حقوق", val: "۲,۱۰۰,۰۰۰" },
      { name: "صندوق بازنشستگی", val: "۴,۲۰۰,۰۰۰" },
      { name: "کسر قسط وام ضروری مسکن", val: "۱۰,۰۰۰,۰۰۰" },
    ],
    gross: "۱۲۰,۴۵۰,۰۰۰",
    totalDeductions: "۲۵,۰۵۰,۰۰۰",
    net: "۹۵,۴۰۰,۰۰۰",
  },
  {
    id: 3,
    month: "خرداد ۱۴۰۵",
    date: "۱۴۰۵/۰۳/۳۰",
    amount: "۱۱۸,۹۰۰,۰۰۰",
    earnings: [
      { name: "حقوق مبنا (پایه)", val: "۴۸,۵۰۰,۰۰۰" },
      { name: "حق مسکن و بن خواروبار", val: "۱۵,۰۰۰,۰۰۰" },
      { name: "عائله‌مندی و اولاد", val: "۱۲,۵۰۰,۰۰۰" },
      { name: "فوق العاده شغل و سختی کار", val: "۱۸,۹۰۰,۰۰۰" },
      { name: "پاداش بهره‌وری عملکرد", val: "۹,۰۰۰,۰۰۰" },
      { name: "اضافه کار شایستگی", val: "۱۵,۰۰۰,۰۰۰" },
    ],
    deductions: [
      { name: "بیمه سهم کارمند", val: "۸,۷۵۰,۰۰۰" },
      { name: "مالیات بر حقوق", val: "۲,۰۰۰,۰۰۰" },
      { name: "صندوق بازنشستگی", val: "۴,۲۰۰,۰۰۰" },
      { name: "کسر قسط وام ضروری مسکن", val: "۱۰,۰۰۰,۰۰۰" },
    ],
    gross: "۱۱۸,۹۰۰,۰۰۰",
    totalDeductions: "۲۴,۹۵۰,۰۰۰",
    net: "۹۳,۹۵۰,۰۰۰",
  },
  {
    id: 4,
    month: "اردیبهشت ۱۴۰۵",
    date: "۱۴۰۵/۰۲/۳۰",
    amount: "۱۲۲,۱۰۰,۰۰۰",
    earnings: [
      { name: "حقوق مبنا (پایه)", val: "۴۸,۵۰۰,۰۰۰" },
      { name: "حق مسکن و بن خواروبار", val: "۱۵,۰۰۰,۰۰۰" },
      { name: "عائله‌مندی و اولاد", val: "۱۲,۵۰۰,۰۰۰" },
      { name: "فوق العاده شغل و سختی کار", val: "۱۸,۹۰۰,۰۰۰" },
      { name: "پاداش بهره‌وری عملکرد", val: "۱۲,۰۰۰,۰۰۰" },
      { name: "اضافه کار شایستگی", val: "۱۵,۲۰۰,۰۰۰" },
    ],
    deductions: [
      { name: "بیمه سهم کارمند", val: "۸,۷۵۰,۰۰۰" },
      { name: "مالیات بر حقوق", val: "۲,۲۰۰,۰۰۰" },
      { name: "صندوق بازنشستگی", val: "۴,۲۰۰,۰۰۰" },
      { name: "کسر قسط وام ضروری مسکن", val: "۱۰,۰۰۰,۰۰۰" },
    ],
    gross: "۱۲۲,۱۰۰,۰۰۰",
    totalDeductions: "۲۵,۱۵۰,۰۰۰",
    net: "۹۶,۹۵۰,۰۰۰",
  },
  {
    id: 5,
    month: "فروردین ۱۴۰۵",
    date: "۱۴۰۵/۰۱/۳۰",
    amount: "۱۱۵,۰۰۰,۰۰۰",
    earnings: [
      { name: "حقوق مبنا (پایه)", val: "۴۸,۵۰۰,۰۰۰" },
      { name: "حق مسکن و بن خواروبار", val: "۱۵,۰۰۰,۰۰۰" },
      { name: "عائله‌مندی و اولاد", val: "۱۲,۵۰۰,۰۰۰" },
      { name: "فوق العاده شغل و سختی کار", val: "۱۸,۹۰۰,۰۰۰" },
      { name: "پاداش بهره‌وری عملکرد", val: "۶,۰۰۰,۰۰۰" },
      { name: "اضافه کار شایستگی", val: "۱۴,۱۰۰,۰۰۰" },
    ],
    deductions: [
      { name: "بیمه سهم کارمند", val: "۸,۷۵۰,۰۰۰" },
      { name: "مالیات بر حقوق", val: "۱,۹۰۰,۰۰۰" },
      { name: "صندوق بازنشستگی", val: "۴,۲۰۰,۰۰۰" },
      { name: "کسر قسط وام ضروری مسکن", val: "۱۰,۰۰۰,۰۰۰" },
    ],
    gross: "۱۱۵,۰۰۰,۰۰۰",
    totalDeductions: "۲۴,۸۵۰,۰۰۰",
    net: "۹۰,۱۵۰,۰۰۰",
  },
];

const PAYROLL_TREND = [
  { name: 'فروردین', پرداخت: 420 },
  { name: 'اردیبهشت', پرداخت: 435 },
  { name: 'خرداد', پرداخت: 450 },
  { name: 'تیر', پرداخت: 440 },
  { name: 'مرداد', پرداخت: 480 },
  { name: 'شهریور', پرداخت: 495 },
];

function EmployeeView() {
  const [selectedPayslipId, setSelectedPayslipId] = useState<number | null>(null);
  const [expandedSlipId, setExpandedSlipId] = useState<number | null>(1);

  const activeSlip = PAYSLIPS_DATA.find(slip => slip.id === selectedPayslipId);

  if (activeSlip) {
    return (
      <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            onClick={() => setSelectedPayslipId(null)}
            className="flex items-center gap-2 text-slate-700 hover:text-emerald-700 font-bold text-sm transition cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>بازگشت به فهرست فیش‌های حقوقی</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500">دوره پرداخت:</span>
            <div className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-1.5 text-xs font-bold text-slate-800 flex items-center gap-2 font-mono">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span>{activeSlip.month} ({activeSlip.date})</span>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              چاپ
            </button>
          </div>
        </div>

        {/* User Identity Card */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">ستوان‌دوم محمدرضا یزدان‌پناه</h2>
            <p className="text-xs text-slate-500">
              شغل: <strong className="text-slate-800">متصدی عملیات انتظامی - سرتیم گشت موتوری</strong> · کلانتری ۱۰۳ گاندی · کد پرسنلی <span className="font-mono">۹۸۴۵۱۲۰۳</span>
            </p>
          </div>
          <div className="text-xs bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5">
            <span className="text-slate-400 block text-[11px]">شماره حساب واریز</span>
            <span className="font-mono text-slate-900 font-bold">بانک سپه · ۱۵۸۹۰۵۰۰۰۳۳۹۶۷</span>
          </div>
        </div>

        {/* Performance Multiplier Strip */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-bold text-emerald-700">اتصال مستقیم ارزیابی عملکرد به فیش حقوقی</div>
            <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
              بر اساس ارزیابی ماتریس شایستگی و کسب نمره <strong className="font-mono">۹۳.۵٪</strong> در وظایف گشت موتوری و واکنش سریع ۱۱۰، ضریب افزایش کارانه <strong className="font-mono text-emerald-700">۱.۲۴×</strong> اعمال گردیده است.
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0 bg-emerald-50/70 border border-emerald-200/70 px-4 py-2.5 rounded-xl">
            <div className="text-center">
              <span className="text-[11px] text-emerald-700 block">ضریب دوره</span>
              <span className="text-lg font-bold text-emerald-700 font-mono tabular-nums">۱.۲۴×</span>
            </div>
            <div className="w-px h-7 bg-emerald-200" />
            <div className="text-center">
              <span className="text-[11px] text-slate-500 block">نمره شایستگی</span>
              <span className="text-lg font-bold text-slate-900 font-mono tabular-nums">۹۳.۵٪</span>
            </div>
          </div>
        </div>

        {/* Triple Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 text-center">
            <span className="text-slate-500 text-xs font-medium">خالص دریافتی (واریز شده)</span>
            <div className="flex items-baseline justify-center gap-1 mt-2">
              <span className="text-2xl font-bold text-emerald-600 font-mono tabular-nums">{activeSlip.net}</span>
              <span className="text-xs text-slate-400">ریال</span>
            </div>
            <span className="text-[11px] text-emerald-700 mt-1.5 inline-block">+۱۴,۸۸۰,۰۰۰ ریال پاداش شایستگی</span>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 text-center">
            <span className="text-slate-500 text-xs font-medium">ناخالص حقوق و مزایا</span>
            <div className="flex items-baseline justify-center gap-1 mt-2">
              <span className="text-2xl font-bold text-slate-900 font-mono tabular-nums">{activeSlip.gross}</span>
              <span className="text-xs text-slate-400">ریال</span>
            </div>
            <span className="text-[11px] text-slate-400 mt-1.5 block">شامل سختی کار و اضافه کار</span>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 text-center">
            <span className="text-slate-500 text-xs font-medium">کسورات قانونی و وام</span>
            <div className="flex items-baseline justify-center gap-1 mt-2">
              <span className="text-2xl font-bold text-rose-600 font-mono tabular-nums">{activeSlip.totalDeductions}</span>
              <span className="text-xs text-slate-400">ریال</span>
            </div>
            <span className="text-[11px] text-slate-400 mt-1.5 block">بیمه، مالیات، بازنشستگی و قسط وام</span>
          </div>
        </div>

        {/* Two-Column Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
            <div className="p-4 border-b border-slate-100">
              <h3 className="font-bold text-emerald-700 text-sm">مزایا و دریافتی‌ها</h3>
            </div>
            <div className="divide-y divide-slate-100 text-xs">
              {activeSlip.earnings.map((item, idx) => (
                <div key={idx} className="p-3.5 flex items-center justify-between gap-2">
                  <span className="text-slate-700 font-medium">{item.name}</span>
                  <span className="font-mono tabular-nums font-bold text-slate-900 shrink-0">{item.val}</span>
                </div>
              ))}
              <div className="p-3.5 bg-emerald-50/50 flex items-center justify-between">
                <span className="font-bold text-emerald-800">جمع ناخالص مزایا</span>
                <span className="font-mono tabular-nums font-bold text-emerald-700">{activeSlip.gross} ریال</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
            <div className="p-4 border-b border-slate-100">
              <h3 className="font-bold text-rose-700 text-sm">کسورات قانونی و اقساط</h3>
            </div>
            <div className="divide-y divide-slate-100 text-xs">
              {activeSlip.deductions.map((item, idx) => (
                <div key={idx} className="p-3.5 flex items-center justify-between gap-2">
                  <span className="text-slate-700 font-medium">{item.name}</span>
                  <span className="font-mono tabular-nums font-bold text-rose-600 shrink-0">{item.val}</span>
                </div>
              ))}
              <div className="p-3.5 bg-rose-50/40 flex items-center justify-between">
                <span className="font-bold text-rose-800">جمع کل کسورات</span>
                <span className="font-mono tabular-nums font-bold text-rose-700">{activeSlip.totalDeductions} ریال</span>
              </div>
            </div>
          </div>
        </div>

        {/* Competency Score Breakdown */}
        <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                کارنامه شایستگی‌های موثر بر حقوق
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                مبالغ پرداختی با اعمال ضریب ۱.۲۴ بر پایه نمره ۹۳.۵٪ مکتسبه از ارزیاب سازمانی
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
                <tr>
                  <th className="p-3.5 font-bold">عنوان ملاک عملکردی / شایستگی</th>
                  <th className="p-3.5 font-bold text-center">نمره</th>
                  <th className="p-3.5 font-bold text-center">ضریب</th>
                  <th className="p-3.5 font-bold text-center">سقف مصوب</th>
                  <th className="p-3.5 font-bold text-left">مبلغ واریزی (ریال)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="p-3.5 font-medium">مهارت راکبی تاکتیکی و واکنش سریع زیر ۵ دقیقه در صحنه ۱۱۰</td>
                  <td className="p-3.5 text-center font-mono tabular-nums text-emerald-700 font-bold">۹۶٪</td>
                  <td className="p-3.5 text-center font-mono tabular-nums">۱.۲۶×</td>
                  <td className="p-3.5 text-center font-mono tabular-nums text-slate-500">۸,۰۰۰,۰۰۰</td>
                  <td className="p-3.5 text-left font-mono tabular-nums font-bold text-emerald-700">۱۰,۰۸۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-medium">مهار، تعقیب چابک و دستگیری سارقین متواری</td>
                  <td className="p-3.5 text-center font-mono tabular-nums text-emerald-700 font-bold">۹۴٪</td>
                  <td className="p-3.5 text-center font-mono tabular-nums">۱.۲۲×</td>
                  <td className="p-3.5 text-center font-mono tabular-nums text-slate-500">۴,۰۰۰,۰۰۰</td>
                  <td className="p-3.5 text-left font-mono tabular-nums font-bold text-emerald-700">۴,۸۰۰,۰۰۰</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-medium">پایش فنی روزانه موتورسیکلت سازمانی و سلامت ادوات</td>
                  <td className="p-3.5 text-center font-mono tabular-nums text-slate-800 font-bold">۹۲٪</td>
                  <td className="p-3.5 text-center font-mono tabular-nums">۱.۱۸×</td>
                  <td className="p-3.5 text-center font-mono tabular-nums text-slate-500">۳,۰۰۰,۰۰۰</td>
                  <td className="p-3.5 text-left font-mono tabular-nums font-bold text-slate-800">۳,۵۴۰,۰۰۰</td>
                </tr>
                <tr className="bg-emerald-50/50">
                  <td className="p-3.5 font-bold text-emerald-900">جمع پاداش شایستگی و بهره‌وری ضریب‌خورده</td>
                  <td className="p-3.5 text-center font-mono tabular-nums font-bold text-emerald-900">۹۳.۵٪</td>
                  <td className="p-3.5 text-center font-mono tabular-nums font-bold text-emerald-900">۱.۲۴×</td>
                  <td className="p-3.5 text-center font-mono tabular-nums text-slate-600">۱۵,۰۰۰,۰۰۰</td>
                  <td className="p-3.5 text-left font-mono tabular-nums font-bold text-emerald-700 text-sm">۱۸,۴۲۰,۰۰۰</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      {/* Calm Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs text-slate-500 font-medium">
            پایلوت جبران خدمات شایستگی‌محور · گشت موتوری کلانتری ۱۰۳ گاندی
          </p>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            حقوق و مزایای ستوان‌دوم محمدرضا یزدان‌پناه
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            محاسبه هوشمند حقوق و پاداش بر اساس نمره ارزیابی شایستگی (۹۳.۵٪) و ضریب بهره‌وری
          </p>
        </div>

        <div className="bg-emerald-50/80 border border-emerald-200/70 rounded-xl px-4 py-2.5 text-center shrink-0">
          <span className="text-[11px] text-emerald-700 block">ضریب عملکرد فعال</span>
          <span className="text-xl font-bold text-emerald-700 font-mono tabular-nums">۱.۲۴×</span>
        </div>
      </div>

      {/* Filter Strip */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">سال:</span>
          <select className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-mono font-bold text-slate-800 focus:outline-none focus:border-emerald-500">
            <option>۱۴۰۵</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">از ماه:</span>
          <select className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-emerald-500">
            <option>فروردین</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">تا ماه:</span>
          <select className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-emerald-500">
            <option>اسفند</option>
          </select>
        </div>
      </div>

      {/* Collapsible Payslip List */}
      <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden divide-y divide-slate-100">
        {PAYSLIPS_DATA.map((row) => {
          const isExpanded = expandedSlipId === row.id;
          return (
            <div key={row.id}>
              <button
                type="button"
                onClick={() => setExpandedSlipId(isExpanded ? null : row.id)}
                className="w-full p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-right hover:bg-slate-50/60 transition cursor-pointer"
              >
                <div>
                  <div className="text-sm font-bold text-slate-900">{row.month}</div>
                  <div className="text-[11px] text-slate-400 font-mono mt-0.5">تاریخ تسویه: {row.date}</div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3">
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/70 px-2.5 py-0.5 rounded-lg text-[11px] font-bold font-mono">
                    {row.multiplier || '۱.۰۰ (پایه)'}
                  </span>
                  <span className="text-sm font-bold text-slate-900 font-mono tabular-nums">
                    {row.amount} ریال
                  </span>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </div>
              </button>

              {isExpanded && (
                <div className="px-4 pb-4 pt-3 border-t border-slate-100 bg-slate-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="flex flex-wrap items-center gap-4 text-slate-600">
                    <span>ناخالص: <strong className="font-mono text-slate-900">{row.gross}</strong></span>
                    <span>کسورات: <strong className="font-mono text-rose-600">{row.totalDeductions}</strong></span>
                    <span>خالص واریزی: <strong className="font-mono text-emerald-700">{row.net} ریال</strong></span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setSelectedPayslipId(row.id)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 font-bold transition cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      مشاهده فیش و ضرایب
                    </button>
                    <button
                      onClick={() => window.print()}
                      className="bg-white border border-slate-200 text-slate-600 text-xs px-3 py-2 rounded-xl flex items-center gap-1.5 hover:bg-slate-50 font-bold transition cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      چاپ
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <PerformanceSalarySimulator />
    </div>
  );
}

function ManagerView() {
  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">پایش حقوق، مزایا و اضافه‌کار یگان</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          نمای مدیریتی وضعیت پرداختی ماهانه و توزیع ساعات اضافه‌کار کارکنان زیرمجموعه
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-slate-500 text-xs font-medium">مجموع حقوق پرداختی (ماه)</div>
            <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums mt-1.5">
              ۴۹۵ <span className="text-xs font-medium text-slate-400">میلیارد ریال</span>
            </div>
          </div>
          <div className="w-11 h-11 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
            <Banknote className="w-5 h-5" />
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-slate-500 text-xs font-medium">میانگین اضافه کاری یگان</div>
            <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums mt-1.5">
              ۴۸ <span className="text-xs font-medium text-slate-400">ساعت</span>
            </div>
          </div>
          <div className="w-11 h-11 bg-slate-100 text-slate-600 rounded-xl flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
          <div>
            <div className="text-slate-500 text-xs font-medium">تغییر نسبت به ماه قبل</div>
            <div className="text-2xl font-bold text-rose-600 font-mono tabular-nums mt-1.5">۳.۲٪</div>
          </div>
          <div className="w-11 h-11 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 mb-5">
            <Activity className="w-4 h-4 text-emerald-600" />
            روند پرداختی یگان در ۶ ماه گذشته
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={PAYROLL_TREND} margin={{ top: 15, right: 20, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#64748b" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#64748b" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    direction: 'rtl',
                    textAlign: 'right',
                    fontSize: '12px',
                  }}
                />
                <Line type="monotone" dataKey="پرداخت" stroke="#059669" strokeWidth={2.5} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 mb-5">
            <Users className="w-4 h-4 text-emerald-600" />
            پراکندگی اضافه کار کارکنان
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={[
                  { name: 'بیش از ۱۰۰ ساعت', value: 15 },
                  { name: '۸۰ تا ۱۰۰ ساعت', value: 35 },
                  { name: '۵۰ تا ۸۰ ساعت', value: 45 },
                  { name: 'کمتر از ۵۰ ساعت', value: 20 },
                ]}
                layout="vertical"
                margin={{ top: 0, right: 0, left: 30, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#64748b" }} width={95} />
                <Tooltip
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    direction: 'rtl',
                    textAlign: 'right',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={22} fill="#475569" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SalaryPage() {
  const { role } = useRole();
  if (role === 'manager') return <ManagerView />;
  return <EmployeeView />;
}
