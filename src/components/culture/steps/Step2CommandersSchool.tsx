import React, { useState, useMemo } from "react";
import {
  GraduationCap,
  Clock,
  CheckCircle2,
  XCircle,
  BookOpen,
  Award,
  BarChart3,
  Bell,
  ChevronLeft,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";
import {
  COMMANDER_SCHOOL_ARTICLES,
  DESIRED_CULTURE_COMPONENTS,
  INITIAL_COMMANDER_UNIT_STATS,
  SUBORDINATE_PERSONNEL_LIST,
} from "../../../data/cultureStepsData";
import { cn } from "../../../lib/utils";

export interface CommanderQuizRecord {
  articleId: string;
  score: number;
  answers: number[];
  completedAt: string;
}

interface Step2CommandersSchoolProps {
  selectedCommanderId: string;
  onSelectCommanderId: (id: string) => void;
  commanderRecords: Record<string, Record<string, CommanderQuizRecord>>;
  readArticlesByCommander: Record<string, string[]>;
  onMarkArticleRead: (commanderId: string, articleId: string) => void;
  onSubmitArticleQuiz: (
    commanderId: string,
    articleId: string,
    answers: number[],
    score: number
  ) => void;
}

export function Step2CommandersSchool({
  selectedCommanderId,
  onSelectCommanderId,
  commanderRecords,
  readArticlesByCommander,
  onMarkArticleRead,
  onSubmitArticleQuiz,
}: Step2CommandersSchoolProps) {
  const [viewMode, setViewMode] = useState<"learning" | "dashboard">("learning");
  const [activeArticleId, setActiveArticleId] = useState<string>(
    COMMANDER_SCHOOL_ARTICLES[0].id
  );
  const [phase, setPhase] = useState<"read" | "quiz">("read");
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [notifyActive, setNotifyActive] = useState<boolean>(true);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const activeArticle = useMemo(
    () =>
      COMMANDER_SCHOOL_ARTICLES.find((a) => a.id === activeArticleId) ||
      COMMANDER_SCHOOL_ARTICLES[0],
    [activeArticleId]
  );

  const activeComponent = useMemo(
    () =>
      DESIRED_CULTURE_COMPONENTS.find((c) => c.id === activeArticle.componentId) ||
      DESIRED_CULTURE_COMPONENTS[0],
    [activeArticle]
  );

  const currentCommander = useMemo(
    () =>
      SUBORDINATE_PERSONNEL_LIST.find((p) => p.id === selectedCommanderId) ||
      SUBORDINATE_PERSONNEL_LIST[0],
    [selectedCommanderId]
  );

  const commanderReadSet = readArticlesByCommander[currentCommander.id] || [];
  const commanderQuizMap = commanderRecords[currentCommander.id] || {};
  const existingRecord = commanderQuizMap[activeArticle.id];

  const isArticleRead = commanderReadSet.includes(activeArticle.id);

  // Compute live managerial metrics combining base unit stats and live user submissions
  const dashboardStats = useMemo(() => {
    const allCompletedRecords = Object.values(commanderRecords).flatMap((m) =>
      Object.values(m)
    );
    const liveScores = allCompletedRecords.map((r) => r.score);
    const totalReadEvents = Object.values(readArticlesByCommander).reduce(
      (sum, arr) => sum + arr.length,
      0
    );

    const avgQuizScore =
      liveScores.length > 0
        ? Math.round(
            (84 * 5 + liveScores.reduce((a, b) => a + b, 0)) / (5 + liveScores.length)
          )
        : 85;

    const readPercent = Math.min(98, 86 + totalReadEvents * 2);
    const quizPercent = Math.min(96, 80 + allCompletedRecords.length * 2);

    const progressTrend = [
      { week: "هفته ۱", میانگین_نمره: 79 },
      { week: "هفته ۲", میانگین_نمره: 82 },
      { week: "هفته ۳", میانگین_نمره: 84 },
      { week: "هفته ۴", میانگین_نمره: 86 },
      { week: "هفته ۵", میانگین_نمره: 88 },
      { week: "هفته ۶", میانگین_نمره: avgQuizScore },
    ];

    const unitStats = INITIAL_COMMANDER_UNIT_STATS.map((u) => {
      if (u.unit === currentCommander.unit && liveScores.length > 0) {
        return {
          ...u,
          avgScore: Math.round((u.avgScore * 2 + avgQuizScore) / 3),
          quizCompletionPercent: Math.min(100, u.quizCompletionPercent + allCompletedRecords.length * 2),
        };
      }
      return u;
    });

    return { avgQuizScore, readPercent, quizPercent, progressTrend, unitStats };
  }, [commanderRecords, readArticlesByCommander, currentCommander.unit]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleSelectArticle = (articleId: string) => {
    setActiveArticleId(articleId);
    setPhase("read");
    setSelectedAnswers({});
  };

  const handleConfirmReadAndStartQuiz = () => {
    onMarkArticleRead(currentCommander.id, activeArticle.id);
    setPhase("quiz");
  };

  const handleSubmitQuiz = () => {
    const answersArr = activeArticle.questions.map(
      (q) => selectedAnswers[q.id] ?? -1
    );
    if (answersArr.some((a) => a === -1)) {
      showToast("لطفاً به تمامی ۵ سؤال آزمون پاسخ دهید.");
      return;
    }
    const correctCount = activeArticle.questions.reduce(
      (acc, q, idx) => (answersArr[idx] === q.correctIndex ? acc + 1 : acc),
      0
    );
    const score = Math.round((correctCount / activeArticle.questions.length) * 100);
    onSubmitArticleQuiz(currentCommander.id, activeArticle.id, answersArr, score);
    showToast(
      `نمره ${score} از ۱۰۰ ثبت شد و در پروفایل آموزشی و پرونده شایستگی فرهنگی (گام ۴) لحاظ گردید.`
    );
  };

  return (
    <div className="space-y-5" dir="rtl">
      {/* Compact Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100/90 rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode("learning")}
            className={cn(
              "px-3.5 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer",
              viewMode === "learning"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            مطالعه و آزمون هفتگی
          </button>
          <button
            type="button"
            onClick={() => setViewMode("dashboard")}
            className={cn(
              "px-3.5 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5",
              viewMode === "dashboard"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            داشبورد مدیران بالادستی
          </button>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={currentCommander.id}
            onChange={(e) => {
              onSelectCommanderId(e.target.value);
              setSelectedAnswers({});
            }}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 outline-none focus:border-slate-400"
          >
            {SUBORDINATE_PERSONNEL_LIST.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.unit})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setNotifyActive(!notifyActive);
              showToast(
                !notifyActive
                  ? "اعلان انتشار مقاله و آزمون جدید فعال شد."
                  : "اعلان مقالات جدید متوقف شد."
              );
            }}
            className={cn(
              "px-3 py-2 text-xs font-semibold rounded-xl border transition flex items-center gap-1.5 cursor-pointer",
              notifyActive
                ? "bg-indigo-50 border-indigo-200 text-indigo-800"
                : "bg-slate-50 border-slate-200 text-slate-600"
            )}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>{notifyActive ? "اعلان آزمون: فعال" : "اعلان: خاموش"}</span>
          </button>
        </div>
      </div>

      {toastMsg && (
        <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {viewMode === "learning" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Side: Weekly Articles Archive & Personal Progress */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-slate-900">
                  مقالات هفتگی (۶ مؤلفه فرهنگ)
                </h4>
                <span className="text-[11px] text-slate-400 tabular-nums">
                  {Object.keys(commanderQuizMap).length} از {COMMANDER_SCHOOL_ARTICLES.length} تکمیل
                </span>
              </div>

              <div className="space-y-2">
                {COMMANDER_SCHOOL_ARTICLES.map((art) => {
                  const comp = DESIRED_CULTURE_COMPONENTS.find((c) => c.id === art.componentId);
                  const quizRec = commanderQuizMap[art.id];
                  const isCurrent = art.id === activeArticle.id;
                  return (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => handleSelectArticle(art.id)}
                      className={cn(
                        "w-full text-right p-3.5 rounded-xl border transition cursor-pointer space-y-1",
                        isCurrent
                          ? "bg-indigo-50/70 border-indigo-300"
                          : "bg-white hover:bg-slate-50 border-slate-200/80"
                      )}
                    >
                      <div className="flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
                        <span className="font-bold text-slate-700">
                          هفته {art.weekNumber} · {comp?.shortTitle}
                        </span>
                        {quizRec ? (
                          <span className="font-black text-emerald-700">
                            نمره {quizRec.score}/۱۰۰
                          </span>
                        ) : (
                          <span>{art.readingMinutes} دقیقه</span>
                        )}
                      </div>
                      <p className="text-xs font-bold text-slate-900 leading-5">
                        {art.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Main Pane: 5-Minute Reading or 5-Question Interactive Quiz */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                <span className="font-bold text-indigo-700">
                  مقاله هفته {activeArticle.weekNumber}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-slate-800">{activeComponent.title}</span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  زمان مطالعه تقریبی: {activeArticle.readingMinutes} دقیقه
                </span>
              </div>

              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setPhase("read")}
                  className={cn(
                    "px-3 py-1.5 text-xs font-bold rounded-lg transition cursor-pointer",
                    phase === "read" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
                  )}
                >
                  ۱. مطالعه مقاله
                </button>
                <button
                  type="button"
                  onClick={() => setPhase("quiz")}
                  className={cn(
                    "px-3 py-1.5 text-xs font-bold rounded-lg transition cursor-pointer",
                    phase === "quiz" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
                  )}
                >
                  ۲. آزمون ۵ سؤالی {existingRecord ? `(${existingRecord.score})` : ""}
                </button>
              </div>
            </div>

            {phase === "read" ? (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-xl font-black text-slate-900 leading-snug">
                    {activeArticle.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-7">
                    {activeArticle.summary}
                  </p>
                </div>

                <div className="space-y-4">
                  {activeArticle.sections.map((sec, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <h4 className="text-sm font-black text-slate-900">{sec.heading}</h4>
                      <p className="text-xs sm:text-sm text-slate-700 leading-7">{sec.body}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-slate-50 rounded-xl p-5 border border-slate-200/80 space-y-1.5">
                  <span className="text-xs font-black text-slate-900 block">
                    نمونه عینی در محیط انتظامی:
                  </span>
                  <p className="text-xs text-slate-700 leading-6">
                    {activeArticle.fieldExample}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-slate-500">
                    {isArticleRead ? (
                      <span className="text-emerald-700 font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        مطالعه این مقاله در سابقه {currentCommander.name} ثبت شده است.
                      </span>
                    ) : (
                      <span>پس از مطالعه کامل مقاله، وارد آزمون ۵ سؤالی شوید.</span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleConfirmReadAndStartQuiz}
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>تکمیل مطالعه و ورود به آزمون ۵ سؤالی</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              /* Interactive 5-Question Quiz with Immediate Educational Feedback */
              <div className="space-y-6">
                {existingRecord && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Award className="w-6 h-6 text-emerald-700 shrink-0" />
                      <div>
                        <div className="text-sm font-black text-emerald-950 tabular-nums">
                          نتیجه ثبت‌شده آزمون: {existingRecord.score} از ۱۰۰
                        </div>
                        <div className="text-xs text-emerald-800">
                          تاریخ ثبت: {existingRecord.completedAt} · پاسخ صحیح و نکات آموزشی هر سؤال در زیر نمایش داده شده است.
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-5">
                  {activeArticle.questions.map((q, qIdx) => {
                    const submittedAns = existingRecord ? existingRecord.answers[qIdx] : undefined;
                    const currentChoice = existingRecord ? submittedAns : selectedAnswers[q.id];

                    return (
                      <div key={q.id} className="p-4 rounded-xl border border-slate-200 space-y-3">
                        <div className="text-xs sm:text-sm font-bold text-slate-900 leading-6">
                          <span className="text-indigo-700 font-black ml-1.5 tabular-nums">
                            سؤال {qIdx + 1}:
                          </span>
                          {q.question}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, optIdx) => {
                            const isPicked = currentChoice === optIdx;
                            const isCorrectOpt = q.correctIndex === optIdx;
                            let btnStyle = "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100";

                            if (existingRecord) {
                              if (isCorrectOpt) {
                                btnStyle = "bg-emerald-50 border-emerald-400 text-emerald-950 font-bold";
                              } else if (isPicked && !isCorrectOpt) {
                                btnStyle = "bg-rose-50 border-rose-300 text-rose-900";
                              } else {
                                btnStyle = "bg-white border-slate-200 text-slate-400";
                              }
                            } else if (isPicked) {
                              btnStyle = "bg-indigo-600 border-indigo-600 text-white font-bold";
                            }

                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={Boolean(existingRecord)}
                                onClick={() =>
                                  setSelectedAnswers((prev) => ({
                                    ...prev,
                                    [q.id]: optIdx,
                                  }))
                                }
                                className={cn(
                                  "text-right p-3 rounded-xl border text-xs transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default",
                                  btnStyle
                                )}
                              >
                                <span>{opt}</span>
                                {existingRecord && isCorrectOpt && (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                )}
                                {existingRecord && isPicked && !isCorrectOpt && (
                                  <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {existingRecord && (
                          <div className="text-xs text-slate-700 bg-slate-50 rounded-lg p-3 border border-slate-200/70">
                            <span className="font-bold text-slate-900">نکته آموزشی: </span>
                            {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {!existingRecord && (
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setPhase("read")}
                      className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                    >
                      بازگشت به متن مقاله
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmitQuiz}
                      className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition cursor-pointer"
                    >
                      ثبت نهایی و دریافت نمره از ۱۰۰
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Managerial Dashboard for Upper Commanders (Page 6 of PDF) */
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
              <span className="text-xs font-bold text-slate-500">درصد مطالعه مقالات</span>
              <div className="text-2xl font-black text-slate-900 tabular-nums">
                {dashboardStats.readPercent}٪
              </div>
              <span className="text-[11px] text-slate-400 block">میزان مشارکت فرماندهان یگان‌ها</span>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
              <span className="text-xs font-bold text-slate-500">درصد تکمیل آزمون‌ها</span>
              <div className="text-2xl font-black text-indigo-700 tabular-nums">
                {dashboardStats.quizPercent}٪
              </div>
              <span className="text-[11px] text-slate-400 block">میزان پیگیری آموزش هفتگی</span>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
              <span className="text-xs font-bold text-slate-500">میانگین نمره آزمون</span>
              <div className="text-2xl font-black text-emerald-700 tabular-nums">
                {dashboardStats.avgQuizScore} / ۱۰۰
              </div>
              <span className="text-[11px] text-slate-400 block">میزان یادگیری محتوای ارائه‌شده</span>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
              <span className="text-xs font-bold text-slate-500">یگان‌های با مشارکت بالا</span>
              <div className="text-2xl font-black text-slate-900 tabular-nums">
                {dashboardStats.unitStats.filter((u) => u.readRatePercent >= 85).length} از{" "}
                {dashboardStats.unitStats.length}
              </div>
              <span className="text-[11px] text-slate-400 block">یگان‌های بالای ۸۵٪ مشارکت</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <div>
                <h4 className="text-sm font-black text-slate-900">
                  روند پیشرفت فردی و میانگین یادگیری در طول زمان
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  مقایسه عملکرد آموزشی طی ۶ هفته اخیر (از ۱۰۰ امتیاز)
                </p>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dashboardStats.progressTrend} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="week" tick={{ fontSize: 11, fill: "#334155" }} />
                    <YAxis domain={[60, 100]} tick={{ fontSize: 11, fill: "#64748b" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        border: "none",
                        borderRadius: "12px",
                        color: "#fff",
                        fontSize: "12px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="میانگین_نمره"
                      stroke="#4f46e5"
                      strokeWidth={2.5}
                      dot={{ r: 4, fill: "#4f46e5" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <div>
                <h4 className="text-sm font-black text-slate-900">
                  وضعیت مشارکت و یادگیری به تفکیک یگان‌ها
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  شناسایی یگان‌های پیشرو و نیازمند پیگیری آموزشی
                </p>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dashboardStats.unitStats} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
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
                    <Bar dataKey="readRatePercent" name="درصد مطالعه" fill="#059669" radius={[5, 5, 0, 0]} />
                    <Bar dataKey="avgScore" name="میانگین نمره" fill="#4f46e5" radius={[5, 5, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h4 className="text-sm font-black text-slate-900">
                جدول وضعیت مشارکت و آزمون فرماندهان در یگان‌ها
              </h4>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">نام یگان</th>
                    <th className="py-3 px-4">تعداد فرماندهان</th>
                    <th className="py-3 px-4">درصد مطالعه مقالات</th>
                    <th className="py-3 px-4">درصد تکمیل آزمون</th>
                    <th className="py-3 px-4">میانگین نمره</th>
                    <th className="py-3 px-4">وضعیت مشارکت</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  {dashboardStats.unitStats.map((u) => (
                    <tr key={u.unit} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-bold text-slate-900">{u.unit}</td>
                      <td className="py-3 px-4 text-slate-600">{u.commandersCount} نفر</td>
                      <td className="py-3 px-4 font-bold text-slate-800">{u.readRatePercent}٪</td>
                      <td className="py-3 px-4 font-bold text-slate-800">{u.quizCompletionPercent}٪</td>
                      <td className="py-3 px-4 font-black text-indigo-700">{u.avgScore} / ۱۰۰</td>
                      <td className="py-3 px-4 font-bold">
                        {u.readRatePercent >= 85 ? (
                          <span className="text-emerald-700">مشارکت بالا</span>
                        ) : (
                          <span className="text-amber-700">نیازمند پیگیری</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
