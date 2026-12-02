import React, { useState, useMemo } from "react";
import {
  ArrowLeftRight,
  Download,
  Printer,
  CheckCircle2,
  BarChart3,
  Layers,
  Table2,
} from "lucide-react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ReferenceLine,
  Cell,
} from "recharts";
import * as XLSX from "xlsx";
import { DepartmentCultureData } from "../../types/culture";
import { determineCultureArchetype } from "../../services/cultureExcelService";
import { INITIAL_DEPARTMENTS } from "../../services/cultureData";
import { cn } from "../../lib/utils";

interface CultureComparisonToolProps {
  departments: DepartmentCultureData[];
  onBack?: () => void;
  initialUnitAId?: string;
  initialUnitBId?: string;
}

export function CultureComparisonTool({
  departments,
  initialUnitAId,
  initialUnitBId,
}: CultureComparisonToolProps) {
  const safeDepartments = useMemo(() => {
    return departments && departments.length > 0 ? departments : INITIAL_DEPARTMENTS;
  }, [departments]);

  const [unitAId, setUnitAId] = useState<string>(
    initialUnitAId || safeDepartments[0]?.id || "edari-1"
  );
  const [unitBId, setUnitBId] = useState<string>(
    initialUnitBId ||
      safeDepartments.find((d) => d.id !== (initialUnitAId || safeDepartments[0]?.id))?.id ||
      safeDepartments[1]?.id ||
      safeDepartments[0]?.id
  );
  const [activeTab, setActiveTab] = useState<"summary" | "charts" | "insights">("summary");

  const unitA = useMemo(() => {
    return (
      safeDepartments.find((d) => d.id === unitAId) ||
      safeDepartments[0] ||
      INITIAL_DEPARTMENTS[0]
    );
  }, [safeDepartments, unitAId]);

  const unitB = useMemo(() => {
    return (
      safeDepartments.find((d) => d.id === unitBId) ||
      safeDepartments[1] ||
      safeDepartments[0] ||
      INITIAL_DEPARTMENTS[1] ||
      INITIAL_DEPARTMENTS[0]
    );
  }, [safeDepartments, unitBId]);

  const handleSwap = () => {
    const temp = unitAId;
    setUnitAId(unitBId);
    setUnitBId(temp);
  };

  const archetypeA = useMemo(
    () =>
      determineCultureArchetype(
        unitA.artifactsScore,
        unitA.valuesScore,
        unitA.assumptionsScore
      ),
    [unitA]
  );

  const archetypeB = useMemo(
    () =>
      determineCultureArchetype(
        unitB.artifactsScore,
        unitB.valuesScore,
        unitB.assumptionsScore
      ),
    [unitB]
  );

  const radarData = useMemo(
    () => [
      { subject: "مصنوعات", A: unitA.artifactsScore, B: unitB.artifactsScore, fullMark: 100 },
      { subject: "ارزش‌ها", A: unitA.valuesScore, B: unitB.valuesScore, fullMark: 100 },
      { subject: "باورها", A: unitA.assumptionsScore, B: unitB.assumptionsScore, fullMark: 100 },
      { subject: "انطباق کل", A: unitA.complianceScore, B: unitB.complianceScore, fullMark: 100 },
      { subject: "سلامت", A: unitA.healthScore, B: unitB.healthScore, fullMark: 100 },
    ],
    [unitA, unitB]
  );

  const groupedBarData = useMemo(
    () => [
      { dimension: "انطباق کل", [unitA.name]: unitA.complianceScore, [unitB.name]: unitB.complianceScore },
      { dimension: "سلامت", [unitA.name]: unitA.healthScore, [unitB.name]: unitB.healthScore },
      { dimension: "مصنوعات", [unitA.name]: unitA.artifactsScore, [unitB.name]: unitB.artifactsScore },
      { dimension: "ارزش‌ها", [unitA.name]: unitA.valuesScore, [unitB.name]: unitB.valuesScore },
      { dimension: "باورها", [unitA.name]: unitA.assumptionsScore, [unitB.name]: unitB.assumptionsScore },
    ],
    [unitA, unitB]
  );

  const deltaData = useMemo(
    () => [
      { name: "انطباق کل", delta: unitA.complianceScore - unitB.complianceScore },
      { name: "سلامت", delta: unitA.healthScore - unitB.healthScore },
      { name: "مصنوعات", delta: unitA.artifactsScore - unitB.artifactsScore },
      { name: "ارزش‌ها", delta: unitA.valuesScore - unitB.valuesScore },
      { name: "باورها", delta: unitA.assumptionsScore - unitB.assumptionsScore },
    ],
    [unitA, unitB]
  );

  const complianceDelta = unitA.complianceScore - unitB.complianceScore;
  const healthDelta = unitA.healthScore - unitB.healthScore;

  const comparisonRows = [
    {
      label: "شاخص انطباق فرهنگی",
      a: unitA.complianceScore,
      b: unitB.complianceScore,
      note:
        complianceDelta > 0
          ? `برتری ${unitA.name} در نظم و انطباق عمومی`
          : complianceDelta < 0
          ? `برتری ${unitB.name} در تعادل عملیاتی`
          : "تراز برابر میان دو واحد",
    },
    {
      label: "سلامت انتظامی و رفتاری",
      a: unitA.healthScore,
      b: unitB.healthScore,
      note:
        healthDelta > 0
          ? `نرخ شاخص‌های صیانتی در ${unitA.name} بالاتر است`
          : healthDelta < 0
          ? `سلامت رفتاری در ${unitB.name} بالاتر است`
          : "تراز برابر میان دو واحد",
    },
    {
      label: "مصنوعات و رفتار مشهود",
      a: unitA.artifactsScore,
      b: unitB.artifactsScore,
      note: "آراستگی یونیفرم، تجهیزات و ثبت دقیق وقایع",
    },
    {
      label: "ارزش‌های رسمی و تکریم",
      a: unitA.valuesScore,
      b: unitB.valuesScore,
      note: "قانون‌گرایی و صبر در برخورد با مراجعان",
    },
    {
      label: "باورهای بنیادین و روحیه",
      a: unitA.assumptionsScore,
      b: unitB.assumptionsScore,
      note: "احساس عدالت، تعلق سازمانی و آرامش کاری",
    },
  ];

  const handleExportComparisonExcel = () => {
    const wb = XLSX.utils.book_new();
    const rows = comparisonRows.map((r) => ({
      "شاخص مقایسه‌ای": r.label,
      [unitA.name]: r.a,
      [unitB.name]: r.b,
      اختلاف: r.a - r.b,
      "واحد برتر": r.a > r.b ? unitA.name : r.b > r.a ? unitB.name : "برابر",
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, "مقایسه_تطبیقی");
    XLSX.writeFile(
      wb,
      `مقایسه_فرهنگی_${unitA.name.slice(0, 15)}_${unitB.name.slice(0, 15)}.xlsx`
    );
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-200" dir="rtl">
      {/* Compact Dual Unit Selector Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/90 space-y-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          <div className="flex-1 space-y-1">
            <label className="text-[11px] font-bold text-emerald-700 block">واحد اول (سبز)</label>
            <select
              value={unitAId}
              onChange={(e) => setUnitAId(e.target.value)}
              className="w-full bg-slate-50 text-xs font-black text-slate-900 border border-slate-200 rounded-xl px-3 py-2 focus:border-emerald-500 outline-none cursor-pointer"
            >
              {safeDepartments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} (انطباق {d.complianceScore}٪)
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleSwap}
            className="self-center md:mt-5 p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer shrink-0"
            title="جابجایی دو واحد"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>

          <div className="flex-1 space-y-1">
            <label className="text-[11px] font-bold text-blue-700 block">واحد دوم (آبی)</label>
            <select
              value={unitBId}
              onChange={(e) => setUnitBId(e.target.value)}
              className="w-full bg-slate-50 text-xs font-black text-slate-900 border border-slate-200 rounded-xl px-3 py-2 focus:border-blue-500 outline-none cursor-pointer"
            >
              {safeDepartments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} (انطباق {d.complianceScore}٪)
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 md:mt-5 shrink-0 print:hidden">
            <button
              type="button"
              onClick={handleExportComparisonExcel}
              className="bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold px-3 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-emerald-600" />
              <span>اکسل</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold px-3 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>چاپ</span>
            </button>
          </div>
        </div>
      </div>

      {/* Clean 3-Card Head-to-Head Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {/* Unit A */}
        <div className="bg-white rounded-2xl p-4 border border-emerald-200 space-y-2">
          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span className="font-bold text-emerald-700">واحد اول</span>
            <span className="tabular-nums">{unitA.respondentCount} پاسخ‌دهنده</span>
          </div>
          <h3 className="text-sm font-black text-slate-900 truncate">{unitA.name}</h3>
          <div className="flex items-center gap-5 pt-1 tabular-nums">
            <div>
              <span className="text-[10px] text-slate-400 block">انطباق</span>
              <span className="text-xl font-black font-mono text-emerald-700">
                {unitA.complianceScore}٪
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">سلامت</span>
              <span className="text-xl font-black font-mono text-slate-800">
                {unitA.healthScore}٪
              </span>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 truncate pt-1 border-t border-slate-100">
            الگو: {archetypeA.title}
          </p>
        </div>

        {/* Center Delta */}
        <div className="bg-slate-50/90 rounded-2xl p-4 border border-slate-200/90 flex flex-col items-center justify-center text-center space-y-2 tabular-nums">
          <span className="text-xs font-bold text-slate-500">اختلاف تراز دو واحد</span>
          <div className="space-y-1">
            <div className="text-xs text-slate-600">
              انطباق:{" "}
              <strong
                className={cn(
                  "font-mono font-black",
                  complianceDelta > 0
                    ? "text-emerald-700"
                    : complianceDelta < 0
                    ? "text-blue-700"
                    : "text-slate-600"
                )}
              >
                {complianceDelta > 0
                  ? `+${complianceDelta}٪ واحد اول`
                  : complianceDelta < 0
                  ? `+${Math.abs(complianceDelta)}٪ واحد دوم`
                  : "برابر"}
              </strong>
            </div>
            <div className="text-xs text-slate-600">
              سلامت:{" "}
              <strong
                className={cn(
                  "font-mono font-black",
                  healthDelta > 0
                    ? "text-emerald-700"
                    : healthDelta < 0
                    ? "text-blue-700"
                    : "text-slate-600"
                )}
              >
                {healthDelta > 0
                  ? `+${healthDelta}٪ واحد اول`
                  : healthDelta < 0
                  ? `+${Math.abs(healthDelta)}٪ واحد دوم`
                  : "برابر"}
              </strong>
            </div>
          </div>
        </div>

        {/* Unit B */}
        <div className="bg-white rounded-2xl p-4 border border-blue-200 space-y-2">
          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span className="font-bold text-blue-700">واحد دوم</span>
            <span className="tabular-nums">{unitB.respondentCount} پاسخ‌دهنده</span>
          </div>
          <h3 className="text-sm font-black text-slate-900 truncate">{unitB.name}</h3>
          <div className="flex items-center gap-5 pt-1 tabular-nums">
            <div>
              <span className="text-[10px] text-slate-400 block">انطباق</span>
              <span className="text-xl font-black font-mono text-blue-700">
                {unitB.complianceScore}٪
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">سلامت</span>
              <span className="text-xl font-black font-mono text-slate-800">
                {unitB.healthScore}٪
              </span>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 truncate pt-1 border-t border-slate-100">
            الگو: {archetypeB.title}
          </p>
        </div>
      </div>

      {/* Clean 3-View Switcher so user is never overwhelmed */}
      <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl w-fit print:hidden">
        <button
          type="button"
          onClick={() => setActiveTab("summary")}
          className={cn(
            "px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap",
            activeTab === "summary"
              ? "bg-white text-slate-900 shadow-2xs font-black"
              : "text-slate-600 hover:text-slate-900"
          )}
        >
          <Table2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>جدول و رادار مقایسه</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("charts")}
          className={cn(
            "px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap",
            activeTab === "charts"
              ? "bg-white text-slate-900 shadow-2xs font-black"
              : "text-slate-600 hover:text-slate-900"
          )}
        >
          <BarChart3 className="w-3.5 h-3.5 text-blue-600" />
          <span>نمودار ستونی و شکاف</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("insights")}
          className={cn(
            "px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap",
            activeTab === "insights"
              ? "bg-white text-slate-900 shadow-2xs font-black"
              : "text-slate-600 hover:text-slate-900"
          )}
        >
          <Layers className="w-3.5 h-3.5 text-indigo-600" />
          <span>پیشنهادهای انتقال تجربه</span>
        </button>
      </div>

      {/* View 1: Radar + Clean Matrix Table */}
      {activeTab === "summary" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-slate-200/90 flex flex-col justify-between">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-black text-slate-900">نمودار رادار ۵ محوره</h3>
              <div className="flex items-center gap-3 text-[11px] font-bold">
                <span className="text-emerald-700">● واحد اول</span>
                <span className="text-blue-700">● واحد دوم</span>
              </div>
            </div>

            <div className="w-full h-64 my-2">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: "#334155", fontSize: 11, fontWeight: 700 }}
                  />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#cbd5e1" />
                  <Radar name={unitA.name} dataKey="A" stroke="#059669" fill="#10b981" fillOpacity={0.3} />
                  <Radar name={unitB.name} dataKey="B" stroke="#2563eb" fill="#3b82f6" fillOpacity={0.25} />
                  <Tooltip
                    formatter={(val: any, name: any) => [`${val}٪`, name]}
                    contentStyle={{
                      backgroundColor: "#ffffff",
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      direction: "rtl",
                      fontSize: "11px",
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl p-5 border border-slate-200/90 space-y-3">
            <h3 className="text-sm font-black text-slate-900 pb-3 border-b border-slate-100">
              مقایسه جزئی شاخص‌های فرهنگی
            </h3>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3">شاخص</th>
                    <th className="py-2.5 px-3 text-emerald-700">{unitA.name.slice(0, 16)}</th>
                    <th className="py-2.5 px-3 text-blue-700">{unitB.name.slice(0, 16)}</th>
                    <th className="py-2.5 px-3 text-center">اختلاف</th>
                    <th className="py-2.5 px-3">توضیح</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {comparisonRows.map((row) => {
                    const diff = row.a - row.b;
                    return (
                      <tr key={row.label} className="hover:bg-slate-50/70">
                        <td className="py-2.5 px-3 font-bold text-slate-900">{row.label}</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-emerald-700 tabular-nums">
                          {row.a}٪
                        </td>
                        <td className="py-2.5 px-3 font-mono font-bold text-blue-700 tabular-nums">
                          {row.b}٪
                        </td>
                        <td
                          className={cn(
                            "py-2.5 px-3 text-center font-mono font-bold tabular-nums",
                            diff > 0
                              ? "text-emerald-700"
                              : diff < 0
                              ? "text-blue-700"
                              : "text-slate-500"
                          )}
                        >
                          {diff > 0 ? `+${diff}٪` : `${diff}٪`}
                        </td>
                        <td className="py-2.5 px-3 text-slate-500 text-[11px]">{row.note}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* View 2: Grouped Bar & Net Difference Charts */}
      {activeTab === "charts" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 space-y-3">
            <h3 className="text-sm font-black text-slate-900 pb-3 border-b border-slate-100">
              مقایسه ستونی شاخص‌ها (۰ تا ۱۰۰٪)
            </h3>
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={groupedBarData} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="dimension" tick={{ fill: "#334155", fontSize: 10, fontWeight: 700 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: "#64748b", fontSize: 10 }} />
                  <Tooltip
                    formatter={(val: any, name: any) => [`${val}٪`, name]}
                    contentStyle={{
                      backgroundColor: "#ffffff",
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      direction: "rtl",
                      fontSize: "11px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Bar dataKey={unitA.name} fill="#10b981" radius={[5, 5, 0, 0]} />
                  <Bar dataKey={unitB.name} fill="#3b82f6" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 space-y-3">
            <h3 className="text-sm font-black text-slate-900 pb-3 border-b border-slate-100">
              نمودار اختلاف (واحد اول منهای واحد دوم)
            </h3>
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={deltaData} layout="vertical" margin={{ top: 5, right: 20, left: 25, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis type="number" domain={[-25, 25]} tick={{ fontSize: 10 }} />
                  <YAxis dataKey="name" type="category" tick={{ fill: "#334155", fontSize: 11, fontWeight: 700 }} />
                  <Tooltip
                    formatter={(val: any) => [
                      val > 0 ? `+${val}٪ برتری ${unitA.name}` : `${val}٪ برتری ${unitB.name}`,
                      "اختلاف",
                    ]}
                    contentStyle={{
                      backgroundColor: "#ffffff",
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      direction: "rtl",
                      fontSize: "11px",
                    }}
                  />
                  <ReferenceLine x={0} stroke="#94a3b8" />
                  <Bar dataKey="delta" radius={[4, 4, 4, 4]}>
                    {deltaData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.delta >= 0 ? "#10b981" : "#3b82f6"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* View 3: Mutual Experience Transfer */}
      {activeTab === "insights" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 space-y-3">
            <div className="flex items-center gap-2 text-xs font-black text-emerald-800 pb-3 border-b border-slate-100">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>تجربیات قابل انتقال از «{unitA.name}» به «{unitB.name}»</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-600 leading-relaxed list-disc list-inside">
              <li>استقرار ثبت منظم و شفاف شاخص‌های انضباطی و رفتاری با الگوی {unitA.name}.</li>
              <li>برگزاری کارگاه‌های تبادل تجربه با حضور کارکنان برتر {unitA.name}.</li>
              <li>استانداردسازی نظارت مستمر و بازخورد فصلی به پرسنل.</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 space-y-3">
            <div className="flex items-center gap-2 text-xs font-black text-blue-800 pb-3 border-b border-slate-100">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
              <span>تجربیات قابل انتقال از «{unitB.name}» به «{unitA.name}»</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-600 leading-relaxed list-disc list-inside">
              <li>بهره‌گیری از تجربیات مدیریت شرایط پرفشار میدانی در {unitB.name}.</li>
              <li>اجرای روش‌های کاهش استرس شغلی و تقویت روحیه تیمی در شیفت‌ها.</li>
              <li>بهبود سازوکارهای انگیزشی متناسب با شرایط و سختی خدمت.</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
