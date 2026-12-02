import React, { useState } from "react";
import { AlertCircle, BarChart as BarChartIcon, History, ChevronDown, ChevronUp } from "lucide-react";
import { useRole } from "../context/RoleContext";
import { Link } from "react-router-dom";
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

const UNIT_ATTENDANCE_DATA = [
  { name: 'شنبه', حاضر: 42, غایب: 1, مرخصی: 2 },
  { name: 'یکشنبه', حاضر: 40, غایب: 0, مرخصی: 5 },
  { name: 'دوشنبه', حاضر: 43, غایب: 1, مرخصی: 1 },
  { name: 'سه‌شنبه', حاضر: 44, غایب: 0, مرخصی: 1 },
  { name: 'چهارشنبه', حاضر: 41, غایب: 2, مرخصی: 2 },
  { name: 'پنجشنبه', حاضر: 38, غایب: 1, مرخصی: 6 },
];

function EmployeeView() {
  const [selectedYear, setSelectedYear] = useState("۱۴۰۵");
  const [fromMonth, setFromMonth] = useState("فروردین");
  const [toMonth, setToMonth] = useState("اسفند");

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">وضعیت حضور، غیاب و تردد شیفت‌ها</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          پایش روزانه حضور در یگان، ساعات تاخیر و اضافه‌کاری و دسترسی سریع به ثبت مرخصی
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">سال:</span>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-mono font-bold text-slate-800 focus:outline-none focus:border-emerald-500"
            >
              <option value="۱۴۰۵">۱۴۰۵</option>
              <option value="۱۴۰۴">۱۴۰۴</option>
              <option value="۱۴۰۳">۱۴۰۳</option>
              <option value="۱۴۰۲">۱۴۰۲</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">از ماه:</span>
            <select
              value={fromMonth}
              onChange={(e) => setFromMonth(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-800 font-bold focus:outline-none focus:border-emerald-500"
            >
              <option>فروردین</option>
              <option>اردیبهشت</option>
              <option>خرداد</option>
              <option>تیر</option>
              <option>مرداد</option>
              <option>شهریور</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">تا ماه:</span>
            <select
              value={toMonth}
              onChange={(e) => setToMonth(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-800 font-bold focus:outline-none focus:border-emerald-500"
            >
              <option>شهریور</option>
              <option>مهر</option>
              <option>آبان</option>
              <option>آذر</option>
              <option>دی</option>
              <option>بهمن</option>
              <option>اسفند</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/attendance/leave"
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 transition"
          >
            <History className="w-4 h-4" />
            <span>تاریخچه و ثبت مرخصی‌ها</span>
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-3.5 py-2 rounded-xl transition cursor-pointer"
          >
            دریافت گزارش
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 text-center">
          <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">۲۶۴</div>
          <div className="text-xs text-slate-500 mt-1">روزهای حضور</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 text-center">
          <div className="text-2xl font-bold text-amber-600 font-mono tabular-nums">۸</div>
          <div className="text-xs text-slate-500 mt-1">ساعات تاخیر</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 text-center">
          <div className="text-2xl font-bold text-emerald-600 font-mono tabular-nums">۰</div>
          <div className="text-xs text-slate-500 mt-1">روزهای غیبت غیرموجه</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 text-center">
          <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">۵۸</div>
          <div className="text-xs text-slate-500 mt-1">ساعات اضافه کاری</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 overflow-x-auto">
        <h3 className="font-bold text-slate-900 text-sm mb-4">جدول ساعتی وضعیت حضور و تردد</h3>
        <div className="flex flex-wrap gap-4 mb-5 text-xs text-slate-600">
          <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-emerald-600 rounded" /> حضور</div>
          <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-slate-600 rounded" /> اضافه کاری</div>
          <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-amber-500 rounded" /> تاخیر ورود</div>
          <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-amber-300 rounded" /> تعجیل خروج</div>
          <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-slate-200 rounded" /> خارج از شیفت</div>
          <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-rose-600 rounded" /> غیبت غیرموجه</div>
          <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-emerald-200 rounded" /> مرخصی</div>
        </div>

        <div className="min-w-[780px]">
          <table className="w-full text-right text-xs border-collapse">
            <thead className="text-slate-400 border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-2 font-bold w-10 text-center">#</th>
                <th className="py-2.5 px-2 font-bold w-24">تاریخ</th>
                <th className="py-2.5 px-2 font-bold w-18">روز</th>
                {Array.from({ length: 16 }).map((_, i) => (
                  <th key={i} className="py-2.5 px-1 text-center font-bold font-mono">
                    {String(i + 6).padStart(2, "0")}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { date: "۱۴۰۵/۰۵/۰۶", day: "شنبه", blocks: [{ start: 6, end: 13, type: "presence" }] },
                { date: "۱۴۰۵/۰۵/۰۷", day: "یکشنبه", blocks: [{ start: 6, end: 12, type: "presence" }, { start: 13, end: 13, type: "haste" }] },
                { date: "۱۴۰۵/۰۵/۰۸", day: "دوشنبه", blocks: [{ start: 6, end: 14, type: "leave" }] },
                { date: "۱۴۰۵/۰۵/۰۹", day: "سه‌شنبه", blocks: [{ start: 7, end: 7, type: "delay" }, { start: 8, end: 14, type: "presence" }] },
                { date: "۱۴۰۵/۰۵/۱۰", day: "چهارشنبه", blocks: [{ start: 6, end: 12, type: "presence" }, { start: 13, end: 14, type: "haste" }] },
                { date: "۱۴۰۵/۰۵/۱۱", day: "پنجشنبه", blocks: [{ start: 6, end: 14, type: "absence" }] },
                { date: "۱۴۰۵/۰۵/۱۲", day: "جمعه", blocks: [{ start: 6, end: 13, type: "presence" }] },
                { date: "۱۴۰۵/۰۵/۱۳", day: "شنبه", blocks: [{ start: 6, end: 14, type: "presence" }, { start: 15, end: 15, type: "overtime" }] },
                { date: "۱۴۰۵/۰۵/۱۴", day: "یکشنبه", blocks: [{ start: 6, end: 14, type: "presence" }, { start: 15, end: 16, type: "overtime" }] },
                { date: "۱۴۰۵/۰۵/۱۵", day: "دوشنبه", blocks: [{ start: 6, end: 14, type: "non_working" }] },
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-2.5 px-2 text-slate-400 text-center font-mono">{idx + 1}</td>
                  <td className="py-2.5 px-2 text-slate-700 font-medium font-mono">{row.date}</td>
                  <td className="py-2.5 px-2 text-slate-700 font-medium">{row.day}</td>
                  {Array.from({ length: 16 }).map((_, colIdx) => {
                    const hour = colIdx + 6;
                    const block = row.blocks.find(b => hour >= b.start && hour <= b.end);
                    let cellColor = "bg-slate-100";
                    if (block) {
                      switch (block.type) {
                        case "presence": cellColor = "bg-emerald-600"; break;
                        case "overtime": cellColor = "bg-slate-600"; break;
                        case "delay": cellColor = "bg-amber-500"; break;
                        case "haste": cellColor = "bg-amber-300"; break;
                        case "non_working": cellColor = "bg-slate-200"; break;
                        case "absence": cellColor = "bg-rose-600"; break;
                        case "leave": cellColor = "bg-emerald-200"; break;
                      }
                    }
                    return (
                      <td key={colIdx} className="p-0.5">
                        <div className={`h-6 w-full rounded ${cellColor}`} title={block?.type} />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ManagerView() {
  const [expandedAlertId, setExpandedAlertId] = useState<number | null>(1);
  const [followedIds, setFollowedIds] = useState<number[]>([]);

  const alerts = [
    { id: 1, name: "محمد حسینی", code: "۱۲۴۵", issue: "غیبت غیرموجه امروز", note: "عدم ثبت مرخصی یا گزارش شیفت صبح" },
    { id: 2, name: "مهدی کریمی", code: "۱۴۸۲", issue: "تاخیر متوالی ورود", note: "۳ نوبت تاخیر بالای ۲۰ دقیقه در هفته جاری" },
  ];

  const toggleFollow = (id: number) => {
    setFollowedIds(prev => prev.includes(id) ? prev : [...prev, id]);
  };

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">پایش حضور و غیاب کارکنان یگان</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          نمای کلی حضور روزانه، وضعیت مرخصی‌ها و موارد نیازمند پیگیری انضباطی
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4">
          <div className="text-slate-500 text-xs font-medium">حاضرین امروز</div>
          <div className="text-2xl font-bold text-emerald-600 font-mono tabular-nums mt-1.5">
            ۴۲ <span className="text-xs font-medium text-slate-400">نفر</span>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4">
          <div className="text-slate-500 text-xs font-medium">غایبین امروز</div>
          <div className="text-2xl font-bold text-rose-600 font-mono tabular-nums mt-1.5">
            ۱ <span className="text-xs font-medium text-slate-400">نفر</span>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4">
          <div className="text-slate-500 text-xs font-medium">مرخصی امروز</div>
          <div className="text-2xl font-bold text-amber-600 font-mono tabular-nums mt-1.5">
            ۲ <span className="text-xs font-medium text-slate-400">نفر</span>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4">
          <div className="text-slate-500 text-xs font-medium">میانگین تاخیر هفته</div>
          <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums mt-1.5">
            ۱۵ <span className="text-xs font-medium text-slate-400">دقیقه</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 lg:col-span-2">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 mb-5">
            <BarChartIcon className="w-4 h-4 text-emerald-600" />
            روند حضور و غیاب یگان در هفته جاری
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={UNIT_ATTENDANCE_DATA} margin={{ top: 15, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#64748b" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#64748b" }} />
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
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
                <Bar dataKey="حاضر" stackId="a" fill="#059669" radius={[0, 0, 4, 4]} />
                <Bar dataKey="مرخصی" stackId="a" fill="#d97706" />
                <Bar dataKey="غایب" stackId="a" fill="#e11d48" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
          <div className="p-5 border-b border-slate-100">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600" />
              موارد نیازمند پیگیری
            </h3>
          </div>
          <div className="divide-y divide-slate-100">
            {alerts.map((a) => {
              const isExpanded = expandedAlertId === a.id;
              const isFollowed = followedIds.includes(a.id);
              return (
                <div key={a.id}>
                  <button
                    type="button"
                    onClick={() => setExpandedAlertId(isExpanded ? null : a.id)}
                    className="w-full p-4 flex items-center justify-between gap-2 text-right hover:bg-slate-50/60 transition cursor-pointer"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-900">{a.name}</div>
                      <div className="text-[11px] text-rose-600 mt-0.5">{a.issue}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] text-slate-500 font-mono">کد {a.code}</span>
                      {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                    </div>
                  </button>
                  {isExpanded && (
                    <div className="px-4 pb-4 pt-2 border-t border-slate-100 bg-slate-50/40 space-y-3 text-xs">
                      <p className="text-slate-600">{a.note}</p>
                      <button
                        type="button"
                        onClick={() => toggleFollow(a.id)}
                        className={`w-full py-2 rounded-xl font-bold transition cursor-pointer ${
                          isFollowed
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200/70"
                        }`}
                      >
                        {isFollowed ? "پیگیری ثبت شد" : "ثبت اخطار / پیگیری"}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AttendancePage() {
  const { role } = useRole();
  if (role === 'manager') return <ManagerView />;
  return <EmployeeView />;
}
