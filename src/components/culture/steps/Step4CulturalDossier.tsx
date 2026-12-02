import React, { useState, useMemo } from "react";
import {
  FileBadge2,
  CheckCircle2,
  TrendingUp,
  UserCheck,
  Printer,
  Send,
  Search,
  BarChart3,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  AppointmentDecisionStatus,
  CULTURAL_UNITS_LIST,
  CulturalCompetencyDossier,
  DESIRED_CULTURE_COMPONENTS,
  SUBORDINATE_PERSONNEL_LIST,
} from "../../../data/cultureStepsData";
import { cn } from "../../../lib/utils";

interface Step4CulturalDossierProps {
  dossiers: CulturalCompetencyDossier[];
  selectedPersonnelId: string;
  onSelectPersonnelId: (id: string) => void;
  onSubmitAppointmentRequest: (
    personnelId: string,
    targetPosition: string,
    requestType: "انتصاب مدیریتی" | "ارتقای شغلی / درجه"
  ) => void;
  onUpdateDecision: (
    personnelId: string,
    status: AppointmentDecisionStatus,
    note: string
  ) => void;
}

const STATUS_LABELS: Record<AppointmentDecisionStatus, { text: string; colorClass: string }> = {
  approved: { text: "تایید شایستگی فرهنگی برای انتصاب", colorClass: "text-emerald-700" },
  conditional: { text: "تایید مشروط به تکمیل برنامه بهبود", colorClass: "text-amber-700" },
  needs_development: { text: "نیازمند توانمندسازی پیش از انتصاب", colorClass: "text-rose-700" },
  pending: { text: "در انتظار بررسی مرجع تصمیم‌گیر", colorClass: "text-indigo-700" },
};

export function Step4CulturalDossier({
  dossiers,
  selectedPersonnelId,
  onSelectPersonnelId,
  onSubmitAppointmentRequest,
  onUpdateDecision,
}: Step4CulturalDossierProps) {
  const [viewMode, setViewMode] = useState<"dossier" | "candidates_dashboard">("dossier");
  const [unitFilter, setUnitFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // New Appointment Request Form
  const [reqType, setReqType] = useState<"انتصاب مدیریتی" | "ارتقای شغلی / درجه">("انتصاب مدیریتی");
  const [reqPosition, setReqPosition] = useState<string>("رئیس دایره تجسس و پیشگیری");
  const [decisionNote, setDecisionNote] = useState<string>("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const filteredList = useMemo(() => {
    const filtered = SUBORDINATE_PERSONNEL_LIST.filter((p) => {
      const matchUnit = unitFilter === "all" || p.unit === unitFilter;
      const matchSearch =
        !searchQuery.trim() ||
        p.name.includes(searchQuery.trim()) ||
        p.role.includes(searchQuery.trim());
      return matchUnit && matchSearch;
    });
    return [...filtered].sort((a, b) => {
      const dosA = dossiers.find((d) => d.personnelId === a.id)?.overallCulturalScore || 0;
      const dosB = dossiers.find((d) => d.personnelId === b.id)?.overallCulturalScore || 0;
      return dosB - dosA;
    });
  }, [unitFilter, searchQuery, dossiers]);

  const activePerson = useMemo(
    () =>
      SUBORDINATE_PERSONNEL_LIST.find((p) => p.id === selectedPersonnelId) ||
      SUBORDINATE_PERSONNEL_LIST[0],
    [selectedPersonnelId]
  );

  const activeDossier = useMemo(
    () =>
      dossiers.find((d) => d.personnelId === activePerson.id) || dossiers[0],
    [dossiers, activePerson]
  );

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqPosition.trim()) return;
    onSubmitAppointmentRequest(activePerson.id, reqPosition.trim(), reqType);
    showToast(
      `درخواست بررسی شایستگی برای «${reqPosition.trim()}» ثبت و گزارش رسمی به مرجع تصمیم‌گیر ارسال شد.`
    );
  };

  const handleDecisionClick = (status: AppointmentDecisionStatus) => {
    const defaultNotes: Record<AppointmentDecisionStatus, string> = {
      approved: "شایستگی فرهنگی فرد بر اساس عملکرد ۴ سطحی، ۶ مؤلفه و آموزش‌ها مورد تایید است.",
      conditional: "تایید مشروط؛ اجرای ۱ برنامه توانمندسازی هدفمند ظرف ۴۵ روز الزامی است.",
      needs_development: "در حال حاضر گذراندن دوره تکمیلی سجا پیش از انتصاب توصیه می‌شود.",
      pending: "در حال بررسی تکمیلی توسط کمیسیون سرمایه انسانی",
    };
    onUpdateDecision(activePerson.id, status, decisionNote.trim() || defaultNotes[status]);
    setDecisionNote("");
    showToast("نظر مرجع تصمیم‌گیر در پرونده شایستگی فرهنگی ثبت شد.");
  };

  // Official 6-row Dossier Data Table matching Page 7 of PDF
  const sixSourceRows = useMemo(() => {
    const avg6 = Math.round(
      Object.values(activeDossier.sixComponentsScores).reduce((a, b) => a + b, 0) / 6
    );
    const firstScore = activeDossier.periodicTrend[0]?.score || 0;
    const lastScore =
      activeDossier.periodicTrend[activeDossier.periodicTrend.length - 1]?.score || 0;
    const delta = lastScore - firstScore;

    return [
      {
        info: "امتیاز کلی عملکرد فرهنگی",
        source: "پرسشنامه ارزیابی فرهنگی (۴ سطحی)",
        value: `${activeDossier.overallCulturalScore} از ۱۰۰`,
      },
      {
        info: "وضعیت فرد در شش مؤلفه فرهنگی",
        source: "سامانه معیار",
        value: `میانگین تراز ${avg6}٪ در ۶ مؤلفه`,
      },
      {
        info: "روند تغییر امتیاز فرهنگی",
        source: "سوابق ارزیابی دوره‌ای",
        value: `${delta >= 0 ? `+${delta}` : delta} امتیاز طی ۴ دوره اخیر`,
      },
      {
        info: "میزان مشارکت در آموزش‌های فرهنگی",
        source: "مدرسه فرماندهان فرهنگ‌ساز (گام ۲)",
        value: `${activeDossier.commanderSchoolParticipationPercent}٪ مشارکت ثبت‌شده`,
      },
      {
        info: "نتایج آزمون‌های آموزشی",
        source: "آزمون‌های هفتگی",
        value: `میانگین ${activeDossier.weeklyQuizAverageScore} از ۱۰۰`,
      },
      {
        info: "اقدامات اصلاحی و پیشرفت فرد",
        source: "سوابق برنامه‌های بهبود (سجا / هادی)",
        value: `${activeDossier.improvementActionsCompleted.length} اقدام تکمیل‌شده`,
      },
    ];
  }, [activeDossier]);

  return (
    <div className="space-y-5" dir="rtl">
      {/* Compact Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode("dossier")}
            className={cn(
              "px-3 py-1.5 text-xs font-bold rounded-lg transition whitespace-nowrap cursor-pointer",
              viewMode === "dossier"
                ? "bg-white text-slate-900 shadow-2xs font-black"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            پرونده فردی
          </button>
          <button
            type="button"
            onClick={() => setViewMode("candidates_dashboard")}
            className={cn(
              "px-3 py-1.5 text-xs font-bold rounded-lg transition whitespace-nowrap cursor-pointer flex items-center gap-1.5",
              viewMode === "candidates_dashboard"
                ? "bg-white text-slate-900 shadow-2xs font-black"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>نامزدهای انتصاب و ارتقا</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="px-3.5 py-2 text-xs font-bold rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 flex items-center gap-1.5 cursor-pointer print:hidden"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>چاپ گزارش</span>
        </button>
      </div>

      {toastMsg && (
        <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {viewMode === "dossier" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Personnel Selector Sidebar */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="space-y-2.5">
              <h4 className="text-xs font-black text-slate-900">انتخاب پرونده پرسنلی</h4>
              <select
                value={unitFilter}
                onChange={(e) => setUnitFilter(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none"
              >
                <option value="all">همه یگان‌ها</option>
                {CULTURAL_UNITS_LIST.map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجوی نام یا سمت..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-9 pl-3 py-2 text-xs text-slate-800 outline-none"
                />
              </div>
            </div>

            <div className="space-y-2 max-h-[560px] overflow-y-auto pl-1">
              {filteredList.map((person) => {
                const dos = dossiers.find((d) => d.personnelId === person.id)!;
                const isSelected = person.id === activePerson.id;
                const statusInfo = STATUS_LABELS[dos.latestAppointmentRequest.status];
                return (
                  <button
                    key={person.id}
                    type="button"
                    onClick={() => onSelectPersonnelId(person.id)}
                    className={cn(
                      "w-full text-right p-3.5 rounded-xl border transition cursor-pointer space-y-1",
                      isSelected
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-white hover:bg-slate-50 border-slate-200/80 text-slate-900"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black truncate">{person.name}</span>
                      <span
                        className={cn(
                          "text-xs font-black tabular-nums shrink-0",
                          isSelected ? "text-emerald-300" : "text-emerald-700"
                        )}
                      >
                        {dos.overallCulturalScore}
                      </span>
                    </div>
                    <div className={cn("text-[11px] truncate", isSelected ? "text-slate-300" : "text-slate-500")}>
                      {person.role} · {person.unit}
                    </div>
                    <div className={cn("text-[10px] font-bold truncate", isSelected ? "text-emerald-200" : statusInfo.colorClass)}>
                      {statusInfo.text}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Dossier Report Canvas */}
          <div className="lg:col-span-8 space-y-6">
            {/* Identity & 6-Source Table */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div className="space-y-1">
                  <div className="text-xs text-slate-500">
                    پرونده الکترونیکی شایستگی فرهنگی · کد پرسنلی {activePerson.code}
                  </div>
                  <h2 className="text-lg font-black text-slate-900">{activePerson.name}</h2>
                  <p className="text-xs text-slate-600">
                    {activePerson.role} · {activePerson.unit}
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 text-center shrink-0">
                  <span className="text-[11px] text-slate-500 font-bold block">
                    امتیاز تراز فرهنگی
                  </span>
                  <span className="text-2xl font-black text-emerald-700 tabular-nums">
                    {activeDossier.overallCulturalScore} / ۱۰۰
                  </span>
                </div>
              </div>

              {/* Table matching PDF Page 7 */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-black text-slate-900">
                  منابع تأمین اطلاعات پرونده شایستگی فرهنگی
                </h4>
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-right text-xs">
                    <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-4">اطلاعات پرونده</th>
                        <th className="py-2.5 px-4">منبع تأمین در سامانه</th>
                        <th className="py-2.5 px-4">وضعیت ثبت‌شده</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 tabular-nums">
                      {sixSourceRows.map((row) => (
                        <tr key={row.info}>
                          <td className="py-2.5 px-4 font-bold text-slate-900">{row.info}</td>
                          <td className="py-2.5 px-4 text-slate-500">{row.source}</td>
                          <td className="py-2.5 px-4 font-black text-indigo-700">{row.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 6 Cultural Components & Trend Chart */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="space-y-3">
                  <h4 className="text-xs font-black text-slate-900">
                    وضعیت فرد در شش مؤلفه فرهنگی معیار
                  </h4>
                  <div className="space-y-2.5">
                    {DESIRED_CULTURE_COMPONENTS.map((comp) => {
                      const val = activeDossier.sixComponentsScores[comp.id] || 80;
                      return (
                        <div key={comp.id} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-700 font-medium">{comp.title}</span>
                            <span className="font-black text-slate-900 tabular-nums">{val}٪</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${val}%`, backgroundColor: comp.accentColor }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                    <span>روند تغییر امتیاز فرهنگی در دوره‌های متوالی</span>
                  </h4>
                  <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={activeDossier.periodicTrend} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="period" tick={{ fontSize: 10, fill: "#475569" }} />
                        <YAxis domain={[60, 100]} tick={{ fontSize: 10, fill: "#64748b" }} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#0f172a",
                            border: "none",
                            borderRadius: "10px",
                            color: "#fff",
                            fontSize: "12px",
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="score"
                          name="امتیاز فرهنگی"
                          stroke="#059669"
                          strokeWidth={2.5}
                          dot={{ r: 4, fill: "#059669" }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Strengths, Development Areas, and Completed Improvement Plans */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <div className="space-y-2">
                  <h4 className="text-xs font-black text-emerald-900">نقاط قوت فرهنگی فرد</h4>
                  <ul className="space-y-1.5 text-xs text-slate-700 leading-6">
                    {activeDossier.strengths.map((s, idx) => (
                      <li key={idx}>• {s}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-black text-amber-900">
                    زمینه‌های قابل بهبود و سوابق اقدامات اصلاحی
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-700 leading-6">
                    {activeDossier.developmentAreas.map((d, idx) => (
                      <li key={idx}>• زمینه قابل بهبود: {d}</li>
                    ))}
                    {activeDossier.improvementActionsCompleted.map((act, idx) => (
                      <li key={idx} className="text-slate-500">
                        ✓ {act}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 2-4 Workflow: Submit Request & Decision-Maker Review */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-slate-800" />
                  <h4 className="text-sm font-black text-slate-900">
                    فرآیند استعلام و ارائه گزارش به مرجع تصمیم‌گیر (انتصاب / ارتقا)
                  </h4>
                </div>
                <span className="text-xs font-bold text-slate-500 tabular-nums">
                  شناسه درخواست: {activeDossier.latestAppointmentRequest.id}
                </span>
              </div>

              {/* Current Status Summary */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-slate-800">
                    {activeDossier.latestAppointmentRequest.requestType}:{" "}
                    {activeDossier.latestAppointmentRequest.targetPosition}
                  </span>
                  <span className={cn("font-black", STATUS_LABELS[activeDossier.latestAppointmentRequest.status].colorClass)}>
                    {STATUS_LABELS[activeDossier.latestAppointmentRequest.status].text}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500">
                  مرجع درخواست‌کننده: {activeDossier.latestAppointmentRequest.requesterRole} · تاریخ ثبت:{" "}
                  <span className="tabular-nums">{activeDossier.latestAppointmentRequest.submittedAt}</span>
                </div>
                {activeDossier.latestAppointmentRequest.decisionNote && (
                  <p className="text-xs text-slate-700 pt-1">
                    <span className="font-bold text-slate-900">نظریه مرجع تصمیم‌گیر: </span>
                    {activeDossier.latestAppointmentRequest.decisionNote}
                  </p>
                )}
              </div>

              {/* Register New Appointment Request + Record Decision */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <form onSubmit={handleRequestSubmit} className="space-y-3">
                  <h5 className="text-xs font-black text-slate-900">
                    ثبت درخواست جدید انتصاب یا ارتقای شغلی
                  </h5>
                  <select
                    value={reqType}
                    onChange={(e) => setReqType(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none"
                  >
                    <option value="انتصاب مدیریتی">انتصاب مدیریتی</option>
                    <option value="ارتقای شغلی / درجه">ارتقای شغلی / درجه</option>
                  </select>
                  <input
                    type="text"
                    value={reqPosition}
                    onChange={(e) => setReqPosition(e.target.value)}
                    placeholder="عنوان جایگاه یا سمت پیشنهادی..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>تولید و ارسال گزارش شایستگی به مرجع تصمیم‌گیر</span>
                  </button>
                </form>

                <div className="space-y-3">
                  <h5 className="text-xs font-black text-slate-900">
                    ثبت نظریه مرجع تصمیم‌گیر (در کنار سایر معیارهای تخصصی)
                  </h5>
                  <input
                    type="text"
                    value={decisionNote}
                    onChange={(e) => setDecisionNote(e.target.value)}
                    placeholder="توضیح یا شرط تصمیم‌گیر (اختیاری)..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none"
                  />
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => handleDecisionClick("approved")}
                      className="py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold rounded-xl cursor-pointer"
                    >
                      تایید شایستگی
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDecisionClick("conditional")}
                      className="py-2 bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold rounded-xl cursor-pointer"
                    >
                      تایید مشروط
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDecisionClick("needs_development")}
                      className="py-2 bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold rounded-xl cursor-pointer"
                    >
                      نیازمند بهبود
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Managerial Dashboard of Appointment/Promotion Candidates (Page 8 of PDF) */
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-sm font-black text-slate-900">
                داشبورد مدیریتی پرونده فرهنگی نامزدهای انتصاب و ارتقا
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                رصد هم‌زمان روند امتیاز، نقاط قوت، مشارکت آموزشی و سوابق اقدامات اصلاحی تمامی نامزدها
              </p>
            </div>
            <select
              value={unitFilter}
              onChange={(e) => setUnitFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none"
            >
              <option value="all">همه یگان‌ها</option>
              {CULTURAL_UNITS_LIST.map((u) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4 text-center w-14">رتبه</th>
                  <th className="py-3 px-4">نامزد / یگان</th>
                  <th className="py-3 px-4">سمت پیشنهادی</th>
                  <th className="py-3 px-4">امتیاز ۴ سطحی</th>
                  <th className="py-3 px-4">روند ۴ دوره</th>
                  <th className="py-3 px-4">مشارکت آموزشی / آزمون</th>
                  <th className="py-3 px-4">وضعیت تصمیم</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {filteredList.map((person, index) => {
                  const dos = dossiers.find((d) => d.personnelId === person.id)!;
                  const first = dos.periodicTrend[0].score;
                  const last = dos.periodicTrend[dos.periodicTrend.length - 1].score;
                  const delta = last - first;
                  const st = STATUS_LABELS[dos.latestAppointmentRequest.status];
                  return (
                    <tr
                      key={person.id}
                      onClick={() => {
                        onSelectPersonnelId(person.id);
                        setViewMode("dossier");
                      }}
                      className="hover:bg-slate-50 cursor-pointer"
                    >
                      <td className="py-3 px-4 text-center font-black text-slate-700">
                        {index + 1}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900">{person.name}</div>
                        <div className="text-[11px] text-slate-500">{person.unit}</div>
                      </td>
                      <td className="py-3 px-4 text-slate-700">
                        <div className="font-semibold">{dos.latestAppointmentRequest.targetPosition}</div>
                        <div className="text-[11px] text-slate-400">{dos.latestAppointmentRequest.requestType}</div>
                      </td>
                      <td className="py-3 px-4 font-black text-slate-900">
                        {dos.overallCulturalScore} / ۱۰۰
                      </td>
                      <td className="py-3 px-4 font-bold text-emerald-700">
                        {first} ← {last} ({delta >= 0 ? `+${delta}` : delta})
                      </td>
                      <td className="py-3 px-4 text-slate-700">
                        {dos.commanderSchoolParticipationPercent}٪ مشارکت · میانگین {dos.weeklyQuizAverageScore}
                      </td>
                      <td className={cn("py-3 px-4 font-bold", st.colorClass)}>
                        {st.text}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
