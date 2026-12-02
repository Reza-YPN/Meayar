import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  Award,
  AlertTriangle,
  GraduationCap,
  FileSpreadsheet,
  Download,
  Users,
  ChevronDown,
  ChevronUp,
  Layers,
  Trash2,
} from 'lucide-react';
import {
  competencyService,
  Job,
  Employee,
  Competency,
  CompetencyEvaluation,
  ManagerAction,
  ManagerActionType
} from '../services/competencyService';
import { ManagerActionModal } from '../components/competency/ManagerActionModal';
import { exportCompetencyMatrixToExcel } from '../utils/exportUtils';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export function ManagerMatrixPage() {
  const [activeView, setActiveView] = useState<'employees_matrix' | 'jobs_matrix' | 'actions_history'>('employees_matrix');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [competencies, setCompetencies] = useState<Competency[]>([]);
  const [evaluations, setEvaluations] = useState<CompetencyEvaluation[]>([]);
  const [managerActions, setManagerActions] = useState<ManagerAction[]>([]);

  const [selectedJobFilter, setSelectedJobFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'high' | 'gap'>('all');
  const [expandedEmpId, setExpandedEmpId] = useState<string | null>(null);
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalActionType, setModalActionType] = useState<ManagerActionType>('reward');
  const [modalEmployeeId, setModalEmployeeId] = useState<string>('');
  const [modalCompetencyId, setModalCompetencyId] = useState<string>('');

  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const printTableRef = useRef<HTMLDivElement>(null);

  const refreshData = () => {
    const loadedEmployees = competencyService.getEmployees();
    const loadedJobs = competencyService.getJobs();
    setJobs(loadedJobs);
    setEmployees(loadedEmployees);
    setCompetencies(competencyService.getAllCompetencies());
    setEvaluations(competencyService.getAllEvaluations());
    setManagerActions(competencyService.getAllManagerActions());
    setExpandedEmpId(prev => prev || loadedEmployees[0]?.id || null);
    setExpandedJobId(prev => prev || loadedJobs[0]?.id || null);
  };

  useEffect(() => {
    refreshData();
    const unsub = competencyService.subscribe(() => {
      refreshData();
    });
    return () => unsub();
  }, []);

  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      const matchesJob = selectedJobFilter === 'all' || emp.jobId === selectedJobFilter;
      const matchesSearch = emp.name.includes(searchTerm) || emp.personnelCode.includes(searchTerm) || emp.unit.includes(searchTerm);
      if (!matchesJob || !matchesSearch) return false;

      if (statusFilter !== 'all') {
        const summary = competencyService.getEmployeeProductivitySummary(emp.id);
        if (!summary) return true;
        if (statusFilter === 'high' && summary.productivityIndex < 85) return false;
        if (statusFilter === 'gap' && summary.gapCount === 0) return false;
      }

      return true;
    });
  }, [employees, selectedJobFilter, searchTerm, statusFilter]);

  const stats = useMemo(() => {
    return {
      totalEmployees: employees.length,
      rewardCount: managerActions.filter(a => a.type === 'reward').length,
      penaltyCount: managerActions.filter(a => a.type === 'penalty').length,
      trainingCount: managerActions.filter(a => a.type === 'training').length,
    };
  }, [employees, managerActions]);

  const handleOpenAction = (type: ManagerActionType, empId?: string, compId?: string) => {
    setModalActionType(type);
    if (empId) setModalEmployeeId(empId);
    else if (employees.length > 0) setModalEmployeeId(employees[0].id);
    if (compId) setModalCompetencyId(compId);
    else setModalCompetencyId('');
    setIsModalOpen(true);
  };

  const exportToPDF = async () => {
    if (!printTableRef.current) return;
    setIsExportingPDF(true);
    try {
      const canvas = await html2canvas(printTableRef.current, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`faraja-competency-matrix-${Date.now()}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setIsExportingPDF(false);
    }
  };

  const handleExportExcel = () => {
    exportCompetencyMatrixToExcel({
      jobs,
      duties: competencyService.getAllDuties(),
      competencies,
      employees,
      evaluations
    });
  };

  const handleDeleteAction = (id: string) => {
    competencyService.deleteManagerAction(id);
    refreshData();
  };

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-base sm:text-lg font-bold text-slate-900">
              ماتریس شایستگی‌ها و اقدامات فرماندهی
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              رصد ماتریس عملکردی سازمان، ثبت تشویق، تنبیه و ارجاع به دوره‌های آموزشی
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={exportToPDF}
              disabled={isExportingPDF}
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold px-3 py-2 rounded-lg flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              {isExportingPDF ? 'در حال تهیه...' : 'خروجی PDF'}
            </button>

            <button
              onClick={handleExportExcel}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              خروجی اکسل
            </button>
          </div>
        </div>

        {/* Segmented Switcher */}
        <div className="flex items-center gap-1 p-1 bg-slate-100/90 rounded-xl overflow-x-auto">
          {[
            { id: 'employees_matrix', label: `ماتریس پرسنل (${employees.length})`, icon: Users },
            { id: 'jobs_matrix', label: `ماتریس مشاغل (${jobs.length})`, icon: Layers },
            { id: 'actions_history', label: `دستورات صادرشده (${managerActions.length})`, icon: Award },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveView(tab.id as any)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs transition cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive ? 'bg-white text-slate-900 font-bold shadow-xs' : 'text-slate-600 hover:text-slate-900 font-medium'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 Flat Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 space-y-1">
          <span className="text-xs text-slate-500 block">پرسنل تحت ارزیابی</span>
          <span className="text-xl font-bold font-mono tabular-nums text-slate-900 block">{stats.totalEmployees} نفر</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 space-y-1">
          <span className="text-xs text-slate-500 block">تشویق‌های ثبت‌شده</span>
          <span className="text-xl font-bold font-mono tabular-nums text-emerald-700 block">{stats.rewardCount} مورد</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 space-y-1">
          <span className="text-xs text-slate-500 block">تنبیه‌ها و اضافه‌کار</span>
          <span className="text-xl font-bold font-mono tabular-nums text-rose-700 block">{stats.penaltyCount} مورد</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 space-y-1">
          <span className="text-xs text-slate-500 block">ارجاع به آموزش</span>
          <span className="text-xl font-bold font-mono tabular-nums text-slate-900 block">{stats.trainingCount} دوره</span>
        </div>
      </div>

      {/* VIEW 1: COLLAPSIBLE EMPLOYEES MATRIX */}
      {activeView === 'employees_matrix' && (
        <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden" ref={printTableRef}>
          <div className="p-4 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap flex-1">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-3.5 h-3.5 absolute right-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="جستجوی نام پرسنل، کد یا یگان..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg pr-8 pl-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-emerald-600"
                />
              </div>

              <select
                value={selectedJobFilter}
                onChange={e => setSelectedJobFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="all">همه مشاغل</option>
                {jobs.map(j => <option key={j.id} value={j.id}>{j.title}</option>)}
              </select>

              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value as any)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="all">همه سطوح</option>
                <option value="high">شایسته تشویق (بالای ۸۵٪)</option>
                <option value="gap">دارای شکاف مهارتی</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                onClick={() => handleOpenAction('reward')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1 transition cursor-pointer whitespace-nowrap"
              >
                <Award className="w-3.5 h-3.5" />
                تشویق
              </button>
              <button
                onClick={() => handleOpenAction('penalty')}
                className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1 transition cursor-pointer whitespace-nowrap"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                تنبیه
              </button>
              <button
                onClick={() => handleOpenAction('training')}
                className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1 transition cursor-pointer whitespace-nowrap"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                ارجاع آموزش
              </button>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredEmployees.length === 0 ? (
              <div className="p-10 text-center text-slate-400 text-xs">
                موردی مطابق با فیلترهای جستجو یافت نشد.
              </div>
            ) : (
              filteredEmployees.map((emp, idx) => {
                const job = jobs.find(j => j.id === emp.jobId);
                const empComps = competencyService.getCompetenciesByJob(emp.jobId);
                const empEvals = competencyService.getEmployeeEvaluations(emp.id);
                const summary = competencyService.getEmployeeProductivitySummary(emp.id);
                const empActions = managerActions.filter(a => a.employeeId === emp.id);
                const isOpen = expandedEmpId === emp.id;

                return (
                  <div key={emp.id}>
                    <button
                      type="button"
                      onClick={() => setExpandedEmpId(isOpen ? null : emp.id)}
                      className="w-full p-4 flex items-center justify-between gap-4 text-right hover:bg-slate-50/70 transition cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-xs font-mono tabular-nums text-slate-400 w-5 shrink-0">{idx + 1}.</span>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                            {emp.name} <span className="font-normal text-slate-500">· {emp.rank}</span>
                          </div>
                          <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5 flex-wrap">
                            <span>{job?.title || 'تعریف نشده'}</span>
                            <span aria-hidden="true">·</span>
                            <span>{emp.unit}</span>
                            {summary && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-emerald-700 font-medium">{summary.strengthCount} قوت</span>
                                {summary.gapCount > 0 && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-rose-700 font-medium">{summary.gapCount} شکاف</span>
                                  </>
                                )}
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        {summary && summary.evaluatedCount > 0 ? (
                          <span className={`text-sm font-mono tabular-nums font-bold ${
                            summary.productivityIndex >= 85 ? 'text-emerald-700' :
                            summary.productivityIndex >= 70 ? 'text-amber-700' : 'text-rose-700'
                          }`}>
                            {summary.productivityIndex}٪
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">ارزیابی نشده</span>
                        )}
                        {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-100 bg-slate-50/40 px-5 py-4 space-y-4 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="text-slate-500">
                            کد پرسنلی: <strong className="font-mono text-slate-800">{emp.personnelCode}</strong> ·
                            رسته: <strong className="text-slate-800">{job?.category || 'عملیاتی'}</strong>
                          </span>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleOpenAction('reward', emp.id)}
                              className="bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1 transition cursor-pointer"
                            >
                              <Award className="w-3.5 h-3.5" />
                              تشویق
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenAction('penalty', emp.id)}
                              className="bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1 transition cursor-pointer"
                            >
                              <AlertTriangle className="w-3.5 h-3.5" />
                              تنبیه
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenAction('training', emp.id)}
                              className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1 transition cursor-pointer"
                            >
                              <GraduationCap className="w-3.5 h-3.5" />
                              آموزش
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                          {empComps.map(comp => {
                            const ev = empEvals.find(e => e.competencyId === comp.id);
                            const score = ev?.score ?? 80;
                            const isGap = score < comp.expectedScore;
                            return (
                              <button
                                key={comp.id}
                                type="button"
                                onClick={() => handleOpenAction(isGap ? 'training' : 'reward', emp.id, comp.id)}
                                className="p-2.5 rounded-xl bg-white border border-slate-200/80 hover:border-emerald-400 flex items-center justify-between text-right transition cursor-pointer"
                              >
                                <span className="truncate font-medium text-slate-800 pl-2">{comp.title}</span>
                                <span className={`font-mono tabular-nums font-bold shrink-0 ${isGap ? 'text-rose-700' : 'text-emerald-700'}`}>
                                  {score}/{comp.expectedScore}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {empActions.length > 0 && (
                          <div className="pt-2 border-t border-slate-200/60 text-xs text-slate-600">
                            <span className="font-semibold text-slate-800">دستورات فعال: </span>
                            {empActions.map(a => `${a.category} (${a.title})`).join(' · ')}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* VIEW 2: COLLAPSIBLE JOBS MATRIX */}
      {activeView === 'jobs_matrix' && (
        <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
          <div className="p-5 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">
              ماتریس ساختار مشاغل و سطوح ۵ گانه شایستگی
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              برای مشاهده توزیع شایستگی‌ها در سطوح ۱ تا ۵ روی هر شغل کلیک کنید.
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {jobs.map(j => {
              const jobComps = competencyService.getCompetenciesByJob(j.id);
              const isOpen = expandedJobId === j.id;
              return (
                <div key={j.id}>
                  <button
                    type="button"
                    onClick={() => setExpandedJobId(isOpen ? null : j.id)}
                    className="w-full p-4 flex items-center justify-between gap-4 text-right hover:bg-slate-50/70 transition cursor-pointer"
                  >
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-slate-900">{j.title}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {j.category} · {j.department}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs font-mono tabular-nums text-slate-600">{jobComps.length} شایستگی</span>
                      {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 bg-slate-50/40 p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
                      {[1, 2, 3, 4, 5].map(level => {
                        const levelComps = jobComps.filter(c => c.proficiencyLevel === level);
                        const levelTitles = ["مقدماتی", "در حال توسعه", "تسلط پایه", "تسلط کامل", "خبرگی"];
                        return (
                          <div key={level} className="bg-white rounded-xl border border-slate-200/80 p-3 space-y-2">
                            <div className="font-bold text-slate-800 border-b border-slate-100 pb-1.5">
                              {level}. {levelTitles[level - 1]}
                            </div>
                            {levelComps.length === 0 ? (
                              <span className="text-slate-400 block text-[11px]">موردی ثبت نشده</span>
                            ) : (
                              <div className="space-y-1.5">
                                {levelComps.map(c => (
                                  <div key={c.id} className="text-[11px] text-slate-700 flex items-center justify-between gap-2">
                                    <span className="truncate">{c.title}</span>
                                    <span className="font-mono tabular-nums text-slate-500 shrink-0">{c.expectedScore}</span>
                                  </div>
                                ))}
                              </div>
                            )}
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
      )}

      {/* VIEW 3: MANAGER ACTIONS HISTORY */}
      {activeView === 'actions_history' && (
        <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">سجل دستورات صادرشده</h3>
              <p className="text-xs text-slate-500 mt-0.5">تمامی احکام تشویق، تنبیه و آموزش با امکان ابطال</p>
            </div>
            <button
              onClick={() => handleOpenAction('reward')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition cursor-pointer whitespace-nowrap"
            >
              ثبت دستور جدید
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {managerActions.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs">
                تاکنون دستوری ثبت نشده است.
              </div>
            ) : (
              managerActions.map(action => {
                const emp = employees.find(e => e.id === action.employeeId);
                const isReward = action.type === 'reward';
                const isPenalty = action.type === 'penalty';
                return (
                  <div key={action.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`font-bold ${isReward ? 'text-emerald-700' : isPenalty ? 'text-rose-700' : 'text-slate-900'}`}>
                          {action.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-bold text-slate-900">{action.title}</span>
                        {action.amountOrDuration && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-slate-600">{action.amountOrDuration}</span>
                          </>
                        )}
                      </div>
                      <p className="text-slate-600">{action.details}</p>
                      <div className="text-[11px] text-slate-400">
                        {emp?.name} ({emp?.rank}) · {action.commanderName} · {new Date(action.createdAt).toLocaleDateString('fa-IR')}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-emerald-700 font-semibold">ابلاغ شده</span>
                      <button
                        onClick={() => handleDeleteAction(action.id)}
                        className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
                        title="ابطال دستور"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      <ManagerActionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultActionType={modalActionType}
        defaultEmployeeId={modalEmployeeId}
        defaultCompetencyId={modalCompetencyId}
        onActionSuccess={refreshData}
      />
    </div>
  );
}
