import React, { useState, useMemo } from "react";
import {
  FileBadge2,
  UserCheck,
  TrendingUp,
  Award,
  CheckCircle2,
  AlertTriangle,
  Send,
  Printer,
  ShieldCheck,
  Building2,
  Briefcase,
  Layers,
  GraduationCap,
  BarChart3,
  Plus,
  Sparkles,
  FileCheck,
} from "lucide-react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  CULTURE_DIMENSIONS,
  CULTURAL_UNITS_LIST,
  SUBORDINATE_PERSONNEL_LIST,
  buildDefaultAllAnswers,
  calculateDimensionScore,
  calculateCultureNumericalScores,
} from "../../data/cultureAssessmentData";
import {
  INITIAL_PROMOTION_REQUESTS,
  PromotionAppointmentRequest,
} from "../../data/cultureEcosystemData";
import { cn } from "../../lib/utils";

export function CultureCompetencyDossierTab() {
  const [subView, setSubView] = useState<"dossier" | "hr_dashboard">("dossier");
  const [selectedUnit, setSelectedUnit] = useState<string>("all");
  const [selectedPersonnelId, setSelectedPersonnelId] = useState<string>(
    SUBORDINATE_PERSONNEL_LIST[0].id
  );
  const [targetPositionInput, setTargetPositionInput] = useState<string>(
    "رئیس دایره تجسس و تحقیقات کلانتری"
  );
  const [promotionRequests, setPromotionRequests] = useState<PromotionAppointmentRequest[]>(
    INITIAL_PROMOTION_REQUESTS
  );
  const [actionToast, setActionToast] = useState<string | null>(null);

  const defaultAnswers = useMemo(() => buildDefaultAllAnswers(), []);

  const filteredPersonnel = useMemo(() => {
    if (selectedUnit === "all") return SUBORDINATE_PERSONNEL_LIST;
    return SUBORDINATE_PERSONNEL_LIST.filter((p) => p.unit === selectedUnit);
  }, [selectedUnit]);

  const activeOfficer = useMemo(
    () =>
      SUBORDINATE_PERSONNEL_LIST.find((p) => p.id === selectedPersonnelId) ||
      SUBORDINATE_PERSONNEL_LIST[0],
    [selectedPersonnelId]
  );

  // Live 6-source dossier computed directly from Meyar Culture Assessment Engine
  const liveDossierData = useMemo(() => {
    const scores = calculateCultureNumericalScores(
      defaultAnswers,
      activeOfficer.id,
      activeOfficer.citizenId,
      activeOfficer.peerId
    );
    const existingReq = promotionRequests.find(
      (r) => r.personnelId === activeOfficer.id
    );

    const mgrAns = defaultAnswers[`manager:${activeOfficer.id}`] || {};
    const peerAns = defaultAnswers[`peer:${activeOfficer.peerId}`] || {};
    const selfAns = defaultAnswers[`employee_self:self`] || {};

    const pillarScores = CULTURE_DIMENSIONS.map((dim) => {
      const m = calculateDimensionScore(dim, mgrAns).score;
      const p = calculateDimensionScore(dim, peerAns).score;
      const s = calculateDimensionScore(dim, selfAns).score;
      const blended = Math.round(m * 0.55 + p * 0.25 + s * 0.2);
      return {
        pillar: dim.title.split(" و ")[0],
        fullPillar: dim.title,
        score: blended,
      };
    });

    const baseScore = scores.individualCompositeScore;
    const trendHistory = existingReq?.trendHistory || [
      { period: "بهار ۱۴۰۴", score: Math.max(55, baseScore - 8) },
      { period: "تابستان ۱۴۰۴", score: Math.max(58, baseScore - 6) },
      { period: "پاییز ۱۴۰۴", score: Math.max(62, baseScore - 4) },
      { period: "زمستان ۱۴۰۴", score: Math.max(65, baseScore - 2) },
      { period: "بهار ۱۴۰۵", score: baseScore },
    ];

    return {
      overallScore: baseScore,
      pillarScores,
      trendHistory,
      trainingParticipationRate: existingReq?.trainingParticipationRate ?? (baseScore >= 85 ? 94 : 76),
      weeklyExamAverage: existingReq?.weeklyExamAverage ?? Math.min(98, baseScore + 2),
      strengths: scores.topStrengths.map((s) => `${s.dimensionTitle}: ${s.title} (${s.score}٪)`),
      improvementAreas:
        scores.improvementAreas.length > 0
          ? scores.improvementAreas.map((h) => `${h.dimensionTitle} — ${h.culturalBottleneck}`)
          : ["استمرار الگوسازی رفتاری و منتورینگ نیروهای جوان یگان"],
      correctiveActionsSummary:
        existingReq?.correctiveActionsSummary ||
        (scores.improvementAreas.length > 0
          ? `برنامه‌ریزی دوره توانمندسازی «${scores.improvementAreas[0].suggestedCourseTitle}» برای ${scores.improvementAreas[0].dimensionTitle}`
          : "عملکرد فرهنگی پایدار؛ واجد صلاحیت ایفای نقش سفیر فرهنگ در یگان"),
      existingReq,
    };
  }, [defaultAnswers, activeOfficer, promotionRequests]);

  const handleUnitFilterChange = (unitName: string) => {
    setSelectedUnit(unitName);
    if (unitName !== "all") {
      const first = SUBORDINATE_PERSONNEL_LIST.find((p) => p.unit === unitName);
      if (first) setSelectedPersonnelId(first.id);
    }
  };

  const handleCreatePromotionRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetPositionInput.trim()) return;

    const newReq: PromotionAppointmentRequest = {
      id: `req-${Date.now()}`,
      personnelId: activeOfficer.id,
      personnelName: activeOfficer.name,
      currentRole: activeOfficer.role,
      unit: activeOfficer.unit,
      targetPosition: targetPositionInput.trim(),
      requestDate: "امروز — ثبت سیستمی در سامانه معیار",
      cultureOverallScore: liveDossierData.overallScore,
      pillarScores: liveDossierData.pillarScores.map((p) => ({
        pillar: p.pillar,
        score: p.score,
      })),
      trendHistory: liveDossierData.trendHistory,
      trainingParticipationRate: liveDossierData.trainingParticipationRate,
      weeklyExamAverage: liveDossierData.weeklyExamAverage,
      correctiveActionsSummary: liveDossierData.correctiveActionsSummary,
      strengths: liveDossierData.strengths,
      improvementAreas: liveDossierData.improvementAreas,
      status:
        liveDossierData.overallScore >= 82
          ? "ارسال‌شده به مرجع تصمیم‌گیر"
          : "مشروط به دوره توانمندسازی",
      committeeNote:
        liveDossierData.overallScore >= 82
          ? "پرونده جامع ۶ منبعی تولید و به هیئت بررسی انتصابات ارسال گردید."
          : "پیشنهاد تکمیل دوره توانمندسازی هدفمند پیش از صدور حکم انتصاب.",
    };

    setPromotionRequests((prev) => [
      newReq,
      ...prev.filter((r) => r.personnelId !== activeOfficer.id),
    ]);
    setActionToast(
      `گزارش شایستگی فرهنگی «${activeOfficer.name}» برای سمت «${targetPositionInput.trim()}» تولید و به مرجع تصمیم‌گیر ارسال شد.`
    );
    setTimeout(() => setActionToast(null), 5000);
  };

  const handleUpdateCandidateStatus = (
    reqId: string,
    newStatus: PromotionAppointmentRequest["status"]
  ) => {
    setPromotionRequests((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, status: newStatus } : r))
    );
    setActionToast(`وضعیت پرونده نامزد به «${newStatus}» به‌روزرسانی شد.`);
    setTimeout(() => setActionToast(null), 3500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300" dir="rtl">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <FileBadge2 className="w-3.5 h-3.5" />
              پرونده شایستگی فرهنگی کارکنان
            </span>
            <span className="bg-slate-100 text-slate-700 border border-slate-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
              تلفیق ۶ منبع داده در تصمیم‌گیری انتصاب و ارتقای شغلی
            </span>
          </div>
          <h3 className="text-lg font-black text-slate-900">
            پرونده الکترونیکی سوابق فرهنگی و گزارش صلاحیت انتصاب به مراجع تصمیم‌گیر
          </h3>
          <p className="text-xs text-slate-500">
            تشکیل خودکار پرونده از امتیاز ۴ سطحی، ۶ مؤلفه، روند دوره‌ای، آموزش فرماندهان، آزمون‌های هفتگی و اقدامات اصلاحی جهت بررسی ارتقا
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            type="button"
            onClick={() => setSubView("dossier")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 border",
              subView === "dossier"
                ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            )}
          >
            <FileBadge2 className="w-4 h-4" />
            پرونده فردی و ثبت درخواست انتصاب
          </button>

          <button
            type="button"
            onClick={() => setSubView("hr_dashboard")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 border",
              subView === "hr_dashboard"
                ? "bg-emerald-700 text-white border-emerald-700 shadow-xs"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            )}
          >
            <BarChart3 className="w-4 h-4" />
            داشبورد مراجع تصمیم‌گیر ({promotionRequests.length})
          </button>
        </div>
      </div>

      {/* 4-Step Workflow Strip matching Page 8 of PDF */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { step: "۱", title: "تشکیل خودکار پرونده فرهنگی", desc: "به‌روزرسانی پیوسته از ارزیابی‌ها" },
          { step: "۲", title: "ثبت درخواست انتصاب یا ارتقا", desc: "بازیابی فوری سوابق هنگام بررسی پست" },
          { step: "۳", title: "تولید گزارش شایستگی فرهنگی", desc: "امتیاز، نقاط قوت، روند و بهبود" },
          { step: "۴", title: "ارائه گزارش به مرجع تصمیم‌گیر", desc: "در کنار معیارهای تخصصی و قانونی" },
        ].map((item) => (
          <div
            key={item.step}
            className="bg-white p-3.5 rounded-2xl border border-slate-200/90 flex items-center gap-3 shadow-2xs"
          >
            <span className="w-7 h-7 rounded-xl bg-emerald-700 text-white text-xs font-black flex items-center justify-center shrink-0">
              {item.step}
            </span>
            <div className="min-w-0">
              <div className="text-xs font-black text-slate-900 truncate">{item.title}</div>
              <div className="text-[10px] text-slate-500 truncate">{item.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {actionToast && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold rounded-2xl flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{actionToast}</span>
        </div>
      )}

      {subView === "dossier" ? (
        <div className="space-y-6">
          {/* Personnel Selector Bar */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-2xs grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-black text-slate-700 flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-emerald-600" />
                فیلتر یگان / کلانتری:
              </label>
              <select
                value={selectedUnit}
                onChange={(e) => handleUnitFilterChange(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              >
                <option value="all">همه یگان‌ها و کلانتری‌ها ({SUBORDINATE_PERSONNEL_LIST.length} نفر)</option>
                {CULTURAL_UNITS_LIST.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-slate-700 flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-indigo-600" />
                انتخاب پرسنل جهت بازیابی پرونده شایستگی فرهنگی:
              </label>
              <select
                value={activeOfficer.id}
                onChange={(e) => setSelectedPersonnelId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-black text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              >
                {filteredPersonnel.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {p.role} ({p.unit})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 6 Information Sources Grid (Page 7 PDF Table) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500">۱. امتیاز کلی عملکرد فرهنگی</span>
                <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-bold">
                  منبع: پرسشنامه ۴ سطحی
                </span>
              </div>
              <div className="text-3xl font-black font-mono text-emerald-700">
                {liveDossierData.overallScore}٪
              </div>
              <p className="text-[11px] text-slate-500">
                تلفیق وزنی رئیس (۴۰٪)، مردم (۳۰٪)، همکار (۱۵٪) و خوداظهاری (۱۵٪)
              </p>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500">۴. مشارکت در آموزش‌های فرهنگی</span>
                <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-bold">
                  منبع: مدرسه فرماندهان
                </span>
              </div>
              <div className="text-3xl font-black font-mono text-indigo-700">
                {liveDossierData.trainingParticipationRate}٪
              </div>
              <p className="text-[11px] text-slate-500">
                مطالعه مقالات هفتگی و حضور در کارگاه‌های فرهنگی
              </p>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500">۵. نتایج آزمون‌های آموزشی</span>
                <span className="text-[10px] bg-sky-50 text-sky-700 px-2 py-0.5 rounded font-bold">
                  منبع: آزمون‌های هفتگی
                </span>
              </div>
              <div className="text-3xl font-black font-mono text-sky-700">
                {liveDossierData.weeklyExamAverage} از ۱۰۰
              </div>
              <p className="text-[11px] text-slate-500">
                میانگین نمرات کسب‌شده در آزمون‌های سنجش یادگیری
              </p>
            </div>
          </div>

          {/* Charts: Source 2 (6 Pillars Radar) & Source 3 (Trend Line) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-black text-slate-900">
                    ۲. وضعیت فرد در شش مؤلفه فرهنگی
                  </h4>
                  <span className="text-[11px] text-slate-500">منبع تأمین: سامانه معیار</span>
                </div>
                <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                  {activeOfficer.name}
                </span>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={liveDossierData.pillarScores} outerRadius="70%">
                    <PolarGrid stroke="#cbd5e1" />
                    <PolarAngleAxis dataKey="pillar" tick={{ fontSize: 10, fill: "#334155" }} />
                    <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 9 }} />
                    <Radar
                      name="امتیاز مؤلفه"
                      dataKey="score"
                      stroke="#059669"
                      fill="#10b981"
                      fillOpacity={0.35}
                      strokeWidth={2.5}
                    />
                    <Tooltip contentStyle={{ borderRadius: "12px", fontSize: "12px", direction: "rtl" }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-black text-slate-900">
                    ۳. روند تغییر امتیاز فرهنگی در ارزیابی‌های دوره‌ای
                  </h4>
                  <span className="text-[11px] text-slate-500">منبع تأمین: سوابق ارزیابی فصلی</span>
                </div>
                <TrendingUp className="w-5 h-5 text-indigo-600" />
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={liveDossierData.trendHistory} margin={{ top: 10, right: 15, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="period" tick={{ fontSize: 11, fill: "#334155" }} />
                    <YAxis domain={[50, 100]} tick={{ fontSize: 11, fill: "#64748b" }} />
                    <Tooltip contentStyle={{ borderRadius: "12px", fontSize: "12px", direction: "rtl" }} />
                    <Line
                      type="monotone"
                      dataKey="score"
                      name="امتیاز کل فرهنگی"
                      stroke="#4f46e5"
                      strokeWidth={3}
                      dot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Source 6 & Submit Appointment Request Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
              <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-600" />
                ۶. اقدامات اصلاحی، نقاط قوت و زمینه‌های قابل بهبود فرد
              </h4>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                <span className="text-[11px] font-black text-slate-700 block">
                  سوابق برنامه‌های بهبود و پیشرفت (منبع ۶):
                </span>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  {liveDossierData.correctiveActionsSummary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-2">
                  <span className="text-xs font-black text-emerald-900 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    نقاط قوت فرهنگی
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                    {liveDossierData.strengths.map((st, idx) => (
                      <li key={idx}>• {st}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-2">
                  <span className="text-xs font-black text-amber-900 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    زمینه‌های قابل بهبود و توانمندسازی
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                    {liveDossierData.improvementAreas.map((area, idx) => (
                      <li key={idx}>• {area}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Submit Promotion / Appointment Request */}
            <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white p-6 rounded-3xl space-y-4 shadow-md">
              <div className="space-y-1">
                <span className="text-[10px] font-black text-emerald-300 bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-0.5 rounded-full inline-block">
                  فرآیند گام ۲ تا ۴ — انتصاب یا ارتقای شغلی
                </span>
                <h4 className="text-base font-black pt-1">
                  ثبت درخواست انتصاب و ارسال پرونده به مرجع تصمیم‌گیر
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  گزارش شایستگی فرهنگی فرد در کنار معیارهای تخصصی، مدیریتی و قانونی در اختیار هیئت انتصابات قرار می‌گیرد.
                </p>
              </div>

              <form onSubmit={handleCreatePromotionRequest} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-300 block">
                    سمت مدیریتی یا ارتقای شغلی پیشنهادی:
                  </label>
                  <input
                    type="text"
                    value={targetPositionInput}
                    onChange={(e) => setTargetPositionInput(e.target.value)}
                    placeholder="مثلاً: فرمانده کلانتری / رئیس دایره تجسس"
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-400"
                  />
                </div>

                <div className="p-3 rounded-xl bg-white/10 text-xs flex items-center justify-between">
                  <span className="text-slate-300">شاخص فعلی آمادگی فرهنگی نامزد:</span>
                  <span className="font-mono font-black text-emerald-300 text-sm">
                    {liveDossierData.overallScore}٪
                  </span>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="submit"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black py-2.5 px-4 rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    تولید و ارسال گزارش به مرجع تصمیم‌گیر
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="p-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl transition cursor-pointer"
                    title="چاپ پرونده شایستگی فرهنگی"
                  >
                    <Printer className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      ) : (
        /* HR & Decision-Maker Dashboard (داشبورد مدیریتی صفحه ۸ PDF) */
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-emerald-600" />
                  کارتابل پرونده‌های فرهنگی نامزدهای انتصاب و ارتقا
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  مشاهده روند امتیاز، نقاط قوت و ضعف، مشارکت آموزشی و سوابق اقدامات اصلاحی هر نامزد برای تصمیم‌گیری هیئت
                </p>
              </div>
              <span className="text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full">
                {promotionRequests.length} پرونده فعال انتصاب
              </span>
            </div>

            <div className="space-y-4">
              {promotionRequests.map((req) => (
                <div
                  key={req.id}
                  className="p-5 rounded-3xl border border-slate-200 bg-slate-50/60 space-y-4"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-200/80 pb-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h5 className="text-sm font-black text-slate-900">
                          {req.personnelName}
                        </h5>
                        <span className="text-[11px] bg-white border border-slate-200 px-2.5 py-0.5 rounded-full font-bold text-slate-600">
                          {req.unit}
                        </span>
                        <span
                          className={cn(
                            "text-[11px] font-black px-2.5 py-0.5 rounded-full border",
                            req.status === "تأیید شایستگی فرهنگی"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : req.status === "ارسال‌شده به مرجع تصمیم‌گیر"
                              ? "bg-sky-50 text-sky-700 border-sky-200"
                              : "bg-amber-50 text-amber-700 border-amber-200"
                          )}
                        >
                          {req.status}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 font-medium">
                        سمت فعلی: <span className="font-bold">{req.currentRole}</span> ← سمت پیشنهادی:{" "}
                        <span className="font-black text-indigo-700">{req.targetPosition}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedPersonnelId(req.personnelId);
                          setSubView("dossier");
                        }}
                        className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
                      >
                        مشاهده پرونده کامل
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateCandidateStatus(req.id, "تأیید شایستگی فرهنگی")
                        }
                        className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black cursor-pointer"
                      >
                        تأیید صلاحیت فرهنگی
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateCandidateStatus(req.id, "مشروط به دوره توانمندسازی")
                        }
                        className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-black cursor-pointer"
                      >
                        مشروط به توانمندسازی
                      </button>
                    </div>
                  </div>

                  {/* Summary Metrics inside Candidate Card */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="bg-white p-3 rounded-2xl border border-slate-200/80">
                      <span className="text-[10px] text-slate-500 block">امتیاز کل فرهنگی</span>
                      <span className="text-lg font-black font-mono text-emerald-700">
                        {req.cultureOverallScore}٪
                      </span>
                    </div>
                    <div className="bg-white p-3 rounded-2xl border border-slate-200/80">
                      <span className="text-[10px] text-slate-500 block">مشارکت در آموزش‌ها</span>
                      <span className="text-lg font-black font-mono text-indigo-700">
                        {req.trainingParticipationRate}٪
                      </span>
                    </div>
                    <div className="bg-white p-3 rounded-2xl border border-slate-200/80">
                      <span className="text-[10px] text-slate-500 block">میانگین آزمون هفتگی</span>
                      <span className="text-lg font-black font-mono text-sky-700">
                        {req.weeklyExamAverage} از ۱۰۰
                      </span>
                    </div>
                    <div className="bg-white p-3 rounded-2xl border border-slate-200/80">
                      <span className="text-[10px] text-slate-500 block">روند دوره‌ای اخیر</span>
                      <span className="text-sm font-black text-emerald-700">
                        صعودی ({req.trendHistory[0]?.score}٪ ← {req.cultureOverallScore}٪)
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="bg-white p-3.5 rounded-2xl border border-emerald-200/70 space-y-1">
                      <span className="font-black text-emerald-800 block">نقاط قوت و سوابق اصلاحی:</span>
                      <p className="text-slate-700 leading-relaxed">{req.correctiveActionsSummary}</p>
                    </div>
                    <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-1">
                      <span className="font-black text-slate-800 block">جمع‌بندی مرجع بررسی:</span>
                      <p className="text-slate-600 leading-relaxed">{req.committeeNote}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
