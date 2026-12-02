import React, { useState, useMemo } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  Search,
  Maximize2,
  Minimize2,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Target,
} from 'lucide-react';
import {
  Employee,
  Job,
  Duty,
  Competency,
  CompetencyEvaluation,
  ProficiencyLevel,
  CompetencyLevel,
} from '../../services/competencyService';
import { getPersianImpact, getPersianLevel } from '../../utils/exportUtils';
import { cn } from '../../lib/utils';

interface DynamicCompetencyTreeProps {
  employee: Employee;
  job?: Job;
  duties: Duty[];
  competencies: Competency[];
  evaluations: CompetencyEvaluation[];
  lastUpdatedCompId?: string | null;
}

type TreeGrouping = 'duty' | 'functional' | 'proficiency';
type FilterStatus = 'all' | 'strength' | 'gap';

const PROFICIENCY_NAMES: Record<number, string> = {
  5: 'سطح ۵ · خبرگی و الگوی سازمانی',
  4: 'سطح ۴ · تسلط کامل و پیشرفته',
  3: 'سطح ۳ · تسلط پایه و استاندارد',
  2: 'سطح ۲ · در حال توسعه و بهبود',
  1: 'سطح ۱ · مقدماتی و آشنایی',
};

export function DynamicCompetencyTree({
  employee,
  job,
  duties,
  competencies,
  evaluations,
  lastUpdatedCompId,
}: DynamicCompetencyTreeProps) {
  const [grouping, setGrouping] = useState<TreeGrouping>('duty');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [collapsedNodes, setCollapsedNodes] = useState<Record<string, boolean>>({});
  const [selectedCompForDetail, setSelectedCompForDetail] = useState<Competency | null>(null);

  const toggleNode = (nodeId: string) => {
    setCollapsedNodes((prev) => ({ ...prev, [nodeId]: !prev[nodeId] }));
  };

  const expandAll = () => setCollapsedNodes({});
  const collapseAll = () => {
    const map: Record<string, boolean> = {};
    duties.forEach((d) => { map[`duty_${d.id}`] = true; });
    [5, 4, 3, 2, 1].forEach((l) => { map[`prof_${l}`] = true; });
    ['individual', 'team', 'organizational', 'social'].forEach((f) => { map[`func_${f}`] = true; });
    setCollapsedNodes(map);
  };

  const getEval = (compId: string) => evaluations.find((e) => e.competencyId === compId);

  const filteredCompetencies = useMemo(() => {
    return competencies.filter((c) => {
      const ev = getEval(c.id);
      const score = ev?.score ?? 0;
      const isStrength = score - c.expectedScore >= 0;

      if (filterStatus === 'strength' && !isStrength) return false;
      if (filterStatus === 'gap' && isStrength) return false;

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchTitle = c.title.toLowerCase().includes(query);
        const matchDesc = c.description?.toLowerCase().includes(query);
        const matchDuty = duties.find((d) => d.id === c.dutyId)?.title.toLowerCase().includes(query);
        if (!matchTitle && !matchDesc && !matchDuty) return false;
      }
      return true;
    });
  }, [competencies, evaluations, filterStatus, searchQuery, duties]);

  const totalEvaluated = competencies.filter((c) => getEval(c.id) !== undefined).length;
  const strengthCount = competencies.filter((c) => {
    const ev = getEval(c.id);
    return ev && ev.score >= c.expectedScore;
  }).length;
  const gapCount = totalEvaluated - strengthCount;
  const avgScore =
    totalEvaluated > 0
      ? Math.round(competencies.reduce((acc, c) => acc + (getEval(c.id)?.score || 0), 0) / totalEvaluated)
      : 0;

  return (
    <div className="space-y-5" dir="rtl">
      {/* Controls Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl overflow-x-auto">
          {[
            { id: 'duty', label: 'بر اساس وظایف شغل' },
            { id: 'functional', label: 'بر اساس لایه کارکردی' },
            { id: 'proficiency', label: 'بر اساس سطح تسلط' },
          ].map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGrouping(g.id as TreeGrouping)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer',
                grouping === g.id ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              )}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <input
              type="text"
              placeholder="جستجو در شایستگی‌ها..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-44 md:w-52 bg-slate-50 border border-slate-200 rounded-xl pr-8 pl-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-2.5" />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as FilterStatus)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-700 focus:outline-none focus:border-emerald-500"
          >
            <option value="all">همه شایستگی‌ها</option>
            <option value="strength">نقاط قوت (+)</option>
            <option value="gap">دارای شکاف (-)</option>
          </select>

          <div className="flex items-center gap-1 border-r border-slate-200 pr-2">
            <button
              type="button"
              onClick={expandAll}
              className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer"
              title="باز کردن همه شاخه‌ها"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">گسترش</span>
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer"
              title="بستن همه شاخه‌ها"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">بستن</span>
            </button>
          </div>
        </div>
      </div>

      {/* Clean White Root Summary Strip */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center font-black text-base shrink-0">
            {employee.name[0]}
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-black text-slate-900">
              {employee.rank} {employee.name}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              {job?.title || 'عنوان شغلی'} · {employee.unit} · کد {employee.personnelCode}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5 text-xs tabular-nums flex-wrap">
          <div>
            <span className="text-slate-400 block text-[11px]">میانگین امتیاز</span>
            <strong className="text-base font-mono font-black text-emerald-700">{avgScore}٪</strong>
          </div>
          <div className="h-7 w-px bg-slate-200 hidden sm:block" />
          <div>
            <span className="text-slate-400 block text-[11px]">نقاط قوت</span>
            <strong className="text-base font-mono font-black text-slate-900">{strengthCount} مورد</strong>
          </div>
          <div className="h-7 w-px bg-slate-200 hidden sm:block" />
          <div>
            <span className="text-slate-400 block text-[11px]">نیازمند ارتقا</span>
            <strong className="text-base font-mono font-black text-rose-700">{gapCount} مورد</strong>
          </div>
        </div>
      </div>

      {/* Collapsible Tree Branches */}
      <div className="space-y-4">
        {grouping === 'duty' &&
          duties.map((duty, dIdx) => {
            const dutyComps = filteredCompetencies.filter((c) => c.dutyId === duty.id);
            if (dutyComps.length === 0 && searchQuery) return null;
            const isCollapsed = !!collapsedNodes[`duty_${duty.id}`];
            const evaluatedDutyComps = dutyComps.filter((c) => getEval(c.id) !== undefined);
            const dutyAvg =
              evaluatedDutyComps.length > 0
                ? Math.round(
                    evaluatedDutyComps.reduce((acc, c) => acc + (getEval(c.id)?.score || 0), 0) /
                      evaluatedDutyComps.length
                  )
                : 0;

            return (
              <div key={duty.id} className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleNode(`duty_${duty.id}`)}
                  className="w-full p-4 hover:bg-slate-50/70 cursor-pointer flex items-center justify-between gap-3 transition text-right"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center font-mono font-black text-xs shrink-0">
                      {dIdx + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-black text-slate-900 truncate">
                        {duty.title}
                      </h3>
                      <span className="text-[11px] text-slate-500">
                        {dutyComps.length} شایستگی مرتبط
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 tabular-nums">
                    {dutyAvg > 0 && (
                      <span className={cn('text-xs font-mono font-black', dutyAvg >= 85 ? 'text-emerald-700' : 'text-amber-700')}>
                        میانگین {dutyAvg}٪
                      </span>
                    )}
                    <ChevronDown className={cn('w-4 h-4 text-slate-400 transition-transform', !isCollapsed && 'rotate-180')} />
                  </div>
                </button>

                {!isCollapsed && (
                  <div className="p-4 pt-2 border-t border-slate-100 space-y-4 bg-slate-50/40">
                    {duty.formula && (
                      <div className="p-3 bg-white border border-slate-200/80 rounded-xl text-xs text-slate-700 flex items-center gap-2">
                        <Target className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>فرمول سنجه (KPI): {duty.formula}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {dutyComps.map((comp) => (
                        <CompetencyTreeNodeCard
                          key={comp.id}
                          comp={comp}
                          evalData={getEval(comp.id)}
                          isRecentlyUpdated={lastUpdatedCompId === comp.id}
                          onSelect={() => setSelectedCompForDetail(comp)}
                        />
                      ))}
                    </div>

                    {dutyComps.length === 0 && (
                      <p className="text-xs text-slate-400 py-3 text-center">
                        شایستگی منطبق با فیلتر یافت نشد.
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}

        {grouping === 'functional' &&
          (['individual', 'team', 'organizational', 'social'] as CompetencyLevel[]).map((funcLevel) => {
            const layerComps = filteredCompetencies.filter((c) => c.level === funcLevel);
            if (layerComps.length === 0 && searchQuery) return null;
            const isCollapsed = !!collapsedNodes[`func_${funcLevel}`];

            return (
              <div key={funcLevel} className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleNode(`func_${funcLevel}`)}
                  className="w-full p-4 hover:bg-slate-50/70 cursor-pointer flex items-center justify-between gap-3 transition text-right"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                      <Layers className="w-4 h-4" />
                    </div>
                    <h3 className="text-xs sm:text-sm font-black text-slate-900">
                      {getPersianLevel(funcLevel)} ({layerComps.length} شایستگی)
                    </h3>
                  </div>

                  <ChevronDown className={cn('w-4 h-4 text-slate-400 transition-transform', !isCollapsed && 'rotate-180')} />
                </button>

                {!isCollapsed && (
                  <div className="p-4 border-t border-slate-100 bg-slate-50/40">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {layerComps.map((comp) => (
                        <CompetencyTreeNodeCard
                          key={comp.id}
                          comp={comp}
                          evalData={getEval(comp.id)}
                          isRecentlyUpdated={lastUpdatedCompId === comp.id}
                          onSelect={() => setSelectedCompForDetail(comp)}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

        {grouping === 'proficiency' &&
          ([5, 4, 3, 2, 1] as ProficiencyLevel[]).map((profLevel) => {
            const profComps = filteredCompetencies.filter((c) => c.proficiencyLevel === profLevel);
            if (profComps.length === 0 && searchQuery) return null;
            const isCollapsed = !!collapsedNodes[`prof_${profLevel}`];

            return (
              <div key={profLevel} className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleNode(`prof_${profLevel}`)}
                  className="w-full p-4 hover:bg-slate-50/70 cursor-pointer flex items-center justify-between gap-3 transition text-right"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center font-mono font-black text-xs shrink-0">
                      {profLevel}
                    </span>
                    <h3 className="text-xs sm:text-sm font-black text-slate-900">
                      {PROFICIENCY_NAMES[profLevel]} ({profComps.length} شایستگی)
                    </h3>
                  </div>

                  <ChevronDown className={cn('w-4 h-4 text-slate-400 transition-transform', !isCollapsed && 'rotate-180')} />
                </button>

                {!isCollapsed && (
                  <div className="p-4 border-t border-slate-100 bg-slate-50/40">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {profComps.map((comp) => (
                        <CompetencyTreeNodeCard
                          key={comp.id}
                          comp={comp}
                          evalData={getEval(comp.id)}
                          isRecentlyUpdated={lastUpdatedCompId === comp.id}
                          onSelect={() => setSelectedCompForDetail(comp)}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
      </div>

      {/* Competency Detail Modal */}
      {selectedCompForDetail && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <span className="text-[11px] font-bold text-emerald-700">شناسنامه شایستگی</span>
                <h3 className="text-sm sm:text-base font-black text-slate-900 mt-0.5">
                  {selectedCompForDetail.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCompForDetail(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-black cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-2 tabular-nums">
                <div className="flex justify-between items-center text-slate-600">
                  <span>سطح کارکرد:</span>
                  <strong className="text-slate-900">{getPersianLevel(selectedCompForDetail.level)}</strong>
                </div>
                <div className="flex justify-between items-center text-slate-600">
                  <span>سطح اثرگذاری:</span>
                  <strong className="text-slate-900">{getPersianImpact(selectedCompForDetail.impact)}</strong>
                </div>
                <div className="flex justify-between items-center text-slate-600">
                  <span>سطح تسلط مورد انتظار:</span>
                  <strong className="text-slate-900">سطح {selectedCompForDetail.proficiencyLevel} از ۵</strong>
                </div>
                <div className="flex justify-between items-center text-slate-600">
                  <span>نمره هدف:</span>
                  <strong className="text-emerald-700 font-mono font-black">{selectedCompForDetail.expectedScore}٪</strong>
                </div>
              </div>

              {selectedCompForDetail.description && (
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
                  <span className="text-[11px] font-bold text-slate-400 block mb-1">تعاریف رفتاری:</span>
                  <p className="text-slate-800 leading-relaxed">{selectedCompForDetail.description}</p>
                </div>
              )}

              {selectedCompForDetail.evaluationCriteria && (
                <div className="bg-emerald-50/50 p-3.5 rounded-xl border border-emerald-200/70">
                  <span className="text-[11px] font-bold text-emerald-700 block mb-1">معیار ارزیابی و شواهد سنجش (KPI):</span>
                  <p className="text-slate-900 font-bold leading-relaxed">{selectedCompForDetail.evaluationCriteria}</p>
                </div>
              )}

              {(() => {
                const ev = getEval(selectedCompForDetail.id);
                return ev ? (
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[11px] font-bold text-slate-500">نمره ثبت‌شده ارزیاب:</span>
                      <span className="text-xs font-mono font-black text-slate-900">{ev.score} از ۱۰۰</span>
                    </div>
                    {ev.notes && <p className="text-slate-700 text-xs">{ev.notes}</p>}
                  </div>
                ) : null;
              })()}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedCompForDetail(null)}
                className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-5 py-2 rounded-xl transition cursor-pointer"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CompetencyTreeNodeCard({
  comp,
  evalData,
  isRecentlyUpdated,
  onSelect,
}: {
  comp: Competency;
  evalData?: CompetencyEvaluation;
  isRecentlyUpdated?: boolean;
  onSelect: () => void;
}) {
  const actualScore = evalData?.score ?? 0;
  const isEvaluated = evalData !== undefined;
  const gap = actualScore - comp.expectedScore;
  const isStrength = gap >= 0;

  return (
    <div
      onClick={onSelect}
      className={cn(
        'p-4 rounded-xl border transition-all cursor-pointer space-y-3',
        isRecentlyUpdated
          ? 'ring-2 ring-emerald-500 bg-emerald-50/50 border-emerald-400'
          : 'bg-white hover:border-emerald-400/70 border-slate-200/90'
      )}
    >
      <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
        <span>{getPersianImpact(comp.impact)}</span>
        <span className="tabular-nums">سطح {comp.proficiencyLevel}/۵</span>
      </div>

      <h4 className="font-black text-xs text-slate-900 leading-snug line-clamp-2">{comp.title}</h4>

      <div className="space-y-1.5 tabular-nums">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-slate-500">هدف: {comp.expectedScore}٪</span>
          <span className={cn('font-mono font-black', !isEvaluated ? 'text-slate-400' : isStrength ? 'text-emerald-700' : 'text-rose-700')}>
            {isEvaluated ? `${actualScore}٪` : 'ثبت‌نشده'}
          </span>
        </div>

        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
          <div
            className={cn('h-full rounded-full', !isEvaluated ? 'bg-slate-300' : isStrength ? 'bg-emerald-600' : 'bg-rose-500')}
            style={{ width: `${Math.min(100, Math.max(4, actualScore))}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between pt-1 text-[11px] font-bold">
        {isEvaluated ? (
          <span className={cn('flex items-center gap-1', isStrength ? 'text-emerald-700' : 'text-rose-700')}>
            {isStrength ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
            {gap >= 0 ? `+${gap} مطلوب` : `${gap} شکاف`}
          </span>
        ) : (
          <span className="text-slate-400">در انتظار ارزیابی</span>
        )}

        <span className="text-slate-500 hover:text-emerald-700 flex items-center gap-0.5">
          جزئیات <ChevronLeft className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
}
