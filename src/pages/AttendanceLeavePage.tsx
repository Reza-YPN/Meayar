import React, { useState, useMemo } from "react";
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  XCircle,
  Clock,
  Upload,
  Plus,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  History,
  BarChart2,
  FileText,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface LeaveRecord {
  id: number;
  year: string;
  month: number;
  monthName: string;
  type: "استحقاقی" | "استعلاجی" | "تشویقی" | "بدون حقوق" | "ساعتی";
  days: string;
  daysCount: number;
  from: string;
  to: string;
  fromDay: number;
  toDay: number;
  substitute: string;
  status: "تایید شده" | "در حال بررسی" | "رد شده" | "خاتمه یافته";
  approver: string;
  description?: string;
}

interface YearLeaveSummary {
  year: string;
  entitledQuota: number;
  savedFromPrevious: number;
  totalAvailable: number;
  usedEntitled: number;
  usedSick: number;
  usedIncentive: number;
  transferredToNext: number;
  remaining: number;
}

const PERSIAN_MONTHS = [
  { id: 1, name: "فروردین", days: 31 },
  { id: 2, name: "اردیبهشت", days: 31 },
  { id: 3, name: "خرداد", days: 31 },
  { id: 4, name: "تیر", days: 31 },
  { id: 5, name: "مرداد", days: 31 },
  { id: 6, name: "شهریور", days: 31 },
  { id: 7, name: "مهر", days: 30 },
  { id: 8, name: "آبان", days: 30 },
  { id: 9, name: "آذر", days: 30 },
  { id: 10, name: "دی", days: 30 },
  { id: 11, name: "بهمن", days: 30 },
  { id: 12, name: "اسفند", days: 29 },
];

const YEARS_LIST = ["۱۴۰۵", "۱۴۰۴", "۱۴۰۳", "۱۴۰۲"];

const YEAR_SUMMARIES: Record<string, YearLeaveSummary> = {
  "۱۴۰۵": { year: "۱۴۰۵", entitledQuota: 28, savedFromPrevious: 15, totalAvailable: 43, usedEntitled: 7, usedSick: 2, usedIncentive: 2, transferredToNext: 0, remaining: 36 },
  "۱۴۰۴": { year: "۱۴۰۴", entitledQuota: 28, savedFromPrevious: 10, totalAvailable: 38, usedEntitled: 23, usedSick: 5, usedIncentive: 4, transferredToNext: 15, remaining: 0 },
  "۱۴۰۳": { year: "۱۴۰۳", entitledQuota: 28, savedFromPrevious: 8, totalAvailable: 36, usedEntitled: 26, usedSick: 3, usedIncentive: 2, transferredToNext: 10, remaining: 0 },
  "۱۴۰۲": { year: "۱۴۰۲", entitledQuota: 28, savedFromPrevious: 6, totalAvailable: 34, usedEntitled: 26, usedSick: 0, usedIncentive: 3, transferredToNext: 8, remaining: 0 },
};

const ALL_LEAVE_RECORDS: LeaveRecord[] = [
  { id: 101, year: "۱۴۰۵", month: 5, monthName: "مرداد", type: "استحقاقی", days: "۴ روز", daysCount: 4, from: "۱۴۰۵/۰۵/۱۶", to: "۱۴۰۵/۰۵/۲۰", fromDay: 16, toDay: 20, substitute: "رضا علی‌نژاد", status: "در حال بررسی", approver: "سرهنگ احمد رضایی", description: "مرخصی جهت انجام امور شخصی و خانوادگی." },
  { id: 102, year: "۱۴۰۵", month: 5, monthName: "مرداد", type: "تشویقی", days: "۲ روز", daysCount: 2, from: "۱۴۰۵/۰۵/۰۴", to: "۱۴۰۵/۰۵/۰۶", fromDay: 4, toDay: 6, substitute: "سهراب سپهری", status: "تایید شده", approver: "سرهنگ احمد رضایی", description: "تشویقی بابت عملکرد برتر در طرح امنیت تابستانه." },
  { id: 103, year: "۱۴۰۵", month: 2, monthName: "اردیبهشت", type: "استحقاقی", days: "۳ روز", daysCount: 3, from: "۱۴۰۵/۰۲/۱۵", to: "۱۴۰۵/۰۲/۱۸", fromDay: 15, toDay: 18, substitute: "علیرضا بیرانوند", status: "تایید شده", approver: "سرهنگ احمد رضایی", description: "مرخصی بین‌التعطیلی مصوب." },
  { id: 104, year: "۱۴۰۵", month: 1, monthName: "فروردین", type: "استعلاجی", days: "۲ روز", daysCount: 2, from: "۱۴۰۵/۰۱/۱۴", to: "۱۴۰۵/۰۱/۱۶", fromDay: 14, toDay: 16, substitute: "رضا علی‌نژاد", status: "تایید شده", approver: "بهداری فراجا (دکتر زمانی)", description: "استراحت پزشکی تایید شده توسط پزشک معتمد بهداری." },
  { id: 201, year: "۱۴۰۴", month: 11, monthName: "بهمن", type: "استحقاقی", days: "۵ روز", daysCount: 5, from: "۱۴۰۴/۱۱/۱۰", to: "۱۴۰۴/۱۱/۱۵", fromDay: 10, toDay: 15, substitute: "رضا علی‌نژاد", status: "خاتمه یافته", approver: "سرهنگ احمد رضایی", description: "مرخصی زمستانه خانوادگی." },
  { id: 202, year: "۱۴۰۴", month: 8, monthName: "آبان", type: "تشویقی", days: "۳ روز", daysCount: 3, from: "۱۴۰۴/۰۸/۲۲", to: "۱۴۰۴/۰۸/۲۵", fromDay: 22, toDay: 25, substitute: "سهراب سپهری", status: "خاتمه یافته", approver: "سرهنگ احمد رضایی", description: "پاداش موفقیت در آزمون تیراندازی و تاکتیک انتظامی." },
  { id: 203, year: "۱۴۰۴", month: 6, monthName: "شهریور", type: "استحقاقی", days: "۶ روز", daysCount: 6, from: "۱۴۰۴/۰۶/۰۵", to: "۱۴۰۴/۰۶/۱۱", fromDay: 5, toDay: 11, substitute: "علیرضا بیرانوند", status: "خاتمه یافته", approver: "سرهنگ احمد رضایی", description: "مرخصی تابستانه." },
  { id: 204, year: "۱۴۰۴", month: 4, monthName: "تیر", type: "استعلاجی", days: "۵ روز", daysCount: 5, from: "۱۴۰۴/۰۴/۱۸", to: "۱۴۰۴/۰۴/۲۳", fromDay: 18, toDay: 23, substitute: "رضا علی‌نژاد", status: "خاتمه یافته", approver: "بهداری فراجا", description: "آسیب‌دیدگی زانو در رزمایش و استراحت پزشکی." },
  { id: 205, year: "۱۴۰۴", month: 2, monthName: "اردیبهشت", type: "استحقاقی", days: "۴ روز", daysCount: 4, from: "۱۴۰۴/۰۲/۰۷", to: "۱۴۰۴/۰۲/۱۱", fromDay: 7, toDay: 11, substitute: "سهراب سپهری", status: "خاتمه یافته", approver: "سرهنگ احمد رضایی", description: "امور اداری و حقوقی شخصی." },
  { id: 206, year: "۱۴۰۴", month: 1, monthName: "فروردین", type: "استحقاقی", days: "۸ روز", daysCount: 8, from: "۱۴۰۴/۰۱/۰۲", to: "۱۴۰۴/۰۱/۱۰", fromDay: 2, toDay: 10, substitute: "علیرضا بیرانوند", status: "خاتمه یافته", approver: "سرهنگ احمد رضایی", description: "شیفت دوم تعطیلات نوروزی." },
  { id: 301, year: "۱۴۰۳", month: 12, monthName: "اسفند", type: "استحقاقی", days: "۴ روز", daysCount: 4, from: "۱۴۰۳/۱۲/۲۴", to: "۱۴۰۳/۱۲/۲۸", fromDay: 24, toDay: 28, substitute: "رضا علی‌نژاد", status: "خاتمه یافته", approver: "سرهنگ اکبری" },
  { id: 302, year: "۱۴۰۳", month: 10, monthName: "دی", type: "استعلاجی", days: "۳ روز", daysCount: 3, from: "۱۴۰۳/۱۰/۱۵", to: "۱۴۰۳/۱۰/۱۸", fromDay: 15, toDay: 18, substitute: "سهراب سپهری", status: "خاتمه یافته", approver: "بهداری فراجا" },
  { id: 303, year: "۱۴۰۳", month: 5, monthName: "مرداد", type: "استحقاقی", days: "۸ روز", daysCount: 8, from: "۱۴۰۳/۰۵/۱۰", to: "۱۴۰۳/۰۵/۱۸", fromDay: 10, toDay: 18, substitute: "علیرضا بیرانوند", status: "خاتمه یافته", approver: "سرهنگ اکبری" },
  { id: 304, year: "۱۴۰۳", month: 3, monthName: "خرداد", type: "تشویقی", days: "۲ روز", daysCount: 2, from: "۱۴۰۳/۰۳/۱۴", to: "۱۴۰۳/۰۳/۱۶", fromDay: 14, toDay: 16, substitute: "رضا علی‌نژاد", status: "خاتمه یافته", approver: "سرهنگ اکبری" },
  { id: 305, year: "۱۴۰۳", month: 1, monthName: "فروردین", type: "استحقاقی", days: "۷ روز", daysCount: 7, from: "۱۴۰۳/۰۱/۰۷", to: "۱۴۰۳/۰۱/۱۴", fromDay: 7, toDay: 14, substitute: "سهراب سپهری", status: "خاتمه یافته", approver: "سرهنگ اکبری" },
  { id: 401, year: "۱۴۰۲", month: 8, monthName: "آبان", type: "استحقاقی", days: "۱۰ روز", daysCount: 10, from: "۱۴۰۲/۰۸/۱۰", to: "۱۴۰۲/۰۸/۲۰", fromDay: 10, toDay: 20, substitute: "رضا علی‌نژاد", status: "خاتمه یافته", approver: "سرهنگ اکبری" },
  { id: 402, year: "۱۴۰۲", month: 4, monthName: "تیر", type: "تشویقی", days: "۳ روز", daysCount: 3, from: "۱۴۰۲/۰۴/۱۵", to: "۱۴۰۲/۰۴/۱۸", fromDay: 15, toDay: 18, substitute: "سهراب سپهری", status: "خاتمه یافته", approver: "سرهنگ اکبری" },
  { id: 403, year: "۱۴۰۲", month: 1, monthName: "فروردین", type: "استحقاقی", days: "۸ روز", daysCount: 8, from: "۱۴۰۲/۰۱/۰۳", to: "۱۴۰۲/۰۱/۱۱", fromDay: 3, toDay: 11, substitute: "علیرضا بیرانوند", status: "خاتمه یافته", approver: "سرهنگ اکبری" },
];

export function AttendanceLeavePage() {
  const [records, setRecords] = useState<LeaveRecord[]>(ALL_LEAVE_RECORDS);
  const [selectedYear, setSelectedYear] = useState<string>("۱۴۰۵");
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(101);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [leaveType, setLeaveType] = useState<"استحقاقی" | "استعلاجی" | "تشویقی" | "بدون حقوق" | "ساعتی">("استحقاقی");
  const [startDate, setStartDate] = useState("۱۴۰۵/۰۵/۲۲");
  const [endDate, setEndDate] = useState("۱۴۰۵/۰۵/۲۵");
  const [substitute, setSubstitute] = useState("رضا علی‌نژاد");
  const [description, setDescription] = useState("");
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  const currentYearSummary = YEAR_SUMMARIES[selectedYear] || {
    year: selectedYear,
    entitledQuota: 28,
    savedFromPrevious: 0,
    totalAvailable: 28,
    usedEntitled: 0,
    usedSick: 0,
    usedIncentive: 0,
    transferredToNext: 0,
    remaining: 28,
  };

  const filteredRecords = useMemo(() => {
    return records.filter((r) => {
      if (r.year !== selectedYear) return false;
      if (selectedMonth !== null && r.month !== selectedMonth) return false;
      return true;
    });
  }, [records, selectedYear, selectedMonth]);

  const monthlyChartData = useMemo(() => {
    return PERSIAN_MONTHS.map((m) => {
      const monthRecords = records.filter((r) => r.year === selectedYear && r.month === m.id);
      const entitled = monthRecords.filter(r => r.type === "استحقاقی").reduce((sum, r) => sum + r.daysCount, 0);
      const sick = monthRecords.filter(r => r.type === "استعلاجی").reduce((sum, r) => sum + r.daysCount, 0);
      const incentive = monthRecords.filter(r => r.type === "تشویقی").reduce((sum, r) => sum + r.daysCount, 0);
      return { id: m.id, name: m.name, entitled, sick, incentive };
    });
  }, [records, selectedYear]);

  const calendarMonthInfo = useMemo(() => {
    const activeMonthId = selectedMonth || 5;
    return PERSIAN_MONTHS.find(m => m.id === activeMonthId) || PERSIAN_MONTHS[4];
  }, [selectedMonth]);

  const calendarLeaveDaysMap = useMemo(() => {
    const map = new Map<number, LeaveRecord>();
    const monthRecs = records.filter(r => r.year === selectedYear && r.month === calendarMonthInfo.id);
    monthRecs.forEach(r => {
      for (let day = r.fromDay; day <= r.toDay; day++) {
        map.set(day, r);
      }
    });
    return map;
  }, [records, selectedYear, calendarMonthInfo.id]);

  const handleCancelRequest = (id: number) => {
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq: LeaveRecord = {
      id: Date.now(),
      year: "۱۴۰۵",
      month: 5,
      monthName: "مرداد",
      type: leaveType,
      days: "۳ روز",
      daysCount: 3,
      from: startDate,
      to: endDate,
      fromDay: 22,
      toDay: 25,
      substitute: substitute,
      status: "در حال بررسی",
      approver: "سرهنگ احمد رضایی",
      description: description || "درخواست مرخصی جدید",
    };
    setRecords([newReq, ...records]);
    setExpandedId(newReq.id);
    setIsModalOpen(false);
    setDescription("");
    setUploadedFile(null);
  };

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      {/* Header */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/90 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            مدیریت و تاریخچه مرخصی‌ها · سال {selectedYear}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            مشاهده سوابق و میزان مرخصی‌های استفاده شده به تفکیک سال و ماه و ثبت درخواست جدید
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full md:w-auto flex-wrap">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-xs">
            <History className="w-4 h-4 text-slate-500" />
            <select
              value={selectedYear}
              onChange={(e) => {
                setSelectedYear(e.target.value);
                setSelectedMonth(null);
              }}
              aria-label="انتخاب سال"
              className="bg-transparent font-bold font-mono text-slate-800 focus:outline-none cursor-pointer"
            >
              {YEARS_LIST.map((yr) => (
                <option key={yr} value={yr}>
                  سال {yr} {yr === "۱۴۰۵" ? "(جاری)" : "(سوابق)"}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>ثبت مرخصی جدید</span>
          </button>

          <Link
            to="/attendance"
            className="text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-xl transition flex items-center gap-1 whitespace-nowrap"
          >
            <span>تقویم حضور</span>
            <ArrowRight className="w-3.5 h-3.5 rotate-180" />
          </Link>
        </div>
      </div>

      {/* Year Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/90">
          <div className="text-xs font-medium text-slate-500">کل سهمیه در {selectedYear}</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1.5">
            {currentYearSummary.totalAvailable} <span className="text-xs font-normal text-slate-400">روز</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {currentYearSummary.entitledQuota} سهمیه + {currentYearSummary.savedFromPrevious} سنوات
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/90">
          <div className="text-xs font-medium text-slate-500">استفاده شده (استحقاقی)</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-amber-600 mt-1.5">
            {currentYearSummary.usedEntitled} <span className="text-xs font-normal text-slate-400">روز</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {Math.round((currentYearSummary.usedEntitled / currentYearSummary.totalAvailable) * 100)}٪ از کل سهمیه
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/90">
          <div className="text-xs font-medium text-slate-500">استعلاجی و تشویقی</div>
          <div className="flex items-baseline gap-2 mt-1.5 font-mono tabular-nums">
            <span className="text-xl font-bold text-slate-900">{currentYearSummary.usedSick}</span>
            <span className="text-[11px] text-slate-400">استعلاجی ·</span>
            <span className="text-xl font-bold text-slate-900">{currentYearSummary.usedIncentive}</span>
            <span className="text-[11px] text-slate-400">تشویقی</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">بدون کسر از ذخیره</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-emerald-200/80">
          <div className="text-xs font-medium text-emerald-700">
            {selectedYear === "۱۴۰۵" ? "مانده استحقاقی سال جاری" : "انتقال یافته به سال بعد"}
          </div>
          <div className="text-2xl font-bold font-mono tabular-nums text-emerald-600 mt-1.5">
            {selectedYear === "۱۴۰۵" ? currentYearSummary.remaining : currentYearSummary.transferredToNext} <span className="text-xs font-normal text-emerald-600">روز</span>
          </div>
          <div className="text-[11px] text-emerald-600 mt-0.5">
            {selectedYear === "۱۴۰۵" ? "آماده استفاده" : "ذخیره قانونی سنواتی"}
          </div>
        </div>
      </div>

      {/* Month Filter Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4">
        <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
          <h3 className="font-bold text-slate-900 text-xs">
            فیلتر ماه‌های سال {selectedYear} ({filteredRecords.length} مورد)
          </h3>
          {selectedMonth !== null && (
            <button
              onClick={() => setSelectedMonth(null)}
              className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
            >
              نمایش همه ماه‌ها
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedMonth(null)}
            className={`px-3 py-1.5 rounded-xl text-xs transition whitespace-nowrap cursor-pointer ${
              selectedMonth === null
                ? "bg-emerald-600 text-white font-bold"
                : "bg-slate-100 hover:bg-slate-200 text-slate-700"
            }`}
          >
            کل سال ({records.filter((r) => r.year === selectedYear).reduce((s, r) => s + r.daysCount, 0)} روز)
          </button>

          {PERSIAN_MONTHS.map((month) => {
            const isSelected = selectedMonth === month.id;
            const totalDaysInMonth = records
              .filter((r) => r.year === selectedYear && r.month === month.id)
              .reduce((sum, r) => sum + r.daysCount, 0);

            return (
              <button
                key={month.id}
                onClick={() => setSelectedMonth(month.id)}
                className={`px-3 py-1.5 rounded-xl text-xs transition whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? "bg-emerald-600 text-white font-bold"
                    : totalDaysInMonth > 0
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200/70"
                    : "bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/80"
                }`}
              >
                {month.name}
                {totalDaysInMonth > 0 && <span className="mr-1 font-mono text-[10px]">({totalDaysInMonth})</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          {/* Collapsible Leave Records Accordion */}
          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-600" />
                <span>سوابق مرخصی‌های {selectedMonth ? `ماه ${PERSIAN_MONTHS.find(m => m.id === selectedMonth)?.name}` : `سال ${selectedYear}`}</span>
              </h3>
              <span className="text-xs text-slate-400 font-mono tabular-nums">{filteredRecords.length} فقره</span>
            </div>

            <div className="divide-y divide-slate-100">
              {filteredRecords.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-400">
                  در این بازه مرخصی ثبت نشده است.
                </div>
              ) : (
                filteredRecords.map((req) => {
                  const isExpanded = expandedId === req.id;
                  const statusClass =
                    req.status === "تایید شده" || req.status === "خاتمه یافته"
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200/70"
                      : req.status === "رد شده"
                      ? "bg-rose-50 text-rose-700 border-rose-200/70"
                      : "bg-amber-50 text-amber-700 border-amber-200/70";

                  return (
                    <div key={req.id}>
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : req.id)}
                        className="w-full p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-right hover:bg-slate-50/60 transition cursor-pointer"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-slate-900">مرخصی {req.type}</span>
                            <span className="text-xs text-slate-500 font-mono">({req.days})</span>
                          </div>
                          <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                            از {req.from} تا {req.to}
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-2.5">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg border text-[11px] font-bold ${statusClass}`}>
                            {(req.status === "تایید شده" || req.status === "خاتمه یافته") && <CheckCircle2 className="w-3 h-3" />}
                            {req.status === "رد شده" && <XCircle className="w-3 h-3" />}
                            {req.status === "در حال بررسی" && <Clock className="w-3 h-3" />}
                            {req.status}
                          </span>
                          {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="px-4 pb-4 pt-3 border-t border-slate-100 bg-slate-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                          <div className="space-y-1 text-slate-600">
                            <div>جانشین: <strong className="text-slate-900">{req.substitute}</strong> · تاییدکننده: <strong className="text-slate-900">{req.approver}</strong></div>
                            {req.description && <div className="text-slate-500">{req.description}</div>}
                          </div>
                          {req.status === "در حال بررسی" && req.year === "۱۴۰۵" && (
                            <button
                              onClick={() => handleCancelRequest(req.id)}
                              className="text-rose-700 bg-rose-50 border border-rose-200 hover:bg-rose-100 px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer shrink-0"
                            >
                              انصراف از درخواست
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Monthly Chart */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5">
            <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
              <h3 className="font-bold text-slate-900 text-xs flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-emerald-600" />
                <span>توزیع مرخصی‌ها در ماه‌های سال {selectedYear}</span>
              </h3>
              <div className="flex items-center gap-3 text-[11px] text-slate-600">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-emerald-600" />استحقاقی</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-slate-500" />استعلاجی</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-amber-500" />تشویقی</span>
              </div>
            </div>

            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip
                    formatter={(value: any) => [`${value} روز`, ""]}
                    labelFormatter={(label) => `ماه ${label} سال ${selectedYear}`}
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      borderRadius: '12px',
                      border: '1px solid #e2e8f0',
                      fontSize: '12px',
                      direction: 'rtl',
                      textAlign: 'right',
                    }}
                  />
                  <Bar
                    dataKey="entitled"
                    name="استحقاقی"
                    stackId="a"
                    fill="#059669"
                    onClick={(entry: any) => {
                      if (entry && typeof entry.id === 'number') setSelectedMonth(entry.id);
                    }}
                    className="cursor-pointer"
                  />
                  <Bar
                    dataKey="sick"
                    name="استعلاجی"
                    stackId="a"
                    fill="#64748b"
                    onClick={(entry: any) => {
                      if (entry && typeof entry.id === 'number') setSelectedMonth(entry.id);
                    }}
                    className="cursor-pointer"
                  />
                  <Bar
                    dataKey="incentive"
                    name="تشویقی"
                    stackId="a"
                    fill="#d97706"
                    radius={[4, 4, 0, 0]}
                    onClick={(entry: any) => {
                      if (entry && typeof entry.id === 'number') setSelectedMonth(entry.id);
                    }}
                    className="cursor-pointer"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Calendar & Regulations */}
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-1.5">
                <CalendarIcon className="w-4 h-4 text-emerald-600" />
                <h4 className="font-bold text-slate-900 text-xs">تقویم مرخصی</h4>
              </div>

              <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg p-0.5">
                <button
                  onClick={() => {
                    const cur = selectedMonth || 5;
                    setSelectedMonth(cur > 1 ? cur - 1 : 12);
                  }}
                  title="ماه قبل"
                  className="p-1 hover:bg-white rounded text-slate-600 transition cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-[11px] font-bold text-slate-800 px-2 font-mono">
                  {calendarMonthInfo.name} {selectedYear}
                </span>
                <button
                  onClick={() => {
                    const cur = selectedMonth || 5;
                    setSelectedMonth(cur < 12 ? cur + 1 : 1);
                  }}
                  title="ماه بعد"
                  className="p-1 hover:bg-white rounded text-slate-600 transition cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold mb-1">
              {["ش", "ی", "د", "س", "چ", "پ", "ج"].map((d, i) => (
                <div key={i} className="text-slate-400 py-1">{d}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold">
              {Array.from({ length: (calendarMonthInfo.id * 2) % 7 }).map((_, i) => (
                <div key={`pad-${i}`} className="py-1.5 text-transparent">-</div>
              ))}

              {Array.from({ length: calendarMonthInfo.days }).map((_, i) => {
                const dayNum = i + 1;
                const record = calendarLeaveDaysMap.get(dayNum);

                let cellStyle = "text-slate-700 hover:bg-slate-50";
                let tooltipText = "";

                if (record) {
                  if (record.status === "تایید شده" || record.status === "خاتمه یافته") {
                    if (record.type === "استحقاقی") {
                      cellStyle = "bg-emerald-600 text-white font-bold";
                      tooltipText = `استحقاقی: ${record.from} تا ${record.to}`;
                    } else if (record.type === "استعلاجی") {
                      cellStyle = "bg-slate-600 text-white font-bold";
                      tooltipText = `استعلاجی: ${record.from} تا ${record.to}`;
                    } else if (record.type === "تشویقی") {
                      cellStyle = "bg-amber-600 text-white font-bold";
                      tooltipText = `تشویقی: ${record.from} تا ${record.to}`;
                    }
                  } else if (record.status === "در حال بررسی") {
                    cellStyle = "bg-amber-400 text-white font-bold";
                    tooltipText = `در حال بررسی: ${record.from} تا ${record.to}`;
                  }
                }

                return (
                  <div
                    key={dayNum}
                    title={tooltipText || `روز ${dayNum} ${calendarMonthInfo.name}`}
                    className={`py-1.5 rounded-lg font-mono transition cursor-pointer flex items-center justify-center ${cellStyle}`}
                  >
                    {dayNum}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-[10px] text-slate-600">
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-emerald-600 rounded" /> استحقاقی</div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-slate-600 rounded" /> استعلاجی</div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-amber-600 rounded" /> تشویقی</div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-amber-400 rounded" /> در انتظار تایید</div>
            </div>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 space-y-2.5">
            <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-emerald-600" />
              <span>مقررات مرخصی کارکنان فراجا</span>
            </h4>
            <ul className="text-[11px] text-slate-600 space-y-1.5 leading-relaxed list-disc list-inside">
              <li>سهمیه سالانه استحقاقی: ۲۸ روز کاری در هر سال شمسی</li>
              <li>حداکثر ذخیره سنواتی: تا سقف ۱۵ روز انتقال به سال بعد</li>
              <li>مرخصی استعلاجی: منوط به تایید پزشک معتمد بهداری</li>
              <li>مرخصی تشویقی: بر اساس ارزیابی شایستگی و دستور فرماندهی</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl border border-slate-200 w-full max-w-lg overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-200 py-4 px-5 flex justify-between items-center">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Plus className="w-4 h-4 text-emerald-600" />
                <span>درخواست مرخصی جدید (سال ۱۴۰۵)</span>
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700 text-lg cursor-pointer">
                ×
              </button>
            </div>

            <form onSubmit={handleCreateRequest} className="p-5 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className="block font-bold text-slate-700 mb-1.5">نوع مرخصی *</label>
                  <select
                    value={leaveType}
                    onChange={(e) => setLeaveType(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 font-medium text-slate-800 focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="استحقاقی">استحقاقی (کسر از سهمیه سال)</option>
                    <option value="استعلاجی">استعلاجی (درمانی و بهداری)</option>
                    <option value="تشویقی">تشویقی (مصوب فرماندهی)</option>
                    <option value="ساعتی">ساعتی (حداکثر ۴ ساعت)</option>
                    <option value="بدون حقوق">بدون حقوق</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">تاریخ شروع *</label>
                  <input
                    type="text"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 font-mono text-slate-800 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">تاریخ پایان *</label>
                  <input
                    type="text"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 font-mono text-slate-800 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block font-bold text-slate-700 mb-1.5">جانشین در دوره مرخصی *</label>
                  <select
                    value={substitute}
                    onChange={(e) => setSubstitute(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 font-medium text-slate-800 focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="رضا علی‌نژاد">ستوان یکم رضا علی‌نژاد</option>
                    <option value="سهراب سپهری">ستوان دوم سهراب سپهری</option>
                    <option value="علیرضا بیرانوند">استوار یکم علیرضا بیرانوند</option>
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="block font-bold text-slate-700 mb-1.5">مدرک یا گواهی پزشک (اختیاری)</label>
                  <div className="border border-dashed border-slate-300 hover:border-emerald-500 rounded-xl p-3 text-center cursor-pointer transition">
                    <input
                      type="file"
                      id="leave-file-modal"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) setUploadedFile(e.target.files[0].name);
                      }}
                    />
                    <label htmlFor="leave-file-modal" className="cursor-pointer space-y-1 block">
                      <Upload className="w-5 h-5 text-slate-400 mx-auto" />
                      <span className="block text-slate-600">
                        {uploadedFile ? `انتخاب شد: ${uploadedFile}` : "برای بارگذاری فایل کلیک کنید"}
                      </span>
                    </label>
                  </div>
                </div>

                <div className="col-span-2">
                  <label className="block font-bold text-slate-700 mb-1.5">توضیحات</label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-slate-800 focus:border-emerald-500 focus:outline-none"
                    placeholder="شرح علت درخواست..."
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="border border-slate-200 text-slate-600 hover:bg-slate-50 px-4 py-2 rounded-xl font-bold transition cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-xl font-bold transition cursor-pointer"
                >
                  ثبت درخواست
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
