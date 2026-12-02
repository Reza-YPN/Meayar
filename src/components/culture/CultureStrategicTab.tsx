import React, { useState } from "react";
import { FileText, SlidersHorizontal, Layers } from "lucide-react";
import {
  DepartmentCultureData,
  ScheinLayer,
  ProcessingAlgorithm,
} from "../../types/culture";
import { STRATEGIC_TRANSFORMATION_PROJECTS } from "../../services/cultureData";
import { SmartEngineSettings } from "./SmartEngineSettings";
import { ReceivedQuestionnaires } from "./ReceivedQuestionnaires";
import { StrategicReportView } from "./StrategicReportView";
import { cn } from "../../lib/utils";
import type { CultureSubTab } from "../../pages/CulturePage";

interface CultureStrategicTabProps {
  departments: DepartmentCultureData[];
  onNavigateTab: (tabId: CultureSubTab) => void;
}

export function CultureStrategicTab({ departments }: CultureStrategicTabProps) {
  const [strategicView, setStrategicView] = useState<"overview" | "report_view">("overview");
  const [activeTab, setActiveTab] = useState<"builder" | "projects">("builder");

  const [selectedSheetIds, setSelectedSheetIds] = useState<string[]>([
    "edari-1",
    "edari-2",
  ]);

  const [activeLayers, setActiveLayers] = useState<Record<ScheinLayer, boolean>>({
    artifacts: true,
    values: true,
    assumptions: true,
  });

  const [algorithm, setAlgorithm] = useState<ProcessingAlgorithm>("strategic");

  const handleToggleLayer = (layer: ScheinLayer) => {
    setActiveLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  };

  const handleToggleSelectSheet = (id: string) => {
    setSelectedSheetIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    setSelectedSheetIds(departments.map((d) => d.id));
  };

  const handleDeselectAll = () => {
    setSelectedSheetIds([]);
  };

  const avgCompliance = Math.round(
    departments.reduce((acc, d) => acc + d.complianceScore, 0) / (departments.length || 1)
  );
  const avgHealth = Math.round(
    departments.reduce((acc, d) => acc + d.healthScore, 0) / (departments.length || 1)
  );

  if (strategicView === "report_view") {
    return (
      <div className="space-y-5" dir="rtl">
        <StrategicReportView
          departments={departments}
          selectedIds={selectedSheetIds}
          algorithm={algorithm}
          activeLayers={activeLayers}
          onBack={() => setStrategicView("overview")}
        />
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-in fade-in duration-200" dir="rtl">
      {/* Compact Header & 2-View Switcher */}
      <div className="bg-white border border-slate-200/90 p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl self-start">
          <button
            type="button"
            onClick={() => setActiveTab("builder")}
            className={cn(
              "px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap",
              activeTab === "builder"
                ? "bg-white text-slate-900 shadow-2xs font-black"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-600" />
            <span>استخراج فرهنگ از فرم‌ها</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("projects")}
            className={cn(
              "px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap",
              activeTab === "projects"
                ? "bg-white text-slate-900 shadow-2xs font-black"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            <Layers className="w-3.5 h-3.5 text-slate-500" />
            <span>برنامه‌های بهبود ({STRATEGIC_TRANSFORMATION_PROJECTS.length})</span>
          </button>
        </div>

        <div className="flex items-center gap-4 flex-wrap text-xs tabular-nums">
          <span className="text-slate-500">
            میانگین انطباق:{" "}
            <strong className="text-emerald-700 font-mono font-black">{avgCompliance}٪</strong>
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="text-slate-500">
            سلامت سازمانی:{" "}
            <strong className="text-sky-700 font-mono font-black">{avgHealth}٪</strong>
          </span>
          <button
            type="button"
            onClick={() => setStrategicView("report_view")}
            disabled={selectedSheetIds.length === 0}
            className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold text-xs px-4 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>استخراج فرهنگ و گزارش ({selectedSheetIds.length})</span>
          </button>
        </div>
      </div>

      {/* View 1: Report Builder */}
      {activeTab === "builder" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <ReceivedQuestionnaires
              departments={departments}
              selectedIds={selectedSheetIds}
              onToggleSelect={handleToggleSelectSheet}
              onSelectAll={handleSelectAll}
              onDeselectAll={handleDeselectAll}
            />
          </div>

          <div className="lg:col-span-5">
            <SmartEngineSettings
              activeLayers={activeLayers}
              onToggleLayer={handleToggleLayer}
              algorithm={algorithm}
              onChangeAlgorithm={setAlgorithm}
              selectedCount={selectedSheetIds.length}
              onGenerateReport={() => setStrategicView("report_view")}
            />
          </div>
        </div>
      )}

      {/* View 2: Strategic Transformation Projects */}
      {activeTab === "projects" && (
        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-sm font-black text-slate-900">
              برنامه‌های بهبود فرهنگ سازمانی فراجا
            </h3>
            <span className="text-xs text-slate-500 tabular-nums">
              {STRATEGIC_TRANSFORMATION_PROJECTS.length} برنامه فعال
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {STRATEGIC_TRANSFORMATION_PROJECTS.slice(0, 6).map((proj) => (
              <div
                key={proj.id}
                className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span className="font-mono font-bold">برنامه {proj.id}</span>
                    <span className="text-emerald-700 font-bold">در حال اجرا</span>
                  </div>
                  <h4 className="text-xs font-black text-slate-900 leading-snug">{proj.title}</h4>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{proj.goal}</p>
                </div>

                <div className="pt-2.5 border-t border-slate-200/70 text-[11px] text-slate-500">
                  <span className="font-bold text-slate-700">سنجه ارزیابی: </span>
                  <span>{proj.kpi}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
