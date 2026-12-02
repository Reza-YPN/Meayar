import React, { useState, useMemo, useRef } from "react";
import { PerformancePrintPreviewModal, PrintPreviewButton } from "./performance/PerformancePrintPreviewModal";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";
import {
  TrendingUp,
  Award,
  Activity,
  Target,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  ChevronDown,
  ChevronUp,
  Search,
  SlidersHorizontal,
  FileSpreadsheet,
  Building2,
  RotateCcw,
} from "lucide-react";
import * as XLSX from "xlsx";
import {
  PRODUCTIVITY_KPIS,
  HISTORICAL_PERIODS,
  PRODUCTIVITY_RADAR_DIMENSIONS,
  HOURLY_PRODUCTIVITY_DATA,
  MISSION_EFFICIENCY_MATRIX,
  PRECINCT_BENCHMARKS,
  UNIT_OFFICERS_ROSTER,
  PRODUCTIVITY_ACTION_PLANS,
  SimulatorInputs,
  calculateProductivitySimulation,
} from "../data/productivityData";
import { cn } from "../lib/utils";

type ProductivityTab =
  | "overview"
  | "charts"
  | "missions"
  | "simulator"
  | "benchmarking"
  | "action_plans";

const WHITE_TOOLTIP_STYLE: React.CSSProperties = {
  backgroundColor: "#ffffff",
  borderRadius: "12px",
  border: "1px solid #e2e8f0",
  boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)",
  color: "#0f172a",
  direction: "rtl",
  textAlign: "right",
  fontSize: "12px",
};

export function ProductivityGrowthDashboard() {
  const [activeTab, setActiveTab] = useState<ProductivityTab>("overview");
  const printableRef = useRef<HTMLDivElement>(null);
  const [isPrintPreviewOpen, setIsPrintPreviewOpen] = useState(false);
  const [showTfpDetails, setShowTfpDetails] = useState(false);

  const [selectedChartMetric, setSelectedChartMetric] = useState<
    "overall" | "response" | "thefts" | "radar" | "hourly"
  >("overall");

  const [selectedMissionType, setSelectedMissionType] = useState<string>("all");
  const [missionSearchTerm, setMissionSearchTerm] = useState<string>("");
  const [expandedMissionId, setExpandedMissionId] = useState<string | null>(MISSION_EFFICIENCY_MATRIX[0]?.id ?? null);
  const [expandedPrecinctId, setExpandedPrecinctId] = useState<string | null>("p103");
  const [expandedOfficerId, setExpandedOfficerId] = useState<string | null>("off1");
  const [expandedPlanId, setExpandedPlanId] = useState<string | null>(PRODUCTIVITY_ACTION_PLANS[0]?.id ?? null);

  const [simulatorInputs, setSimulatorInputs] = useState<SimulatorInputs>({
    smartDispatchUsage: 75,
    trainingHoursPerMonth: 16,
    fleetMaintenanceQuality: 85,
    paperworkReduction: 65,
  });

  const simulationOutputs = useMemo(() => {
    return calculateProductivitySimulation(simulatorInputs);
  }, [simulatorInputs]);

  const filteredMissions = useMemo(() => {
    return MISSION_EFFICIENCY_MATRIX.filter((m) => {
      const matchType =
        selectedMissionType === "all" || m.missionType === selectedMissionType;
      const matchSearch =
        m.missionName.includes(missionSearchTerm) ||
        m.missionType.includes(missionSearchTerm);
      return matchType && matchSearch;
    });
  }, [selectedMissionType, missionSearchTerm]);

  const handleExportExcel = () => {
    const wb = XLSX.utils.book_new();

    const kpiSheetData = PRODUCTIVITY_KPIS.map((k) => ({
      "کد شاخص": k.id,
      "عنوان شاخص": k.title,
      "دسته‌بندی": k.category,
      "مقدار فعلی": `${k.currentValue} ${k.unit}`,
      "هدف مصوب فراجا": `${k.targetValue} ${k.unit}`,
      "میانگین کلانتری": `${k.stationAverage} ${k.unit}`,
      "درصد رشد": `${k.growthPercentage}٪`,
      "وضعیت": k.statusText,
    }));
    const wsKPI = XLSX.utils.json_to_sheet(kpiSheetData);
    XLSX.utils.book_append_sheet(wb, wsKPI, "شاخص‌های کلیدی");

    const trendSheetData = HISTORICAL_PERIODS.map((p) => ({
      "دوره": p.period,
      "نمره کل بهره‌وری": p.overallScore,
      "بهره‌وری عملیاتی": p.operationalProductivity,
      "بهره‌وری نیروی انسانی": p.laborProductivity,
      "بهره‌وری ناوگان و تجهیزات": p.assetUtilization,
      "زمان واکنش ۱۱۰ (دقیقه)": p.responseTimeMinutes,
      "تعداد کشف سرقت": p.theftDiscoveredCount,
      "رضایت شهروندان (٪)": p.satisfactionRate,
      "تعداد مأموریت‌ها": p.missionsCount,
      "ضریب تشویقی": p.bonusMultiplier,
    }));
    const wsTrend = XLSX.utils.json_to_sheet(trendSheetData);
    XLSX.utils.book_append_sheet(wb, wsTrend, "روند تاریخی ۵ دوره");

    const missionSheetData = MISSION_EFFICIENCY_MATRIX.map((m) => ({
      "نام مأموریت": m.missionName,
      "نوع مأموریت": m.missionType,
      "زمان استاندارد مصوب (دقیقه)": m.standardDurationMin,
      "میانگین زمان واقعی (دقیقه)": m.actualAvgDurationMin,
      "شاخص کارایی (٪)": m.efficiencyIndex,
      "تعداد انجام‌شده": m.completedCount,
      "نرخ موفقیت (٪)": m.successRate,
      "وضعیت": m.status,
    }));
    const wsMissions = XLSX.utils.json_to_sheet(missionSheetData);
    XLSX.utils.book_append_sheet(wb, wsMissions, "ماتریس مأموریت‌ها");

    XLSX.writeFile(wb, "Faraja_Productivity_Report_1405.xlsx");
  };

  return (
    <div ref={printableRef} className="space-y-5 animate-in fade-in duration-200 text-right" dir="rtl">
      {/* Top Header & Navigation */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-slate-500 flex-wrap">
              <span className="font-semibold text-emerald-700">الگوی بهره‌وری کل عوامل (TFP)</span>
              <span aria-hidden="true">·</span>
              <span>کلانتری ۱۰۳ گاندی</span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              پایش و ارتقای بهره‌وری مأموریتی، انسانی و لجستیکی
            </h2>
          </div>

          <div className="flex items-center gap-3 flex-wrap shrink-0">
            <div className="border-l border-slate-200 pl-3 text-left">
              <span className="text-[11px] text-slate-400 block">شاخص کل TFP</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-bold font-mono tabular-nums text-slate-900">۹۱.۴٪</span>
                <span className="text-[11px] font-semibold text-emerald-700">+۸.۲٪</span>
              </div>
            </div>

            <div className="flex items-center gap-2 print:hidden">
              <button
                type="button"
                onClick={handleExportExcel}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>خروجی اکسل</span>
              </button>
              <PrintPreviewButton onClick={() => setIsPrintPreviewOpen(true)} label="نسخه چاپی" />
            </div>
          </div>
        </div>

        {/* 6 Clean Segmented Tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-100/90 rounded-xl overflow-x-auto print:hidden">
          {[
            { id: "overview" as ProductivityTab, label: "کارنامه کلان TFP", icon: Activity },
            { id: "charts" as ProductivityTab, label: "نمودارهای تحلیلی", icon: TrendingUp },
            { id: "missions" as ProductivityTab, label: "ماتریس کارایی", icon: Target },
            { id: "simulator" as ProductivityTab, label: "شبیه‌ساز رشد", icon: SlidersHorizontal },
            { id: "benchmarking" as ProductivityTab, label: "رتبه‌بندی یگان‌ها", icon: Building2 },
            { id: "action_plans" as ProductivityTab, label: "پروژه‌های تحول", icon: Zap },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs transition cursor-pointer whitespace-nowrap shrink-0",
                  isActive
                    ? "bg-white text-slate-900 font-bold shadow-xs"
                    : "text-slate-600 hover:text-slate-900 font-medium"
                )}
              >
                <Icon className={cn("w-3.5 h-3.5", isActive ? "text-emerald-600" : "text-slate-400")} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRODUCTIVITY_KPIS.map((kpi) => (
              <div
                key={kpi.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">{kpi.category}</span>
                    <span className="font-mono tabular-nums font-semibold text-emerald-700 flex items-center gap-0.5">
                      {kpi.growthPercentage > 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                      {kpi.growthPercentage > 0 ? `+${kpi.growthPercentage}٪` : `${kpi.growthPercentage}٪`}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 leading-snug">{kpi.title}</h3>
                </div>

                <div className="space-y-2">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                      {kpi.currentValue}
                    </span>
                    <span className="text-xs text-slate-500">{kpi.unit}</span>
                  </div>

                  <div className="space-y-1">
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.min(
                            100,
                            Math.round(
                              kpi.id === "response_speed"
                                ? ((5.0 - kpi.currentValue) / 5.0) * 100 + 50
                                : (kpi.currentValue / kpi.targetValue) * 85
                            )
                          )}%`,
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono tabular-nums">
                      <span>هدف: {kpi.targetValue}</span>
                      <span>میانگین یگان: {kpi.stationAverage}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-emerald-700">{kpi.statusText}</span>
                  <span className="text-slate-400 truncate max-w-[150px]">{kpi.benchmarkNote}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Collapsible Methodology Card */}
          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
            <button
              type="button"
              onClick={() => setShowTfpDetails(!showTfpDetails)}
              className="w-full p-5 flex items-center justify-between gap-4 text-right hover:bg-slate-50/70 transition cursor-pointer"
            >
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  روش‌شناسی محاسبه بهره‌وری کل عوامل (TFP)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 font-mono" dir="ltr">
                  TFP = Output / (Labor × 0.55 + Capital × 0.45)
                </p>
              </div>
              {showTfpDetails ? (
                <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
              )}
            </button>

            {showTfpDetails && (
              <div className="border-t border-slate-100 bg-slate-50/40 p-5 space-y-4">
                <p className="text-xs text-slate-600 leading-relaxed">
                  شاخص بهره‌وری کل عوامل بر پایه نسبت خروجی‌های ملموس امنیتی (مأموریت‌های موفق ۱۱۰، نرخ مهار سرقت و رضایت شهروندان) به نهاده‌های انسانی (نفر-ساعت) و فیزیکی (تجهیزات و ناوگان) محاسبه می‌شود.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div>
                    <span className="text-slate-500 block">ستانده مأموریتی کل سال</span>
                    <span className="text-base font-bold font-mono tabular-nums text-slate-900 block mt-0.5">۱,۰۳۳ فقره</span>
                    <span className="text-emerald-700 font-medium">+۲۲٪ نسبت به سال قبل</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">نفر-ساعت مؤثر در میدان</span>
                    <span className="text-base font-bold font-mono tabular-nums text-slate-900 block mt-0.5">۱,۸۴۰ ساعت</span>
                    <span className="text-slate-600">۷۸.۵٪ عملیات فعال معابر</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">ضریب پاداش حاصله</span>
                    <span className="text-base font-bold font-mono tabular-nums text-emerald-700 block mt-0.5">۱.۲۴× فصلی</span>
                    <span className="text-emerald-700 font-medium">مشمول ۲ ماه ارشدیت تشویقی</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: CHARTS (CLEAN EMERALD + SLATE + WHITE TOOLTIP) */}
      {activeTab === "charts" && (
        <div className="bg-white rounded-2xl p-5 border border-slate-200/90 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                تحلیل روند شاخص‌های بهره‌وری عملیاتی
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">مقایسه عملکرد با میانگین کلانتری و استاندارد هدف</p>
            </div>

            <div className="flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl overflow-x-auto text-xs">
              {[
                { id: "overall", label: "روند نمره کل" },
                { id: "response", label: "زمان واکنش ۱۱۰" },
                { id: "thefts", label: "کشف و توقیف" },
                { id: "radar", label: "رادار شش‌گانه" },
                { id: "hourly", label: "ساعات ۲۴گانه" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedChartMetric(m.id as any)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg transition cursor-pointer whitespace-nowrap",
                    selectedChartMetric === m.id
                      ? "bg-white text-slate-900 shadow-xs font-bold"
                      : "text-slate-600 hover:text-slate-900 font-medium"
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="h-88 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {selectedChartMetric === "overall" ? (
                <AreaChart data={HISTORICAL_PERIODS} margin={{ top: 16, right: 20, left: 0, bottom: 8 }}>
                  <defs>
                    <linearGradient id="colorOverallClean" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#059669" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="period" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                  <YAxis domain={[65, 100]} axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                  <Tooltip
                    formatter={(val: any, name: any) => [
                      `${val} نمره`,
                      name === "overallScore" ? "نمره مأمور" : name === "stationAverage" ? "میانگین کلانتری" : "حدنصاب هدف",
                    ]}
                    contentStyle={WHITE_TOOLTIP_STYLE}
                  />
                  <Legend
                    verticalAlign="top"
                    height={36}
                    formatter={(val) => (
                      <span className="text-xs font-medium text-slate-700 mx-2">
                        {val === "overallScore" ? "نمره مأمور" : val === "stationAverage" ? "میانگین کلانتری" : "حدنصاب هدف"}
                      </span>
                    )}
                  />
                  <Area type="monotone" dataKey="overallScore" stroke="#059669" strokeWidth={2.5} fill="url(#colorOverallClean)" />
                  <Line type="monotone" dataKey="stationAverage" stroke="#64748b" strokeWidth={2} strokeDasharray="4 4" dot={false} />
                  <Line type="monotone" dataKey="farajaTarget" stroke="#d97706" strokeWidth={1.5} dot={false} />
                </AreaChart>
              ) : selectedChartMetric === "response" ? (
                <LineChart data={HISTORICAL_PERIODS} margin={{ top: 16, right: 20, left: 0, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="period" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                  <YAxis domain={[0, 9]} axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                  <Tooltip formatter={(val: any) => [`${val} دقیقه`, "زمان حضور"]} contentStyle={WHITE_TOOLTIP_STYLE} />
                  <Legend
                    verticalAlign="top"
                    height={36}
                    formatter={() => <span className="text-xs font-medium text-slate-700">میانگین زمان حضور سر صحنه (دقیقه)</span>}
                  />
                  <ReferenceLine
                    y={5.0}
                    label={{ value: "سقف مجاز (۵ دقیقه)", fill: "#dc2626", fontSize: 11 }}
                    stroke="#dc2626"
                    strokeDasharray="4 4"
                  />
                  <Line
                    type="monotone"
                    dataKey="responseTimeMinutes"
                    stroke="#059669"
                    strokeWidth={3}
                    dot={{ r: 5, fill: "#059669", strokeWidth: 2, stroke: "#fff" }}
                  />
                </LineChart>
              ) : selectedChartMetric === "thefts" ? (
                <BarChart data={HISTORICAL_PERIODS} margin={{ top: 16, right: 20, left: 0, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="period" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                  <Tooltip formatter={(val: any) => [`${val} فقره`, "کشف و توقیف"]} contentStyle={WHITE_TOOLTIP_STYLE} />
                  <Legend
                    verticalAlign="top"
                    height={36}
                    formatter={() => <span className="text-xs font-medium text-slate-700">تعداد کشف سرقت و دستگیری در شیفت</span>}
                  />
                  <Bar dataKey="theftDiscoveredCount" fill="#059669" radius={[8, 8, 0, 0]} maxBarSize={44} />
                </BarChart>
              ) : selectedChartMetric === "radar" ? (
                <RadarChart cx="50%" cy="50%" outerRadius="74%" data={PRODUCTIVITY_RADAR_DIMENSIONS}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="dimension" tick={{ fill: "#334155", fontSize: 11, fontWeight: 600 }} />
                  <PolarRadiusAxis domain={[0, 100]} stroke="#94a3b8" tick={{ fontSize: 10 }} />
                  <Radar name="نمره مأمور" dataKey="officerScore" stroke="#059669" strokeWidth={2.5} fill="#059669" fillOpacity={0.2} />
                  <Radar name="میانگین کلانتری" dataKey="stationAvg" stroke="#64748b" strokeWidth={1.8} strokeDasharray="4 4" fill="#64748b" fillOpacity={0.08} />
                  <Radar name="استاندارد" dataKey="farajaStandard" stroke="#d97706" strokeWidth={1.5} fill="transparent" />
                  <Tooltip formatter={(val: any, name: any) => [`${val}٪`, name]} contentStyle={WHITE_TOOLTIP_STYLE} />
                  <Legend verticalAlign="bottom" height={32} formatter={(val) => <span className="text-xs font-medium text-slate-700 mx-2">{val}</span>} />
                </RadarChart>
              ) : (
                <ComposedChart data={HOURLY_PRODUCTIVITY_DATA} margin={{ top: 16, right: 20, left: 0, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="hourRange" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
                  <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
                  <YAxis yAxisId="right" orientation="right" domain={[2, 6]} axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
                  <Tooltip
                    formatter={(val: any, name: any) => [
                      name === "missionsDensity" ? `${val} فقره` : `${val} دقیقه`,
                      name === "missionsDensity" ? "تراکم مأموریت" : "زمان واکنش",
                    ]}
                    contentStyle={WHITE_TOOLTIP_STYLE}
                  />
                  <Legend
                    verticalAlign="top"
                    height={36}
                    formatter={(val) => (
                      <span className="text-xs font-medium text-slate-700 mx-2">
                        {val === "missionsDensity" ? "تراکم مأموریت‌های ۱۱۰" : "میانگین زمان حضور (دقیقه)"}
                      </span>
                    )}
                  />
                  <Bar yAxisId="left" dataKey="missionsDensity" fill="#cbd5e1" radius={[6, 6, 0, 0]} maxBarSize={32} />
                  <Line yAxisId="right" type="monotone" dataKey="avgResponseMinutes" stroke="#059669" strokeWidth={2.5} />
                </ComposedChart>
              )}
            </ResponsiveContainer>
          </div>

          <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
            <strong className="text-slate-900">خلاصه تحلیل: </strong>
            {selectedChartMetric === "overall" && "رشد مداوم نمره بهره‌وری از ۷۸.۵ به ۹۴.۲ نشان‌دهنده پایداری عملیاتی و اثربخشی دیسپچ هوشمند است."}
            {selectedChartMetric === "response" && "زمان حضور سر صحنه به ۳.۴ دقیقه کاهش یافته و کاملاً پایین‌تر از سقف استاندارد ۵ دقیقه قرار دارد."}
            {selectedChartMetric === "thefts" && "تعداد کشف سرقت در شیفت از ۸ فقره به ۲۶ فقره افزایش یافته است."}
            {selectedChartMetric === "radar" && "در تمام ابعاد شش‌گانه، عملکرد بالاتر از حدنصاب استاندارد و میانگین یگان ثبت شده است."}
            {selectedChartMetric === "hourly" && "پیک تماس‌ها بین ساعات ۱۸ تا ۲۲ رخ می‌دهد و زمان واکنش در سطح پایدار مدیریت شده است."}
          </div>
        </div>
      )}

      {/* TAB 3: COLLAPSIBLE MISSION EFFICIENCY MATRIX */}
      {activeTab === "missions" && (
        <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                کارایی به تفکیک مأموریت‌های انتظامی ({filteredMissions.length} مورد)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">برای مشاهده انحراف زمانی و نرخ موفقیت روی هر مأموریت کلیک کنید.</p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="جستجوی مأموریت..."
                  value={missionSearchTerm}
                  onChange={(e) => setMissionSearchTerm(e.target.value)}
                  className="bg-slate-50 border border-slate-200 text-xs rounded-lg pr-8 pl-3 py-1.5 focus:outline-none focus:border-emerald-600"
                />
              </div>

              <select
                value={selectedMissionType}
                onChange={(e) => setSelectedMissionType(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800 rounded-lg px-3 py-1.5 focus:outline-none cursor-pointer"
              >
                <option value="all">همه دسته‌ها</option>
                <option value="فوریت‌های ۱۱۰">فوریت‌های ۱۱۰</option>
                <option value="گشت پیشگیرانه">گشت پیشگیرانه</option>
                <option value="عملیات ویژه">عملیات ویژه</option>
                <option value="امور قضایی">امور قضایی</option>
              </select>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredMissions.map((m) => {
              const isOpen = expandedMissionId === m.id;
              return (
                <div key={m.id}>
                  <button
                    type="button"
                    onClick={() => setExpandedMissionId(isOpen ? null : m.id)}
                    className="w-full p-4 flex items-center justify-between gap-4 text-right hover:bg-slate-50/70 transition cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">{m.missionName}</div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                        <span>{m.missionType}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{m.completedCount} فقره</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-emerald-700 font-semibold">{m.status}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-sm font-mono tabular-nums font-bold text-slate-900">
                        {m.efficiencyIndex}٪
                      </span>
                      {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 bg-slate-50/40 px-5 py-3.5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div>
                        <span className="text-[11px] text-slate-400 block">زمان استاندارد</span>
                        <span className="font-mono tabular-nums font-semibold text-slate-800">{m.standardDurationMin} دقیقه</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-400 block">میانگین واقعی</span>
                        <span className="font-mono tabular-nums font-semibold text-emerald-700">{m.actualAvgDurationMin} دقیقه</span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-400 block">انحراف زمانی</span>
                        <span className="font-mono tabular-nums font-semibold text-emerald-700">
                          {m.variancePercentage <= 0 ? `${m.variancePercentage}٪` : `+${m.variancePercentage}٪`}
                        </span>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-400 block">نرخ موفقیت</span>
                        <span className="font-mono tabular-nums font-semibold text-slate-800">{m.successRate}٪</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="p-5 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
              <span>نسبت حضور میدانی به امور ستادی</span>
              <span className="font-mono tabular-nums text-emerald-700">۷۸.۵٪ میدانی · ۲۱.۵٪ ستادی</span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden flex">
              <div className="bg-emerald-600 h-full" style={{ width: "78.5%" }} />
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: WHAT-IF PRODUCTIVITY SIMULATOR */}
      {activeTab === "simulator" && (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                شبیه‌ساز اثرگذاری متغیرهای عملیاتی بر بهره‌وری
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">پیش‌بینی بلادرنگ اثر تغییر ورودی‌ها بر نمره نهایی و زمان واکنش</p>
            </div>

            <button
              type="button"
              onClick={() =>
                setSimulatorInputs({
                  smartDispatchUsage: 75,
                  trainingHoursPerMonth: 16,
                  fleetMaintenanceQuality: 85,
                  paperworkReduction: 65,
                })
              }
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-lg transition flex items-center gap-1 cursor-pointer self-start sm:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>بازنشانی</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 divide-y divide-slate-100">
              <div className="py-3 first:pt-0 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">۱. ضریب استفاده از دیسپچ آنلاین در گشت‌ها</span>
                  <span className="font-mono tabular-nums font-bold text-emerald-700">{simulatorInputs.smartDispatchUsage}٪</span>
                </div>
                <input
                  type="range" min="20" max="100"
                  value={simulatorInputs.smartDispatchUsage}
                  onChange={(e) => setSimulatorInputs(prev => ({ ...prev, smartDispatchUsage: Number(e.target.value) }))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>

              <div className="py-3 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">۲. ساعات آموزش‌های مهارتی و راکبی در ماه</span>
                  <span className="font-mono tabular-nums font-bold text-emerald-700">{simulatorInputs.trainingHoursPerMonth} ساعت</span>
                </div>
                <input
                  type="range" min="0" max="40"
                  value={simulatorInputs.trainingHoursPerMonth}
                  onChange={(e) => setSimulatorInputs(prev => ({ ...prev, trainingHoursPerMonth: Number(e.target.value) }))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>

              <div className="py-3 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">۳. شاخص کیفیت نگهداری پیشگیرانه ناوگان (PM)</span>
                  <span className="font-mono tabular-nums font-bold text-emerald-700">{simulatorInputs.fleetMaintenanceQuality}٪</span>
                </div>
                <input
                  type="range" min="40" max="100"
                  value={simulatorInputs.fleetMaintenanceQuality}
                  onChange={(e) => setSimulatorInputs(prev => ({ ...prev, fleetMaintenanceQuality: Number(e.target.value) }))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>

              <div className="py-3 last:pb-0 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">۴. میزان کاهش بوروکراسی و فرم‌های کاغذی</span>
                  <span className="font-mono tabular-nums font-bold text-emerald-700">{simulatorInputs.paperworkReduction}٪</span>
                </div>
                <input
                  type="range" min="20" max="100"
                  value={simulatorInputs.paperworkReduction}
                  onChange={(e) => setSimulatorInputs(prev => ({ ...prev, paperworkReduction: Number(e.target.value) }))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-50/70 rounded-2xl p-5 border border-slate-200/80 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200/70 pb-3">
                <h4 className="text-sm font-bold text-slate-900">خروجی پیش‌بینی‌شده مدل</h4>
                <span className="text-xs font-semibold text-emerald-700">محاسبه آنی</span>
              </div>

              <div className="space-y-3">
                <div className="pb-3 border-b border-slate-200/70">
                  <span className="text-xs text-slate-500 block">نمره بهره‌وری پیش‌بینی‌شده</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-3xl font-bold font-mono tabular-nums text-slate-900">
                      {simulationOutputs.predictedProductivityScore}
                    </span>
                    <span className="text-xs text-slate-400">از ۱۰۰</span>
                    <span className={cn(
                      "text-xs font-bold font-mono tabular-nums mr-auto",
                      simulationOutputs.scoreDifference >= 0 ? "text-emerald-700" : "text-rose-600"
                    )}>
                      {simulationOutputs.scoreDifference >= 0 ? `+${simulationOutputs.scoreDifference}` : simulationOutputs.scoreDifference} نمره
                    </span>
                  </div>
                </div>

                <div className="pb-3 border-b border-slate-200/70">
                  <span className="text-xs text-slate-500 block">زمان پیش‌بینی‌شده حضور ۱۱۰</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-2xl font-bold font-mono tabular-nums text-emerald-700">
                      {simulationOutputs.predictedResponseTimeMin}
                    </span>
                    <span className="text-xs text-slate-500">دقیقه</span>
                    <span className="text-xs text-slate-600 mr-auto">
                      ({simulationOutputs.timeImprovementSec} ثانیه چابک‌تر)
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs pt-1">
                  <div>
                    <span className="text-slate-500 block">صرفه‌جویی ماهانه</span>
                    <span className="text-base font-bold font-mono tabular-nums text-slate-900 block mt-0.5">
                      {simulationOutputs.hoursSavedPerOfficerMonthly} ساعت
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">رتبه ارزیابی</span>
                    <span className="text-base font-bold text-emerald-700 block mt-0.5">
                      {simulationOutputs.readinessRating}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: COLLAPSIBLE BENCHMARKING (PRECINCTS & OFFICERS) */}
      {activeTab === "benchmarking" && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="text-sm font-bold text-slate-900">مقایسه تطبیقی کلانتری‌های سرکلانتری سوم</h3>
                <p className="text-xs text-slate-500 mt-0.5">کلانتری ۱۰۳ گاندی در جایگاه اول منطقه</p>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {PRECINCT_BENCHMARKS.map((p) => {
                const isOpen = expandedPrecinctId === p.id;
                return (
                  <div key={p.id} className={p.id === "p103" ? "bg-emerald-50/30" : ""}>
                    <button
                      type="button"
                      onClick={() => setExpandedPrecinctId(isOpen ? null : p.id)}
                      className="w-full p-4 flex items-center justify-between gap-4 text-right hover:bg-slate-50/70 transition cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-xs font-mono tabular-nums font-bold text-slate-500 w-5 shrink-0">
                          {p.rankInDistrict}.
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
                            {p.id === "p103" && <Award className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                            <span className="truncate">{p.precinctName}</span>
                          </div>
                          <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                            <span>{p.division}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-emerald-700 font-medium">{p.status}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-sm font-mono tabular-nums font-bold text-slate-900">
                          {p.productivityIndex}٪
                        </span>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-100 bg-slate-50/40 px-5 py-3.5 grid grid-cols-3 gap-3 text-xs">
                        <div>
                          <span className="text-[11px] text-slate-400 block">زمان واکنش ۱۱۰</span>
                          <span className="font-mono tabular-nums font-semibold text-slate-800">{p.responseTimeMinutes} دقیقه</span>
                        </div>
                        <div>
                          <span className="text-[11px] text-slate-400 block">نرخ مهار و کشف</span>
                          <span className="font-mono tabular-nums font-semibold text-slate-800">{p.clearanceRate}٪</span>
                        </div>
                        <div>
                          <span className="text-[11px] text-slate-400 block">رضایت شهروندان</span>
                          <span className="font-mono tabular-nums font-semibold text-emerald-700">{p.officerSatisfaction}٪</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="text-sm font-bold text-slate-900">کارنامه بهره‌وری پرسنل رده عملیاتی</h3>
                <p className="text-xs text-slate-500 mt-0.5">تیم گشت واکنش سریع موتوری کلانتری ۱۰۳</p>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {UNIT_OFFICERS_ROSTER.map((off) => {
                const isOpen = expandedOfficerId === off.id;
                return (
                  <div key={off.id} className={off.id === "off1" ? "bg-emerald-50/30" : ""}>
                    <button
                      type="button"
                      onClick={() => setExpandedOfficerId(isOpen ? null : off.id)}
                      className="w-full p-4 flex items-center justify-between gap-4 text-right hover:bg-slate-50/70 transition cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-xs font-mono tabular-nums font-bold text-slate-500 w-5 shrink-0">
                          {off.rankInUnit}.
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">{off.fullName}</div>
                          <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                            <span>{off.role}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-emerald-700 font-medium">{off.badge}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-sm font-mono tabular-nums font-bold text-slate-900">
                          {off.productivityScore}
                        </span>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-100 bg-slate-50/40 px-5 py-3.5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                        <div>
                          <span className="text-[11px] text-slate-400 block">کد پرسنلی</span>
                          <span className="font-mono tabular-nums font-semibold text-slate-800">{off.personnelCode}</span>
                        </div>
                        <div>
                          <span className="text-[11px] text-slate-400 block">زمان واکنش</span>
                          <span className="font-mono tabular-nums font-semibold text-slate-800">{off.responseTimeAvg} دقیقه</span>
                        </div>
                        <div>
                          <span className="text-[11px] text-slate-400 block">تعداد مأموریت</span>
                          <span className="font-mono tabular-nums font-semibold text-slate-800">{off.missionsCompleted}</span>
                        </div>
                        <div>
                          <span className="text-[11px] text-slate-400 block">ضریب پاداش</span>
                          <span className="font-mono tabular-nums font-semibold text-emerald-700">{off.bonusMultiplier}×</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: COLLAPSIBLE ACTION PLANS */}
      {activeTab === "action_plans" && (
        <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">برنامه‌های تحول و پروژه‌های ارتقای بهره‌وری</h3>
              <p className="text-xs text-slate-500 mt-0.5">{PRODUCTIVITY_ACTION_PLANS.length} پروژه مصوب</p>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {PRODUCTIVITY_ACTION_PLANS.map((plan) => {
              const isOpen = expandedPlanId === plan.id;
              return (
                <div key={plan.id}>
                  <button
                    type="button"
                    onClick={() => setExpandedPlanId(isOpen ? null : plan.id)}
                    className="w-full p-4 flex items-center justify-between gap-4 text-right hover:bg-slate-50/70 transition cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">{plan.title}</div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                        <span>{plan.term}</span>
                        <span aria-hidden="true">·</span>
                        <span>متولی: {plan.owner}</span>
                        <span aria-hidden="true">·</span>
                        <span className={plan.status === "تکمیل شده" ? "text-emerald-700 font-semibold" : "text-slate-700 font-semibold"}>
                          {plan.status}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs font-mono tabular-nums font-bold text-emerald-700">
                        {plan.progressPercentage}٪
                      </span>
                      {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 bg-slate-50/40 px-5 py-4 space-y-3 text-xs">
                      <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${plan.progressPercentage}%` }} />
                      </div>
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <span className="font-semibold text-emerald-700">اثرگذاری: {plan.expectedGrowth}</span>
                        <span className="text-slate-500">{plan.impactMetric}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <PerformancePrintPreviewModal
        isOpen={isPrintPreviewOpen}
        onClose={() => setIsPrintPreviewOpen(false)}
        sourceRef={printableRef}
        title="کارنامه جامع شاخص‌های بهره‌وری مأموریتی و انسانی (TFP)"
        subtitle="سامانه پایش و ارتقای بهره‌وری عملیاتی · کلانتری ۱۰۳ گاندی"
      />
    </div>
  );
}
