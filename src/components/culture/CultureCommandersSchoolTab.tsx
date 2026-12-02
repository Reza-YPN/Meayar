import React, { useState, useMemo, useEffect } from "react";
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
  Sparkles,
  Shield,
  TrendingUp,
  RotateCcw,
  Check,
  AlertTriangle,
} from "lucide-react";
import {
  LineChart,
  Line,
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
  COMMANDER_SCHOOL_ARTICLES,
  INITIAL_UNIT_SCHOOL_METRICS,
  COMMANDER_TREND_SERIES,
  CommanderSchoolArticle,
} from "../../data/cultureEcosystemData";
import { cn } from "../../lib/utils";

interface CommanderQuizResult {
  score: number;
  answers: Record<string, number>;
  completedAt: string;
}

const SCHOOL_PROGRESS_STORAGE = "faraja_commander_school_progress_v1";

export function CultureCommandersSchoolTab() {
  const [subView, setSubView] = useState<"learning" | "dashboard">("learning");
  const [selectedArticleId, setSelectedArticleId] = useState<string>(
    COMMANDER_SCHOOL_ARTICLES[0].id
  );
  const [readArticleIds, setReadArticleIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(`${SCHOOL_PROGRESS_STORAGE}_reads`);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [quizResults, setQuizResults] = useState<Record<string, CommanderQuizResult>>(() => {
    try {
      const saved = localStorage.getItem(`${SCHOOL_PROGRESS_STORAGE}_quizzes`);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Active quiz state for the currently open article
  const [isQuizOpen, setIsQuizOpen] = useState<boolean>(false);
  const [draftAnswers, setDraftAnswers] = useState<Record<string, number>>({});
  const [schoolToast, setSchoolToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(`${SCHOOL_PROGRESS_STORAGE}_reads`, JSON.stringify(readArticleIds));
    } catch {
      // ignore
    }
  }, [readArticleIds]);

  useEffect(() => {
    try {
      localStorage.setItem(`${SCHOOL_PROGRESS_STORAGE}_quizzes`, JSON.stringify(quizResults));
    } catch {
      // ignore
    }
  }, [quizResults]);

  const activeArticle: CommanderSchoolArticle = useMemo(
    () =>
      COMMANDER_SCHOOL_ARTICLES.find((a) => a.id === selectedArticleId) ||
      COMMANDER_SCHOOL_ARTICLES[0],
    [selectedArticleId]
  );

  const activeQuizResult = quizResults[activeArticle.id];

  const handleSelectArticle = (articleId: string) => {
    setSelectedArticleId(articleId);
    setIsQuizOpen(false);
    setDraftAnswers({});
  };

  const handleCompleteReading = () => {
    if (!readArticleIds.includes(activeArticle.id)) {
      setReadArticleIds((prev) => [...prev, activeArticle.id]);
    }
    setIsQuizOpen(true);
    setSchoolToast("مطالعه مقاله ثبت شد. اکنون به ۵ سؤال سنجش یادگیری پاسخ دهید.");
    setTimeout(() => setSchoolToast(null), 3500);
  };

  const handleSubmitQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    const totalQ = activeArticle.quiz.length;
    const correctCount = activeArticle.quiz.reduce((count, q) => {
      return draftAnswers[q.id] === q.correctIndex ? count + 1 : count;
    }, 0);
    const score = Math.round((correctCount / totalQ) * 100);

    if (!readArticleIds.includes(activeArticle.id)) {
      setReadArticleIds((prev) => [...prev, activeArticle.id]);
    }

    setQuizResults((prev) => ({
      ...prev,
      [activeArticle.id]: {
        score,
        answers: draftAnswers,
        completedAt: "امروز — ثبت‌شده در پروفایل آموزشی فرمانده",
      },
    }));
    setSchoolToast(
      `آزمون با نمره ${score} از ۱۰۰ در پروفایل آموزشی شما ثبت شد. پاسخ‌های تشریحی را در زیر مشاهده کنید.`
    );
    setTimeout(() => setSchoolToast(null), 5000);
  };

  const handleRetakeQuiz = () => {
    setDraftAnswers({});
    setQuizResults((prev) => {
      const next = { ...prev };
      delete next[activeArticle.id];
      return next;
    });
    setIsQuizOpen(true);
  };

  // Commander personal profile summary
  const personalStats = useMemo(() => {
    const totalArticles = COMMANDER_SCHOOL_ARTICLES.length;
    const completedQuizList = Object.values(quizResults) as CommanderQuizResult[];
    const avgScore =
      completedQuizList.length > 0
        ? Math.round(
            completedQuizList.reduce((acc, item) => acc + item.score, 0) /
              completedQuizList.length
          )
        : 0;
    return {
      readCount: readArticleIds.length,
      readPct: Math.round((readArticleIds.length / totalArticles) * 100),
      quizCount: completedQuizList.length,
      quizPct: Math.round((completedQuizList.length / totalArticles) * 100),
      avgScore,
    };
  }, [readArticleIds, quizResults]);

  // Aggregate unit management metrics (combining baseline + live personal activity boost)
  const unitMetrics = useMemo(() => {
    return INITIAL_UNIT_SCHOOL_METRICS.map((u, idx) => {
      if (idx === 0 && personalStats.quizCount > 0) {
        return {
          ...u,
          articleReadRate: Math.min(100, Math.max(u.articleReadRate, personalStats.readPct)),
        };
      }
      return u;
    });
  }, [personalStats]);

  const orgSummary = useMemo(() => {
    const avgRead = Math.round(
      unitMetrics.reduce((a, b) => a + b.articleReadRate, 0) / unitMetrics.length
    );
    const avgQuiz = Math.round(
      unitMetrics.reduce((a, b) => a + b.quizCompletionRate, 0) / unitMetrics.length
    );
    const avgScore = Math.round(
      unitMetrics.reduce((a, b) => a + b.avgScore, 0) / unitMetrics.length
    );
    return { avgRead, avgQuiz, avgScore };
  }, [unitMetrics]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300" dir="rtl">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5" />
              مدرسه هفتگی فرماندهان فرهنگ‌ساز
            </span>
            <span className="bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <Clock className="w-3 h-3" />
              مطالعه ۵ دقیقه‌ای + آزمون ۵ سؤالی چهارگزینه‌ای
            </span>
          </div>
          <h3 className="text-lg font-black text-slate-900">
            توانمندسازی هفتگی فرماندهان و مدیران بر محور ۶ مؤلفه فرهنگ مطلوب
          </h3>
          <p className="text-xs text-slate-500">
            انتشار زمان‌بندی‌شده مقاله کوتاه هفتگی با مثال‌های پلیسی، محاسبه خودکار نمره از ۱۰۰، ارائه پاسخ تشریحی و پروفایل پیشرفت فرمانده
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            type="button"
            onClick={() => setSubView("learning")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 border",
              subView === "learning"
                ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            )}
          >
            <BookOpen className="w-4 h-4" />
            مقالات هفتگی و آزمون
          </button>

          <button
            type="button"
            onClick={() => setSubView("dashboard")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 border",
              subView === "dashboard"
                ? "bg-indigo-700 text-white border-indigo-700 shadow-xs"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            )}
          >
            <BarChart3 className="w-4 h-4" />
            داشبورد مدیریتی بالادستی
          </button>
        </div>
      </div>

      {/* Scheduled Notification Bar */}
      <div className="bg-gradient-to-l from-indigo-50 to-slate-50 border border-indigo-200/80 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs font-bold text-indigo-950">
          <Bell className="w-4 h-4 text-indigo-600 shrink-0" />
          <span>
            مقاله هفته جدید منتشر شد: «{COMMANDER_SCHOOL_ARTICLES[0].title}» — زمان مطالعه: ۵ دقیقه
          </span>
        </div>

        <div className="flex items-center gap-3 text-[11px] font-bold">
          <span className="bg-white border border-indigo-200 px-2.5 py-1 rounded-lg text-slate-700">
            مطالعه‌شده: {personalStats.readCount}/{COMMANDER_SCHOOL_ARTICLES.length}
          </span>
          <span className="bg-white border border-emerald-200 px-2.5 py-1 rounded-lg text-emerald-700">
            آزمون‌های تکمیل‌شده: {personalStats.quizCount}/{COMMANDER_SCHOOL_ARTICLES.length}
          </span>
          <span className="bg-indigo-700 text-white px-2.5 py-1 rounded-lg font-mono">
            میانگین من: {personalStats.avgScore}٪
          </span>
        </div>
      </div>

      {schoolToast && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold rounded-2xl flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{schoolToast}</span>
        </div>
      )}

      {subView === "learning" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sidebar: 6 Weekly Pillar Articles */}
          <div className="lg:col-span-4 space-y-3">
            <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-2xs space-y-3">
              <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                برنامه مقالات ۶ مؤلفه فرهنگ‌سازی
              </h4>

              <div className="space-y-2">
                {COMMANDER_SCHOOL_ARTICLES.map((art) => {
                  const isSelected = art.id === activeArticle.id;
                  const result = quizResults[art.id];
                  const isRead = readArticleIds.includes(art.id);

                  return (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => handleSelectArticle(art.id)}
                      className={cn(
                        "w-full text-right p-3.5 rounded-2xl border transition-all cursor-pointer space-y-1.5",
                        isSelected
                          ? "bg-indigo-50/90 border-indigo-300 shadow-2xs"
                          : "bg-slate-50/70 border-slate-200/80 hover:bg-white"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-black text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-md">
                          {art.weekLabel} • {art.pillarTitle}
                        </span>
                        {result ? (
                          <span className="text-[10px] font-black font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                            نمره: {result.score}٪
                          </span>
                        ) : isRead ? (
                          <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md">
                            در انتظار آزمون
                          </span>
                        ) : (
                          <span className="text-[10px] text-slate-400">۵ دقیقه</span>
                        )}
                      </div>
                      <h5 className="text-xs font-black text-slate-900 leading-snug">
                        {art.title}
                      </h5>
                      <span className="text-[10px] text-slate-500 block">
                        تاریخ انتشار: {art.publishDate}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Reader & 5-Question Quiz Workspace */}
          <div className="lg:col-span-8 space-y-5">
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
              {/* Article Top Bar */}
              <div className="bg-gradient-to-l from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-7 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 text-[11px] font-black px-3 py-1 rounded-full">
                    {activeArticle.weekLabel} • محور: {activeArticle.pillarTitle}
                  </span>
                  <span className="text-xs text-slate-300 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    زمان تقریبی مطالعه: {activeArticle.readingTimeMinutes} دقیقه
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black leading-snug">
                  {activeArticle.title}
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {activeArticle.summary}
                </p>
              </div>

              {/* Article Content */}
              <div className="p-6 sm:p-8 space-y-6">
                {activeArticle.sections.map((sec, idx) => (
                  <div key={idx} className="space-y-2">
                    <h4 className="text-sm font-black text-slate-900">{sec.heading}</h4>
                    <p className="text-xs sm:text-[13px] text-slate-700 leading-7 font-medium text-justify">
                      {sec.body}
                    </p>
                  </div>
                ))}

                {/* Practical Policing Example */}
                <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200 space-y-1.5">
                  <div className="text-xs font-black text-sky-900 flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-sky-600" />
                    تجربه عینی در محیط کلانتری و یگان انتظامی
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    {activeArticle.policingExample}
                  </p>
                </div>

                {/* Key Takeaway */}
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1">
                  <span className="text-[11px] font-black text-amber-800 block">
                    جمع‌بندی راهبردی مقاله:
                  </span>
                  <p className="text-xs font-black text-slate-900">{activeArticle.keyTakeaway}</p>
                </div>

                {/* CTA to Start or View Quiz */}
                {!isQuizOpen && !activeQuizResult && (
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
                    <span className="text-xs text-slate-500">
                      پس از مطالعه کامل مقاله، در آزمون ۵ سؤالی برای ثبت امتیاز یادگیری شرکت کنید.
                    </span>
                    <button
                      type="button"
                      onClick={handleCompleteReading}
                      className="px-5 py-2.5 bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-black rounded-xl shadow-sm transition cursor-pointer flex items-center gap-2"
                    >
                      <span>اتمام مطالعه و شروع آزمون ۵ سؤالی</span>
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* 5-Question Quiz & Educational Feedback Card */}
            {(isQuizOpen || activeQuizResult) && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-indigo-200 shadow-xs space-y-6 animate-in fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <h4 className="text-base font-black text-slate-900 flex items-center gap-2">
                      <Award className="w-5 h-5 text-indigo-600" />
                      آزمون پنج‌سؤالی سنجش یادگیری و بازخورد آموزشی
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      هر سؤال ۲۰ امتیاز • نمره نهایی از ۱۰۰ در پرونده آموزشی فرمانده ثبت می‌شود.
                    </p>
                  </div>

                  {activeQuizResult && (
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "px-3.5 py-1.5 rounded-xl text-sm font-black font-mono border",
                          activeQuizResult.score >= 80
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                        )}
                      >
                        نمره شما: {activeQuizResult.score} از ۱۰۰
                      </span>
                      <button
                        type="button"
                        onClick={handleRetakeQuiz}
                        className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                        title="شرکت مجدد در آزمون"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                <form onSubmit={handleSubmitQuiz} className="space-y-5">
                  {activeArticle.quiz.map((q, qIdx) => {
                    const submittedChoice = activeQuizResult?.answers[q.id];
                    const selectedChoice = activeQuizResult ? submittedChoice : draftAnswers[q.id];
                    const isCorrect = submittedChoice === q.correctIndex;

                    return (
                      <div
                        key={q.id}
                        className={cn(
                          "p-4 rounded-2xl border space-y-3",
                          activeQuizResult
                            ? isCorrect
                              ? "bg-emerald-50/40 border-emerald-200"
                              : "bg-rose-50/40 border-rose-200"
                            : "bg-slate-50/70 border-slate-200/80"
                        )}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h5 className="text-xs sm:text-sm font-black text-slate-900 leading-relaxed">
                            {qIdx + 1}. {q.question}
                          </h5>
                          {activeQuizResult && (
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
                            const isThisSelected = selectedChoice === optIdx;
                            const isThisCorrect = q.correctIndex === optIdx;

                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={Boolean(activeQuizResult)}
                                onClick={() =>
                                  setDraftAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                                }
                                className={cn(
                                  "text-right p-3 rounded-xl border text-xs font-bold transition-all flex items-center gap-2",
                                  !activeQuizResult && "cursor-pointer",
                                  activeQuizResult
                                    ? isThisCorrect
                                      ? "bg-emerald-100 border-emerald-400 text-emerald-950"
                                      : isThisSelected
                                      ? "bg-rose-100 border-rose-400 text-rose-950"
                                      : "bg-white border-slate-200 text-slate-500"
                                    : isThisSelected
                                    ? "bg-indigo-700 text-white border-indigo-700 shadow-xs"
                                    : "bg-white hover:bg-indigo-50/50 border-slate-200 text-slate-700"
                                )}
                              >
                                <span
                                  className={cn(
                                    "w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center shrink-0 border",
                                    isThisSelected
                                      ? "bg-white/20 border-white/40"
                                      : "bg-slate-100 border-slate-200 text-slate-600"
                                  )}
                                >
                                  {optIdx + 1}
                                </span>
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Educational Feedback Explanation after submission */}
                        {activeQuizResult && (
                          <div className="p-3 rounded-xl bg-white border border-slate-200/90 text-xs text-slate-700 leading-relaxed flex items-start gap-2">
                            <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-black text-slate-900">نکته آموزشی: </span>
                              <span>{q.explanation}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {!activeQuizResult && (
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs text-slate-500">
                        {Object.keys(draftAnswers).length} از {activeArticle.quiz.length} سؤال پاسخ داده شده
                      </span>
                      <button
                        type="submit"
                        disabled={Object.keys(draftAnswers).length < activeArticle.quiz.length}
                        className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white text-xs font-black rounded-xl shadow-sm transition cursor-pointer"
                      >
                        ثبت پاسخ‌ها و دریافت بازخورد آموزشی
                      </button>
                    </div>
                  )}
                </form>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Management Dashboard View (داشبورد مدیریتی بالادستی - صفحه ۶ PDF) */
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs space-y-1.5">
              <span className="text-xs font-bold text-slate-500 block">
                درصد مطالعه مقالات (مشارکت فرماندهان)
              </span>
              <div className="text-2xl font-black font-mono text-indigo-700">
                {orgSummary.avgRead}٪
              </div>
              <span className="text-[11px] text-slate-500">میانگین کل یگان‌های تابعه</span>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs space-y-1.5">
              <span className="text-xs font-bold text-slate-500 block">
                درصد تکمیل آزمون‌ها (پیگیری آموزش)
              </span>
              <div className="text-2xl font-black font-mono text-emerald-700">
                {orgSummary.avgQuiz}٪
              </div>
              <span className="text-[11px] text-slate-500">از مجموع ۵۶ فرمانده و سرشیفت</span>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs space-y-1.5">
              <span className="text-xs font-bold text-slate-500 block">
                میانگین نمره آزمون (میزان یادگیری)
              </span>
              <div className="text-2xl font-black font-mono text-sky-700">
                {orgSummary.avgScore} از ۱۰۰
              </div>
              <span className="text-[11px] text-emerald-600 font-bold">
                +۶ امتیاز رشد نسبت به ماه قبل
              </span>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs space-y-1.5">
              <span className="text-xs font-bold text-slate-500 block">
                یگان‌های نیازمند پیگیری مشارکت
              </span>
              <div className="text-2xl font-black font-mono text-amber-600">
                {unitMetrics.filter((u) => u.participationStatus === "نیازمند پیگیری").length} یگان
              </div>
              <span className="text-[11px] text-slate-500">دارای مشارکت زیر ۷۵ درصد</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Trend Chart: روند پیشرفت فردی و یگانی در طول زمان */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
              <div>
                <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-indigo-600" />
                  روند پیشرفت آموزشی فرماندهان در طول زمان
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  مقایسه رشد میانگین نمره آزمون‌ها و نرخ مشارکت طی ۵ ماه اخیر
                </p>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={COMMANDER_TREND_SERIES} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="period" tick={{ fontSize: 11, fill: "#334155" }} />
                    <YAxis domain={[50, 100]} tick={{ fontSize: 11, fill: "#64748b" }} />
                    <Tooltip contentStyle={{ borderRadius: "12px", fontSize: "12px", direction: "rtl" }} />
                    <Line
                      type="monotone"
                      dataKey="avgScore"
                      name="میانگین نمره آزمون"
                      stroke="#4f46e5"
                      strokeWidth={3}
                      dot={{ r: 4 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="participation"
                      name="درصد مشارکت"
                      stroke="#059669"
                      strokeWidth={2.5}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Unit Participation Bar Chart */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
              <div>
                <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-emerald-600" />
                  وضعیت مشارکت یگان‌ها (شناسایی مشارکت بالا و پایین)
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  تکمیل آزمون‌های هفتگی به تفکیک کلانتری و یگان
                </p>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={unitMetrics} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="unitName" tick={{ fontSize: 10, fill: "#334155" }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#64748b" }} />
                    <Tooltip contentStyle={{ borderRadius: "12px", fontSize: "12px", direction: "rtl" }} />
                    <Bar dataKey="quizCompletionRate" name="درصد تکمیل آزمون" radius={[6, 6, 0, 0]}>
                      {unitMetrics.map((u, idx) => (
                        <Cell
                          key={idx}
                          fill={u.participationStatus === "مشارکت عالی" ? "#059669" : "#d97706"}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Unit Details Table */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs space-y-4">
            <h4 className="text-sm font-black text-slate-900">
              جدول وضعیت آموزشی فرماندهان به تفکیک یگان‌ها
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-3 px-3 font-black">نام یگان / کلانتری</th>
                    <th className="py-3 px-3 font-black">تعداد فرماندهان</th>
                    <th className="py-3 px-3 font-black">درصد مطالعه مقالات</th>
                    <th className="py-3 px-3 font-black">درصد تکمیل آزمون</th>
                    <th className="py-3 px-3 font-black">میانگین نمره آزمون</th>
                    <th className="py-3 px-3 font-black">وضعیت مشارکت</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {unitMetrics.map((u) => (
                    <tr key={u.unitName} className="hover:bg-slate-50/70">
                      <td className="py-3 px-3 font-black text-slate-900">{u.unitName}</td>
                      <td className="py-3 px-3 font-mono text-slate-700">{u.commandersCount} نفر</td>
                      <td className="py-3 px-3 font-mono font-bold text-indigo-700">
                        {u.articleReadRate}٪
                      </td>
                      <td className="py-3 px-3 font-mono font-bold text-emerald-700">
                        {u.quizCompletionRate}٪
                      </td>
                      <td className="py-3 px-3 font-mono font-black text-slate-900">
                        {u.avgScore} از ۱۰۰
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={cn(
                            "px-2.5 py-1 rounded-full text-[11px] font-black inline-flex items-center gap-1",
                            u.participationStatus === "مشارکت عالی"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-amber-50 text-amber-700 border border-amber-200"
                          )}
                        >
                          {u.participationStatus === "نیازمند پیگیری" && (
                            <AlertTriangle className="w-3 h-3" />
                          )}
                          {u.participationStatus}
                        </span>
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
