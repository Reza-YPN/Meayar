import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Target,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  competencyService,
  Duty,
  Competency,
  CompetencyLevel,
  ProficiencyLevel,
} from '../../services/competencyService';
import { cn } from '../../lib/utils';

interface SimpleExtractedCompetenciesStepProps {
  selectedJobId: string;
  onSelectJob: (jobId: string) => void;
  onNextStep: () => void;
  onPrevStep: () => void;
  readOnly?: boolean;
}

const PROFICIENCY_NAMES: Record<ProficiencyLevel, string> = {
  1: 'سطح ۱ · مقدماتی',
  2: 'سطح ۲ · در حال توسعه',
  3: 'سطح ۳ · تسلط پایه',
  4: 'سطح ۴ · تسلط کامل',
  5: 'سطح ۵ · خبرگی و الگو',
};

const LEVEL_LABELS: Record<CompetencyLevel, string> = {
  individual: 'سطح فردی',
  team: 'سطح تیمی',
  organizational: 'سطح سازمانی',
  social: 'سطح اجتماعی',
};

export function SimpleExtractedCompetenciesStep({
  selectedJobId,
  onSelectJob,
  onNextStep,
  onPrevStep,
}: SimpleExtractedCompetenciesStepProps) {
  const jobs = useMemo(() => competencyService.getJobs(), []);
  const [filterType, setFilterType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const currentJob = useMemo(() => {
    return jobs.find((j) => j.id === selectedJobId) || jobs[0] || null;
  }, [jobs, selectedJobId]);

  const duties: Duty[] = useMemo(() => {
    if (!currentJob) return [];
    return competencyService.getDutiesByJob(currentJob.id);
  }, [currentJob]);

  const rawCompetencies: Competency[] = useMemo(() => {
    if (!currentJob) return [];
    return competencyService.getCompetenciesByJob(currentJob.id);
  }, [currentJob]);

  const filteredCompetencies = useMemo(() => {
    return rawCompetencies.filter((c) => {
      const q = searchQuery.toLowerCase();
      const matchSearch =
        c.title.toLowerCase().includes(q) ||
        (c.description && c.description.toLowerCase().includes(q)) ||
        (c.evaluationCriteria && c.evaluationCriteria.toLowerCase().includes(q));
      const matchType = filterType === 'all' || c.type === filterType;
      return matchSearch && matchType;
    });
  }, [rawCompetencies, searchQuery, filterType]);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = (expand: boolean) => {
    const next: Record<string, boolean> = {};
    filteredCompetencies.forEach((c) => {
      next[c.id] = expand;
    });
    setExpandedIds(next);
  };

  const typeLabel = (type: Competency['type']) =>
    type === 'core' ? 'محوری' : type === 'specialized' ? 'تخصصی' : 'عمومی';

  return (
    <div className="space-y-5">
      {/* Clean Job Picker & Stats Strip */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>گام دوم · شایستگی‌های استخراج‌شده از {duties.length} وظیفه</span>
            <span aria-hidden="true">·</span>
            <span className="font-bold text-emerald-700 tabular-nums">{rawCompetencies.length} شایستگی</span>
          </div>
          <h2 className="text-base font-black text-slate-900">
            {currentJob?.title}
          </h2>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <select
            value={currentJob?.id || ''}
            onChange={(e) => onSelectJob(e.target.value)}
            className="w-full sm:w-64 bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold rounded-xl py-2 px-3 focus:outline-none focus:border-emerald-500"
          >
            {jobs.map((job) => (
              <option key={job.id} value={job.id}>
                {job.title} ({job.department})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="جستجوی شایستگی یا معیار سنجش..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-3 pr-10 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-500 bg-slate-50/50"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap justify-between md:justify-end">
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100/90 rounded-xl overflow-x-auto">
              {[
                { id: 'all', label: `همه (${rawCompetencies.length})` },
                { id: 'core', label: `محوری (${rawCompetencies.filter((c) => c.type === 'core').length})` },
                { id: 'specialized', label: `تخصصی (${rawCompetencies.filter((c) => c.type === 'specialized').length})` },
                { id: 'general', label: `عمومی (${rawCompetencies.filter((c) => c.type === 'general').length})` },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setFilterType(t.id)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer',
                    filterType === t.id
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => toggleAll(true)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
              >
                باز کردن همه
              </button>
              <button
                type="button"
                onClick={() => toggleAll(false)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
              >
                بستن همه
              </button>
            </div>
          </div>
        </div>

        {/* Collapsible Accordion List of Extracted Competencies */}
        <div className="rounded-xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
          {filteredCompetencies.map((comp, idx) => {
            const relatedDuty = duties.find((d) => d.id === comp.dutyId);
            const profLabel = PROFICIENCY_NAMES[comp.proficiencyLevel] || PROFICIENCY_NAMES[3];
            const levelLabel = LEVEL_LABELS[comp.level] || LEVEL_LABELS.individual;
            const isOpen = !!expandedIds[comp.id];

            return (
              <div key={comp.id} className="bg-white">
                <button
                  type="button"
                  onClick={() => toggleItem(comp.id)}
                  className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors cursor-pointer text-right"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-black text-slate-900 truncate">
                        {comp.title}
                      </h4>
                      <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5 flex-wrap">
                        <span>{typeLabel(comp.type)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{profLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{levelLabel}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-mono font-black text-emerald-700 tabular-nums">
                      هدف {comp.expectedScore}٪
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-2 border-t border-slate-100 bg-slate-50/50 space-y-3 animate-in fade-in duration-150">
                    {comp.description && (
                      <p className="text-xs text-slate-600 leading-relaxed pr-9">
                        {comp.description}
                      </p>
                    )}

                    <div className="mr-9 grid grid-cols-1 md:grid-cols-2 gap-3">
                      {relatedDuty && (
                        <div className="bg-white rounded-xl p-3 border border-slate-200/80 text-xs">
                          <span className="text-[11px] font-bold text-slate-400 block mb-0.5">
                            استخراج‌شده از وظیفه:
                          </span>
                          <span className="font-bold text-slate-800">{relatedDuty.title}</span>
                        </div>
                      )}

                      {comp.evaluationCriteria && (
                        <div className="bg-white rounded-xl p-3 border border-slate-200/80 text-xs flex items-start gap-2">
                          <Target className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <div>
                            <span className="text-[11px] font-bold text-slate-400 block mb-0.5">
                              معیار سنجش و رفتار مورد انتظار:
                            </span>
                            <span className="font-bold text-slate-800 leading-relaxed">
                              {comp.evaluationCriteria}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {filteredCompetencies.length === 0 && (
            <div className="text-center py-10 text-slate-400 text-xs">
              هیچ شایستگی‌ای مطابق با فیلتر یافت نشد.
            </div>
          )}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          type="button"
          onClick={onPrevStep}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به شرح شغل‌ها</span>
        </button>

        <button
          type="button"
          onClick={onNextStep}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition cursor-pointer"
        >
          <span>مرحله ۳: شاخص‌های ارزیابی عملکرد</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
