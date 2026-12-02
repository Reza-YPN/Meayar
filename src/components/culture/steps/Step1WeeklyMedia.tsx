import React, { useState, useMemo } from "react";
import {
  Newspaper,
  ThumbsUp,
  Eye,
  MessageSquare,
  Bell,
  CheckCircle2,
  XCircle,
  Send,
  RefreshCw,
  Plus,
  BarChart3,
  Archive,
  Filter,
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
  DESIRED_CULTURE_COMPONENTS,
  WeeklyCultureStatement,
  CULTURAL_UNITS_LIST,
} from "../../../data/cultureStepsData";
import { cn } from "../../../lib/utils";

interface Step1WeeklyMediaProps {
  statements: WeeklyCultureStatement[];
  likedIds: string[];
  readIds: string[];
  onToggleLike: (id: string) => void;
  onMarkRead: (id: string) => void;
  onAddFeedback: (statementId: string, unit: string, role: string, text: string) => void;
  onAdvanceWeeklyCycle: () => void;
  onPublishCustomStatement: (payload: {
    componentId: string;
    title: string;
    culturalConcept: string;
    whyImportant: string;
    desiredBehavior: string;
    undesiredBehavior: string;
    messageOfWeek: string;
    sendNotification: boolean;
  }) => void;
}

export function Step1WeeklyMedia({
  statements,
  likedIds,
  readIds,
  onToggleLike,
  onMarkRead,
  onAddFeedback,
  onAdvanceWeeklyCycle,
  onPublishCustomStatement,
}: Step1WeeklyMediaProps) {
  const [viewMode, setViewMode] = useState<"editorial" | "analytics">("editorial");
  const [selectedId, setSelectedId] = useState<string>(statements[0]?.id || "");
  const [componentFilter, setComponentFilter] = useState<string>("all");
  const [notifyEnabled, setNotifyEnabled] = useState<boolean>(true);

  // Feedback form
  const [fbUnit, setFbUnit] = useState<string>(CULTURAL_UNITS_LIST[0]);
  const [fbRole, setFbRole] = useState<string>("افسر گشت و عملیات");
  const [fbText, setFbText] = useState<string>("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // New statement composer
  const [isComposing, setIsComposing] = useState<boolean>(false);
  const [draftCompId, setDraftCompId] = useState<string>("comp1");
  const [draftTitle, setDraftTitle] = useState<string>("");
  const [draftConcept, setDraftConcept] = useState<string>("");
  const [draftWhy, setDraftWhy] = useState<string>("");
  const [draftDesired, setDraftDesired] = useState<string>("");
  const [draftUndesired, setDraftUndesired] = useState<string>("");
  const [draftMessage, setDraftMessage] = useState<string>("");

  const activeStatement = useMemo(() => {
    return statements.find((s) => s.id === selectedId) || statements[0];
  }, [statements, selectedId]);

  const activeComponent = useMemo(() => {
    return (
      DESIRED_CULTURE_COMPONENTS.find((c) => c.id === activeStatement?.componentId) ||
      DESIRED_CULTURE_COMPONENTS[0]
    );
  }, [activeStatement]);

  const filteredArchive = useMemo(() => {
    if (componentFilter === "all") return statements;
    return statements.filter((s) => s.componentId === componentFilter);
  }, [statements, componentFilter]);

  const analyticsSummary = useMemo(() => {
    const totalViews = statements.reduce((sum, s) => sum + s.viewsCount, 0);
    const totalLikes = statements.reduce((sum, s) => sum + s.likesCount, 0);
    const totalFeedbacks = statements.reduce((sum, s) => sum + s.feedbacks.length, 0);
    const participationRate = totalViews > 0 ? Math.round(((totalLikes + totalFeedbacks) / totalViews) * 100) : 0;

    const byComponent = DESIRED_CULTURE_COMPONENTS.map((comp) => {
      const compStatements = statements.filter((s) => s.componentId === comp.id);
      const views = compStatements.reduce((a, s) => a + s.viewsCount, 0);
      const likes = compStatements.reduce((a, s) => a + s.likesCount, 0);
      return {
        name: comp.shortTitle,
        بازدید: views,
        بازخورد_مثبت: likes,
      };
    });

    const topPositive = [...statements].sort((a, b) => b.likesCount - a.likesCount).slice(0, 4);

    return { totalViews, totalLikes, totalFeedbacks, participationRate, byComponent, topPositive };
  }, [statements]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fbText.trim() || !activeStatement) return;
    onAddFeedback(activeStatement.id, fbUnit, fbRole, fbText.trim());
    setFbText("");
    showToast("بازخورد شما ثبت و در آمار مشارکت مدیران لحاظ گردید.");
  };

  const handlePublishDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim() || !draftConcept.trim()) return;
    onPublishCustomStatement({
      componentId: draftCompId,
      title: draftTitle.trim(),
      culturalConcept: draftConcept.trim(),
      whyImportant: draftWhy.trim() || "هم‌افزایی و ارتقای اعتماد در محیط مأموریتی یگان.",
      desiredBehavior: draftDesired.trim() || "برخورد محترمانه، شفاف و مبتنی بر ضوابط قانونی.",
      undesiredBehavior: draftUndesired.trim() || "قضاوت عجولانه یا برخورد غیرضابطه‌ای.",
      messageOfWeek: draftMessage.trim() || "امروز رفتار خود را با این مؤلفه بسنجیم.",
      sendNotification: notifyEnabled,
    });
    setIsComposing(false);
    setDraftTitle("");
    setDraftConcept("");
    setDraftWhy("");
    setDraftDesired("");
    setDraftUndesired("");
    setDraftMessage("");
    showToast("بیانیه جدید فرهنگی منتشر و در چرخه هفتگی قرار گرفت.");
  };

  if (!activeStatement) return null;

  const isLiked = likedIds.includes(activeStatement.id);
  const isRead = readIds.includes(activeStatement.id);

  return (
    <div className="space-y-5" dir="rtl">
      {/* Compact Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100/90 rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode("editorial")}
            className={cn(
              "px-3.5 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer",
              viewMode === "editorial"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            بیانیه هفته و آرشیو
          </button>
          <button
            type="button"
            onClick={() => setViewMode("analytics")}
            className={cn(
              "px-3.5 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5",
              viewMode === "analytics"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            خروجی مدیریتی
          </button>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => {
              setNotifyEnabled(!notifyEnabled);
              showToast(
                !notifyEnabled
                  ? "ارسال اعلان خودکار هنگام انتشار بیانیه جدید فعال شد."
                  : "ارسال اعلان خودکار غیرفعال شد."
              );
            }}
            className={cn(
              "px-3 py-2 text-xs font-semibold rounded-xl border transition flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer",
              notifyEnabled
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-slate-50 border-slate-200 text-slate-600"
            )}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>{notifyEnabled ? "اعلان: فعال" : "اعلان: خاموش"}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onAdvanceWeeklyCycle();
              showToast("بیانیه هفته جدید در چرخه ۶ مؤلفه به‌صورت خودکار منتشر شد.");
            }}
            className="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
            <span>هفته بعد</span>
          </button>

          <button
            type="button"
            onClick={() => setIsComposing(!isComposing)}
            className="px-3.5 py-2 text-xs font-bold rounded-xl bg-slate-900 hover:bg-slate-800 text-white transition flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>انتشار بیانیه جدید</span>
          </button>
        </div>
      </div>

      {toastMsg && (
        <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Optional Compose Drawer */}
      {isComposing && (
        <form
          onSubmit={handlePublishDraft}
          className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h4 className="text-sm font-black text-slate-900">
              تدوین و انتشار بیانیه فرهنگی جدید (ساختار ۵ بخشی)
            </h4>
            <button
              type="button"
              onClick={() => setIsComposing(false)}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              بستن
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">مؤلفه فرهنگی مرتبط</label>
              <select
                value={draftCompId}
                onChange={(e) => setDraftCompId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {DESIRED_CULTURE_COMPONENTS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.order}. {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">۱. عنوان جذاب و به‌یادماندنی</label>
              <input
                type="text"
                required
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                placeholder="مثال: شفافیت، کوتاه‌ترین مسیر برای اعتماد مردم است"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">۲. مفهوم فرهنگی</label>
              <textarea
                required
                rows={2}
                value={draftConcept}
                onChange={(e) => setDraftConcept(e.target.value)}
                placeholder="توضیح ساده و غیرخشک درباره مفهوم مؤلفه..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">۳. چرا مهم است؟</label>
              <textarea
                rows={2}
                value={draftWhy}
                onChange={(e) => setDraftWhy(e.target.value)}
                placeholder="اهمیت این رفتار در مأموریت و زندگی سازمانی..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">۴-الف. در عمل یعنی چه؟ (رفتار مطلوب)</label>
              <input
                type="text"
                value={draftDesired}
                onChange={(e) => setDraftDesired(e.target.value)}
                placeholder="مثال واقعی از رفتار مطلوب در یگان..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">۴-ب. رفتار نامطلوب قابل پرهیز</label>
              <input
                type="text"
                value={draftUndesired}
                onChange={(e) => setDraftUndesired(e.target.value)}
                placeholder="مثال واقعی از رفتار نامطلوب..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 block">۵. پیام هفته (دعوت به رفتار مشخص)</label>
            <input
              type="text"
              value={draftMessage}
              onChange={(e) => setDraftMessage(e.target.value)}
              placeholder="مثال: در این هفته هنگام هر مواجهه، زمان پاسخگویی را شفاف اعلام کنیم."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsComposing(false)}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
            >
              انصراف
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl cursor-pointer"
            >
              انتشار بیانیه در رسانه هفتگی
            </button>
          </div>
        </form>
      )}

      {viewMode === "editorial" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Column: Active 5-Part Statement */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
              {/* Quiet Typography Metadata Header (No Pills) */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 text-xs text-slate-500">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-emerald-700">بیانیه فرهنگی هفته {activeStatement.weekNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span>چرخه {activeStatement.cycleNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-slate-800">مؤلفه: {activeComponent.title}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeStatement.publishDate}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500 tabular-nums">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    {activeStatement.viewsCount} مشاهده
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeStatement.readCompletedCount} مطالعه کامل</span>
                </div>
              </div>

              {/* 1. Catchy Title */}
              <div className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug text-balance">
                  «{activeStatement.title}»
                </h2>
                {/* 2. Cultural Concept */}
                <p className="text-sm text-slate-700 leading-7">
                  {activeStatement.culturalConcept}
                </p>
              </div>

              {/* 3. Why Is It Important */}
              <div className="bg-slate-50 rounded-xl p-5 border border-slate-200/70 space-y-1.5">
                <h4 className="text-xs font-black text-slate-900">چرا این رفتار در مأموریت ما مهم است؟</h4>
                <p className="text-xs text-slate-600 leading-6">
                  {activeStatement.whyImportant}
                </p>
              </div>

              {/* 4. What Does It Mean In Practice? (2 Clean Columns) */}
              <div className="space-y-3">
                <h4 className="text-sm font-black text-slate-900">در عمل یعنی چه؟ (مصادیق واقعی)</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-black text-emerald-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>رفتار مطلوب و حرفه‌ای</span>
                    </div>
                    <ul className="space-y-2 text-xs text-slate-700 leading-6">
                      {activeStatement.desiredBehaviors.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-emerald-600 font-bold mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-rose-200/80 bg-rose-50/30 p-4 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-black text-rose-900">
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>رفتار نامطلوب (نیازمند اصلاح)</span>
                    </div>
                    <ul className="space-y-2 text-xs text-slate-700 leading-6">
                      {activeStatement.undesiredBehaviors.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-rose-500 font-bold mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* 5. Message of the Week */}
              <div className="bg-slate-900 text-white rounded-xl p-5 space-y-1.5">
                <span className="text-[11px] font-bold text-emerald-300 block">
                  پیام این هفته:
                </span>
                <p className="text-sm font-black leading-7">
                  {activeStatement.messageOfWeek}
                </p>
              </div>

              {/* Interactive User Actions */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onMarkRead(activeStatement.id);
                      showToast("مطالعه بیانیه در پرونده مشارکت شما ثبت شد.");
                    }}
                    className={cn(
                      "px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer",
                      isRead
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                        : "bg-emerald-600 hover:bg-emerald-700 text-white"
                    )}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isRead ? "مطالعه ثبت شده" : "ثبت مطالعه کامل"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleLike(activeStatement.id)}
                    className={cn(
                      "px-4 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 cursor-pointer tabular-nums",
                      isLiked
                        ? "bg-indigo-50 border-indigo-200 text-indigo-800"
                        : "bg-white hover:bg-slate-50 border-slate-200 text-slate-700"
                    )}
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span>پسندیدم ({activeStatement.likesCount})</span>
                  </button>
                </div>

                <span className="text-xs text-slate-500 tabular-nums">
                  {activeStatement.feedbacks.length} بازخورد ثبت‌شده
                </span>
              </div>
            </div>

            {/* Feedback Submission & Comments List */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-slate-700" />
                <h4 className="text-sm font-black text-slate-900">
                  بازخوردها و تجربه‌های میدانی همکاران درباره این بیانیه
                </h4>
              </div>

              <form onSubmit={handleFeedbackSubmit} className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select
                    value={fbUnit}
                    onChange={(e) => setFbUnit(e.target.value)}
                    className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none"
                  >
                    {CULTURAL_UNITS_LIST.map((u) => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={fbRole}
                    onChange={(e) => setFbRole(e.target.value)}
                    placeholder="سمت / نقش سازمانی (مثال: افسر گشت)"
                    className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={fbText}
                    onChange={(e) => setFbText(e.target.value)}
                    placeholder="نظر، تجربه واقعی در کلانتری یا پیشنهاد خود را بنویسید..."
                    className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <button
                    type="submit"
                    disabled={!fbText.trim()}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>ثبت بازخورد</span>
                  </button>
                </div>
              </form>

              {activeStatement.feedbacks.length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {activeStatement.feedbacks.map((fb) => (
                    <div key={fb.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-bold text-slate-800">
                          {fb.authorRole} · {fb.unit}
                        </span>
                        <span className="tabular-nums">{fb.date}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-6">{fb.text}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 text-center py-4">
                  هنوز بازخوردی برای این بیانیه ثبت نشده است؛ نخستین نظر را ثبت کنید.
                </p>
              )}
            </div>
          </div>

          {/* Side Column: 6-Component Cycle & Weekly Archive */}
          <div className="lg:col-span-4 space-y-5">
            {/* Cycle Rotation Status */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-slate-900">
                  فیلتر بر اساس ۶ مؤلفه چرخه انتشار
                </h4>
                <Filter className="w-3.5 h-3.5 text-slate-400" />
              </div>

              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => setComponentFilter("all")}
                  className={cn(
                    "w-full text-right px-3 py-2 rounded-xl text-xs font-bold transition flex items-center justify-between cursor-pointer",
                    componentFilter === "all"
                      ? "bg-slate-900 text-white"
                      : "bg-slate-50 hover:bg-slate-100 text-slate-700"
                  )}
                >
                  <span>همه مؤلفه‌های فرهنگی</span>
                  <span className="tabular-nums">{statements.length}</span>
                </button>
                {DESIRED_CULTURE_COMPONENTS.map((comp) => {
                  const count = statements.filter((s) => s.componentId === comp.id).length;
                  const isSel = componentFilter === comp.id;
                  return (
                    <button
                      key={comp.id}
                      type="button"
                      onClick={() => setComponentFilter(comp.id)}
                      className={cn(
                        "w-full text-right px-3 py-2 rounded-xl text-xs font-bold transition flex items-center justify-between cursor-pointer",
                        isSel
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-50 hover:bg-slate-100 text-slate-700"
                      )}
                    >
                      <span className="truncate">
                        {comp.order}. {comp.shortTitle}
                      </span>
                      <span className="tabular-nums shrink-0">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Archive List */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                  <Archive className="w-4 h-4 text-slate-500" />
                  <span>آرشیو بیانیه‌های هفته‌های گذشته</span>
                </h4>
                <span className="text-[11px] text-slate-400 tabular-nums">
                  {filteredArchive.length} مورد
                </span>
              </div>

              <div className="space-y-2 max-h-[520px] overflow-y-auto pl-1">
                {filteredArchive.map((item) => {
                  const comp = DESIRED_CULTURE_COMPONENTS.find((c) => c.id === item.componentId);
                  const isCurrent = item.id === activeStatement.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={cn(
                        "w-full text-right p-3.5 rounded-xl border transition cursor-pointer space-y-1.5",
                        isCurrent
                          ? "bg-emerald-50/70 border-emerald-300"
                          : "bg-white hover:bg-slate-50 border-slate-200/80"
                      )}
                    >
                      <div className="flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
                        <span className={cn("font-bold", isCurrent ? "text-emerald-800" : "text-slate-700")}>
                          هفته {item.weekNumber} · {comp?.shortTitle}
                        </span>
                        <span>{item.publishDate}</span>
                      </div>
                      <p className="text-xs font-bold text-slate-900 line-clamp-2 leading-5">
                        {item.title}
                      </p>
                      <div className="flex items-center gap-3 text-[11px] text-slate-400 tabular-nums">
                        <span>{item.viewsCount} مشاهده</span>
                        <span>·</span>
                        <span>{item.likesCount} پسند</span>
                        <span>·</span>
                        <span>{item.feedbacks.length} نظر</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Managerial Analytics Output (Page 3 of PDF) */
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
              <span className="text-xs text-slate-500 font-bold">مجموع مشاهدات بیانیه‌ها</span>
              <div className="text-2xl font-black text-slate-900 tabular-nums">
                {analyticsSummary.totalViews.toLocaleString("fa-IR")}
              </div>
              <span className="text-[11px] text-slate-400 block">
                در {statements.length} هفته منتشرشده
              </span>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
              <span className="text-xs text-slate-500 font-bold">نرخ مشارکت در بازخورد</span>
              <div className="text-2xl font-black text-emerald-700 tabular-nums">
                {analyticsSummary.participationRate}٪
              </div>
              <span className="text-[11px] text-slate-400 block">
                نسبت لایک و نظر به کل مشاهدات
              </span>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
              <span className="text-xs text-slate-500 font-bold">بازخوردهای مثبت (پسند)</span>
              <div className="text-2xl font-black text-indigo-700 tabular-nums">
                {analyticsSummary.totalLikes.toLocaleString("fa-IR")}
              </div>
              <span className="text-[11px] text-slate-400 block">
                مجموع تعامل مثبت کارکنان
              </span>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
              <span className="text-xs text-slate-500 font-bold">نظرات کیفی ثبت‌شده</span>
              <div className="text-2xl font-black text-slate-900 tabular-nums">
                {analyticsSummary.totalFeedbacks}
              </div>
              <span className="text-[11px] text-slate-400 block">
                بازخوردهای میدانی یگان‌ها
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <div>
                <h4 className="text-sm font-black text-slate-900">
                  میزان توجه و بازخورد مثبت به تفکیک ۶ مؤلفه فرهنگی
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  مقایسه تعداد مشاهده و بازخورد مثبت پرسنل در هر مؤلفه
                </p>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analyticsSummary.byComponent} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#334155" }} />
                    <YAxis tick={{ fontSize: 11, fill: "#64748b" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        border: "none",
                        borderRadius: "12px",
                        color: "#fff",
                        fontSize: "12px",
                        direction: "rtl",
                      }}
                    />
                    <Bar dataKey="بازدید" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="بازخورد_مثبت" fill="#059669" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <div>
                <h4 className="text-sm font-black text-slate-900">
                  محتواهای دارای بیشترین بازخورد مثبت
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  رتبه‌بندی بیانیه‌ها بر اساس میزان پذیرش و مطالعه پرسنل
                </p>
              </div>
              <div className="divide-y divide-slate-100">
                {analyticsSummary.topPositive.map((item, idx) => {
                  const comp = DESIRED_CULTURE_COMPONENTS.find((c) => c.id === item.componentId);
                  return (
                    <div key={item.id} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="text-[11px] text-slate-500">
                          رتبه {idx + 1} · {comp?.shortTitle} · هفته {item.weekNumber}
                        </div>
                        <p className="text-xs font-bold text-slate-900 leading-5">
                          {item.title}
                        </p>
                      </div>
                      <div className="text-left shrink-0 tabular-nums">
                        <div className="text-sm font-black text-emerald-700">{item.likesCount}</div>
                        <div className="text-[10px] text-slate-400">پسند مثبت</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
