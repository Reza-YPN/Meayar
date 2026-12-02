import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Sparkles,
  FileSpreadsheet,
  Scale,
  Shield,
  User,
  Upload,
  Table,
  Layers,
  Award,
  Briefcase,
  FileText,
  ArrowRight,
} from "lucide-react";
import { DepartmentCultureData } from "../types/culture";
import { INITIAL_DEPARTMENTS } from "../services/cultureData";
import { CultureDashboardTab } from "../components/culture/CultureDashboardTab";
import { CultureAssessmentTab } from "../components/culture/CultureAssessmentTab";
import { CultureStepsTab } from "../components/culture/steps/CultureStepsTab";
import { JobCulturalExecutionTab } from "../components/culture/JobCulturalExecutionTab";
import { CultureStudioTab } from "../components/culture/CultureStudioTab";
import { CultureComparisonTool } from "../components/culture/CultureComparisonTool";
import { CultureStrategicTab } from "../components/culture/CultureStrategicTab";
import { PersonnelCultureView } from "../components/culture/PersonnelCultureView";
import { CultureManualPdfTab } from "../components/culture/CultureManualPdfTab";
import { LiveDatabaseModal } from "../components/culture/LiveDatabaseModal";
import { ExcelUploadModal } from "../components/culture/ExcelUploadModal";
import { exportCultureReportToExcel } from "../services/cultureExcelService";
import { cn } from "../lib/utils";

export type CultureSubTab =
  | "dashboard"
  | "assessment"
  | "steps"
  | "job_guide"
  | "studio"
  | "compare"
  | "strategic"
  | "personnel"
  | "manual";

interface SubTabItem {
  id: CultureSubTab;
  numLabel: string;
  sectionLabel: string;
  title: string;
  fullTitle: string;
  icon: React.ComponentType<{ className?: string }>;
  logoBg: string;
  logoColor: string;
}

const CULTURE_SECTIONS: SubTabItem[] = [
  {
    id: "personnel",
    numLabel: "۱",
    sectionLabel: "بخش ۱",
    title: "نظرسنجی و منشور پرسنل",
    fullTitle: "نظرسنجی محرمانه و منشور پرسنل",
    icon: User,
    logoBg: "bg-emerald-50 border-emerald-200/80 group-hover:bg-emerald-100/80",
    logoColor: "text-emerald-700",
  },
  {
    id: "studio",
    numLabel: "۲",
    sectionLabel: "بخش ۲",
    title: "بارگذاری و داده‌های اکسل",
    fullTitle: "بارگذاری و بررسی فایل‌های اکسل",
    icon: FileSpreadsheet,
    logoBg: "bg-sky-50 border-sky-200/80 group-hover:bg-sky-100/80",
    logoColor: "text-sky-700",
  },
  {
    id: "strategic",
    numLabel: "۳",
    sectionLabel: "بخش ۳",
    title: "استخراج فرهنگ از فرم‌ها",
    fullTitle: "استخراج فرهنگ سازمانی از فرم‌ها",
    icon: Layers,
    logoBg: "bg-slate-100 border-slate-200 group-hover:bg-slate-200/70",
    logoColor: "text-slate-800",
  },
  {
    id: "compare",
    numLabel: "۴",
    sectionLabel: "بخش ۴",
    title: "مقایسه دو یگان",
    fullTitle: "مقایسه فرهنگی دو یگان",
    icon: Scale,
    logoBg: "bg-indigo-50 border-indigo-200/80 group-hover:bg-indigo-100/80",
    logoColor: "text-indigo-700",
  },
  {
    id: "dashboard",
    numLabel: "۵",
    sectionLabel: "بخش ۵",
    title: "داشبورد فرهنگ یگان",
    fullTitle: "داشبورد تحلیلی فرهنگ یگان",
    icon: Sparkles,
    logoBg: "bg-teal-50 border-teal-200/80 group-hover:bg-teal-100/80",
    logoColor: "text-teal-700",
  },
  {
    id: "assessment",
    numLabel: "۶",
    sectionLabel: "بخش ۶",
    title: "سنجش ۴ سطحی و هادی",
    fullTitle: "سنجش ۴ سطحی رفتار و سامانه هادی",
    icon: Shield,
    logoBg: "bg-emerald-50 border-emerald-200/80 group-hover:bg-emerald-100/80",
    logoColor: "text-emerald-800",
  },
  {
    id: "steps",
    numLabel: "۷",
    sectionLabel: "بخش ۷",
    title: "برنامه‌های فرهنگ‌سازی",
    fullTitle: "برنامه‌های فرهنگ‌سازی و سفیران",
    icon: Award,
    logoBg: "bg-amber-50 border-amber-200/80 group-hover:bg-amber-100/80",
    logoColor: "text-amber-700",
  },
  {
    id: "job_guide",
    numLabel: "۸",
    sectionLabel: "بخش ۸",
    title: "راهنمای رفتاری مشاغل",
    fullTitle: "راهنمای فرهنگی و رفتاری مشاغل",
    icon: Briefcase,
    logoBg: "bg-blue-50 border-blue-200/80 group-hover:bg-blue-100/80",
    logoColor: "text-blue-700",
  },
  {
    id: "manual",
    numLabel: "۹",
    sectionLabel: "بخش ۹",
    title: "راهنمای کامل (PDF)",
    fullTitle: "دستورالعمل جامع فرهنگ (PDF)",
    icon: FileText,
    logoBg: "bg-rose-50 border-rose-200/80 group-hover:bg-rose-100/80",
    logoColor: "text-rose-700",
  },
];

function resolveTab(tabParam: string | null): CultureSubTab | null {
  if (
    tabParam === "personnel" ||
    tabParam === "studio" ||
    tabParam === "strategic" ||
    tabParam === "compare" ||
    tabParam === "dashboard" ||
    tabParam === "assessment" ||
    tabParam === "steps" ||
    tabParam === "job_guide" ||
    tabParam === "manual"
  ) {
    return tabParam;
  }
  return null;
}

export function CulturePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<CultureSubTab | null>(() =>
    resolveTab(searchParams.get("tab"))
  );

  useEffect(() => {
    setActiveTab(resolveTab(searchParams.get("tab")));
  }, [searchParams]);

  const handleTabChange = (newTab: CultureSubTab | null) => {
    setActiveTab(newTab);
    if (newTab) {
      setSearchParams({ tab: newTab });
    } else {
      setSearchParams({});
    }
  };

  const [departments, setDepartments] = useState<DepartmentCultureData[]>(INITIAL_DEPARTMENTS);
  const [isLiveDbOpen, setIsLiveDbOpen] = useState(false);
  const [isExcelUploadOpen, setIsExcelUploadOpen] = useState(false);

  const handleUploadSuccess = (newDepts: DepartmentCultureData[]) => {
    setDepartments((prev) => [...newDepts, ...prev]);
    handleTabChange("studio");
  };

  const handleDepartmentsChange = (newDepts: DepartmentCultureData[]) => {
    setDepartments(newDepts);
  };

  const handleExportExcel = () => {
    exportCultureReportToExcel(departments, departments.map((d) => d.id));
  };

  const activeSectionMeta = CULTURE_SECTIONS.find((s) => s.id === activeTab) || null;

  return (
    <div className="animate-in fade-in duration-200 pb-10" dir="rtl">
      {activeTab === null ? (
        /* =============================================================== */
        /* CLEAN MINIMAL LAUNCHER VIEW: Official Logo + Compact Square Tiles */
        /* =============================================================== */
        <div className="max-w-xl mx-auto py-4 sm:py-8 space-y-7">
          {/* Minimal Logo Header */}
          <div className="flex flex-col items-center text-center space-y-2.5">
            <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200/90 p-2 flex items-center justify-center shadow-2xs">
              <img
                src="/src/assets/images/faraja_logo.png"
                alt="نشان فرهنگ سازمانی فراجا"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="space-y-1">
              <h1 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                فرهنگ سازمانی فراجا
              </h1>
              <p className="text-xs text-slate-500 font-medium">
                بخش مورد نظر را انتخاب کنید
              </p>
            </div>
          </div>

          {/* 3x3 Compact Square Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {CULTURE_SECTIONS.map((sec) => {
              const Icon = sec.icon;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleTabChange(sec.id)}
                  className="aspect-square w-full bg-white rounded-2xl border border-slate-200/90 hover:border-emerald-500/70 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 p-3.5 flex flex-col items-center justify-between text-center group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  <div className="w-full flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-400 tabular-nums">
                      {sec.numLabel}
                    </span>
                    <img
                      src="/src/assets/images/faraja_logo.png"
                      alt=""
                      aria-hidden="true"
                      className="w-3.5 h-3.5 object-contain opacity-25 group-hover:opacity-60 transition-opacity"
                    />
                  </div>

                  <div
                    className={cn(
                      "w-12 h-12 rounded-2xl border flex items-center justify-center transition-transform duration-200 group-hover:scale-105",
                      sec.logoBg
                    )}
                  >
                    <Icon className={cn("w-6 h-6", sec.logoColor)} />
                  </div>

                  <span className="text-xs font-black text-slate-800 group-hover:text-emerald-800 leading-snug line-clamp-2 w-full px-1">
                    {sec.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Minimal Data Utility Strip */}
          <div className="flex items-center justify-center gap-2.5 flex-wrap pt-1 print:hidden">
            <button
              type="button"
              onClick={() => setIsExcelUploadOpen(true)}
              className="bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200 hover:border-emerald-300 text-xs font-bold px-4 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Upload className="w-3.5 h-3.5 text-emerald-600" />
              <span>بارگذاری فایل اکسل</span>
            </button>

            <button
              type="button"
              onClick={() => setIsLiveDbOpen(true)}
              className="bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200 text-xs font-bold px-4 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Table className="w-3.5 h-3.5 text-slate-500" />
              <span>جدول داده‌های یگان‌ها</span>
            </button>
          </div>
        </div>
      ) : (
        /* =============================================================== */
        /* FOCUSED SECTION VIEW: Compact Single-Row Top Bar + Module Body  */
        /* =============================================================== */
        <div className="space-y-5">
          {/* Minimal 1-Row Top Bar */}
          <div className="bg-white border border-slate-200/90 rounded-2xl px-4 py-2.5 flex items-center justify-between gap-3 flex-wrap print:hidden">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => handleTabChange(null)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-black px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>بازگشت</span>
              </button>

              <div className="h-5 w-px bg-slate-200 hidden sm:block shrink-0" />

              <div className="flex items-center gap-2 min-w-0">
                <img
                  src="/src/assets/images/faraja_logo.png"
                  alt="نشان فراجا"
                  className="w-6 h-6 object-contain shrink-0"
                />
                <span className="text-xs sm:text-sm font-black text-slate-900 truncate">
                  {activeSectionMeta?.sectionLabel} · {activeSectionMeta?.fullTitle}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap shrink-0">
              <select
                value={activeTab}
                onChange={(e) => handleTabChange(e.target.value as CultureSubTab)}
                aria-label="تغییر سریع بخش فرهنگ سازمانی"
                className="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold rounded-xl px-3 py-1.5 outline-none focus:border-emerald-500 cursor-pointer"
              >
                {CULTURE_SECTIONS.map((sec) => (
                  <option key={sec.id} value={sec.id}>
                    {sec.sectionLabel}: {sec.title}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setIsExcelUploadOpen(true)}
                className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Upload className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">اکسل</span>
              </button>

              <button
                type="button"
                onClick={() => setIsLiveDbOpen(true)}
                className="bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Table className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">داده‌ها</span>
              </button>
            </div>
          </div>

          {/* Active Section Content */}
          {activeTab === "dashboard" && (
            <CultureDashboardTab
              departments={departments}
              onNavigateTab={handleTabChange}
              onOpenLiveDb={() => setIsLiveDbOpen(true)}
              onExportExcel={handleExportExcel}
            />
          )}

          {activeTab === "assessment" && <CultureAssessmentTab />}

          {activeTab === "steps" && (
            <CultureStepsTab onNavigateSection={handleTabChange} />
          )}

          {activeTab === "job_guide" && (
            <JobCulturalExecutionTab onNavigateTab={handleTabChange} />
          )}

          {activeTab === "studio" && (
            <CultureStudioTab
              departments={departments}
              onDepartmentsChange={handleDepartmentsChange}
              onOpenLiveDb={() => setIsLiveDbOpen(true)}
              onNavigateTab={handleTabChange}
            />
          )}

          {activeTab === "compare" && (
            <CultureComparisonTool
              departments={departments}
              onBack={() => handleTabChange(null)}
            />
          )}

          {activeTab === "strategic" && (
            <CultureStrategicTab
              departments={departments}
              onNavigateTab={handleTabChange}
            />
          )}

          {activeTab === "personnel" && (
            <PersonnelCultureView
              departments={departments}
              onNavigateTab={handleTabChange}
            />
          )}

          {activeTab === "manual" && (
            <CultureManualPdfTab onNavigateTab={handleTabChange} />
          )}
        </div>
      )}

      {/* Global Modals */}
      <LiveDatabaseModal
        isOpen={isLiveDbOpen}
        onClose={() => setIsLiveDbOpen(false)}
        departments={departments}
      />

      <ExcelUploadModal
        isOpen={isExcelUploadOpen}
        onClose={() => setIsExcelUploadOpen(false)}
        onUploadSuccess={handleUploadSuccess}
      />
    </div>
  );
}
