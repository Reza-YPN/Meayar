import React, { useState } from 'react';
import { Layers, Sliders, BarChart2 } from 'lucide-react';
import { CompetencyMatrixTab } from './CompetencyMatrixTab';
import { EvaluatorCompetencyMatrixTab } from './EvaluatorCompetencyMatrixTab';
import { EmployeeEvaluationTab } from './EmployeeEvaluationTab';
import { cn } from '../../lib/utils';

interface AdvancedMatrixSectionProps {
  readOnly?: boolean;
}

export function AdvancedMatrixSection({ readOnly = false }: AdvancedMatrixSectionProps) {
  const [subTab, setSubTab] = useState<'matrix' | 'evaluator' | 'report'>('matrix');

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm sm:text-base font-black text-slate-900">
            ماتریس تحلیلی ۵×۴ و گزارش‌های جامع بهره‌وری
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            پایش تطبیقی سطوح اثرگذاری، ارزیابی ماتریسی و کارنامه بهره‌وری پرسنل
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-100/90 rounded-xl overflow-x-auto">
          <button
            type="button"
            onClick={() => setSubTab('matrix')}
            className={cn(
              'text-xs font-bold px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap',
              subTab === 'matrix' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            )}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>ماتریس ابعاد (۵×۴)</span>
          </button>
          {!readOnly && (
            <button
              type="button"
              onClick={() => setSubTab('evaluator')}
              className={cn(
                'text-xs font-bold px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap',
                subTab === 'evaluator' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              )}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>ماتریس جامع ارزیاب</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setSubTab('report')}
            className={cn(
              'text-xs font-bold px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap',
              subTab === 'report' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            )}
          >
            <BarChart2 className="w-3.5 h-3.5" />
            <span>گزارش بهره‌وری پرسنل</span>
          </button>
        </div>
      </div>

      <div>
        {subTab === 'matrix' && <CompetencyMatrixTab readOnly={readOnly} />}
        {!readOnly && subTab === 'evaluator' && <EvaluatorCompetencyMatrixTab />}
        {subTab === 'report' && <EmployeeEvaluationTab />}
      </div>
    </div>
  );
}
