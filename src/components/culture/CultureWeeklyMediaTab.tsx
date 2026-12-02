import React, { useState, useMemo, useEffect } from "react";
import {
  Newspaper,
  Heart,
  Eye,
  MessageSquare,
  Bell,
  Sparkles,
  CheckCircle2,
  XCircle,
  Send,
  Filter,
  Archive,
  BarChart3,
  Award,
  Calendar,
  TrendingUp,
  ThumbsUp,
  RefreshCw,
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
  SIX_CULTURAL_PILLARS,
  INITIAL_WEEKLY_STATEMENTS,
  WeeklyCultureStatement,
} from "../../data/cultureEcosystemData";
import { useRole } from "../../context/RoleContext";
import { cn } from "../../lib/utils";

const STORAGE_KEY = "faraja_weekly_culture_media_v1";

export function CultureWeeklyMediaTab() {
  const { role } = useRole();
  const [subView, setSubView] = useState<"reader" | "analytics">(
    role === "manager" || role === "evaluator" ? "reader" : "reader"
  );

  const [statements, setStatements] = useState<WeeklyCultureStatement[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return INITIAL_WEEKLY_STATEMENTS;
  });

  const [readIds, setReadIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("faraja_weekly_media_reads_v1");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [likedIds, setLikedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("faraja_weekly_media_likes_v1");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [selectedStatementId, setSelectedStatementId] = useState<string>(
    () => statements[0]?.id || "stmt-w7"
  );
  const [pillarFilter, setPillarFilter] = useState<string>("all");
  const [feedbackInput, setFeedbackInput] = useState<string>("");
  const [feedbackUnit, setFeedbackUnit] = useState<string>("کلانتری ۱۰۳ گاندی");
  const [notificationBanner, setNotificationBanner] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(statements));
    } catch {
      // ignore
    }
  }, [statements]);

  useEffect(() => {
    try {
      localStorage.setItem("faraja_weekly_media_reads_v1", JSON.stringify(readIds));
    } catch {
      // ignore
    }
  }, [readIds]);

  useEffect(() => {
    try {
      localStorage.setItem("faraja_weekly_media_likes_v1", JSON.stringify(likedIds));
    } catch {
      // ignore
    }
  }, [likedIds]);

  const activeStatement = useMemo(
    () => statements.find((s) => s.id === selectedStatementId) || statements[0],
    [statements, selectedStatementId]
  );

  const filteredArchive = useMemo(() => {
    if (pillarFilter === "all") return statements;
    return statements.filter((s) => s.pillarId === pillarFilter);
  }, [statements, pillarFilter]);

  const handleMarkRead = (id: string) => {
    if (readIds.includes(id)) return;
    setReadIds((prev) => [...prev, id]);
    setStatements((prev) =>
      prev.map((s) => (s.id === id ? { ...s, viewsCount: s.viewsCount + 1 } : s))
    );
  };

  const handleToggleLike = (id: string) => {
    const alreadyLiked = likedIds.includes(id);
    setLikedIds((prev) =>
      alreadyLiked ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setStatements((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              likesCount: alreadyLiked ? Math.max(0, s.likesCount - 1) : s.likesCount + 1,
            }
          : s
      )
    );
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackInput.trim()) return;
    const newFeedback = {
      id: `fb-${Date.now()}`,
      authorRole: role === "manager" ? "فرمانده / مدیر یگان" : "کاربر همکار سامانه معیار",
      unit: feedbackUnit,
      comment: feedbackInput.trim(),
      date: "لحظاتی پیش",
      isPositive: true,
    };
    setStatements((prev) =>
      prev.map((s) =>
        s.id === activeStatement.id
          ? { ...s, feedbacks: [newFeedback, ...s.feedbacks] }
          : s
      )
    );
    setFeedbackInput("");
    setNotificationBanner("دیدگاه شما با موفقیت ثبت و در آمار مشارکت رسانه فرهنگی لحاظ شد.");
    setTimeout(() => setNotificationBanner(null), 4000);
  };

  // Auto-publish simulation for next rotation week
  const handleSimulateNewWeekPublish = () => {
    const nextWeekNum = Math.max(...statements.map((s) => s.weekNumber)) + 1;
    const nextPillar = SIX_CULTURAL_PILLARS[(nextWeekNum - 1) % SIX_CULTURAL_PILLARS.length];
    const newStmt: WeeklyCultureStatement = {
      id: `stmt-w${nextWeekNum}-${Date.now()}`,
      weekNumber: nextWeekNum,
      cycleNumber: Math.ceil(nextWeekNum / 6),
      publishDate: `هفته ${nextWeekNum} — انتشار خودکار سه‌شنبه‌ها و شنبه‌ها`,
      pillarId: nextPillar.id,
      pillarTitle: nextPillar.title,
      attractiveTitle: `زاویه تازه در ${nextPillar.shortTitle}: تصمیم کوچک امروز، اعتبار فردای یگان است.`,
      culturalConcept: `این بیانیه در دور ${Math.ceil(nextWeekNum / 6)} چرخه انتشار با نگاه تازه به محور «${nextPillar.title}» طراحی شده تا مصادیق روزانه آن بدون تکرار بخشنامه‌ای مرور شود.`,
      whyItMatters: `تکرار چرخشی شش مؤلفه با موضوعات و مثال‌های جدید موجب می‌شود هیچ مؤلفه‌ای در روزمرگی فراموش نشود و فرهنگ مطلوب در حافظه عملیاتی یگان زنده بماند.`,
      inPracticePositive: [
        `طرح یک مثال عینی از «${nextPillar.shortTitle}» در شروع شیفت صبحگاهی.`,
        "تقدیر از همکارانی که در هفته جاری مصداق عملی این مؤلفه را به نمایش گذاشتند.",
      ],
      inPracticeNegative: [
        "اکتفا به تئوری و بی‌توجهی به اجرای عملی توصیه هفته در برخورد با مراجعین و همکاران.",
      ],
      weeklyMessage: `در هفته ${nextWeekNum}، دست‌کم یک اقدام ملموس در راستای «${nextPillar.title}» را در شیفت خود اجرا و با همکاران به اشتراک بگذارید.`,
      viewsCount: 1,
      likesCount: 1,
      positiveFeedbackRate: 98,
      isCurrentWeek: true,
      feedbacks: [],
    };
    setStatements((prev) => [
      newStmt,
      ...prev.map((s) => ({ ...s, isCurrentWeek: false })),
    ]);
    setSelectedStatementId(newStmt.id);
    setNotificationBanner(
      `اعلان سراسری ارسال شد: «بیانیه هفته ${nextWeekNum} (${nextPillar.title})» منتشر و در صفحه اصلی همه کاربران نمایش داده شد.`
    );
    setTimeout(() => setNotificationBanner(null), 5000);
  };

  // Managerial Analytics Calculations
  const analyticsData = useMemo(() => {
    const totalViews = statements.reduce((sum, s) => sum + s.viewsCount, 0);
    const totalLikes = statements.reduce((sum, s) => sum + s.likesCount, 0);
    const totalComments = statements.reduce((sum, s) => sum + s.feedbacks.length, 0);
    const engagementRate = totalViews > 0 ? Math.round(((totalLikes + totalComments) / totalViews) * 100) : 0;

    const pillarStats = SIX_CULTURAL_PILLARS.map((pillar) => {
      const items = statements.filter((s) => s.pillarId === pillar.id);
      const views = items.reduce((a, b) => a + b.viewsCount, 0);
      const likes = items.reduce((a, b) => a + b.likesCount, 0);
      return {
        name: pillar.shortTitle,
        fullTitle: pillar.title,
        views,
        likes,
        color: pillar.color,
      };
    });

    const topPillar = [...pillarStats].sort((a, b) => b.likes + b.views - (a.likes + a.views))[0];
    const rankedStatements = [...statements].sort(
      (a, b) => b.likesCount * 2 + b.positiveFeedbackRate - (a.likesCount * 2 + a.positiveFeedbackRate)
    );

    return {
      totalViews,
      totalLikes,
      totalComments,
      engagementRate,
      pillarStats,
      topPillar,
      rankedStatements,
    };
  }, [statements]);

  const activePillarMeta =
    SIX_CULTURAL_PILLARS.find((p) => p.id === activeStatement?.pillarId) ||
    SIX_CULTURAL_PILLARS[0];

  const isRead = activeStatement ? readIds.includes(activeStatement.id) : false;
  const isLiked = activeStatement ? likedIds.includes(activeStatement.id) : false;

  return (
    <div className="space-y-6 animate-in fade-in duration-300" dir="rtl">
      {/* Header & Sub-View Toggle */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="bg-sky-50 text-sky-700 border border-sky-200 text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <Newspaper className="w-3.5 h-3.5" />
              رسانه هفتگی فرهنگ سازمانی
            </span>
            <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
              چرخه ۶ مؤلفه فرهنگ مطلوب — محتوای ۵ بخشی
            </span>
          </div>
          <h3 className="text-lg font-black text-slate-900">
            بیانیه‌های الهام‌بخش، آرشیو چرخه‌ای و پایش تعامل پرسنل
          </h3>
          <p className="text-xs text-slate-500">
            انتشار خودکار ابتدای هر هفته به‌جای بخشنامه‌های خشک اداری؛ همراه با ثبت مطالعه، لایک، دیدگاه و داشبورد تحلیلی مدیران
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            type="button"
            onClick={() => setSubView("reader")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 border",
              subView === "reader"
                ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            )}
          >
            <Newspaper className="w-4 h-4" />
            بیانیه هفته و آرشیو
          </button>

          <button
            type="button"
            onClick={() => setSubView("analytics")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 border",
              subView === "analytics"
                ? "bg-emerald-700 text-white border-emerald-700 shadow-xs"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            )}
          >
            <BarChart3 className="w-4 h-4" />
            خروجی مدیریتی فیچر
          </button>

          <button
            type="button"
            onClick={handleSimulateNewWeekPublish}
            className="px-3.5 py-2 rounded-xl text-xs font-black bg-sky-600 hover:bg-sky-700 text-white transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs"
            title="انتشار خودکار بیانیه چرخه‌ای هفته جدید و ارسال اعلان"
          >
            <Bell className="w-3.5 h-3.5" />
            انتشار هفته جدید + اعلان
          </button>
        </div>
      </div>

      {/* Live Notification Toast */}
      {notificationBanner && (
        <div className="p-3.5 bg-sky-50 border border-sky-200 text-sky-900 text-xs font-bold rounded-2xl flex items-center gap-2.5 shadow-2xs animate-in fade-in">
          <Bell className="w-4 h-4 text-sky-600 shrink-0" />
          <span>{notificationBanner}</span>
        </div>
      )}

      {subView === "reader" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main 5-Section Statement View */}
          <div className="lg:col-span-8 space-y-5">
            {activeStatement && (
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
                {/* 1. Attractive Title Banner */}
                <div className="bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="bg-white/15 text-white border border-white/20 text-[11px] font-black px-3 py-1 rounded-full">
                        {activeStatement.isCurrentWeek
                          ? `بیانیه فرهنگی هفته جاری (هفته ${activeStatement.weekNumber})`
                          : `آرشیو هفته ${activeStatement.weekNumber} • دور ${activeStatement.cycleNumber}`}
                      </span>
                      <span className="bg-sky-500/20 text-sky-200 border border-sky-400/30 text-[11px] font-bold px-3 py-1 rounded-full">
                        مؤلفه: {activeStatement.pillarTitle}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-300 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {activeStatement.publishDate}
                    </span>
                  </div>

                  <div className="pt-1">
                    <span className="text-[10px] font-bold text-sky-300 uppercase tracking-wide block mb-1.5">
                      بخش ۱ از ۵ — عنوان جذاب
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black leading-snug text-white">
                      «{activeStatement.attractiveTitle}»
                    </h2>
                  </div>

                  {/* Quick Interactive Engagement Bar */}
                  <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-4 text-xs text-slate-300">
                      <span className="flex items-center gap-1.5 font-mono">
                        <Eye className="w-4 h-4 text-sky-400" />
                        {activeStatement.viewsCount.toLocaleString("fa-IR")} مشاهده
                      </span>
                      <span className="flex items-center gap-1.5 font-mono">
                        <Heart className="w-4 h-4 text-rose-400" />
                        {activeStatement.likesCount.toLocaleString("fa-IR")} پسند
                      </span>
                      <span className="flex items-center gap-1.5 font-mono">
                        <MessageSquare className="w-4 h-4 text-emerald-400" />
                        {activeStatement.feedbacks.length.toLocaleString("fa-IR")} دیدگاه
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleMarkRead(activeStatement.id)}
                        className={cn(
                          "px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5",
                          isRead
                            ? "bg-emerald-500 text-white"
                            : "bg-white text-slate-900 hover:bg-emerald-50"
                        )}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        {isRead ? "مطالعه ثبت شد" : "مطالعه کردم (ثبت مشاهده)"}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleLike(activeStatement.id)}
                        className={cn(
                          "px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 border",
                          isLiked
                            ? "bg-rose-500 text-white border-rose-500"
                            : "bg-white/10 text-white border-white/20 hover:bg-white/20"
                        )}
                      >
                        <ThumbsUp className="w-4 h-4" />
                        {isLiked ? "پسندیده شد" : "پسندیدن"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* 5 Structured Sections Body */}
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Section 2 & 3 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                      <span className="text-[11px] font-black text-sky-700 block">
                        بخش ۲ از ۵ — مفهوم فرهنگی (به زبان ساده)
                      </span>
                      <p className="text-xs text-slate-700 leading-relaxed font-medium">
                        {activeStatement.culturalConcept}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-200/80 space-y-2">
                      <span className="text-[11px] font-black text-indigo-700 block">
                        بخش ۳ از ۵ — چرا مهم است؟
                      </span>
                      <p className="text-xs text-slate-700 leading-relaxed font-medium">
                        {activeStatement.whyItMatters}
                      </p>
                    </div>
                  </div>

                  {/* Section 4: In Practice Positive vs Negative */}
                  <div className="space-y-3">
                    <span className="text-xs font-black text-slate-900 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      بخش ۴ از ۵ — در عمل یعنی چه؟ (مصادیق واقعی رفتار مطلوب و نامطلوب)
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2.5">
                        <div className="text-xs font-black text-emerald-900 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          رفتارهای مطلوب و الگو
                        </div>
                        <ul className="space-y-2">
                          {activeStatement.inPracticePositive.map((item, idx) => (
                            <li
                              key={idx}
                              className="text-xs text-slate-700 flex items-start gap-2 leading-relaxed font-medium"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-2.5">
                        <div className="text-xs font-black text-rose-900 flex items-center gap-1.5">
                          <XCircle className="w-4 h-4 text-rose-600" />
                          رفتارهای نامطلوب (پرهیز شود)
                        </div>
                        <ul className="space-y-2">
                          {activeStatement.inPracticeNegative.map((item, idx) => (
                            <li
                              key={idx}
                              className="text-xs text-slate-700 flex items-start gap-2 leading-relaxed font-medium"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-rose-600 mt-1.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Section 5: Weekly Message */}
                  <div className="p-5 rounded-2xl bg-gradient-to-l from-amber-50 to-orange-50/70 border border-amber-200 space-y-1.5">
                    <span className="text-[11px] font-black text-amber-800 block">
                      بخش ۵ از ۵ — پیام این هفته (دعوت به اقدام مشخص)
                    </span>
                    <p className="text-sm font-black text-slate-900 leading-relaxed">
                      {activeStatement.weeklyMessage}
                    </p>
                  </div>

                  {/* User Feedback & Comments Section */}
                  <div className="pt-4 border-t border-slate-100 space-y-4">
                    <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-sky-600" />
                      ثبت بازخورد و تبادل تجربه درباره این بیانیه
                    </h4>

                    <form onSubmit={handleSubmitFeedback} className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <select
                          value={feedbackUnit}
                          onChange={(e) => setFeedbackUnit(e.target.value)}
                          className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                        >
                          <option value="کلانتری ۱۰۳ گاندی">کلانتری ۱۰۳ گاندی</option>
                          <option value="کلانتری ۱۴ ابوریحان">کلانتری ۱۴ ابوریحان</option>
                          <option value="کلانتری ۱۲ چمران">کلانتری ۱۲ چمران</option>
                          <option value="پلیس راهور منطقه ۳">پلیس راهور منطقه ۳</option>
                          <option value="فرماندهی انتظامی شهرستان">فرماندهی انتظامی شهرستان</option>
                        </select>
                        <input
                          type="text"
                          value={feedbackInput}
                          onChange={(e) => setFeedbackInput(e.target.value)}
                          placeholder="تجربه یا دیدگاه خود درباره مصادیق این بیانیه را بنویسید..."
                          className="sm:col-span-2 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:bg-white"
                        />
                      </div>
                      <div className="flex justify-end">
                        <button
                          type="submit"
                          disabled={!feedbackInput.trim()}
                          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-black rounded-xl transition cursor-pointer flex items-center gap-1.5"
                        >
                          <Send className="w-3.5 h-3.5" />
                          ثبت بازخورد روی بیانیه
                        </button>
                      </div>
                    </form>

                    {activeStatement.feedbacks.length > 0 && (
                      <div className="space-y-2.5">
                        {activeStatement.feedbacks.map((fb) => (
                          <div
                            key={fb.id}
                            className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1"
                          >
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-black text-slate-800">{fb.authorRole}</span>
                              <span className="text-slate-400">{fb.date}</span>
                            </div>
                            <p className="text-xs text-slate-700 leading-relaxed">{fb.comment}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Archive & Pillar Filter Sidebar */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <Archive className="w-4 h-4 text-sky-600" />
                  آرشیو و فیلتر ۶ مؤلفه فرهنگی
                </h4>
                <span className="text-[11px] font-mono font-bold text-slate-400">
                  {filteredArchive.length} بیانیه
                </span>
              </div>

              {/* Pillar Filter Pills */}
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setPillarFilter("all")}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer border",
                    pillarFilter === "all"
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                  )}
                >
                  همه مؤلفه‌ها
                </button>
                {SIX_CULTURAL_PILLARS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPillarFilter(p.id)}
                    className={cn(
                      "px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer border",
                      pillarFilter === p.id
                        ? "bg-sky-600 text-white border-sky-600"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    )}
                  >
                    {p.shortTitle}
                  </button>
                ))}
              </div>

              {/* Statements List */}
              <div className="space-y-2.5 max-h-[600px] overflow-y-auto pl-1">
                {filteredArchive.map((stmt) => {
                  const isSelected = stmt.id === activeStatement?.id;
                  const stmtRead = readIds.includes(stmt.id);
                  return (
                    <button
                      key={stmt.id}
                      type="button"
                      onClick={() => setSelectedStatementId(stmt.id)}
                      className={cn(
                        "w-full text-right p-3.5 rounded-2xl border transition-all cursor-pointer space-y-1.5",
                        isSelected
                          ? "bg-sky-50/90 border-sky-300 shadow-2xs"
                          : "bg-slate-50/70 border-slate-200/80 hover:bg-white hover:border-slate-300"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-black text-sky-700 bg-sky-100 px-2 py-0.5 rounded-md">
                          هفته {stmt.weekNumber} • {stmt.pillarTitle}
                        </span>
                        {stmtRead && (
                          <span className="text-[10px] font-bold text-emerald-700 flex items-center gap-0.5">
                            <CheckCircle2 className="w-3 h-3" />
                            خوانده‌شده
                          </span>
                        )}
                      </div>
                      <h5 className="text-xs font-black text-slate-900 leading-snug">
                        {stmt.attractiveTitle}
                      </h5>
                      <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1">
                        <span>{stmt.publishDate}</span>
                        <span className="font-mono">
                          {stmt.viewsCount.toLocaleString("fa-IR")} مشاهده •{" "}
                          {stmt.likesCount.toLocaleString("fa-IR")} پسند
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Rotation Cycle Overview Card */}
            <div className="bg-slate-900 text-white rounded-3xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-black text-emerald-400">
                <RefreshCw className="w-4 h-4" />
                الگوریتم چرخه غیرتکراری محتوا
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                پس از انتشار ۶ بیانیه در چرخه اول، مؤلفه‌ها با مثال‌ها و زاویه‌دید جدید در چرخه دوم تکرار می‌شوند تا هیچ مفهومی تکراری یا شعاری نشود.
              </p>
              <div className="grid grid-cols-2 gap-1.5 pt-1">
                {SIX_CULTURAL_PILLARS.map((p) => (
                  <div
                    key={p.id}
                    className="text-[10px] bg-white/10 rounded-lg px-2 py-1.5 text-slate-200 font-bold truncate"
                  >
                    {p.order}. {p.shortTitle}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Management Output View (خروجی مدیریتی فیچر ۱) */
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs space-y-1.5">
              <span className="text-xs font-bold text-slate-500 block">
                مجموع مشاهدات بیانیه‌ها
              </span>
              <div className="text-2xl font-black font-mono text-slate-900">
                {analyticsData.totalViews.toLocaleString("fa-IR")}
              </div>
              <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" />
                رصد مطالعه پرسنل
              </span>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs space-y-1.5">
              <span className="text-xs font-bold text-slate-500 block">
                میزان مشارکت در پسند و بازخورد
              </span>
              <div className="text-2xl font-black font-mono text-sky-700">
                {analyticsData.engagementRate.toLocaleString("fa-IR")}٪
              </div>
              <span className="text-[11px] text-slate-500">
                {(analyticsData.totalLikes + analyticsData.totalComments).toLocaleString("fa-IR")} واکنش ثبت‌شده
              </span>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs space-y-1.5">
              <span className="text-xs font-bold text-slate-500 block">
                پرمخاطب‌ترین مؤلفه فرهنگی
              </span>
              <div className="text-base font-black text-emerald-700 leading-tight pt-1">
                {analyticsData.topPillar?.fullTitle}
              </div>
              <span className="text-[11px] text-slate-500">
                بیشترین مطالعه و بازخورد مثبت
              </span>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-2xs space-y-1.5">
              <span className="text-xs font-bold text-slate-500 block">
                بیانیه‌های منتشرشده در چرخه
              </span>
              <div className="text-2xl font-black font-mono text-indigo-700">
                {statements.length.toLocaleString("fa-IR")} هفته
              </div>
              <span className="text-[11px] text-slate-500">
                پوشش کامل هر ۶ مؤلفه مطلوب
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pillar Attention Chart */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
              <div>
                <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-sky-600" />
                  کدام مؤلفه‌های فرهنگی بیشتر مورد توجه قرار گرفته‌اند؟
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  مقایسه تعداد مطالعه و پسندیدن بر تفکیک ۶ مؤلفه فرهنگ مطلوب
                </p>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analyticsData.pillarStats} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#334155" }} />
                    <YAxis tick={{ fontSize: 11, fill: "#64748b" }} />
                    <Tooltip
                      contentStyle={{ borderRadius: "12px", fontSize: "12px", direction: "rtl" }}
                    />
                    <Bar dataKey="views" name="مشاهده" radius={[6, 6, 0, 0]}>
                      {analyticsData.pillarStats.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Top Positive Feedback Table */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-2xs space-y-4">
              <div>
                <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-500" />
                  رتبه‌بندی بیانیه‌ها بر اساس بیشترین بازخورد مثبت و مشاهده
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  گزارش اثربخشی محتواهای منتشرشده جهت بهبود دوره‌های چرخه بعدی
                </p>
              </div>

              <div className="space-y-2.5">
                {analyticsData.rankedStatements.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-[10px] font-black flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="text-xs font-black text-slate-900 truncate">
                          {item.attractiveTitle}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-500 block pr-7">
                        مؤلفه: {item.pillarTitle}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 text-xs font-mono">
                      <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-lg font-black">
                        {item.positiveFeedbackRate}٪ مثبت
                      </span>
                      <span className="text-rose-600 font-bold flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5" />
                        {item.likesCount}
                      </span>
                    </div>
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
