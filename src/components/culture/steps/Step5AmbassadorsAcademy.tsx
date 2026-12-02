import React, { useState, useMemo } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  XCircle,
  Clock,
  BarChart3,
  ChevronLeft,
  Users,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  AMBASSADOR_ACADEMY_MODULES,
  AmbassadorProfileRecord,
  CULTURAL_UNITS_LIST,
} from "../../../data/cultureStepsData";
import { cn } from "../../../lib/utils";

interface Step5AmbassadorsAcademyProps {
  ambassadors: AmbassadorProfileRecord[];
  selectedAmbassadorId: string;
  onSelectAmbassadorId: (id: string) => void;
  onCompleteModuleQuiz: (
    ambassadorId: string,
    moduleId: string,
    score: number
  ) => void;
}

export function Step5AmbassadorsAcademy({
  ambassadors,
  selectedAmbassadorId,
  onSelectAmbassadorId,
  onCompleteModuleQuiz,
}: Step5AmbassadorsAcademyProps) {
  const [viewMode, setViewMode] = useState<"academy" | "managers_report">("academy");
  const [activeModuleId, setActiveModuleId] = useState<string>(
    AMBASSADOR_ACADEMY_MODULES[0].id
  );
  const [phase, setPhase] = useState<"content" | "quiz">("content");
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submittedAnswersMap, setSubmittedAnswersMap] = useState<Record<string, number[]>>({});
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const activeAmbassador = useMemo(
    () =>
      ambassadors.find((a) => a.id === selectedAmbassadorId) || ambassadors[0],
    [ambassadors, selectedAmbassadorId]
  );

  const activeModule = useMemo(
    () =>
      AMBASSADOR_ACADEMY_MODULES.find((m) => m.id === activeModuleId) ||
      AMBASSADOR_ACADEMY_MODULES[0],
    [activeModuleId]
  );

  const existingScore = activeAmbassador.moduleScores[activeModule.id];
  const submissionKey = `${activeAmbassador.id}_${activeModule.id}`;
  const submittedAnswers = submittedAnswersMap[submissionKey];

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleSelectModule = (moduleId: string) => {
    setActiveModuleId(moduleId);
    setPhase("content");
    setSelectedAnswers({});
  };

  const handleSubmitModuleQuiz = () => {
    const answersArr = activeModule.questions.map(
      (q) => selectedAnswers[q.id] ?? -1
    );
    if (answersArr.some((a) => a === -1)) {
      showToast("لطفاً به هر ۵ سؤال آزمون این واحد آموزشی پاسخ دهید.");
      return;
    }
    const correctCount = activeModule.questions.reduce(
      (acc, q, idx) => (answersArr[idx] === q.correctIndex ? acc + 1 : acc),
      0
    );
    const score = Math.round((correctCount / activeModule.questions.length) * 100);
    setSubmittedAnswersMap((prev) => ({ ...prev, [submissionKey]: answersArr }));
    onCompleteModuleQuiz(activeAmbassador.id, activeModule.id, score);
    showToast(
      `آزمون واحد «${activeModule.title}» با نمره ${score} از ۱۰۰ در پرونده آموزشی سفیر ثبت شد.`
    );
  };

  // Managerial Analytics (Pages 10 & 12 of PDF)
  const analytics = useMemo(() => {
    const totalPossibleModules = ambassadors.length * AMBASSADOR_ACADEMY_MODULES.length;
    const totalCompletedModules = ambassadors.reduce(
      (acc, a) => acc + a.completedModuleIds.length,
      0
    );
    const completionPercent = Math.round((totalCompletedModules / (totalPossibleModules || 1)) * 100);

    const allScores = ambassadors.flatMap((a) => Object.values(a.moduleScores));
    const overallAvgScore =
      allScores.length > 0
        ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length)
        : 0;

    // Average score per module + weakness identification
    const moduleStats = AMBASSADOR_ACADEMY_MODULES.map((mod) => {
      const modScores = ambassadors
        .map((a) => a.moduleScores[mod.id])
        .filter((s): s is number => typeof s === "number");
      const avg =
        modScores.length > 0
          ? Math.round(modScores.reduce((a, b) => a + b, 0) / modScores.length)
          : 72;
      return {
        id: mod.id,
        order: mod.order,
        title: mod.title,
        participants: modScores.length,
        avgScore: avg,
        isWeakTopic: avg < 80 || modScores.length <= 2,
      };
    });

    // Unit comparison
    const unitComparison = CULTURAL_UNITS_LIST.map((unitName) => {
      const unitAmbs = ambassadors.filter((a) => a.unit === unitName);
      const completed = unitAmbs.reduce((s, a) => s + a.completedModuleIds.length, 0);
      const possible = unitAmbs.length * AMBASSADOR_ACADEMY_MODULES.length;
      const pct = possible > 0 ? Math.round((completed / possible) * 100) : 0;
      const scores = unitAmbs.flatMap((a) => Object.values(a.moduleScores));
      const avg =
        scores.length > 0
          ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
          : 0;
      return {
        unit: unitName,
        ambassadorsCount: unitAmbs.length,
        درصد_تکمیل: pct,
        میانگین_نمره: avg,
      };
    });

    return {
      completionPercent,
      overallAvgScore,
      moduleStats,
      weakTopics: moduleStats.filter((m) => m.isWeakTopic),
      unitComparison,
    };
  }, [ambassadors]);

  const activeAmbCompletion = Math.round(
    (activeAmbassador.completedModuleIds.length / AMBASSADOR_ACADEMY_MODULES.length) * 100
  );
  const activeAmbScores = Object.values(activeAmbassador.moduleScores);
  const activeAmbAvg =
    activeAmbScores.length > 0
      ? Math.round(activeAmbScores.reduce((a, b) => a + b, 0) / activeAmbScores.length)
      : 0;

  return (
    <div className="space-y-5" dir="rtl">
      {/* Compact Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode("academy")}
            className={cn(
              "px-3 py-1.5 text-xs font-bold rounded-lg transition whitespace-nowrap cursor-pointer",
              viewMode === "academy"
                ? "bg-white text-slate-900 shadow-2xs font-black"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            ۱۰ واحد آموزشی
          </button>
          <button
            type="button"
            onClick={() => setViewMode("managers_report")}
            className={cn(
              "px-3 py-1.5 text-xs font-bold rounded-lg transition whitespace-nowrap cursor-pointer flex items-center gap-1.5",
              viewMode === "managers_report"
                ? "bg-white text-slate-900 shadow-2xs font-black"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>گزارش سفیران</span>
          </button>
        </div>

        <select
          value={activeAmbassador.id}
          onChange={(e) => {
            onSelectAmbassadorId(e.target.value);
            setSelectedAnswers({});
          }}
          className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-emerald-500 cursor-pointer"
        >
          {ambassadors.map((amb) => (
            <option key={amb.id} value={amb.id}>
              سفیر: {amb.name} ({amb.unit})
            </option>
          ))}
        </select>
      </div>

      {toastMsg && (
        <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {viewMode === "academy" ? (
        <div className="space-y-6">
          {/* Active Ambassador Dossier Summary Strip */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
            <div className="sm:col-span-2 space-y-1">
              <div className="text-[11px] text-slate-500">
                سفیر فرهنگ منتخب · {activeAmbassador.unit} · امتیاز مبنای گزینش: {activeAmbassador.selectionReasonScore}
              </div>
              <div className="text-sm font-black text-slate-900">
                {activeAmbassador.name} — {activeAmbassador.rankRole}
              </div>
            </div>
            <div className="space-y-1 tabular-nums">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-bold">تکمیل دوره ۱۰ واحدی</span>
                <span className="font-black text-emerald-700">{activeAmbCompletion}٪</span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-600 h-full rounded-full transition-all"
                  style={{ width: `${activeAmbCompletion}%` }}
                />
              </div>
            </div>
            <div className="text-left sm:text-center tabular-nums">
              <span className="text-[11px] text-slate-500 block font-bold">میانگین نمرات سفیر</span>
              <span className="text-lg font-black text-indigo-700">
                {activeAmbAvg} / ۱۰۰
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* 10 Curriculum Modules Navigation */}
            <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
              <div className="px-2 py-1 flex items-center justify-between">
                <h4 className="text-xs font-black text-slate-900">
                  سرفصل ۱۰ واحد آموزشی سفیران
                </h4>
                <span className="text-[11px] text-slate-400 tabular-nums">
                  {activeAmbassador.completedModuleIds.length} / ۱۰
                </span>
              </div>

              <div className="space-y-1.5 max-h-[600px] overflow-y-auto pl-1">
                {AMBASSADOR_ACADEMY_MODULES.map((mod) => {
                  const score = activeAmbassador.moduleScores[mod.id];
                  const isDone = typeof score === "number";
                  const isCurrent = mod.id === activeModule.id;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => handleSelectModule(mod.id)}
                      className={cn(
                        "w-full text-right p-3 rounded-xl border transition cursor-pointer flex items-center justify-between gap-2",
                        isCurrent
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white hover:bg-slate-50 border-slate-200/80 text-slate-800"
                      )}
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="text-xs font-bold truncate">
                          {mod.order}. {mod.title}
                        </div>
                        <div
                          className={cn(
                            "text-[10px] truncate",
                            isCurrent ? "text-slate-300" : "text-slate-400"
                          )}
                        >
                          {mod.mainTopics}
                        </div>
                      </div>
                      <span
                        className={cn(
                          "text-[11px] font-black tabular-nums shrink-0",
                          isCurrent
                            ? isDone
                              ? "text-emerald-300"
                              : "text-slate-300"
                            : isDone
                            ? "text-emerald-700"
                            : "text-slate-400"
                        )}
                      >
                        {isDone ? `${score}٪` : `${mod.readingMinutes} د`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Module Reader & 5-Question Quiz */}
            <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                    <span className="font-bold text-amber-700">واحد آموزشی {activeModule.order} از ۱۰</span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      زمان مطالعه: حدود {activeModule.readingMinutes} دقیقه
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-black text-slate-900">
                    {activeModule.title}
                  </h2>
                </div>

                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setPhase("content")}
                    className={cn(
                      "px-3 py-1.5 text-xs font-bold rounded-lg transition cursor-pointer",
                      phase === "content" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
                    )}
                  >
                    ۱. محتوای آموزشی
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhase("quiz")}
                    className={cn(
                      "px-3 py-1.5 text-xs font-bold rounded-lg transition cursor-pointer",
                      phase === "quiz" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
                    )}
                  >
                    ۲. آزمون ۵ سؤالی{" "}
                    {typeof existingScore === "number" ? `(${existingScore})` : ""}
                  </button>
                </div>
              </div>

              {phase === "content" ? (
                <div className="space-y-6">
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 text-xs text-slate-700">
                    <span className="font-black text-slate-900">محورهای اصلی این واحد: </span>
                    {activeModule.mainTopics}
                  </div>

                  <div className="space-y-4">
                    {activeModule.contentParagraphs.map((p, idx) => (
                      <p key={idx} className="text-sm text-slate-700 leading-7">
                        {p}
                      </p>
                    ))}
                  </div>

                  <div className="space-y-2 border-t border-slate-100 pt-4">
                    <h4 className="text-xs font-black text-slate-900">
                      چک‌لیست اقدام عملی سفیر در محیط کار:
                    </h4>
                    <ul className="space-y-2 text-xs text-slate-700">
                      {activeModule.practicalChecklist.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setPhase("quiz")}
                      className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>ورود به آزمون ۵ سؤالی چهارگزینه‌ای</span>
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  {typeof existingScore === "number" && (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs sm:text-sm font-black text-emerald-950 tabular-nums">
                        نمره ثبت‌شده این واحد در پرونده سفیر: {existingScore} از ۱۰۰
                      </div>
                      <span className="text-xs text-emerald-800">
                        پاسخ‌های صحیح و توضیحات آموزشی فعال است
                      </span>
                    </div>
                  )}

                  {activeModule.questions.map((q, qIdx) => {
                    const isLocked = typeof existingScore === "number";
                    const picked = submittedAnswers
                      ? submittedAnswers[qIdx]
                      : isLocked
                      ? q.correctIndex
                      : selectedAnswers[q.id];

                    return (
                      <div key={q.id} className="p-4 rounded-xl border border-slate-200 space-y-3">
                        <div className="text-xs sm:text-sm font-bold text-slate-900 leading-6">
                          <span className="text-amber-700 font-black ml-1.5 tabular-nums">
                            سؤال {qIdx + 1}:
                          </span>
                          {q.question}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, optIdx) => {
                            const isPicked = picked === optIdx;
                            const isRight = q.correctIndex === optIdx;
                            let cls = "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100";

                            if (isLocked) {
                              if (isRight) {
                                cls = "bg-emerald-50 border-emerald-400 text-emerald-950 font-bold";
                              } else if (isPicked && !isRight) {
                                cls = "bg-rose-50 border-rose-300 text-rose-900";
                              } else {
                                cls = "bg-white border-slate-200 text-slate-400";
                              }
                            } else if (isPicked) {
                              cls = "bg-slate-900 border-slate-900 text-white font-bold";
                            }

                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={isLocked}
                                onClick={() =>
                                  setSelectedAnswers((prev) => ({
                                    ...prev,
                                    [q.id]: optIdx,
                                  }))
                                }
                                className={cn(
                                  "text-right p-3 rounded-xl border text-xs transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default",
                                  cls
                                )}
                              >
                                <span>{opt}</span>
                                {isLocked && isRight && (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                )}
                                {isLocked && isPicked && !isRight && (
                                  <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {isLocked && (
                          <div className="text-xs text-slate-700 bg-slate-50 rounded-lg p-3 border border-slate-200/70">
                            <span className="font-bold text-slate-900">توضیح آموزشی: </span>
                            {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {typeof existingScore !== "number" && (
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setPhase("content")}
                        className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                      >
                        بازگشت به محتوا
                      </button>
                      <button
                        type="button"
                        onClick={handleSubmitModuleQuiz}
                        className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition cursor-pointer"
                      >
                        ثبت آزمون و ذخیره در پرونده سفیر
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Managerial Reports for Ambassadors Academy (Pages 10 & 12 of PDF) */
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
              <span className="text-xs font-bold text-slate-500">تعداد سفیران مستقر در یگان‌ها</span>
              <div className="text-2xl font-black text-slate-900 tabular-nums">
                {ambassadors.length} سفیر
              </div>
              <span className="text-[11px] text-slate-400 block">منتخب از ارزیابی فرهنگی معیار</span>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
              <span className="text-xs font-bold text-slate-500">درصد تکمیل دوره توسط سفیران</span>
              <div className="text-2xl font-black text-emerald-700 tabular-nums">
                {analytics.completionPercent}٪
              </div>
              <span className="text-[11px] text-slate-400 block">از مجموع ۱۰ واحد آموزشی</span>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
              <span className="text-xs font-bold text-slate-500">میانگین کل نمرات آزمون‌ها</span>
              <div className="text-2xl font-black text-indigo-700 tabular-nums">
                {analytics.overallAvgScore} / ۱۰۰
              </div>
              <span className="text-[11px] text-slate-400 block">شاخص یادگیری سفیران</span>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
              <span className="text-xs font-bold text-slate-500">موضوعات نیازمند تقویت آموزشی</span>
              <div className="text-2xl font-black text-amber-700 tabular-nums">
                {analytics.weakTopics.length} واحد
              </div>
              <span className="text-[11px] text-slate-400 block">دارای نمره زیر ۸۰ یا مشارکت پایین</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <div>
                <h4 className="text-sm font-black text-slate-900">
                  مقایسه وضعیت آموزشی سفیران در یگان‌های مختلف
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  درصد تکمیل دوره‌ها و میانگین نمره آزمون‌ها به تفکیک یگان
                </p>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.unitComparison} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="unit" tick={{ fontSize: 10, fill: "#334155" }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#64748b" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        border: "none",
                        borderRadius: "12px",
                        color: "#fff",
                        fontSize: "12px",
                      }}
                    />
                    <Bar dataKey="درصد_تکمیل" fill="#059669" radius={[5, 5, 0, 0]} />
                    <Bar dataKey="میانگین_نمره" fill="#4f46e5" radius={[5, 5, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <div>
                <h4 className="text-sm font-black text-slate-900">
                  میانگین نمره هر واحد آموزشی و تشخیص نقاط ضعف
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  واحدهایی که سفیران در آن‌ها نمره یا مشارکت پایین‌تر دارند مشخص شده‌اند
                </p>
              </div>
              <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto pl-1 tabular-nums">
                {analytics.moduleStats.map((m) => (
                  <div key={m.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <span className="font-bold text-slate-900 block truncate">
                        {m.order}. {m.title}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {m.participants} سفیر آزمون‌داده
                      </span>
                    </div>
                    <div className="text-left shrink-0">
                      <span
                        className={cn(
                          "font-black block",
                          m.isWeakTopic ? "text-amber-700" : "text-emerald-700"
                        )}
                      >
                        {m.avgScore} / ۱۰۰
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {m.isWeakTopic ? "نیازمند تقویت" : "وضعیت مطلوب"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Individual Ambassadors Progress Table */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
              <Users className="w-4 h-4 text-slate-700" />
              <h4 className="text-sm font-black text-slate-900">
                کارنامه پیشرفت آموزشی سفیران فرهنگ یگان‌ها
              </h4>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">نام سفیر</th>
                    <th className="py-3 px-4">یگان خدمتی</th>
                    <th className="py-3 px-4">تکمیل واحدها</th>
                    <th className="py-3 px-4">میانگین نمرات</th>
                    <th className="py-3 px-4">اقدام</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  {[...ambassadors]
                    .sort((a, b) => {
                      const sA = Object.values(a.moduleScores);
                      const avgA = sA.length ? sA.reduce((x, y) => x + y, 0) / sA.length : 0;
                      const sB = Object.values(b.moduleScores);
                      const avgB = sB.length ? sB.reduce((x, y) => x + y, 0) / sB.length : 0;
                      if (avgB !== avgA) return avgB - avgA;
                      return b.completedModuleIds.length - a.completedModuleIds.length;
                    })
                    .map((amb) => {
                    const scores = Object.values(amb.moduleScores);
                    const avg =
                      scores.length > 0
                        ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
                        : 0;
                    const pct = Math.round(
                      (amb.completedModuleIds.length / AMBASSADOR_ACADEMY_MODULES.length) * 100
                    );
                    return (
                      <tr key={amb.id} className="hover:bg-slate-50/70">
                        <td className="py-3 px-4">
                          <div className="font-bold text-slate-900">{amb.name}</div>
                          <div className="text-[11px] text-slate-500">{amb.rankRole}</div>
                        </td>
                        <td className="py-3 px-4 text-slate-700">{amb.unit}</td>
                        <td className="py-3 px-4 font-bold text-slate-900">
                          {amb.completedModuleIds.length} از ۱۰ ({pct}٪)
                        </td>
                        <td className="py-3 px-4 font-black text-indigo-700">{avg} / ۱۰۰</td>
                        <td className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => {
                              onSelectAmbassadorId(amb.id);
                              setViewMode("academy");
                            }}
                            className="text-xs font-bold text-emerald-700 hover:text-emerald-900 cursor-pointer"
                          >
                            مشاهده پرونده سفیر
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
