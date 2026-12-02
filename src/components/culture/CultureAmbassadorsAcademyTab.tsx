import React, { useState, useMemo, useEffect } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  XCircle,
  Clock,
  BarChart3,
  Users,
  AlertTriangle,
  Sparkles,
  Check,
  ChevronLeft,
  RotateCcw,
  Shield,
  TrendingUp,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";
import {
  AMBASSADOR_ACADEMY_UNITS,
  INITIAL_AMBASSADOR_PROFILES,
  AcademyUnitItem,
  CulturalAmbassadorProfile,
} from "../../data/cultureEcosystemData";
import { cn } from "../../lib/utils";

const ACADEMY_STORAGE_KEY = "faraja_ambassadors_academy_v1";

export function CultureAmbassadorsAcademyTab() {
  const [subView, setSubView] = useState<"academy" | "manager_reports">("academy");

  const [ambassadors, setAmbassadors] = useState<CulturalAmbassadorProfile[]>(() => {
    try {
      const saved = localStorage.getItem(ACADEMY_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return INITIAL_AMBASSADOR_PROFILES;
  });

  const [selectedAmbassadorId, setSelectedAmbassadorId] = useState<string>(
    INITIAL_AMBASSADOR_PROFILES[0].id
  );
  const [selectedUnitId, setSelectedUnitId] = useState<string>(
    AMBASSADOR_ACADEMY_UNITS[0].id
  );

  // Per-session quiz interaction
  const [showQuiz, setShowQuiz] = useState<boolean>(false);
  const [draftAnswers, setDraftAnswers] = useState<Record<string, number>>({});
  const [lastSubmittedAnswers, setLastSubmittedAnswers] = useState<
    Record<string, Record<string, number>>
  >({});
  const [academyToast, setAcademyToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(ACADEMY_STORAGE_KEY, JSON.stringify(ambassadors));
    } catch {
      // ignore
    }
  }, [ambassadors]);

  const activeAmbassador = useMemo(
    () => ambassadors.find((a) => a.id === selectedAmbassadorId) || ambassadors[0],
    [ambassadors, selectedAmbassadorId]
  );

  const activeUnit: AcademyUnitItem = useMemo(
    () =>
      AMBASSADOR_ACADEMY_UNITS.find((u) => u.id === selectedUnitId) ||
      AMBASSADOR_ACADEMY_UNITS[0],
    [selectedUnitId]
  );

  const activeUnitSavedScore = activeAmbassador.unitScores[activeUnit.id];
  const sessionKey = `${activeAmbassador.id}:${activeUnit.id}`;
  const submittedQuizAnswers = lastSubmittedAnswers[sessionKey];

  const handleSelectUnit = (unitId: string) => {
    setSelectedUnitId(unitId);
    setShowQuiz(false);
    setDraftAnswers({});
  };

  const handleSubmitUnitQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    const correctCount = activeUnit.quiz.reduce((acc, q) => {
      return draftAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
    }, 0);
    const score = Math.round((correctCount / activeUnit.quiz.length) * 100);

    setLastSubmittedAnswers((prev) => ({
      ...prev,
      [sessionKey]: draftAnswers,
    }));

    setAmbassadors((prev) =>
      prev.map((amb) => {
        if (amb.id !== activeAmbassador.id) return amb;
        const nextCompleted = amb.completedUnitIds.includes(activeUnit.id)
          ? amb.completedUnitIds
          : [...amb.completedUnitIds, activeUnit.id];
        return {
          ...amb,
          completedUnitIds: nextCompleted,
          unitScores: {
            ...amb.unitScores,
            [activeUnit.id]: score,
          },
        };
      })
    );

    setAcademyToast(
      `آزمون واحد ${activeUnit.unitNumber} («${activeUnit.title}») با نمره ${score} از ۱۰۰ در پرونده سفیر «${activeAmbassador.name}» ثبت شد.`
    );
    setTimeout(() => setAcademyToast(null), 5000);
  };

  const handleRetakeUnitQuiz = () => {
    setDraftAnswers({});
    setLastSubmittedAnswers((prev) => {
      const next = { ...prev };
      delete next[sessionKey];
      return next;
    });
    setShowQuiz(true);
  };

  // Active Ambassador Progress Stats
  const ambassadorProgress = useMemo(() => {
    const completed = activeAmbassador.completedUnitIds.length;
    const total = AMBASSADOR_ACADEMY_UNITS.length;
    const completionPct = Math.round((completed / total) * 100);
    const scores = Object.values(activeAmbassador.unitScores) as number[];
    const avgScore =
      scores.length > 0
        ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
        : 0;
    const weakUnits = AMBASSADOR_ACADEMY_UNITS.filter((u) => {
      const s = activeAmbassador.unitScores[u.id];
      return s !== undefined && s < 75;
    });
    return { completed, total, completionPct, avgScore, weakUnits };
  }, [activeAmbassador]);

  // Managerial Reports Calculations (Exact 5 Reports from Page 12 PDF)
  const managerReports = useMemo(() => {
    const totalUnits = AMBASSADOR_ACADEMY_UNITS.length;

    const unitAnalytics = AMBASSADOR_ACADEMY_UNITS.map((unit) => {
      const scoresForUnit = ambassadors
        .map((amb) => amb.unitScores[unit.id])
        .filter((s): s is number => typeof s === "number");
      const completionRate = Math.round(
        (scoresForUnit.length / ambassadors.length) * 100
      );
      const avgUnitScore =
        scoresForUnit.length > 0
          ? Math.round(
              scoresForUnit.reduce((a, b) => a + b, 0) / scoresForUnit.length
            )
          : 0;

      return {
        unitId: unit.id,
        unitNumber: unit.unitNumber,
        shortTitle: `${unit.unitNumber}. ${unit.title}`,
        title: unit.title,
        completionRate,
        avgScore: avgUnitScore,
        respondents: scoresForUnit.length,
        hasWeakness: scoresForUnit.length > 0 && avgUnitScore < 75,
      };
    });

    const ambassadorTable = ambassadors.map((amb) => {
      const scores = Object.values(amb.unitScores) as number[];
      const avg =
        scores.length > 0
          ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
          : 0;
      const completionPct = Math.round(
        (amb.completedUnitIds.length / totalUnits) * 100
      );
      return {
        ...amb,
        avgScore: avg,
        completionPct,
      };
    });

    const overallCompletionRate = Math.round(
      ambassadorTable.reduce((a, b) => a + b.completionPct, 0) /
        ambassadorTable.length
    );
    const overallAvgScore = Math.round(
      ambassadorTable.reduce((a, b) => a + b.avgScore, 0) /
        ambassadorTable.length
    );

    const weaknessTopics = unitAnalytics.filter((u) => u.hasWeakness || u.avgScore < 75);

    const unitComparison = ambassadorTable.map((a) => ({
      unitName: a.unit,
      ambassadorName: a.name,
      completionPct: a.completionPct,
      avgScore: a.avgScore,
    }));

    return {
      unitAnalytics,
      ambassadorTable,
      overallCompletionRate,
      overallAvgScore,
      weaknessTopics,
      unitComparison,
    };
  }, [ambassadors]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300" dir="rtl">
      {/* Top Header */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="bg-violet-50 text-violet-700 border border-violet-200 text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <Award className="w-3.5 h-3.5" />
              آکادمی سفیران فرهنگ (استقرار در یگان‌ها)
            </span>
            <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
              ۱۰ واحد آموزشی تخصصی • آزمون ۵ سؤالی برای هر واحد
            </span>
          </div>
          <h3 className="text-lg font-black text-slate-900">
            توانمندسازی سفیران منتخب فرهنگ جهت الگوسازی و ترویج ارزش‌ها در کلانتری‌ها
          </h3>
          <p className="text-xs text-slate-500">
            شامل تمامی ۱۰ واحد آموزشی مصوب، سنجش یادگیری از ۱۰۰، بازخورد تشریحی و داشبورد شناسایی موضوعات نیازمند تقویت
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            type="button"
            onClick={() => setSubView("academy")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 border",
              subView === "academy"
                ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            )}
          >
            <BookOpen className="w-4 h-4" />
            ۱۰ واحد آموزشی و آزمون سفیران
          </button>

          <button
            type="button"
            onClick={() => setSubView("manager_reports")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 border",
              subView === "manager_reports"
                ? "bg-violet-700 text-white border-violet-700 shadow-xs"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            )}
          >
            <BarChart3 className="w-4 h-4" />
            گزارش‌های مدیریتی وضعیت سفیران
          </button>
        </div>
      </div>

      {academyToast && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold rounded-2xl flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{academyToast}</span>
        </div>
      )}

      {subView === "academy" ? (
        <div className="space-y-6">
          {/* Selected Ambassador Profile & Overall Progress */}
          <div className="bg-gradient-to-l from-slate-900 via-violet-950 to-slate-900 text-white rounded-3xl p-5 sm:p-6 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 space-y-2">
              <label className="text-[11px] font-bold text-violet-300 block">
                پرونده آموزشی سفیر فرهنگ فعال در یگان:
              </label>
              <select
                value={activeAmbassador.id}
                onChange={(e) => {
                  setSelectedAmbassadorId(e.target.value);
                  setShowQuiz(false);
                  setDraftAnswers({});
                }}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-3.5 py-2.5 text-xs font-black text-white focus:outline-none focus:border-violet-400"
              >
                {ambassadors.map((amb) => (
                  <option key={amb.id} value={amb.id} className="text-slate-900">
                    {amb.name} ({amb.unit})
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-300">
                مبنای انتخاب سفیر: {activeAmbassador.selectedReason}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white/10 border border-white/15 rounded-2xl p-3">
                <span className="text-[10px] text-slate-300 block">تکمیل دوره ۱۰ واحدی</span>
                <span className="text-xl font-black font-mono text-emerald-300">
                  {ambassadorProgress.completionPct}٪
                </span>
              </div>
              <div className="bg-white/10 border border-white/15 rounded-2xl p-3">
                <span className="text-[10px] text-slate-300 block">واحدهای گذرانده</span>
                <span className="text-xl font-black font-mono text-white">
                  {ambassadorProgress.completed} / {ambassadorProgress.total}
                </span>
              </div>
              <div className="bg-white/10 border border-white/15 rounded-2xl p-3">
                <span className="text-[10px] text-slate-300 block">میانگین کل نمرات</span>
                <span className="text-xl font-black font-mono text-violet-300">
                  {ambassadorProgress.avgScore}٪
                </span>
              </div>
              <div className="bg-white/10 border border-white/15 rounded-2xl p-3">
                <span className="text-[10px] text-slate-300 block">نیازمند مرور مجدد</span>
                <span className="text-xl font-black font-mono text-amber-300">
                  {ambassadorProgress.weakUnits.length} واحد
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* 10 Units Selector List */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-2xs space-y-3">
                <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-violet-600" />
                  فهرست ۱۰ واحد آموزشی آکادمی سفیران
                </h4>

                <div className="space-y-2 max-h-[680px] overflow-y-auto pl-1">
                  {AMBASSADOR_ACADEMY_UNITS.map((unit) => {
                    const isSelected = unit.id === activeUnit.id;
                    const unitScore = activeAmbassador.unitScores[unit.id];
                    const isDone = activeAmbassador.completedUnitIds.includes(unit.id);

                    return (
                      <button
                        key={unit.id}
                        type="button"
                        onClick={() => handleSelectUnit(unit.id)}
                        className={cn(
                          "w-full text-right p-3 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-2.5",
                          isSelected
                            ? "bg-violet-50 border-violet-300 shadow-2xs"
                            : "bg-slate-50/70 border-slate-200/80 hover:bg-white"
                        )}
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span
                            className={cn(
                              "w-6 h-6 rounded-lg text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5",
                              isSelected
                                ? "bg-violet-700 text-white"
                                : isDone
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-slate-200 text-slate-700"
                            )}
                          >
                            {unit.unitNumber}
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-black text-slate-900 leading-snug">
                              {unit.title}
                            </div>
                            <div className="text-[10px] text-slate-500 mt-0.5 line-clamp-1">
                              {unit.coreTopics}
                            </div>
                          </div>
                        </div>

                        <div className="shrink-0">
                          {unitScore !== undefined ? (
                            <span
                              className={cn(
                                "text-[10px] font-black font-mono px-2 py-0.5 rounded-md",
                                unitScore >= 75
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-amber-100 text-amber-800"
                              )}
                            >
                              {unitScore}٪
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-400">شروع‌نشده</span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Selected Unit Content & 4-Step Operational Flow */}
            <div className="lg:col-span-8 space-y-5">
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
                {/* Unit Top Banner */}
                <div className="bg-slate-900 text-white p-6 sm:p-7 space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="bg-violet-500/20 text-violet-200 border border-violet-400/30 text-[11px] font-black px-3 py-1 rounded-full">
                      واحد آموزشی {activeUnit.unitNumber} از ۱۰
                    </span>
                    <span className="text-xs text-slate-300 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      زمان مطالعه: حدود {activeUnit.estimatedMinutes} دقیقه
                    </span>
                  </div>

                  <h2 className="text-xl font-black text-white">{activeUnit.title}</h2>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    محورهای اصلی: {activeUnit.coreTopics}
                  </p>
                </div>

                {/* Unit Body */}
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Learning Objectives */}
                  <div className="p-4 rounded-2xl bg-violet-50/60 border border-violet-200 space-y-2">
                    <span className="text-xs font-black text-violet-900 block">
                      اهداف یادگیری این واحد:
                    </span>
                    <ul className="space-y-1 text-xs text-slate-700 font-medium">
                      {activeUnit.objectives.map((obj, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-violet-600 shrink-0" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Content Sections */}
                  {activeUnit.sections.map((sec, idx) => (
                    <div key={idx} className="space-y-2">
                      <h4 className="text-sm font-black text-slate-900">{sec.heading}</h4>
                      <p className="text-xs sm:text-[13px] text-slate-700 leading-7 font-medium text-justify">
                        {sec.body}
                      </p>
                    </div>
                  ))}

                  {/* Ambassador Action Tip */}
                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                    <span className="text-xs font-black text-emerald-900 flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-emerald-600" />
                      توصیه کاربردی ویژه سفیر فرهنگ در یگان:
                    </span>
                    <p className="text-xs text-slate-700 leading-relaxed font-medium">
                      {activeUnit.ambassadorActionTip}
                    </p>
                  </div>

                  {/* Quiz Launch or Saved Status */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    {activeUnitSavedScore !== undefined ? (
                      <div className="flex items-center gap-2 text-xs">
                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-xl font-black font-mono">
                          سابقه ثبت‌شده در پرونده سفیر: {activeUnitSavedScore} از ۱۰۰
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-500">
                        گام ۲ سازوکار اجرایی: شرکت در آزمون ۵ سؤالی چهارگزینه‌ای این واحد
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => setShowQuiz((prev) => !prev)}
                      className="px-5 py-2.5 bg-violet-700 hover:bg-violet-800 text-white text-xs font-black rounded-xl transition cursor-pointer flex items-center gap-1.5 shadow-2xs"
                    >
                      <span>
                        {showQuiz
                          ? "بستن آزمون"
                          : activeUnitSavedScore !== undefined
                          ? "شرکت مجدد در آزمون ۵ سؤالی"
                          : "شروع آزمون ۵ سؤالی این واحد"}
                      </span>
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* 5-Question Quiz & Feedback Box */}
              {showQuiz && (
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-violet-200 shadow-xs space-y-5 animate-in fade-in">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <div>
                      <h4 className="text-base font-black text-slate-900">
                        آزمون پنج‌سؤالی واحد {activeUnit.unitNumber}: {activeUnit.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        پس از ثبت پاسخ‌ها، نمره، پاسخ‌های صحیح و توضیح کوتاه هر سؤال نمایش داده و در پرونده سفیر ذخیره می‌شود.
                      </p>
                    </div>

                    {submittedQuizAnswers && (
                      <button
                        type="button"
                        onClick={handleRetakeUnitQuiz}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        آزمون مجدد
                      </button>
                    )}
                  </div>

                  <form onSubmit={handleSubmitUnitQuiz} className="space-y-4">
                    {activeUnit.quiz.map((q, qIdx) => {
                      const submittedChoice = submittedQuizAnswers?.[q.id];
                      const chosen = submittedQuizAnswers ? submittedChoice : draftAnswers[q.id];
                      const isCorrect = submittedChoice === q.correctIndex;

                      return (
                        <div
                          key={q.id}
                          className={cn(
                            "p-4 rounded-2xl border space-y-3",
                            submittedQuizAnswers
                              ? isCorrect
                                ? "bg-emerald-50/40 border-emerald-200"
                                : "bg-rose-50/40 border-rose-200"
                              : "bg-slate-50/70 border-slate-200/80"
                          )}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h5 className="text-xs sm:text-sm font-black text-slate-900">
                              {qIdx + 1}. {q.question}
                            </h5>
                            {submittedQuizAnswers && (
                              <span className="shrink-0">
                                {isCorrect ? (
                                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                                ) : (
                                  <XCircle className="w-5 h-5 text-rose-600" />
                                )}
                              </span>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {q.options.map((opt, optIdx) => {
                              const isSelected = chosen === optIdx;
                              const isRightOpt = q.correctIndex === optIdx;

                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  disabled={Boolean(submittedQuizAnswers)}
                                  onClick={() =>
                                    setDraftAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                                  }
                                  className={cn(
                                    "text-right p-3 rounded-xl border text-xs font-bold transition-all flex items-center gap-2",
                                    !submittedQuizAnswers && "cursor-pointer",
                                    submittedQuizAnswers
                                      ? isRightOpt
                                        ? "bg-emerald-100 border-emerald-400 text-emerald-950"
                                        : isSelected
                                        ? "bg-rose-100 border-rose-400 text-rose-950"
                                        : "bg-white border-slate-200 text-slate-500"
                                      : isSelected
                                      ? "bg-violet-700 text-white border-violet-700"
                                      : "bg-white hover:bg-violet-50 border-slate-200 text-slate-700"
                                  )}
                                >
                                  <span className="w-5 h-5 rounded-full bg-black/10 text-[10px] font-black flex items-center justify-center shrink-0">
                                    {optIdx + 1}
                                  </span>
                                  <span>{opt}</span>
                                </button>
                              );
                            })}
                          </div>

                          {submittedQuizAnswers && (
                            <div className="p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-700">
                              <span className="font-black text-slate-900">توضیح آموزشی: </span>
                              {q.explanation}
                            </div>
                          )}
                        </div>
                      );
                    })}

                    {!submittedQuizAnswers && (
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs text-slate-500">
                          {Object.keys(draftAnswers).length} از {activeUnit.quiz.length} سؤال پاسخ داده شده
                        </span>
                        <button
                          type="submit"
                          disabled={Object.keys(draftAnswers).length < activeUnit.quiz.length}
                          className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white text-xs font-black rounded-xl transition cursor-pointer"
                        >
                          اعلام نمره، بازخورد و ثبت در پرونده سفیر
                        </button>
                      </div>
                    )}
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Managerial Reporting Outputs (خروجی‌های قابل گزارش به مدیران - صفحه ۱۲ PDF) */
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs space-y-1.5">
              <span className="text-xs font-bold text-slate-500 block">
                درصد تکمیل دوره ۱۰ واحدی توسط سفیران
              </span>
              <div className="text-2xl font-black font-mono text-violet-700">
                {managerReports.overallCompletionRate}٪
              </div>
              <span className="text-[11px] text-slate-500">میانگین کل سفیران مستقر در یگان‌ها</span>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs space-y-1.5">
              <span className="text-xs font-bold text-slate-500 block">
                میانگین کل نمرات آزمون‌های سفیران
              </span>
              <div className="text-2xl font-black font-mono text-emerald-700">
                {managerReports.overallAvgScore} از ۱۰۰
              </div>
              <span className="text-[11px] text-slate-500">تسلط بر مهارت‌های ترویج فرهنگ</span>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs space-y-1.5">
              <span className="text-xs font-bold text-slate-500 block">
                سفیران فرهنگ مستقر در یگان‌ها
              </span>
              <div className="text-2xl font-black font-mono text-slate-900">
                {ambassadors.length} سفیر
              </div>
              <span className="text-[11px] text-slate-500">در ۵ کلانتری و یگان تخصصی</span>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs space-y-1.5">
              <span className="text-xs font-bold text-slate-500 block">
                واحدهای نیازمند تقویت آموزشی
              </span>
              <div className="text-2xl font-black font-mono text-amber-600">
                {managerReports.weaknessTopics.length} موضوع
              </div>
              <span className="text-[11px] text-slate-500">میانگین نمره کمتر از ۷۵ از ۱۰۰</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Unit Comparison Chart */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
              <div>
                <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-violet-600" />
                  مقایسه وضعیت آموزشی سفیران در یگان‌های مختلف
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  درصد تکمیل دوره و میانگین نمره هر یگان
                </p>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={managerReports.unitComparison} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="unitName" tick={{ fontSize: 10, fill: "#334155" }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#64748b" }} />
                    <Tooltip contentStyle={{ borderRadius: "12px", fontSize: "12px", direction: "rtl" }} />
                    <Bar dataKey="completionPct" name="درصد تکمیل دوره" fill="#7c3aed" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="avgScore" name="میانگین نمره" fill="#059669" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* 10 Units Average & Weakness Identification */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
              <div>
                <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  میانگین نمره هر واحد و شناسایی موضوعات دارای ضعف آموزشی
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  واحدهایی با نمره پایین‌تر برای برگزاری کارگاه تکمیلی اولویت می‌گیرند
                </p>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={managerReports.unitAnalytics} margin={{ top: 10, right: 10, left: 0, bottom: 15 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="unitNumber" tick={{ fontSize: 11, fill: "#334155" }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#64748b" }} />
                    <Tooltip
                      formatter={(val: any) => [`${val} از ۱۰۰`, "میانگین نمره"]}
                      labelFormatter={(num) => `واحد ${num}`}
                      contentStyle={{ borderRadius: "12px", fontSize: "12px", direction: "rtl" }}
                    />
                    <Bar dataKey="avgScore" name="میانگین نمره واحد" radius={[6, 6, 0, 0]}>
                      {managerReports.unitAnalytics.map((u, idx) => (
                        <Cell
                          key={idx}
                          fill={u.avgScore === 0 ? "#cbd5e1" : u.avgScore < 75 ? "#d97706" : "#059669"}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Ambassadors Leaderboard & Unit Weaknesses List */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs space-y-4">
              <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Users className="w-4 h-4 text-violet-600" />
                وضعیت پیشرفت و میانگین نمره هر سفیر فرهنگ
              </h4>
              <div className="space-y-2.5">
                {managerReports.ambassadorTable.map((amb) => (
                  <div
                    key={amb.id}
                    className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs font-black text-slate-900">{amb.name}</div>
                      <div className="text-[11px] text-slate-500">{amb.rankTitle}</div>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs font-mono">
                      <span className="bg-violet-50 text-violet-700 border border-violet-200 px-2.5 py-1 rounded-lg font-bold">
                        تکمیل: {amb.completionPct}٪ ({amb.completedUnitIds.length}/۱۰)
                      </span>
                      <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-lg font-black">
                        میانگین: {amb.avgScore}٪
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs space-y-4">
              <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                موضوعات نیازمند تقویت آموزشی در سطح سفیران
              </h4>
              <div className="space-y-2.5">
                {managerReports.unitAnalytics
                  .filter((u) => u.avgScore < 80)
                  .map((u) => (
                    <div
                      key={u.unitId}
                      className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-black text-amber-950">
                          واحد {u.unitNumber}: {u.title}
                        </span>
                        <span className="font-mono font-black text-amber-700">
                          {u.avgScore > 0 ? `${u.avgScore}٪` : "در انتظار تکمیل"}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600">
                        تکمیل‌شده توسط {u.completionRate}٪ سفیران — پیشنهاد برگزاری کارگاه شبیه‌سازی عملی
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
