import React, { useState, useEffect, useRef } from 'react';
import { PerformancePrintPreviewModal, PrintPreviewButton } from '../../components/performance/PerformancePrintPreviewModal';
import {
  FileSpreadsheet,
  Printer,
  Sparkles,
  BookOpen,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
} from 'recharts';
import {
  competencyService,
  CompetencyLevel,
  CompetencyImpact,
  CompetencyEvaluation,
  Employee,
} from '../../services/competencyService';
import { exportCompetencyMatrixToExcel, printCompetencyReport, getPersianImpact, getPersianLevel } from '../../utils/exportUtils';
import { DynamicCompetencyTree } from '../../components/competency/DynamicCompetencyTree';
import { cn } from '../../lib/utils';

const FUNCTIONAL_LEVELS: { id: CompetencyLevel; label: string; desc: string }[] = [
  { id: 'individual', label: 'فردی (Individual)', desc: 'مهارت، دانش و انگیزش فردی' },
  { id: 'team', label: 'گروهی (Team)', desc: 'هماهنگی و تعاملات تیمی' },
  { id: 'organizational', label: 'سازمانی (Organizational)', desc: 'فرآیندها و سیستم‌های سازمانی' },
  { id: 'social', label: 'اجتماعی (Social)', desc: 'خدمت‌رسانی و تکریم مردم' },
];

const IMPACT_LEVELS: { id: CompetencyImpact; label: string; desc: string }[] = [
  { id: 'input', label: '۱. درون‌داد (Input)', desc: 'آمادگی و دانش اولیه' },
  { id: 'process', label: '۲. فرآیند (Process)', desc: 'اجرا و متدولوژی' },
  { id: 'product', label: '۳. محصول (Product)', desc: 'مستندسازی و ادله' },
  { id: 'output', label: '۴. برون‌داد (Output)', desc: 'واکنش سریع و دستاورد' },
  { id: 'outcome', label: '۵. پیامد (Outcome)', desc: 'امنیت پایدار و رضایت عمومی' },
];

const PROFICIENCY_LABELS: Record<number, string> = {
  1: 'مقدماتی و آشنایی',
  2: 'در حال توسعه',
  3: 'تسلط پایه و مستقل',
  4: 'تسلط کامل و پیشرفته',
  5: 'خبرگی و الگوی سازمانی',
};

type ViewMode = 'tree' | 'radar' | 'matrix' | 'profile' | 'productivity' | 'idp';

export function MyCompetencyMatrixPage() {
  const [employees, setEmployees] = useState<Employee[]>(competencyService.getEmployees());
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>('e1');
  const [viewMode, setViewMode] = useState<ViewMode>('tree');
  const [radarFilter, setRadarFilter] = useState<'all' | 'strengths' | 'gaps'>('all');
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const [evaluations, setEvaluations] = useState<CompetencyEvaluation[]>(competencyService.getAllEvaluations());
  const [lastSyncTime, setLastSyncTime] = useState<string>(new Date().toLocaleTimeString('fa-IR'));
  const [lastUpdatedCompId, setLastUpdatedCompId] = useState<string | null>(null);
  const [syncAlert, setSyncAlert] = useState<string | null>(null);

  const [aiAnalysis, setAiAnalysis] = useState<any>(null);
  const [loadingAi, setLoadingAi] = useState<boolean>(false);
  const printableRef = useRef<HTMLDivElement>(null);
  const [isPrintPreviewOpen, setIsPrintPreviewOpen] = useState<boolean>(false);

  const employee = employees.find((e) => e.id === selectedEmployeeId) || employees[0];
  const job = competencyService.getJobById(employee?.jobId || '');
  const duties = competencyService.getDutiesByJob(employee?.jobId || '');
  const competencies = competencyService.getCompetenciesByJob(employee?.jobId || '');
  const employeeEvals = evaluations.filter((e) => e.employeeId === employee?.id);
  const productivitySummary = competencyService.getEmployeeProductivitySummary(employee?.id || '');

  useEffect(() => {
    const unsubscribe = competencyService.subscribe((eventType, payload) => {
      setEvaluations(competencyService.getAllEvaluations());
      setEmployees(competencyService.getEmployees());
      const nowStr = new Date().toLocaleTimeString('fa-IR');
      setLastSyncTime(nowStr);

      if (eventType === 'evaluation_updated' && payload?.employeeId === selectedEmployeeId) {
        setLastUpdatedCompId(payload?.competencyId || null);
        setSyncAlert(`تغییرات نمره ارزیاب در ساعت ${nowStr} دریافت و اعمال شد.`);
        setTimeout(() => {
          setSyncAlert(null);
          setLastUpdatedCompId(null);
        }, 5000);
      }
    });

    const handleWindowLiveEvent = () => {
      setEvaluations(competencyService.getAllEvaluations());
      setLastSyncTime(new Date().toLocaleTimeString('fa-IR'));
    };

    window.addEventListener('competency_live_update', handleWindowLiveEvent);
    return () => {
      unsubscribe();
      window.removeEventListener('competency_live_update', handleWindowLiveEvent);
    };
  }, [selectedEmployeeId]);

  useEffect(() => {
    if (employee) {
      setLoadingAi(true);
      competencyService.fetchAIAnalysis(employee.id).then((res) => {
        setAiAnalysis(res);
        setLoadingAi(false);
      });
    }
  }, [selectedEmployeeId]);

  const toggleExpand = (key: string) => {
    setExpandedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleExportExcel = () => {
    exportCompetencyMatrixToExcel({
      jobs: competencyService.getJobs(),
      duties: competencyService.getAllDuties(),
      competencies,
      employees,
      evaluations,
      selectedJobTitle: job?.title,
      selectedEmployee: employee,
    });
  };

  const handlePrintReport = () => {
    if (!employee) return;
    const prod = productivitySummary;
    const tableRows = competencies
      .map((c, i) => {
        const ev = employeeEvals.find((e) => e.competencyId === c.id);
        const score = ev?.score || 0;
        const gap = score > 0 ? score - c.expectedScore : 0;
        const statusBadge =
          score === 0
            ? '<span class="badge badge-warning">ارزیابی‌نشده</span>'
            : gap >= 0
            ? '<span class="badge badge-success">منطبق (' + (gap > 0 ? '+' + gap : '0') + ')</span>'
            : '<span class="badge badge-danger">شکاف (' + gap + ')</span>';

        return `
        <tr>
          <td style="text-align: center;">${i + 1}</td>
          <td><strong>${c.title}</strong></td>
          <td>${getPersianLevel(c.level)}</td>
          <td>${getPersianImpact(c.impact)}</td>
          <td style="text-align: center;">سطح ${c.proficiencyLevel} از ۵</td>
          <td style="text-align: center;"><strong>${c.expectedScore}٪</strong></td>
          <td style="text-align: center; font-weight: bold; color: ${score >= c.expectedScore ? '#166534' : '#9f1239'};">${score > 0 ? score + '٪' : '-'}</td>
          <td style="text-align: center;">${statusBadge}</td>
          <td><small>${ev?.notes || c.evaluationCriteria || '-'}</small></td>
        </tr>
      `;
      })
      .join('');

    const html = `
      <div class="person-badge-box">
        <div><span>نام پرسنل:</span> <strong>${employee.name}</strong></div>
        <div><span>کد پرسنلی:</span> <strong>${employee.personnelCode}</strong></div>
        <div><span>درجه / رتبه:</span> <strong>${employee.rank}</strong></div>
        <div><span>ردیف شغلی:</span> <strong>${job?.title || '-'}</strong></div>
        <div><span>یگان خدمتی:</span> <strong>${employee.unit}</strong></div>
        <div><span>شاخص کل بهره‌وری:</span> <strong style="color: #166534;">${prod?.productivityIndex || 0}٪</strong></div>
        <div><span>تعداد شایستگی‌ها:</span> <strong>${competencies.length} مورد</strong></div>
        <div><span>آخرین همگام‌سازی:</span> <strong>${lastSyncTime}</strong></div>
      </div>

      <h4 style="margin: 12px 0 6px; font-weight: bold; color: #0f172a;">کارنامه جامع شایستگی و ارزیابی عملکرد فراجا</h4>
      <table>
        <thead>
          <tr>
            <th style="width: 5%;">ردیف</th>
            <th style="width: 25%;">عنوان شایستگی</th>
            <th style="width: 12%;">سطح کارکرد</th>
            <th style="width: 14%;">سطح اثرگذاری</th>
            <th style="width: 9%;">سطح تسلط</th>
            <th style="width: 9%;">نمره هدف</th>
            <th style="width: 9%;">نمره مکتسبه</th>
            <th style="width: 9%;">وضعیت</th>
            <th style="width: 18%;">ملاحظات و معیار</th>
          </tr>
        </thead>
        <tbody>${tableRows}</tbody>
      </table>
    `;
    printCompetencyReport(`کارنامه_شایستگی_${employee?.name}`, html);
  };

  const getBarColor = (actual: number, expected: number) => {
    if (actual === 0) return 'bg-slate-200';
    if (actual >= expected) return 'bg-emerald-600';
    if (actual >= expected - 10) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  const competenciesByProficiency = [5, 4, 3, 2, 1]
    .map((level) => ({
      level,
      label: PROFICIENCY_LABELS[level],
      items: competencies.filter((c) => c.proficiencyLevel === level),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <div ref={printableRef} className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      {syncAlert && (
        <div className="p-3 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-xl flex items-center justify-between gap-3 text-xs font-bold">
          <span>{syncAlert}</span>
          <span className="text-[11px] text-emerald-700">همگام‌سازی برخط</span>
        </div>
      )}

      {/* Compact Top Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 space-y-4">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pb-3.5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center font-black text-base shrink-0">
              {employee?.name.slice(0, 1)}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <select
                  value={selectedEmployeeId}
                  onChange={(e) => setSelectedEmployeeId(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-black text-slate-900 focus:outline-none focus:border-emerald-500"
                >
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.rank})
                    </option>
                  ))}
                </select>
                <span className="text-[11px] text-emerald-700 font-bold tabular-nums">
                  همگام · {lastSyncTime}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 tabular-nums">
                {job?.title} · کد {employee?.personnelCode} · {employee?.unit}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap print:hidden">
            <button
              type="button"
              onClick={handleExportExcel}
              className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
              <span>اکسل</span>
            </button>

            <PrintPreviewButton onClick={() => setIsPrintPreviewOpen(true)} label="پیش‌نمایش چاپ" />

            <button
              type="button"
              onClick={handlePrintReport}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>چاپ PDF</span>
            </button>
          </div>
        </div>

        {/* Clean Segmented Tabs */}
        <div className="inline-flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl overflow-x-auto max-w-full">
          {[
            { id: 'tree', label: 'درخت شایستگی' },
            { id: 'radar', label: 'رادار و تحلیل شکاف' },
            { id: 'matrix', label: 'ماتریس ۵×۴' },
            { id: 'profile', label: 'سطوح تسلط' },
            { id: 'productivity', label: 'بهره‌وری وظایف' },
            { id: 'idp', label: 'برنامه توسعه (IDP)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setViewMode(tab.id as ViewMode)}
              className={cn(
                'px-3.5 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer',
                viewMode === tab.id ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* VIEW: Dynamic Tree */}
      {viewMode === 'tree' && employee && (
        <DynamicCompetencyTree
          employee={employee}
          job={job}
          duties={duties}
          competencies={competencies}
          evaluations={employeeEvals}
          lastUpdatedCompId={lastUpdatedCompId}
        />
      )}

      {/* VIEW: Radar & Gap Analysis */}
      {viewMode === 'radar' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200/90 flex flex-col justify-between space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-sm font-black text-slate-900">رادار شایستگی‌های {employee?.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">مقایسه نمرات کسب‌شده با حدنصاب مصوب شغل</p>
                </div>
                <span className="text-xs text-slate-400 tabular-nums">{competencies.length} محور</span>
              </div>

              <div className="h-[340px] w-full" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart
                    cx="50%"
                    cy="50%"
                    outerRadius="70%"
                    data={competencies.map((c) => {
                      const ev = employeeEvals.find((e) => e.competencyId === c.id);
                      return {
                        subject: c.title.length > 22 ? c.title.slice(0, 22) + '...' : c.title,
                        fullTitle: c.title,
                        actual: ev?.score || 0,
                        expected: c.expectedScore,
                        gap: (ev?.score || 0) - c.expectedScore,
                      };
                    })}
                  >
                    <PolarGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 10, fontWeight: 600 }} />
                    <PolarRadiusAxis domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 9 }} axisLine={false} />
                    <RechartsTooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-white text-slate-800 p-3 rounded-xl shadow-md border border-slate-200 text-right text-xs space-y-1">
                              <p className="font-black text-slate-900 border-b border-slate-100 pb-1">{data.fullTitle}</p>
                              <div className="flex justify-between gap-4">
                                <span className="text-slate-500">نمره کسب‌شده:</span>
                                <span className="font-mono font-black text-emerald-700">{data.actual}٪</span>
                              </div>
                              <div className="flex justify-between gap-4">
                                <span className="text-slate-500">استاندارد مصوب:</span>
                                <span className="font-mono font-bold text-slate-700">{data.expected}٪</span>
                              </div>
                              <div className="flex justify-between gap-4 pt-1 border-t border-slate-100">
                                <span className="text-slate-500">تفاضل:</span>
                                <span className={cn('font-mono font-black', data.gap >= 0 ? 'text-emerald-700' : 'text-rose-700')}>
                                  {data.gap >= 0 ? `+${data.gap} مطلوب` : `${data.gap} شکاف`}
                                </span>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Radar
                      name="نمره کسب‌شده"
                      dataKey="actual"
                      stroke="#059669"
                      strokeWidth={2.5}
                      fill="#059669"
                      fillOpacity={0.2}
                      dot={{ r: 3.5, fill: '#059669', strokeWidth: 1.5, stroke: '#ffffff' }}
                    />
                    <Radar
                      name="استاندارد مصوب"
                      dataKey="expected"
                      stroke="#64748b"
                      strokeWidth={1.75}
                      fill="none"
                      strokeDasharray="4 4"
                      dot={{ r: 2.5, fill: '#64748b' }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="flex items-center justify-center gap-6 pt-2 border-t border-slate-100 text-xs font-bold">
                <span className="flex items-center gap-1.5 text-emerald-700">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" /> نمره کسب‌شده
                </span>
                <span className="flex items-center gap-1.5 text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-500" /> استاندارد مصوب
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-4 rounded-2xl border border-slate-200/90 space-y-1 tabular-nums">
                  <span className="text-xs text-slate-500 block">نقاط قوت و ممتاز</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-mono font-black text-emerald-700">
                      {competencies.filter((c) => (employeeEvals.find((e) => e.competencyId === c.id)?.score || 0) >= c.expectedScore).length}
                    </span>
                    <span className="text-xs text-slate-400">شایستگی</span>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-200/90 space-y-1 tabular-nums">
                  <span className="text-xs text-slate-500 block">اولویت‌های توسعه</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-mono font-black text-rose-700">
                      {competencies.filter((c) => (employeeEvals.find((e) => e.competencyId === c.id)?.score || 0) < c.expectedScore).length}
                    </span>
                    <span className="text-xs text-slate-400">دارای شکاف</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 space-y-3">
                <div className="flex items-center gap-2 text-slate-900">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <h4 className="text-sm font-black">پیشنهاد توسعه فردی</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  بر اساس الگوی راداری، نقاط قوت اصلی شما در حوزه‌های هوشیاری و تکریم ارباب‌رجوع است. دوره‌های تکمیلی برای محورهای دارای شکاف در برنامه توسعه فردی قرار دارد.
                </p>
                <button
                  type="button"
                  onClick={() => setViewMode('idp')}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>مشاهده برنامه توسعه فردی (IDP)</span>
                </button>
              </div>
            </div>
          </div>

          {/* Collapsible Gap List */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <h4 className="text-sm font-black text-slate-900">تحلیل شکاف شایستگی‌ها</h4>
              <div className="inline-flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl">
                {[
                  { id: 'all', label: `همه (${competencies.length})` },
                  {
                    id: 'strengths',
                    label: `نقاط قوت (${competencies.filter((c) => (employeeEvals.find((e) => e.competencyId === c.id)?.score || 0) >= c.expectedScore).length})`,
                  },
                  {
                    id: 'gaps',
                    label: `نیازمند ارتقا (${competencies.filter((c) => (employeeEvals.find((e) => e.competencyId === c.id)?.score || 0) < c.expectedScore).length})`,
                  },
                ].map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => setRadarFilter(btn.id as 'all' | 'strengths' | 'gaps')}
                    className={cn(
                      'px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer',
                      radarFilter === btn.id ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
                    )}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
              {competencies
                .filter((c) => {
                  const actual = employeeEvals.find((e) => e.competencyId === c.id)?.score || 0;
                  if (radarFilter === 'strengths') return actual >= c.expectedScore;
                  if (radarFilter === 'gaps') return actual < c.expectedScore;
                  return true;
                })
                .map((comp) => {
                  const ev = employeeEvals.find((e) => e.competencyId === comp.id);
                  const actual = ev?.score || 0;
                  const gap = actual - comp.expectedScore;
                  const isPositive = gap >= 0;
                  const isOpen = !!expandedItems[`gap_${comp.id}`];

                  return (
                    <div key={comp.id} className="bg-white">
                      <button
                        type="button"
                        onClick={() => toggleExpand(`gap_${comp.id}`)}
                        className="w-full px-4 py-3 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition cursor-pointer text-right"
                      >
                        <div className="min-w-0">
                          <h5 className="font-bold text-xs sm:text-sm text-slate-900 truncate">{comp.title}</h5>
                          <span className="text-[11px] text-slate-500 tabular-nums">
                            هدف {comp.expectedScore}٪ · کسب‌شده {actual}٪
                          </span>
                        </div>
                        <div className="flex items-center gap-3 shrink-0 tabular-nums">
                          <span className={cn('text-xs font-mono font-black', isPositive ? 'text-emerald-700' : 'text-rose-700')}>
                            {isPositive ? `+${gap}` : gap}
                          </span>
                          {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-4 pb-3.5 pt-2 border-t border-slate-100 bg-slate-50/50 space-y-2 text-xs">
                          {comp.description && <p className="text-slate-600">{comp.description}</p>}
                          <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                            <div className={cn('h-full rounded-full', getBarColor(actual, comp.expectedScore))} style={{ width: `${actual}%` }} />
                          </div>
                          {ev?.notes && (
                            <p className="text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200/70">
                              <strong>ارزیاب:</strong> {ev.notes}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}

      {/* VIEW: Proficiency Breakdown */}
      {viewMode === 'profile' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 tabular-nums">
            <div className="bg-white p-4 rounded-2xl border border-slate-200/90 space-y-1">
              <span className="text-xs text-slate-500 block">شاخص کل بهره‌وری</span>
              <span className="text-2xl font-mono font-black text-emerald-700">{productivitySummary?.productivityIndex || 0}٪</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200/90 space-y-1">
              <span className="text-xs text-slate-500 block">میانگین نمرات ارزیاب</span>
              <span className="text-2xl font-mono font-black text-slate-900">{productivitySummary?.avgScore || 0}</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200/90 space-y-1">
              <span className="text-xs text-slate-500 block">شایستگی‌های مسلط</span>
              <span className="text-2xl font-mono font-black text-emerald-700">{productivitySummary?.strengthCount || 0}</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200/90 space-y-1">
              <span className="text-xs text-slate-500 block">اولویت‌های ارتقا</span>
              <span className="text-2xl font-mono font-black text-rose-700">{productivitySummary?.gapCount || 0}</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-3">
            <h2 className="text-sm font-black text-slate-900 pb-2 border-b border-slate-100">
              کارنامه تفکیکی سطوح تسلط (۱ تا ۵)
            </h2>

            <div className="space-y-3">
              {competenciesByProficiency.map((group) => {
                const isGroupOpen = expandedItems[`profgrp_${group.level}`] ?? true;
                return (
                  <div key={group.level} className="rounded-xl border border-slate-200/80 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => toggleExpand(`profgrp_${group.level}`)}
                      className="w-full px-4 py-3 bg-slate-50/70 hover:bg-slate-100/70 flex items-center justify-between text-right cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm font-black text-slate-900">
                        سطح {group.level} · {group.label} ({group.items.length})
                      </span>
                      {isGroupOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                    </button>

                    {isGroupOpen && (
                      <div className="divide-y divide-slate-100">
                        {group.items.map((comp) => {
                          const evalData = employeeEvals.find((e) => e.competencyId === comp.id);
                          const actual = evalData?.score || 0;
                          const gap = actual - comp.expectedScore;
                          return (
                            <div key={comp.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div className="space-y-1">
                                <h4 className="font-bold text-xs sm:text-sm text-slate-900">{comp.title}</h4>
                                {comp.description && <p className="text-xs text-slate-500">{comp.description}</p>}
                                {evalData?.notes && <p className="text-[11px] text-slate-600">بازخورد: {evalData.notes}</p>}
                              </div>
                              <div className="flex items-center gap-3 shrink-0 tabular-nums text-xs">
                                <span className="text-slate-400">هدف {comp.expectedScore}٪</span>
                                <span className={cn('font-mono font-black', gap >= 0 ? 'text-emerald-700' : 'text-rose-700')}>
                                  {actual > 0 ? `${actual}٪` : '—'}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* VIEW: 5x4 Matrix */}
      {viewMode === 'matrix' && (
        <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-black text-sm text-slate-900">ماتریس تطابق ۵×۴ ({employee?.name})</h3>
              <p className="text-xs text-slate-500 mt-0.5">پراکندگی نمرات در ۵ سطح اثرگذاری و ۴ لایه کارکرد</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-bold">
              <span className="flex items-center gap-1.5 text-emerald-700">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" /> منطبق
              </span>
              <span className="flex items-center gap-1.5 text-rose-700">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> نیازمند تقویت
              </span>
            </div>
          </div>

          <div className="overflow-x-auto p-4">
            <table className="w-full min-w-[900px] border-collapse border border-slate-200 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="p-3 text-right text-xs font-black text-slate-700 w-40 border-l border-slate-200">
                    اثرگذاری / کارکرد
                  </th>
                  {FUNCTIONAL_LEVELS.map((fLevel) => (
                    <th key={fLevel.id} className="p-3 text-center text-xs font-black border-l border-slate-200 last:border-l-0 text-slate-800">
                      <span>{fLevel.label}</span>
                      <span className="text-[11px] font-normal text-slate-500 block mt-0.5">{fLevel.desc}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {IMPACT_LEVELS.map((impact) => (
                  <tr key={impact.id}>
                    <td className="p-3 border-l border-slate-200 bg-slate-50/50 align-top">
                      <span className="text-xs font-black text-slate-900 block">{impact.label}</span>
                      <span className="text-[11px] text-slate-500 block mt-0.5">{impact.desc}</span>
                    </td>
                    {FUNCTIONAL_LEVELS.map((fLevel) => {
                      const matched = competencies.filter((c) => c.impact === impact.id && c.level === fLevel.id);
                      return (
                        <td key={fLevel.id} className="p-2.5 border-l border-slate-200 last:border-l-0 align-top min-w-[200px]">
                          {matched.length === 0 ? (
                            <div className="h-14 flex items-center justify-center text-slate-300 text-xs">—</div>
                          ) : (
                            <div className="space-y-2">
                              {matched.map((comp) => {
                                const ev = employeeEvals.find((e) => e.competencyId === comp.id);
                                const actual = ev?.score || 0;
                                const isPassed = actual >= comp.expectedScore;
                                return (
                                  <div
                                    key={comp.id}
                                    className={cn(
                                      'p-2.5 rounded-xl border bg-white space-y-1.5',
                                      actual === 0 ? 'border-slate-200' : isPassed ? 'border-emerald-300' : 'border-rose-300'
                                    )}
                                  >
                                    <h5 className="font-bold text-xs text-slate-900 leading-snug">{comp.title}</h5>
                                    <div className="flex items-center justify-between text-[11px] tabular-nums">
                                      <span className="text-slate-400">هدف {comp.expectedScore}٪</span>
                                      <span className={cn('font-mono font-black', isPassed ? 'text-emerald-700' : 'text-rose-700')}>
                                        {actual > 0 ? `${actual}٪` : '—'}
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW: Duties Productivity */}
      {viewMode === 'productivity' && (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-black text-sm text-slate-900">سنجش عملکرد وظایف و فرمول‌های بهره‌وری</h3>
            <p className="text-xs text-slate-500 mt-0.5">{job?.title}</p>
          </div>

          <div className="rounded-xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
            {duties.map((duty, idx) => {
              const dutyComps = competencies.filter((c) => c.dutyId === duty.id);
              const dutyAvg =
                dutyComps.length > 0
                  ? Math.round(dutyComps.reduce((acc, c) => acc + (employeeEvals.find((e) => e.competencyId === c.id)?.score || 0), 0) / dutyComps.length)
                  : 0;
              const isOpen = !!expandedItems[`prod_${duty.id}`];

              return (
                <div key={duty.id} className="bg-white">
                  <button
                    type="button"
                    onClick={() => toggleExpand(`prod_${duty.id}`)}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition cursor-pointer text-right"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-6 h-6 rounded-lg bg-slate-100 text-slate-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="font-bold text-xs sm:text-sm text-slate-900 truncate">{duty.title}</span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 tabular-nums">
                      <span className="text-xs font-mono font-black text-emerald-700">{dutyAvg}٪</span>
                      {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-2 border-t border-slate-100 bg-slate-50/50 space-y-3 text-xs">
                      {duty.description && <p className="text-slate-600 leading-relaxed">{duty.description}</p>}
                      {duty.formula && (
                        <div className="bg-white border border-slate-200/80 p-3 rounded-xl">
                          <span className="text-[11px] font-bold text-slate-400 block mb-0.5">فرمول شاخص (KPI):</span>
                          <span className="font-bold text-slate-900">{duty.formula}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2 flex-wrap">
                        {dutyComps.map((c) => {
                          const ev = employeeEvals.find((e) => e.competencyId === c.id);
                          return (
                            <span key={c.id} className="bg-white border border-slate-200 px-2.5 py-1 rounded-lg text-xs text-slate-700 tabular-nums">
                              {c.title} (<strong className="text-emerald-700">{ev?.score || 0}٪</strong>)
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW: IDP */}
      {viewMode === 'idp' && (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-black text-sm text-slate-900">برنامه توسعه فردی (IDP)</h3>
              <p className="text-xs text-slate-500 mt-0.5">پیشنهادهای آموزشی متناسب با شکاف‌های {employee?.name}</p>
            </div>
          </div>

          {loadingAi ? (
            <div className="py-12 text-center text-slate-400 text-xs flex flex-col items-center gap-2">
              <Sparkles className="w-6 h-6 text-emerald-600 animate-spin" />
              <span>در حال آماده‌سازی برنامه توسعه...</span>
            </div>
          ) : aiAnalysis ? (
            <div className="space-y-5">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700">وضعیت آمادگی ارتقا</span>
                  <span className="font-black text-emerald-700">{aiAnalysis.competencyLevelText}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{aiAnalysis.productivityAnalysis}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200/80 space-y-2.5">
                  <h4 className="font-black text-xs text-emerald-800 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> نقاط قوت برجسته
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {aiAnalysis.strengths?.map((str: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200/80 space-y-2.5">
                  <h4 className="font-black text-xs text-amber-800 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600" /> اولویت‌های بهبود
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {aiAnalysis.improvementGaps?.map((gap: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                        <span>{gap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {aiAnalysis.idpRecommendations?.map((rec: any, idx: number) => (
                  <div key={idx} className="bg-slate-50/70 border border-slate-200/80 p-4 rounded-xl space-y-2">
                    <span className="text-[11px] font-bold text-emerald-700">{rec.type}</span>
                    <h5 className="font-black text-xs text-slate-900 leading-snug">{rec.title}</h5>
                    <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-200/70 space-y-0.5">
                      <div>هدف: <strong className="text-slate-800">{rec.targetSkill}</strong></div>
                      <div className="flex items-center gap-1"><Clock className="w-3 h-3" /> {rec.duration}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="py-10 text-center text-slate-400 text-xs">اطلاعات برنامه توسعه بارگذاری نشد.</div>
          )}
        </div>
      )}

      <PerformancePrintPreviewModal
        isOpen={isPrintPreviewOpen}
        onClose={() => setIsPrintPreviewOpen(false)}
        sourceRef={printableRef}
        title={`کارنامه شایستگی‌ها و نقاط قوت — ${employee?.name || ''}`}
        subtitle={`کد پرسنلی: ${employee?.personnelCode || '-'} · شغل: ${job?.title || '-'}`}
        officerName={employee?.name}
      />
    </div>
  );
}
