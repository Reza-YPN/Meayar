import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Save,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  competencyService,
  Duty,
  Competency,
  CompetencyEvaluation,
} from '../../services/competencyService';
import { cn } from '../../lib/utils';

interface SimplePerformanceIndicatorsStepProps {
  selectedJobId: string;
  onSelectJob: (jobId: string) => void;
  onPrevStep: () => void;
  onGoToAdvanced?: () => void;
  readOnly?: boolean;
}

export function SimplePerformanceIndicatorsStep({
  selectedJobId,
  onSelectJob,
  onPrevStep,
  onGoToAdvanced,
  readOnly = false,
}: SimplePerformanceIndicatorsStepProps) {
  const jobs = useMemo(() => competencyService.getJobs(), []);
  const allEmployees = useMemo(() => competencyService.getEmployees(), []);

  const currentJob = useMemo(() => {
    return jobs.find((j) => j.id === selectedJobId) || jobs[0] || null;
  }, [jobs, selectedJobId]);

  const duties: Duty[] = useMemo(() => {
    if (!currentJob) return [];
    return competencyService.getDutiesByJob(currentJob.id);
  }, [currentJob]);

  const competencies: Competency[] = useMemo(() => {
    if (!currentJob) return [];
    return competencyService.getCompetenciesByJob(currentJob.id);
  }, [currentJob]);

  const jobEmployees = useMemo(() => {
    if (!currentJob) return [];
    const direct = allEmployees.filter((e) => e.jobId === currentJob.id);
    return direct.length > 0 ? direct : allEmployees.slice(0, 3);
  }, [allEmployees, currentJob]);

  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>(
    jobEmployees[0]?.id || allEmployees[0]?.id || 'e5'
  );

  useEffect(() => {
    if (jobEmployees.length > 0 && !jobEmployees.some((e) => e.id === selectedEmployeeId)) {
      setSelectedEmployeeId(jobEmployees[0].id);
    }
  }, [jobEmployees, selectedEmployeeId]);

  const selectedEmployee = useMemo(() => {
    return allEmployees.find((e) => e.id === selectedEmployeeId) || allEmployees[0];
  }, [allEmployees, selectedEmployeeId]);

  const [evaluations, setEvaluations] = useState<CompetencyEvaluation[]>(
    competencyService.getAllEvaluations()
  );
  const [editingScores, setEditingScores] = useState<Record<string, { score: number; notes: string }>>({});
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const unsub = competencyService.subscribe((eventType) => {
      if (eventType === 'evaluation_updated' || eventType === 'data_changed') {
        setEvaluations(competencyService.getAllEvaluations());
      }
    });
    return () => unsub();
  }, []);

  const getCompScore = (compId: string, defaultScore: number) => {
    if (editingScores[compId] !== undefined) {
      return editingScores[compId].score;
    }
    const found = evaluations.find(
      (ev) => ev.employeeId === selectedEmployeeId && ev.competencyId === compId
    );
    return found ? found.score : defaultScore;
  };

  const getCompNotes = (compId: string) => {
    if (editingScores[compId] !== undefined) {
      return editingScores[compId].notes;
    }
    const found = evaluations.find(
      (ev) => ev.employeeId === selectedEmployeeId && ev.competencyId === compId
    );
    return found?.notes || '';
  };

  const handleScoreChange = (compId: string, newScore: number) => {
    setEditingScores((prev) => ({
      ...prev,
      [compId]: {
        score: newScore,
        notes: prev[compId]?.notes !== undefined ? prev[compId].notes : getCompNotes(compId),
      },
    }));
  };

  const handleNotesChange = (compId: string, notes: string) => {
    setEditingScores((prev) => ({
      ...prev,
      [compId]: {
        score: prev[compId]?.score !== undefined ? prev[compId].score : getCompScore(compId, 85),
        notes,
      },
    }));
  };

  const handleSaveEvaluation = (compId: string) => {
    const scoreToSave = getCompScore(compId, 85);
    const notesToSave = getCompNotes(compId);

    competencyService.saveEvaluation({
      employeeId: selectedEmployeeId,
      competencyId: compId,
      score: scoreToSave,
      evaluatorId: 'evaluator_live',
      notes: notesToSave,
    });

    setSaveSuccessMsg(`نمره شاخص (${scoreToSave}٪) ثبت شد.`);
    setTimeout(() => setSaveSuccessMsg(null), 3000);
  };

  const overallStats = useMemo(() => {
    if (competencies.length === 0) return { avg: 0, passed: 0, gap: 0 };
    let sum = 0;
    let passed = 0;
    competencies.forEach((c) => {
      const score = getCompScore(c.id, c.expectedScore || 80);
      sum += score;
      if (score >= (c.expectedScore || 80)) passed++;
    });
    const avg = Math.round(sum / competencies.length);
    return { avg, passed, gap: competencies.length - passed };
  }, [competencies, editingScores, evaluations, selectedEmployeeId]);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-5">
      {/* Clean Summary & Selectors Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
          <div>
            <h2 className="text-base font-black text-slate-900">
              شاخص‌های ارزیابی عملکرد (KPI)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              نمره کل شغل: <strong className="text-emerald-700 font-mono">{overallStats.avg} از ۱۰۰</strong> · {overallStats.passed} شاخص مطلوب · {overallStats.gap} نیازمند بهبود
            </p>
          </div>

          {saveSuccessMsg && (
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
              <CheckCircle2 className="w-4 h-4" />
              <span>{saveSuccessMsg}</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] font-bold text-slate-500 block mb-1">شغل سازمانی</label>
            <select
              value={currentJob?.id || ''}
              onChange={(e) => onSelectJob(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs font-bold rounded-xl py-2 px-3 focus:outline-none focus:border-emerald-500"
            >
              {jobs.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.title} ({job.department})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-500 block mb-1">پرسنل مورد ارزیابی</label>
            <select
              value={selectedEmployeeId}
              onChange={(e) => setSelectedEmployeeId(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs font-bold rounded-xl py-2 px-3 focus:outline-none focus:border-emerald-500"
            >
              {allEmployees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.rank} {emp.name} (کد: {emp.personnelCode})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Collapsible Accordion KPI List */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <h3 className="font-black text-slate-900">
            فهرست سنجه‌های عملکرد ({competencies.length} شاخص) · {selectedEmployee?.name}
          </h3>
          <span className="text-slate-400">برای مشاهده فرمول و ثبت نمره کلیک کنید</span>
        </div>

        <div className="rounded-xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
          {competencies.map((comp, idx) => {
            const relatedDuty = duties.find((d) => d.id === comp.dutyId);
            const currentScore = getCompScore(comp.id, comp.expectedScore || 85);
            const currentNotes = getCompNotes(comp.id);
            const targetScore = comp.expectedScore || 80;
            const isTargetMet = currentScore >= targetScore;
            const isOpen = !!expandedIds[comp.id];

            const kpiFormula =
              relatedDuty?.formula ||
              `میزان انطباق اقدامات عملیاتی با چک‌لیست استانداردهای ${comp.title}`;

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
                      <p className="text-[11px] text-slate-500 truncate mt-0.5">
                        حدنصاب: {targetScore}٪ · {isTargetMet ? 'منطبق بر استاندارد' : 'نیازمند بهبود'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 tabular-nums">
                    <div className="hidden sm:flex items-center gap-2 w-24">
                      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={cn('h-full rounded-full', isTargetMet ? 'bg-emerald-600' : 'bg-amber-500')}
                          style={{ width: `${currentScore}%` }}
                        />
                      </div>
                    </div>
                    <span className={cn('text-xs font-mono font-black', isTargetMet ? 'text-emerald-700' : 'text-amber-700')}>
                      {currentScore}٪
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-3 border-t border-slate-100 bg-slate-50/50 space-y-4 animate-in fade-in duration-150">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="bg-white rounded-xl p-3 border border-slate-200/80">
                        <span className="text-[11px] font-bold text-slate-400 block mb-1">
                          فرمول و شیوه سنجش:
                        </span>
                        <p className="font-bold text-slate-800 leading-relaxed">{kpiFormula}</p>
                      </div>

                      <div className="bg-white rounded-xl p-3 border border-slate-200/80">
                        <span className="text-[11px] font-bold text-slate-400 block mb-1">
                          معیار سنجش رفتاری:
                        </span>
                        <p className="text-slate-700 leading-relaxed">
                          {comp.evaluationCriteria || 'تحقق کامل انتظارات مصوب در شیفت‌های ماموریتی'}
                        </p>
                      </div>
                    </div>

                    {/* Live Score Slider & Notes */}
                    <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pt-1">
                      <div className="flex-1 space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-700">نمره ارزیابی عملکرد</span>
                          <span className="font-mono font-black text-slate-900 tabular-nums">
                            {currentScore} از ۱۰۰
                          </span>
                        </div>
                        {!readOnly ? (
                          <input
                            type="range"
                            min="30"
                            max="100"
                            value={currentScore}
                            onChange={(e) => handleScoreChange(comp.id, Number(e.target.value))}
                            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                          />
                        ) : (
                          <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                            <div
                              className="bg-emerald-600 h-1.5 rounded-full"
                              style={{ width: `${currentScore}%` }}
                            />
                          </div>
                        )}
                      </div>

                      {!readOnly && (
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            placeholder="یادداشت ارزیاب..."
                            value={currentNotes}
                            onChange={(e) => handleNotesChange(comp.id, e.target.value)}
                            className="w-full md:w-52 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-emerald-500"
                          />
                          <button
                            type="button"
                            onClick={() => handleSaveEvaluation(comp.id)}
                            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 transition cursor-pointer"
                          >
                            <Save className="w-3.5 h-3.5" />
                            <span>ثبت نمره</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {competencies.length === 0 && (
            <div className="text-center py-10 text-slate-400 text-xs">
              هیچ شاخصی برای این شغل یافت نشد.
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          type="button"
          onClick={onPrevStep}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به شایستگی‌ها</span>
        </button>

        {onGoToAdvanced && (
          <button
            type="button"
            onClick={onGoToAdvanced}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs transition cursor-pointer"
          >
            <span>نمای تکمیلی: ماتریس ۵×۴ و گزارش‌ها</span>
          </button>
        )}
      </div>
    </div>
  );
}
