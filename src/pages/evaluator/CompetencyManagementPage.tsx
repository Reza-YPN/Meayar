import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Briefcase,
  Award,
  BarChart2,
  Layers,
  Check,
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { competencyService } from '../../services/competencyService';
import { SimpleJobDescriptionsStep } from '../../components/competency/SimpleJobDescriptionsStep';
import { SimpleExtractedCompetenciesStep } from '../../components/competency/SimpleExtractedCompetenciesStep';
import { SimplePerformanceIndicatorsStep } from '../../components/competency/SimplePerformanceIndicatorsStep';
import { AdvancedMatrixSection } from '../../components/competency/AdvancedMatrixSection';
import { cn } from '../../lib/utils';

export type SequentialTab = 'jobs' | 'competencies' | 'kpis' | 'advanced';

interface SequentialTabItem {
  id: SequentialTab;
  stepNumber: string;
  title: string;
  shortDesc: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ORDERED_TABS: SequentialTabItem[] = [
  {
    id: 'jobs',
    stepNumber: 'گام ۱',
    title: 'شرح شغل‌ها',
    shortDesc: 'شناسنامه و وظایف مصوب',
    icon: Briefcase,
  },
  {
    id: 'competencies',
    stepNumber: 'گام ۲',
    title: 'شایستگی‌های استخراج‌شده',
    shortDesc: 'استخراج از دل وظایف',
    icon: Award,
  },
  {
    id: 'kpis',
    stepNumber: 'گام ۳',
    title: 'شاخص‌های ارزیابی (KPI)',
    shortDesc: 'فرمول، سنجه و امتیازدهی',
    icon: BarChart2,
  },
  {
    id: 'advanced',
    stepNumber: 'تکمیلی',
    title: 'ماتریس و گزارش‌ها',
    shortDesc: 'ماتریس ۵×۴ و کارنامه جامع',
    icon: Layers,
  },
];

export function CompetencyManagementPage() {
  const { role } = useRole();
  const isEmployee = role === 'employee';

  const [searchParams, setSearchParams] = useSearchParams();
  const rawParamTab = searchParams.get('tab') as string;

  const resolveTab = (tabParam: string | null): SequentialTab => {
    if (!tabParam) return 'jobs';
    if (tabParam === 'jobs') return 'jobs';
    if (tabParam === 'competencies' || tabParam === 'mapping') return 'competencies';
    if (tabParam === 'kpis' || tabParam === 'evaluator-matrix') return 'kpis';
    if (tabParam === 'matrix' || tabParam === 'evaluation' || tabParam === 'advanced') return 'advanced';
    return 'jobs';
  };

  const initialTab = resolveTab(rawParamTab);
  const [activeTab, setActiveTab] = useState<SequentialTab>(initialTab);

  const initialJobs = useMemo(() => competencyService.getJobs(), []);
  const [selectedJobId, setSelectedJobId] = useState<string>(
    searchParams.get('jobId') || initialJobs[0]?.id || 'j_prev_moto_patrol_lead'
  );

  useEffect(() => {
    const tabFromUrl = searchParams.get('tab');
    if (tabFromUrl) {
      setActiveTab(resolveTab(tabFromUrl));
    }
    const jobFromUrl = searchParams.get('jobId');
    if (jobFromUrl) {
      setSelectedJobId(jobFromUrl);
    }
  }, [searchParams]);

  const handleTabSwitch = (tab: SequentialTab) => {
    setActiveTab(tab);
    setSearchParams({ tab, jobId: selectedJobId });
  };

  const handleSelectJob = (jobId: string) => {
    setSelectedJobId(jobId);
    setSearchParams({ tab: activeTab, jobId });
  };

  const activeIndex = ORDERED_TABS.findIndex((t) => t.id === activeTab);
  const currentJob = initialJobs.find((j) => j.id === selectedJobId) || initialJobs[0];

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      {/* Compact Header & Step Progression */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
          <div>
            <h1 className="text-base sm:text-lg font-black text-slate-900">
              مشاغل، شایستگی‌ها و شاخص‌های عملکرد
            </h1>
            <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500 mt-1 tabular-nums">
              <span>کلانتری ۱۰۳ گاندی</span>
              <span aria-hidden="true">·</span>
              <span>مسیر ۳ گانه: شرح شغل ← شایستگی‌ها ← سنجه عملکرد</span>
              {currentJob && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-bold text-emerald-700">{currentJob.title}</span>
                </>
              )}
            </div>
          </div>

          <div className="text-xs text-slate-500 shrink-0 tabular-nums">
            مرحله فعال:{" "}
            <strong className="text-slate-900">
              {ORDERED_TABS[activeIndex]?.stepNumber} · {ORDERED_TABS[activeIndex]?.title}
            </strong>
          </div>
        </div>

        {/* Clean 4-Step Stepper */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {ORDERED_TABS.map((tab, idx) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const isCompleted = idx < activeIndex;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabSwitch(tab.id)}
                className={cn(
                  'text-right p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer',
                  isActive
                    ? 'bg-emerald-50/60 border-emerald-500/80 text-slate-900'
                    : 'bg-slate-50/70 hover:bg-slate-100/80 border-slate-200/80 text-slate-700'
                )}
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={cn(
                        'text-[11px] font-bold',
                        isActive ? 'text-emerald-700' : isCompleted ? 'text-emerald-600' : 'text-slate-400'
                      )}
                    >
                      {isCompleted ? (
                        <span className="inline-flex items-center gap-0.5">
                          <Check className="w-3 h-3" /> {tab.stepNumber}
                        </span>
                      ) : (
                        tab.stepNumber
                      )}
                    </span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-black text-slate-900 truncate">
                    {tab.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 truncate">{tab.shortDesc}</p>
                </div>

                <div
                  className={cn(
                    'w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors',
                    isActive
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-white border-slate-200 text-slate-500'
                  )}
                >
                  <Icon className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sequential Step Content */}
      <div className="transition-all duration-200">
        {activeTab === 'jobs' && (
          <SimpleJobDescriptionsStep
            selectedJobId={selectedJobId}
            onSelectJob={handleSelectJob}
            onNextStep={() => handleTabSwitch('competencies')}
            readOnly={isEmployee}
          />
        )}

        {activeTab === 'competencies' && (
          <SimpleExtractedCompetenciesStep
            selectedJobId={selectedJobId}
            onSelectJob={handleSelectJob}
            onNextStep={() => handleTabSwitch('kpis')}
            onPrevStep={() => handleTabSwitch('jobs')}
            readOnly={isEmployee}
          />
        )}

        {activeTab === 'kpis' && (
          <SimplePerformanceIndicatorsStep
            selectedJobId={selectedJobId}
            onSelectJob={handleSelectJob}
            onPrevStep={() => handleTabSwitch('competencies')}
            onGoToAdvanced={() => handleTabSwitch('advanced')}
            readOnly={isEmployee}
          />
        )}

        {activeTab === 'advanced' && (
          <AdvancedMatrixSection readOnly={isEmployee} />
        )}
      </div>
    </div>
  );
}
