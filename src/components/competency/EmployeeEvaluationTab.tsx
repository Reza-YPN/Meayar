import React, { useState, useEffect } from 'react';
import {
  Users,
  Search,
  CheckCircle2,
  Save,
  FileSpreadsheet,
  GraduationCap,
  ShieldAlert,
  Award,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  competencyService,
  ManagerAction,
  ManagerActionType,
} from '../../services/competencyService';
import { exportCompetencyMatrixToExcel } from '../../utils/exportUtils';
import { ManagerActionModal } from './ManagerActionModal';
import { cn } from '../../lib/utils';

export function EmployeeEvaluationTab() {
  const jobs = competencyService.getJobs();
  const [selectedJobFilter, setSelectedJobFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const allEmployees = competencyService.getEmployees();
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>(allEmployees[0]?.id || '');

  const [evalScores, setEvalScores] = useState<Record<string, { score: number; notes: string }>>({});
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [expandedComps, setExpandedComps] = useState<Record<string, boolean>>({});
  const [isPersonnelListOpen, setIsPersonnelListOpen] = useState<boolean>(true);

  const [managerActions, setManagerActions] = useState<ManagerAction[]>(competencyService.getAllManagerActions());
  const [isActionModalOpen, setIsActionModalOpen] = useState<boolean>(false);
  const [modalActionType, setModalActionType] = useState<ManagerActionType>('reward');
  const [modalCompetencyId, setModalCompetencyId] = useState<string>('');

  const openActionModal = (type: ManagerActionType, compId?: string) => {
    setModalActionType(type);
    setModalCompetencyId(compId || '');
    setIsActionModalOpen(true);
  };

  const selectedEmployee = allEmployees.find((e) => e.id === selectedEmployeeId);
  const employeeJob = selectedEmployee ? competencyService.getJobById(selectedEmployee.jobId) : null;
  const competencies = selectedEmployee ? competencyService.getCompetenciesByJob(selectedEmployee.jobId) : [];
  const employeeActions = managerActions.filter((a) => a.employeeId === selectedEmployee?.id);

  useEffect(() => {
    const unsubscribe = competencyService.subscribe(() => {
      setManagerActions(competencyService.getAllManagerActions());
    });
    return () => unsubscribe();
  }, []);

  const filteredEmployees = allEmployees.filter((emp) => {
    const matchesJob = selectedJobFilter === 'all' || emp.jobId === selectedJobFilter;
    const matchesSearch = emp.name.includes(searchTerm) || emp.personnelCode.includes(searchTerm);
    return matchesJob && matchesSearch;
  });

  const productivitySummary = selectedEmployee
    ? competencyService.getEmployeeProductivitySummary(selectedEmployee.id)
    : null;

  useEffect(() => {
    if (selectedEmployee) {
      const initialMap: Record<string, { score: number; notes: string }> = {};
      const evals = competencyService.getEmployeeEvaluations(selectedEmployee.id);
      evals.forEach((ev) => {
        initialMap[ev.competencyId] = { score: ev.score, notes: ev.notes || '' };
      });
      setEvalScores(initialMap);
      setSavedSuccess(false);
    }
  }, [selectedEmployeeId]);

  const handleScoreChange = (competencyId: string, score: number) => {
    setEvalScores((prev) => ({
      ...prev,
      [competencyId]: { ...prev[competencyId], score: Math.min(100, Math.max(0, score)) },
    }));
  };

  const handleNotesChange = (competencyId: string, notes: string) => {
    setEvalScores((prev) => ({
      ...prev,
      [competencyId]: { ...prev[competencyId], notes },
    }));
  };

  const handleSaveEvaluations = () => {
    if (!selectedEmployee) return;
    Object.entries(evalScores).forEach(([compId, data]) => {
      if (data && typeof data.score === 'number') {
        competencyService.saveEvaluation({
          employeeId: selectedEmployee.id,
          competencyId: compId,
          score: data.score,
          evaluatorId: 'evaluator_current',
          notes: data.notes,
        });
      }
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleExportExcel = () => {
    exportCompetencyMatrixToExcel({
      jobs,
      duties: competencyService.getAllDuties(),
      competencies: competencyService.getAllCompetencies(),
      employees: allEmployees,
      evaluations: competencyService.getAllEvaluations(),
      selectedJobTitle: employeeJob?.title,
    });
  };

  const toggleComp = (id: string) => {
    setExpandedComps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      {/* Header */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-black text-slate-900">
            پایش بهره‌وری و ارزیابی کارکنان
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            انتخاب پرسنل، ثبت نمرات میدانی شاخص‌ها و اعمال اقدامات مدیریتی
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportExcel}
          className="px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-2 transition cursor-pointer"
        >
          <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
          <span>خروجی اکسل کارنامه‌ها</span>
        </button>
      </div>

      {/* Collapsible Personnel Selector */}
      <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <button
          type="button"
          onClick={() => setIsPersonnelListOpen((v) => !v)}
          className="w-full p-4 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition cursor-pointer text-right"
        >
          <div className="flex items-center gap-3">
            <Users className="w-4 h-4 text-emerald-600" />
            <div>
              <h3 className="text-xs sm:text-sm font-black text-slate-900">
                فهرست پرسنل ({filteredEmployees.length} نفر)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                پرسنل انتخابی: <strong className="text-emerald-700">{selectedEmployee?.name}</strong> ({selectedEmployee?.rank})
              </p>
            </div>
          </div>
          {isPersonnelListOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {isPersonnelListOpen && (
          <div className="border-t border-slate-100 p-4 space-y-3 bg-slate-50/40">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute right-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="جستجوی نام یا کد پرسنلی..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl pr-9 pl-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <select
                value={selectedJobFilter}
                onChange={(e) => setSelectedJobFilter(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 focus:outline-none focus:border-emerald-500"
              >
                <option value="all">همه مشاغل ({jobs.length})</option>
                {jobs.map((j) => (
                  <option key={j.id} value={j.id}>{j.title}</option>
                ))}
              </select>
            </div>

            <div className="bg-white rounded-xl border border-slate-200/80 divide-y divide-slate-100 max-h-60 overflow-y-auto">
              {filteredEmployees.map((emp) => {
                const isSelected = selectedEmployeeId === emp.id;
                const job = jobs.find((j) => j.id === emp.jobId);
                const summary = competencyService.getEmployeeProductivitySummary(emp.id);

                return (
                  <button
                    key={emp.id}
                    type="button"
                    onClick={() => {
                      setSelectedEmployeeId(emp.id);
                      setIsPersonnelListOpen(false);
                    }}
                    className={cn(
                      'w-full px-4 py-3 text-right flex items-center justify-between gap-3 transition cursor-pointer',
                      isSelected ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                    )}
                  >
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-black text-slate-900">{emp.name}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                        {emp.rank} · کد {emp.personnelCode} · {job?.title || 'نامشخص'}
                      </div>
                    </div>
                    {summary && summary.evaluatedCount > 0 && (
                      <span className="text-xs font-mono font-black text-emerald-700 shrink-0 tabular-nums">
                        {summary.productivityIndex}٪
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Selected Employee Evaluation Sheet */}
      {selectedEmployee && (
        <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
          <div className="p-5 border-b border-slate-100 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-black text-base text-slate-900">
                  {selectedEmployee.rank} {selectedEmployee.name}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {employeeJob?.title} · {selectedEmployee.unit}
                </p>
              </div>

              {productivitySummary && (
                <div className="flex items-center gap-6 text-xs tabular-nums">
                  <div>
                    <span className="text-slate-400 block text-[11px]">شاخص بهره‌وری</span>
                    <strong className="text-lg font-mono font-black text-emerald-700">{productivitySummary.productivityIndex}٪</strong>
                  </div>
                  <div className="h-7 w-px bg-slate-200" />
                  <div>
                    <span className="text-slate-400 block text-[11px]">میانگین نمرات</span>
                    <strong className="text-lg font-mono font-black text-slate-900">{productivitySummary.avgScore}</strong>
                  </div>
                </div>
              )}
            </div>

            {/* Clean Action Strip */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">
                اقدامات فرماندهی ({employeeActions.length} مورد ثبت‌شده)
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => openActionModal('reward')}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>ثبت تشویق</span>
                </button>
                <button
                  type="button"
                  onClick={() => openActionModal('penalty')}
                  className="bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>ثبت تنبیه</span>
                </button>
                <button
                  type="button"
                  onClick={() => openActionModal('training')}
                  className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>ارجاع به آموزش</span>
                </button>
              </div>
            </div>
          </div>

          {/* Collapsible Competency Rows */}
          <div className="divide-y divide-slate-100">
            {competencies.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs">
                برای این رسته شغلی هنوز شایستگی‌ای تعریف نشده است.
              </div>
            ) : (
              competencies.map((comp, idx) => {
                const currentVal = evalScores[comp.id]?.score ?? 80;
                const notes = evalScores[comp.id]?.notes ?? '';
                const gap = currentVal - comp.expectedScore;
                const isOpen = !!expandedComps[comp.id];

                return (
                  <div key={comp.id}>
                    <button
                      type="button"
                      onClick={() => toggleComp(comp.id)}
                      className="w-full px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition cursor-pointer text-right"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <div className="min-w-0">
                          <h4 className="font-bold text-xs sm:text-sm text-slate-900 truncate">{comp.title}</h4>
                          <span className="text-[11px] text-slate-500 tabular-nums">هدف: {comp.expectedScore}٪</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0 tabular-nums">
                        <span className={cn('text-xs font-mono font-black', gap >= 0 ? 'text-emerald-700' : 'text-rose-700')}>
                          {currentVal}٪
                        </span>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-4 pt-2 border-t border-slate-100 bg-slate-50/40 space-y-3 text-xs">
                        {comp.evaluationCriteria && (
                          <p className="text-slate-600 bg-white p-3 rounded-xl border border-slate-200/80">
                            <strong className="text-slate-800">معیار سنجش: </strong>
                            {comp.evaluationCriteria}
                          </p>
                        )}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                          <div className="md:col-span-6 flex items-center gap-3">
                            <span className="text-slate-600 font-bold whitespace-nowrap">نمره:</span>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={currentVal}
                              onChange={(e) => handleScoreChange(comp.id, Number(e.target.value))}
                              className="flex-1 accent-emerald-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                            />
                            <span className="font-mono font-black text-slate-900 w-10 text-center tabular-nums">{currentVal}</span>
                          </div>
                          <div className="md:col-span-6">
                            <input
                              type="text"
                              placeholder="یادداشت ارزیاب..."
                              value={notes}
                              onChange={(e) => handleNotesChange(comp.id, e.target.value)}
                              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-emerald-500"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div className="p-4 border-t border-slate-100 bg-slate-50/60 flex flex-col sm:flex-row items-center justify-between gap-3">
            {savedSuccess ? (
              <span className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> نمرات با موفقیت ذخیره و در کارنامه کارمند ثبت شد.
              </span>
            ) : (
              <span className="text-xs text-slate-500">تغییرات بلافاصله در پیشخوان پرسنل منعکس می‌شود.</span>
            )}

            <button
              type="button"
              onClick={handleSaveEvaluations}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 transition cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>ذخیره نهایی ارزیابی</span>
            </button>
          </div>
        </div>
      )}

      <ManagerActionModal
        isOpen={isActionModalOpen}
        onClose={() => setIsActionModalOpen(false)}
        defaultEmployeeId={selectedEmployee?.id}
        defaultCompetencyId={modalCompetencyId}
        defaultActionType={modalActionType}
        onActionSuccess={() => setManagerActions(competencyService.getAllManagerActions())}
      />
    </div>
  );
}
