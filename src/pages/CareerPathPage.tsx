import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Target,
  Clock,
  X,
  Sparkles,
  Layers,
  Compass,
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useSearchParams } from "react-router-dom";
import { CareerRoleDetailModal } from "../components/CareerRoleDetailModal";
import { CareerPrerequisitesPanel } from "../components/CareerPrerequisitesPanel";
import { CareerSmartRecommendations } from "../components/CareerSmartRecommendations";
import { RankPromotionTimeline } from "../components/RankPromotionTimeline";
import { InteractiveCareerRoadmap } from "../components/InteractiveCareerRoadmap";
import { SuccessionReadinessPanel } from "../components/SuccessionReadinessPanel";

interface CareerRole {
  name: string;
  isCurrent?: boolean;
  isPassed?: boolean;
  badge?: string;
}

interface CareerLevel {
  id: number;
  title: string;
  statusText: string;
  statusType: "passed" | "current" | "future";
  requirements?: {
    points: number;
    experienceYears: number;
  };
  roles: CareerRole[];
}

const CAREER_LEVELS: CareerLevel[] = [
  {
    id: 1,
    title: "سطح ۱: مقدماتی",
    statusText: "گذرانده شده",
    statusType: "passed",
    roles: [{ name: "کمک‌متصدی عملیات و گشت پیاده", isPassed: true }]
  },
  {
    id: 2,
    title: "سطح ۲: متصدی (فعلی)",
    statusText: "شغل مصوب فعلی شما",
    statusType: "current",
    requirements: { points: 80, experienceYears: 1 },
    roles: [
      { name: "مامور ارشد گشت موتوری فوریت‌های ۱۱۰", isCurrent: true },
      { name: "متصدی گشت انتظامی و بدرقه متهم" },
      { name: "متصدی بررسی صحنه و گزارش اولیه" }
    ]
  },
  {
    id: 3,
    title: "سطح ۳: کاردان (هدف اول)",
    statusText: "در حال ارزیابی شایستگی",
    statusType: "future",
    requirements: { points: 90, experienceYears: 3 },
    roles: [
      { name: "سرتیم گشت موتوری واکنش سریع ۱۱۰" },
      { name: "سرتیم گشت خودرویی حوزه استحفاظی" },
      { name: "کاردان عملیات و جمع‌آوری اطلاعات" }
    ]
  },
  {
    id: 4,
    title: "سطح ۴: کارشناسی",
    statusText: "سطح تخصصی آتی",
    statusType: "future",
    requirements: { points: 94, experienceYears: 5 },
    roles: [
      { name: "افسر شیفت عملیات کلانتری" },
      { name: "کارشناس مبارزه با جرایم خاص" },
      { name: "کارشناس مدیریت صحنه و پیشگیری", badge: "برنامه جانشین‌پروری" }
    ]
  },
  {
    id: 5,
    title: "سطح ۵: ارشد و فرماندهی",
    statusText: "برنامه ارشد جانشین‌پروری",
    statusType: "future",
    requirements: { points: 98, experienceYears: 9 },
    roles: [
      { name: "رئیس ایستگاه و پایگاه انتظامی" },
      { name: "فرمانده یگان واکنش سریع گشت" },
      { name: "معاون عملیات و پیشگیری کلانتری", badge: "برنامه جانشین‌پروری" }
    ]
  },
  {
    id: 6,
    title: "سطح ۶: مدیریتی عالی",
    statusText: "سطح فرماندهی کلانتری",
    statusType: "future",
    requirements: { points: 104, experienceYears: 14 },
    roles: [
      { name: "رئیس کلانتری (فرمانده حوزه)" },
      { name: "معاون هماهنگ‌کننده سرکلانتری" }
    ]
  }
];

export type CareerSubTab = "roadmap" | "prerequisites" | "timeline" | "succession" | "ai-insights";

const SUB_TABS: { id: CareerSubTab; title: string; shortTitle: string; icon: React.ElementType; stepNumber: number }[] = [
  { id: "roadmap", title: "نقشه کارراهه و مسیر شغلی", shortTitle: "نقشه کارراهه", icon: Target, stepNumber: 1 },
  { id: "prerequisites", title: "پیش‌نیازها و گواهی‌های ارتقا", shortTitle: "پیش‌نیازها", icon: Layers, stepNumber: 2 },
  { id: "timeline", title: "گاه‌شمار درجات نظامی", shortTitle: "درجات نظامی", icon: Clock, stepNumber: 3 },
  { id: "succession", title: "طرح جانشین‌پروری", shortTitle: "جانشین‌پروری", icon: Compass, stepNumber: 4 },
  { id: "ai-insights", title: "توصیه‌های شتاب‌دهی", shortTitle: "توصیه‌های هوشمند", icon: Sparkles, stepNumber: 5 },
];

export function CareerPathPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get("tab") as CareerSubTab | null;

  const resolveTab = (t: string | null): CareerSubTab => {
    if (t === "prerequisites" || t === "timeline" || t === "succession" || t === "ai-insights") {
      return t;
    }
    return "roadmap";
  };

  const [activeTab, setActiveTab] = useState<CareerSubTab>(() => resolveTab(rawTab));

  useEffect(() => {
    const t = searchParams.get("tab");
    if (t) {
      setActiveTab(resolveTab(t));
    }
  }, [searchParams]);

  const handleTabChange = (newTab: CareerSubTab) => {
    setActiveTab(newTab);
    setSearchParams({ tab: newTab });
  };

  const [searchTerm, setSearchTerm] = useState("");
  const [targetRoles, setTargetRoles] = useState<string[]>([
    "سرتیم گشت موتوری واکنش سریع ۱۱۰",
    "افسر شیفت عملیات کلانتری",
    "معاون عملیات و پیشگیری کلانتری",
    "رئیس کلانتری (فرمانده حوزه)"
  ]);
  const [selectedRoleName, setSelectedRoleName] = useState<string>("سرتیم گشت موتوری واکنش سریع ۱۱۰");
  const [modalRoleInfo, setModalRoleInfo] = useState<{ roleName: string; levelTitle: string } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleToggleTarget = (roleName: string) => {
    let foundLevel: CareerLevel | undefined;
    for (const lvl of CAREER_LEVELS) {
      if (lvl.roles.some(r => r.name === roleName)) {
        foundLevel = lvl;
        break;
      }
    }

    if (foundLevel && (foundLevel.statusType === "passed" || foundLevel.statusType === "current")) {
      showToast("سمت‌های فعلی و گذشته قابل تغییر به عنوان هدف شغلی نیستند.");
      return;
    }

    if (targetRoles.includes(roleName)) {
      setTargetRoles(targetRoles.filter(r => r !== roleName));
      showToast(`سمت «${roleName}» از اهداف شغلی خارج شد.`);
    } else {
      if (foundLevel) {
        const otherRolesInLevel = foundLevel.roles.map(r => r.name);
        const cleanedTargets = targetRoles.filter(r => !otherRolesInLevel.includes(r));
        setTargetRoles([...cleanedTargets, roleName]);
      } else {
        setTargetRoles([...targetRoles, roleName]);
      }
      showToast(`سمت «${roleName}» به عنوان هدف ترجیحی ثبت شد.`);
    }
  };

  const handleRoleCardClick = (role: CareerRole, level: CareerLevel) => {
    setSelectedRoleName(role.name);
    setModalRoleInfo({ roleName: role.name, levelTitle: level.title });
  };

  const handleSelectJobFromTimeline = (jobTitle: string) => {
    let matchedLevelTitle = "مشاغل سازمانی کلانتری ۱۰۳";
    for (const lvl of CAREER_LEVELS) {
      if (lvl.roles.some(r => r.name.includes(jobTitle) || jobTitle.includes(r.name))) {
        matchedLevelTitle = lvl.title;
        break;
      }
    }
    setModalRoleInfo({ roleName: jobTitle, levelTitle: matchedLevelTitle });
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      {/* Calm Header & Stepper Navigation */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-slate-500 flex-wrap">
              <span className="font-semibold text-emerald-700">شغل فعلی: مامور ارشد گشت موتوری ۱۱۰</span>
              <span aria-hidden="true">·</span>
              <span>ستوان‌دوم محمدرضا یزدان‌پناه</span>
              <span aria-hidden="true">·</span>
              <span>هدف بعدی: سرتیم گشت موتوری</span>
            </div>
            <h1 className="text-base sm:text-lg font-bold text-slate-900">
              مسیر پیشرفت شغلی، پیش‌نیازهای تصدی و جانشین‌پروری
            </h1>
          </div>
        </div>

        {/* Clean 5-Step Segmented Tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-100/90 rounded-xl overflow-x-auto">
          {SUB_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs transition cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? "bg-white text-slate-900 font-bold shadow-xs"
                    : "text-slate-600 hover:text-slate-900 font-medium"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-emerald-600" : "text-slate-400"}`} />
                <span>{tab.stepNumber}. {tab.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-xs font-medium flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{toastMessage}</span>
            </div>
            <button onClick={() => setToastMessage(null)} className="text-emerald-600 hover:text-emerald-800 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SUB-TAB 1: ROADMAP */}
      {activeTab === "roadmap" && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs text-slate-600">
              روی هر سمت کلیک نمایید تا شناسنامه و پیش‌نیازهای رسمی آن نمایش داده شود.
            </span>

            <div className="relative w-full sm:w-72">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-2.5" />
              <input
                type="text"
                placeholder="جستجوی عنوان شغل..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-3 pr-8 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600"
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm("")} className="absolute left-2.5 top-2 text-slate-400 hover:text-slate-600 cursor-pointer">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <InteractiveCareerRoadmap
            levels={CAREER_LEVELS}
            selectedRoleName={selectedRoleName}
            onSelectRole={(role, level) => handleRoleCardClick(role, level)}
            targetRoles={targetRoles}
            onToggleTarget={(roleName) => handleToggleTarget(roleName)}
            onOpenDetailModal={(roleName, levelTitle) => setModalRoleInfo({ roleName, levelTitle })}
            searchTerm={searchTerm}
          />

          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 flex items-center justify-between gap-3">
            <span className="text-xs text-slate-600">گام بعدی: بررسی پیش‌نیازها و گواهی‌های سمت هدف</span>
            <button
              type="button"
              onClick={() => handleTabChange("prerequisites")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition cursor-pointer"
            >
              <span>پیش‌نیازها و گواهی‌ها</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: PREREQUISITES */}
      {activeTab === "prerequisites" && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 flex items-center justify-between flex-wrap gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                پیش‌نیازهای احراز سمت «{selectedRoleName}»
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                گواهی‌های تیراندازی و انضباطی، دوره‌های تخصصی و نمره حدنصاب عملکرد
              </p>
            </div>

            <select
              value={selectedRoleName}
              onChange={(e) => setSelectedRoleName(e.target.value)}
              className="text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-emerald-600 cursor-pointer"
            >
              {CAREER_LEVELS.flatMap(l => l.roles).map(r => (
                <option key={r.name} value={r.name}>{r.name}</option>
              ))}
            </select>
          </div>

          <CareerPrerequisitesPanel
            selectedRoleName={selectedRoleName}
            onSelectRole={(role) => setSelectedRoleName(role)}
            targetRoles={targetRoles}
            onToggleTarget={(role) => handleToggleTarget(role)}
            onOpenDetailModal={(role, levelTitle) => setModalRoleInfo({ roleName: role, levelTitle })}
          />

          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => handleTabChange("roadmap")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>بازگشت به نقشه کارراهه</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabChange("timeline")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition cursor-pointer"
            >
              <span>گاه‌شمار درجات نظامی</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: TIMELINE */}
      {activeTab === "timeline" && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 flex items-center justify-between flex-wrap gap-2">
            <div>
              <h3 className="text-sm font-bold text-slate-900">تایملاین سنواتی ترفیع درجات انتظامی (ماده ۷۸ و ۸۲)</h3>
              <p className="text-xs text-slate-500 mt-0.5">با کلیک بر هر شغل سازمانی، شناسنامه و شرح وظایف مصوب آن باز می‌شود.</p>
            </div>
            <span className="text-xs font-semibold text-amber-800">توقف ۴ سال در هر درجه</span>
          </div>

          <RankPromotionTimeline
            variant="light"
            showTitle={true}
            className="border-slate-200/90"
            onSelectJob={handleSelectJobFromTimeline}
          />

          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => handleTabChange("prerequisites")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>بازگشت به پیش‌نیازها</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabChange("succession")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition cursor-pointer"
            >
              <span>طرح جانشین‌پروری یگانی</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: SUCCESSION */}
      {activeTab === "succession" && (
        <div className="space-y-5">
          <SuccessionReadinessPanel />

          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => handleTabChange("timeline")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>بازگشت به درجات نظامی</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabChange("ai-insights")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition cursor-pointer"
            >
              <span>توصیه‌های هوشمند</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* SUB-TAB 5: AI INSIGHTS */}
      {activeTab === "ai-insights" && (
        <div className="space-y-5">
          <CareerSmartRecommendations />

          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => handleTabChange("succession")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>بازگشت به جانشین‌پروری</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabChange("roadmap")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>بازگشت به نقشه کارراهه</span>
            </button>
          </div>
        </div>
      )}

      <AnimatePresence>
        {modalRoleInfo && (
          <CareerRoleDetailModal
            roleName={modalRoleInfo.roleName}
            levelTitle={modalRoleInfo.levelTitle}
            isCurrent={modalRoleInfo.roleName.includes("مامور ارشد گشت موتوری")}
            isPassed={modalRoleInfo.roleName.includes("گشت پیاده")}
            isTarget={targetRoles.includes(modalRoleInfo.roleName)}
            onClose={() => setModalRoleInfo(null)}
            onToggleTarget={(rName) => handleToggleTarget(rName)}
          />
        )}
      </AnimatePresence>

      {/* Clean Policy Notes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200/90 rounded-2xl p-4 space-y-1">
          <h4 className="font-bold text-slate-900 text-xs">قوانین ارتقای طلایی (ارشدیت تشویقی)</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            در صورت کسب کارنامه عالی در سه دوره متوالی، امکان اعمال تا ۶ ماه ارشدیت تشویقی طبق ماده ۱۶۴ وجود دارد.
          </p>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-2xl p-4 space-y-1">
          <h4 className="font-bold text-slate-900 text-xs">نشان جانشین‌پروری سازمانی</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            سمت‌های دارای نشان جانشین‌پروری در اولویت انتصاب فرماندهی بوده و دوره‌های عالی برای آنان برنامه‌ریزی می‌شود.
          </p>
        </div>
      </div>
    </div>
  );
}
