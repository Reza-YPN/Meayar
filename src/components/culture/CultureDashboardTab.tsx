import React, { useState, useMemo } from "react";
import {
  Building2,
  CheckCircle2,
  AlertTriangle,
  Printer,
  Download,
} from "lucide-react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { DepartmentCultureData } from "../../types/culture";
import { determineCultureArchetype } from "../../services/cultureExcelService";
import { cn } from "../../lib/utils";

interface CultureDashboardTabProps {
  departments: DepartmentCultureData[];
  onNavigateTab: (
    tabId:
      | "assessment"
      | "steps"
      | "job_guide"
      | "studio"
      | "compare"
      | "strategic"
      | "personnel"
      | "manual"
  ) => void;
  onOpenLiveDb: () => void;
  onExportExcel: () => void;
}

export function CultureDashboardTab({
  departments,
  onExportExcel,
}: CultureDashboardTabProps) {
  const [selectedDeptId, setSelectedDeptId] = useState<string>("all");

  const activeData = useMemo(() => {
    if (selectedDeptId !== "all") {
      return departments.find((d) => d.id === selectedDeptId) || departments[0];
    }

    if (departments.length === 0) return departments[0];

    const allItems = departments.flatMap((d) => d.sampleItems);
    const avgArtifacts = Math.round(
      departments.reduce((acc, d) => acc + d.artifactsScore, 0) / departments.length
    );
    const avgValues = Math.round(
      departments.reduce((acc, d) => acc + d.valuesScore, 0) / departments.length
    );
    const avgAssumptions = Math.round(
      departments.reduce((acc, d) => acc + d.assumptionsScore, 0) / departments.length
    );
    const avgCompliance = Math.round(
      departments.reduce((acc, d) => acc + d.complianceScore, 0) / departments.length
    );
    const avgHealth = Math.round(
      departments.reduce((acc, d) => acc + d.healthScore, 0) / departments.length
    );
    const totalRespondents = departments.reduce((acc, d) => acc + d.respondentCount, 0);

    return {
      id: "all",
      name: `کل سازمان (${departments.length} یگان)`,
      type: "administrative" as const,
      complianceScore: avgCompliance,
      healthScore: avgHealth,
      status: avgCompliance >= 75 ? ("stable" as const) : ("needs_improvement" as const),
      artifactsScore: avgArtifacts,
      valuesScore: avgValues,
      assumptionsScore: avgAssumptions,
      uploadedAt: departments[0]?.uploadedAt || "امروز",
      respondentCount: totalRespondents,
      roleTitle: "تجمیع یگان‌ها و دوایر فراجا",
      description: `تحلیل تجمیعی حاصل از پایش ${departments.length} یگان و ${allItems.length} شاخص فرهنگی بر مبنای مدل سه‌لایه ادگار شاین.`,
      keyIssues: departments.flatMap((d) => d.keyIssues).slice(0, 4),
      actionPlans: {
        shortTerm: Array.from(new Set(departments.flatMap((d) => d.actionPlans.shortTerm))).slice(0, 3),
        midTerm: Array.from(new Set(departments.flatMap((d) => d.actionPlans.midTerm))).slice(0, 3),
        longTerm: Array.from(new Set(departments.flatMap((d) => d.actionPlans.longTerm))).slice(0, 3),
      },
      sampleItems: allItems,
    };
  }, [departments, selectedDeptId]);

  const archetype = useMemo(() => {
    return determineCultureArchetype(
      activeData.artifactsScore,
      activeData.valuesScore,
      activeData.assumptionsScore
    );
  }, [activeData]);

  const radarData = useMemo(() => {
    return [
      { subject: "مصنوعات و نمادها", score: activeData.artifactsScore, fullMark: 100 },
      { subject: "ارزش‌های رسمی", score: activeData.valuesScore, fullMark: 100 },
      { subject: "باورهای بنیادین", score: activeData.assumptionsScore, fullMark: 100 },
    ];
  }, [activeData]);

  return (
    <div className="space-y-5 animate-in fade-in duration-200" dir="rtl">
      {/* Compact Selector & Utility Row */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
            <Building2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>دامنه نمایش:</span>
          </div>
          <select
            value={selectedDeptId}
            onChange={(e) => setSelectedDeptId(e.target.value)}
            className="bg-slate-50 border border-slate-200 text-slate-900 text-xs font-black px-3.5 py-2 rounded-xl focus:border-emerald-500 outline-none cursor-pointer min-w-[220px]"
          >
            <option value="all">کل سازمان (تجمیع {departments.length} یگان)</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
          <span className="text-xs text-slate-400 tabular-nums">
            {activeData.respondentCount} پاسخ‌دهنده
          </span>
        </div>

        <div className="flex items-center gap-2 print:hidden">
          <button
            type="button"
            onClick={onExportExcel}
            className="bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 text-emerald-600" />
            <span>اکسل</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>چاپ</span>
          </button>
        </div>
      </div>

      {/* 4 Clean Uniform Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">انطباق ارزشی</span>
            <span
              className={cn(
                "font-bold text-[11px]",
                activeData.complianceScore >= 75 ? "text-emerald-700" : "text-amber-700"
              )}
            >
              {activeData.complianceScore >= 75 ? "مطلوب" : "نیازمند بهبود"}
            </span>
          </div>
          <div className="text-2xl font-black font-mono text-slate-900 tabular-nums">
            {activeData.complianceScore}٪
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-emerald-600 h-full rounded-full"
              style={{ width: `${activeData.complianceScore}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">سلامت رفتاری</span>
            <span className="text-[11px] font-bold text-slate-400">شاخص صیانتی</span>
          </div>
          <div className="text-2xl font-black font-mono text-indigo-700 tabular-nums">
            {activeData.healthScore}٪
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-indigo-600 h-full rounded-full"
              style={{ width: `${activeData.healthScore}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-2">
          <span className="text-xs text-slate-500 font-medium block">تراز ۳ لایه شاین</span>
          <div className="grid grid-cols-3 gap-1.5 text-center pt-0.5 tabular-nums">
            <div>
              <span className="text-[10px] text-slate-400 block">مصنوعات</span>
              <span className="text-sm font-black font-mono text-emerald-700">
                {activeData.artifactsScore}٪
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">ارزش‌ها</span>
              <span className="text-sm font-black font-mono text-sky-700">
                {activeData.valuesScore}٪
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">باورها</span>
              <span className="text-sm font-black font-mono text-indigo-700">
                {activeData.assumptionsScore}٪
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 flex flex-col justify-between space-y-1">
          <span className="text-xs text-slate-500 font-medium">الگوی غالب فرهنگی</span>
          <div>
            <span className="text-sm font-black text-slate-900 block leading-snug">
              {archetype.title}
            </span>
            <span className="text-[11px] text-emerald-700 font-bold block mt-0.5">
              {archetype.subTitle}
            </span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Analytical View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Radar Chart */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between space-y-3">
          <div>
            <h3 className="text-sm font-black text-slate-900">نمودار سه‌لایه ادگار شاین</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              توازن رفتارهای ظاهری، ارزش‌های رسمی و باورهای درونی
            </p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="74%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: "#334155", fontSize: 11, fontWeight: 700 }}
                />
                <PolarRadiusAxis domain={[0, 100]} stroke="#cbd5e1" />
                <Radar
                  name="امتیاز فرهنگ"
                  dataKey="score"
                  stroke="#059669"
                  strokeWidth={2}
                  fill="#10b981"
                  fillOpacity={0.2}
                />
                <Tooltip
                  formatter={(value: any) => [`${value}٪`, "امتیاز لایه"]}
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                    direction: "rtl",
                    textAlign: "right",
                    fontSize: "12px",
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed pt-2 border-t border-slate-100">
            فاصله کم بین لایه ارزش‌ها و باورهای بنیادین نشان‌دهنده همسویی رفتاری در این یگان است.
          </p>
        </div>

        {/* Summary, Strengths & Priorities */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-2 pb-3 border-b border-slate-100">
            <h3 className="text-sm font-black text-slate-900">
              خلاصه وضعیت و اولویت‌های فرهنگی {activeData.name}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">{activeData.description}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            <div className="p-4 rounded-xl bg-emerald-50/40 border border-emerald-200/70 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-black text-emerald-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>نقاط قوت اصلی</span>
              </div>
              <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside leading-relaxed">
                <li>انضباط ظاهری و آراستگی نظامی مطلوب</li>
                <li>پاسخگویی سریع در مأموریت‌ها و بحران‌ها</li>
                <li>تعلق خاطر و پایبندی به مأموریت سازمانی</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-amber-50/40 border border-amber-200/70 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-black text-amber-900">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>موارد نیازمند توجه</span>
              </div>
              <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside leading-relaxed">
                <li>تقویت گفت‌وگو و بیان دیدگاه در جلسات داخلی</li>
                <li>کاهش فشار ناشی از شیفت‌های متوالی</li>
                <li>شفاف‌تر شدن بازخوردهای فصلی به پرسنل</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
