import React, { useState, useMemo } from 'react';
import {
  Search,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Target,
  Building2,
} from 'lucide-react';
import { competencyService, Job, Duty } from '../../services/competencyService';
import { cn } from '../../lib/utils';

interface SimpleJobDescriptionsStepProps {
  selectedJobId: string;
  onSelectJob: (jobId: string) => void;
  onNextStep: () => void;
  readOnly?: boolean;
}

export function SimpleJobDescriptionsStep({
  selectedJobId,
  onSelectJob,
  onNextStep,
}: SimpleJobDescriptionsStepProps) {
  const [jobs] = useState<Job[]>(competencyService.getJobs());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('all');
  const [isJobsPanelOpen, setIsJobsPanelOpen] = useState<boolean>(true);
  const [expandedDutyIds, setExpandedDutyIds] = useState<Record<string, boolean>>({});

  const departments = useMemo(() => {
    return Array.from(new Set(jobs.map((j) => j.department)));
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((j) => {
      const q = searchQuery.toLowerCase();
      const matchSearch =
        j.title.toLowerCase().includes(q) ||
        (j.category && j.category.toLowerCase().includes(q)) ||
        (j.code && j.code.toLowerCase().includes(q));
      const matchDept = selectedDept === 'all' || j.department === selectedDept;
      return matchSearch && matchDept;
    });
  }, [jobs, searchQuery, selectedDept]);

  const currentJob = useMemo(() => {
    return jobs.find((j) => j.id === selectedJobId) || jobs[0] || null;
  }, [jobs, selectedJobId]);

  const currentDuties: Duty[] = useMemo(() => {
    if (!currentJob) return [];
    return competencyService.getDutiesByJob(currentJob.id);
  }, [currentJob]);

  const currentCompetenciesCount = useMemo(() => {
    if (!currentJob) return 0;
    return competencyService.getCompetenciesByJob(currentJob.id).length;
  }, [currentJob]);

  const toggleDuty = (dutyId: string) => {
    setExpandedDutyIds((prev) => ({
      ...prev,
      [dutyId]: !prev[dutyId],
    }));
  };

  const toggleAllDuties = (expand: boolean) => {
    const next: Record<string, boolean> = {};
    currentDuties.forEach((d) => {
      next[d.id] = expand;
    });
    setExpandedDutyIds(next);
  };

  return (
    <div className="space-y-5">
      {/* Calm Collapsible Job Directory Accordion ("اسلایدی") */}
      <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <button
          type="button"
          onClick={() => setIsJobsPanelOpen((v) => !v)}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors cursor-pointer text-right"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-700 flex items-center justify-center shrink-0">
              <Building2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-sm font-black text-slate-900">فهرست مشاغل مصوب</h2>
                <span className="text-xs text-slate-400 font-mono tabular-nums">
                  ({filteredJobs.length} از {jobs.length} ردیف)
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5 truncate">
                شغل انتخابی فعلی: <strong className="text-emerald-700">{currentJob?.title || '—'}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 text-xs font-bold text-slate-500">
            <span className="hidden sm:inline">{isJobsPanelOpen ? 'بستن فهرست' : 'باز کردن فهرست مشاغل'}</span>
            {isJobsPanelOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {isJobsPanelOpen && (
          <div className="border-t border-slate-100 p-4 sm:p-5 space-y-4 bg-slate-50/40 animate-in fade-in slide-in-from-top-1 duration-150">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="relative sm:col-span-7">
                <Search className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="جستجوی نام شغل، رده یا کد سازمانی..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-3 pr-10 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-500 bg-white"
                />
              </div>

              <div className="sm:col-span-5">
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 bg-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="all">همه دوایر و بخش‌ها ({jobs.length} شغل)</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept} ({jobs.filter((j) => j.department === dept).length})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Clean Hairline Divided Job List */}
            <div className="bg-white rounded-xl border border-slate-200/80 divide-y divide-slate-100 max-h-72 overflow-y-auto">
              {filteredJobs.map((job) => {
                const isSelected = currentJob?.id === job.id;
                const dutiesCount = competencyService.getDutiesByJob(job.id).length;
                const compCount = competencyService.getCompetenciesByJob(job.id).length;

                return (
                  <button
                    key={job.id}
                    type="button"
                    onClick={() => {
                      onSelectJob(job.id);
                      setIsJobsPanelOpen(false);
                    }}
                    className={cn(
                      'w-full text-right px-4 py-3 flex items-center justify-between gap-3 transition-colors cursor-pointer',
                      isSelected ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                    )}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={cn('text-xs sm:text-sm font-black truncate', isSelected ? 'text-emerald-900' : 'text-slate-900')}>
                          {job.title}
                        </span>
                        {job.code && (
                          <span className="text-[11px] font-mono text-slate-400 shrink-0">
                            {job.code}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-2">
                        <span>{job.department}</span>
                        <span aria-hidden="true">·</span>
                        <span>{job.category || 'عملیاتی'}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 text-[11px] tabular-nums">
                      <span className="text-slate-500 hidden sm:inline">
                        {dutiesCount} وظیفه · {compCount} شایستگی
                      </span>
                      <span className={cn('font-bold', job.status === 'active' ? 'text-emerald-700' : 'text-amber-700')}>
                        {job.status === 'active' ? 'مصوب فعال' : 'پیش‌بینی'}
                      </span>
                    </div>
                  </button>
                );
              })}

              {filteredJobs.length === 0 && (
                <div className="text-center py-8 text-slate-400 text-xs">
                  شغلی با این مشخصات یافت نشد.
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Selected Job Details & Collapsible ("اسلایدی") Duties */}
      {currentJob ? (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-5">
          {/* Job Identity Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500">
                <span className="font-mono text-slate-600">{currentJob.code || currentJob.id}</span>
                <span aria-hidden="true">·</span>
                <span>{currentJob.department}</span>
                <span aria-hidden="true">·</span>
                <span className={currentJob.status === 'active' ? 'text-emerald-700 font-bold' : 'text-amber-700 font-bold'}>
                  {currentJob.status === 'active' ? 'پست مصوب فعال' : 'در انتظار تامین'}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-black text-slate-900">{currentJob.title}</h3>
              <p className="text-xs text-slate-500">
                رده تخصصی: {currentJob.category || 'عملیاتی و صیانتی فراجا'} · کلانتری ۱۰۳ گاندی
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs shrink-0">
              <button
                type="button"
                onClick={() => toggleAllDuties(true)}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition cursor-pointer"
              >
                باز کردن همه
              </button>
              <button
                type="button"
                onClick={() => toggleAllDuties(false)}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition cursor-pointer"
              >
                بستن همه
              </button>
            </div>
          </div>

          {/* Collapsible Duties List */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <h4 className="font-black text-slate-900">
                شرح وظایف مصوب ({currentDuties.length} وظیفه)
              </h4>
              <span className="text-slate-400">برای مشاهده جزئیات و سنجه روی هر ردیف کلیک کنید</span>
            </div>

            <div className="rounded-xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
              {currentDuties.map((duty, idx) => {
                const dutyCompetencies = competencyService.getCompetenciesByDuty(duty.id);
                const isOpen = !!expandedDutyIds[duty.id];

                return (
                  <div key={duty.id} className="bg-white">
                    <button
                      type="button"
                      onClick={() => toggleDuty(duty.id)}
                      className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50/80 transition-colors cursor-pointer text-right"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                          {duty.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 shrink-0 text-xs">
                        <span className="text-emerald-700 font-bold tabular-nums">
                          {dutyCompetencies.length} شایستگی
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
                        {duty.description && (
                          <p className="text-xs text-slate-600 leading-relaxed pr-9">
                            {duty.description}
                          </p>
                        )}

                        {duty.formula && (
                          <div className="bg-white rounded-xl p-3 border border-slate-200/80 text-xs flex items-start gap-2 text-slate-700 mr-9">
                            <Target className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-bold text-slate-500 block text-[11px]">فرمول و شاخص سنجش وظیفه:</span>
                              <span className="font-bold text-slate-900">{duty.formula}</span>
                            </div>
                          </div>
                        )}

                        {dutyCompetencies.length > 0 && (
                          <div className="mr-9 flex flex-wrap gap-1.5">
                            {dutyCompetencies.map((comp) => (
                              <span
                                key={comp.id}
                                className="text-[11px] bg-white border border-slate-200 text-slate-700 px-2.5 py-1 rounded-lg font-medium"
                              >
                                {comp.title}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {currentDuties.length === 0 && (
                <div className="text-center py-8 text-slate-400 text-xs">
                  برای این شغل هنوز وظیفه‌ای ثبت نشده است.
                </div>
              )}
            </div>
          </div>

          {/* Step Action Footer */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-slate-500 tabular-nums">
              <strong className="text-slate-900">{currentCompetenciesCount} شایستگی</strong> بر پایه این وظایف استخراج شده است.
            </div>

            <button
              type="button"
              onClick={onNextStep}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition cursor-pointer"
            >
              <span>مرحله ۲: شایستگی‌های استخراج‌شده</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-400 text-xs">
          لطفاً یک شغل را از فهرست بالا انتخاب نمایید.
        </div>
      )}
    </div>
  );
}
