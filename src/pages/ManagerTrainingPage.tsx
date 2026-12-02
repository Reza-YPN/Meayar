import { useState, useMemo } from "react";
import { BarChart3, CheckCircle, Clock, BookOpen, Search, Plus, ChevronDown, ChevronUp } from "lucide-react";
import { SuggestTrainingModal } from "../components/SuggestTrainingModal";

export function ManagerTrainingPage() {
  const [isSuggestModalOpen, setIsSuggestModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<number | null>(1);
  const [followedIds, setFollowedIds] = useState<number[]>([]);

  const trainingList = [
    { id: 1, name: "بهار رستمی", role: "کارشناس رتبه یک", course: "مهارت گوش دادن فعال", startDate: "۱۴۰۵/۰۷/۰۶", endDate: "۱۴۰۵/۰۷/۰۶", priority: "بسیار زیاد", progress: 100, status: "آزمون پایان یافته" },
    { id: 2, name: "سید علی رحمتی عنبرآبادی", role: "مامور گشت", course: "هوش هیجانی چیست؟", startDate: "۱۴۰۵/۰۷/۰۴", endDate: "-", priority: "متوسط", progress: 0, status: "آزمون رد شده" },
    { id: 3, name: "علیرضا محمدی", role: "رئیس کلانتری", course: "اصول مذاکره", startDate: "۱۴۰۵/۰۷/۰۵", endDate: "-", priority: "کم", progress: 60, status: "در حال آموزش" },
    { id: 4, name: "محمد آشوری", role: "کارمند رتبه سه", course: "مذاکره به وقت بحران", startDate: "۱۴۰۵/۰۶/۰۶", endDate: "-", priority: "بسیار زیاد", progress: 0, status: "آغاز نشده" },
    { id: 5, name: "مریم حیدرزاده گیلانی", role: "مامور گشت", course: "رجوع به لوح گشت", startDate: "۱۴۰۵/۰۶/۰۴", endDate: "-", priority: "زیاد", progress: 90, status: "در انتظار آزمون" },
    { id: 6, name: "سید مجتبی علیزاده", role: "کارمند رتبه دو", course: "مهارت توجه به جزئیات", startDate: "۱۴۰۵/۰۵/۲۰", endDate: "-", priority: "کم", progress: 90, status: "در انتظار آزمون" },
    { id: 7, name: "رضا میرآبادانی", role: "کارشناس رتبه یک", course: "مدیریت زمان", startDate: "۱۴۰۵/۰۵/۱۲", endDate: "۱۴۰۵/۰۵/۱۲", priority: "بسیار زیاد", progress: 100, status: "آزمون پایان یافته" },
    { id: 8, name: "شاهین اکبری", role: "مامور گشت", course: "مذاکره به وقت بحران", startDate: "۱۴۰۵/۰۵/۰۶", endDate: "۱۴۰۵/۰۵/۰۶", priority: "متوسط", progress: 100, status: "آزمون پایان یافته" },
    { id: 9, name: "سجاد فرج پور", role: "مامور گشت", course: "رجوع به لوح گشت", startDate: "۱۴۰۵/۰۵/۰۱", endDate: "-", priority: "زیاد", progress: 80, status: "آزمون رد شده" },
    { id: 10, name: "آزاده اکبری", role: "کارشناس رتبه یک", course: "مهارت توجه به جزئیات", startDate: "۱۴۰۵/۰۴/۲۸", endDate: "-", priority: "کم", progress: 0, status: "آغاز نشده" },
  ];

  const filteredList = useMemo(() => {
    const q = searchQuery.trim();
    return trainingList.filter((item) => {
      const matchesStatus = statusFilter === "all" || item.status === statusFilter;
      const matchesSearch =
        !q ||
        item.name.includes(q) ||
        item.course.includes(q) ||
        item.role.includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [searchQuery, statusFilter]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "آزمون پایان یافته":
        return "bg-emerald-50 text-emerald-700 border-emerald-200/70";
      case "آزمون رد شده":
        return "bg-rose-50 text-rose-700 border-rose-200/70";
      case "در حال آموزش":
        return "bg-slate-100 text-slate-700 border-slate-200";
      case "در انتظار آزمون":
        return "bg-amber-50 text-amber-700 border-amber-200/70";
      case "آغاز نشده":
        return "bg-slate-50 text-slate-500 border-slate-200";
      default:
        return "bg-slate-100 text-slate-600 border-slate-200";
    }
  };

  const toggleFollowUp = (id: number) => {
    setFollowedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      {/* Calm Header */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">مدیریت آموزش و توسعه مهارت‌های نیروها</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            پایش پیشرفت دوره‌های کارکنان · پیشنهاد برنامه‌های آموزشی هدفمند بر اساس شکاف مهارتی
          </p>
        </div>
        <button
          onClick={() => setIsSuggestModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          پیشنهاد و تعریف آموزش
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200/90 rounded-2xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 font-medium">متوسط پیشرفت دوره‌ها</div>
            <div className="text-2xl font-bold text-emerald-600 font-mono tabular-nums mt-1">٪۶۰</div>
          </div>
          <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
            <BarChart3 className="w-5 h-5" />
          </div>
        </div>
        <div className="bg-white border border-slate-200/90 rounded-2xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 font-medium">دوره‌های تکمیل شده</div>
            <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums mt-1">۲۱۰</div>
          </div>
          <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">
            <CheckCircle className="w-5 h-5" />
          </div>
        </div>
        <div className="bg-white border border-slate-200/90 rounded-2xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 font-medium">دوره‌های آغاز نشده</div>
            <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums mt-1">۱۰۰</div>
          </div>
          <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">
            <BookOpen className="w-5 h-5" />
          </div>
        </div>
        <div className="bg-white border border-slate-200/90 rounded-2xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 font-medium">دوره‌های در حال انجام</div>
            <div className="text-2xl font-bold text-amber-600 font-mono tabular-nums mt-1">۵۰</div>
          </div>
          <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
            <Clock className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Collapsible Personnel Training Progress List */}
      <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100/90 rounded-xl overflow-x-auto">
            {[
              { id: "all", label: "همه" },
              { id: "در حال آموزش", label: "در حال آموزش" },
              { id: "در انتظار آزمون", label: "در انتظار آزمون" },
              { id: "آزمون پایان یافته", label: "تکمیل شده" },
              { id: "آزمون رد شده", label: "نیاز به تکرار" },
              { id: "آغاز نشده", label: "آغاز نشده" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs transition whitespace-nowrap cursor-pointer ${
                  statusFilter === tab.id
                    ? "bg-white text-slate-900 font-bold shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="جستجوی کارمند یا عنوان دوره..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-3 pr-9 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50/70 focus:bg-white focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredList.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              موردی با این مشخصات یافت نشد.
            </div>
          ) : (
            filteredList.map((item) => {
              const isExpanded = expandedId === item.id;
              const isFollowed = followedIds.includes(item.id);
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="w-full p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-right hover:bg-slate-50/60 transition cursor-pointer"
                  >
                    <div className="flex items-start sm:items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0">
                        {item.name.slice(0, 2)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-bold text-slate-900">{item.name}</span>
                          <span className="text-xs text-slate-400">·</span>
                          <span className="text-xs text-slate-600 font-medium">{item.course}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {item.role} · اولویت: {item.priority}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3">
                      <span className="text-xs font-bold font-mono tabular-nums text-slate-700">
                        ٪{item.progress}
                      </span>
                      <span className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold ${getStatusBadge(item.status)}`}>
                        {item.status}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 pt-3 border-t border-slate-100 bg-slate-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-5 text-xs text-slate-600">
                        <span>تاریخ شروع: <strong className="font-mono text-slate-800">{item.startDate}</strong></span>
                        <span>تاریخ پایان: <strong className="font-mono text-slate-800">{item.endDate}</strong></span>
                        <div className="flex items-center gap-2 min-w-[140px]">
                          <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-emerald-600 rounded-full"
                              style={{ width: `${item.progress}%` }}
                            />
                          </div>
                          <span className="font-mono tabular-nums text-[11px] text-slate-700">%{item.progress}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleFollowUp(item.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 ${
                          isFollowed
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-emerald-600 hover:bg-emerald-700 text-white"
                        }`}
                      >
                        {isFollowed ? "پیگیری ثبت شد" : "ثبت پیگیری"}
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Overview Chart & Narrative */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6">
        <div className="mb-5">
          <h3 className="font-bold text-slate-900 text-sm">دورنمای پیشرفت دوره‌های آموزشی نیروها</h3>
          <p className="text-xs text-slate-500 mt-1">
            وضعیت آموزشی ۴۸ نفر از کارکنان در فصل گذشته (۲۱۰ دوره تکمیل‌شده معادل ۵۸٪ از کل برنامه‌ها)
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-10 py-4">
          <div className="relative w-52 h-52">
            <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#f1f5f9" strokeWidth="14" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#059669" strokeWidth="14" strokeDasharray="145 251" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#e11d48" strokeWidth="14" strokeDasharray="5 251" strokeDashoffset="-145" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#475569" strokeWidth="14" strokeDasharray="27 251" strokeDashoffset="-150" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#d97706" strokeWidth="14" strokeDasharray="68 251" strokeDashoffset="-177" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#94a3b8" strokeWidth="14" strokeDasharray="6 251" strokeDashoffset="-245" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">۳۶۰</div>
              <div className="text-xs text-slate-500 mt-0.5">کل آموزش‌ها</div>
            </div>
          </div>

          <div className="space-y-3 min-w-[230px]">
            {[
              { label: "آزمون پایان یافته", count: "۲۱۰", pct: "۵۸٪", color: "bg-emerald-600" },
              { label: "آغاز نشده", count: "۱۰۰", pct: "۲۷٪", color: "bg-amber-600" },
              { label: "در حال آموزش", count: "۴۰", pct: "۱۱٪", color: "bg-slate-600" },
              { label: "آزمون رد شده", count: "۵", pct: "۲٪", color: "bg-rose-600" },
              { label: "در انتظار آزمون", count: "۵", pct: "۲٪", color: "bg-slate-400" },
            ].map((row) => (
              <div key={row.label} className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <div className={`w-2.5 h-2.5 rounded-full ${row.color}`} />
                  <span className="font-medium text-slate-700">{row.label}</span>
                </div>
                <div className="flex gap-4 font-mono tabular-nums font-bold">
                  <span className="text-slate-800 w-8 text-left">{row.count}</span>
                  <span className="text-slate-400 w-8 text-left">{row.pct}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SuggestTrainingModal
        isOpen={isSuggestModalOpen}
        onClose={() => setIsSuggestModalOpen(false)}
      />
    </div>
  );
}
