import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Candidate,
  SelectionStage,
  CandidateStatus,
  CandidateRank,
  TargetUnit,
  INITIAL_CANDIDATES,
} from '../data/recruitmentData';
import { RecruitmentFunnel } from '../components/recruitment/RecruitmentFunnel';
import { CandidateDetailModal } from '../components/recruitment/CandidateDetailModal';
import { RecruitmentAnalyticsView } from '../components/recruitment/RecruitmentAnalyticsView';
import { CommissionBoardView } from '../components/recruitment/CommissionBoardView';
import { SelectionCriteriaGuide } from '../components/recruitment/SelectionCriteriaGuide';
import { NewCandidateModal } from '../components/recruitment/NewCandidateModal';
import {
  UserPlus,
  Users,
  Search,
  CheckCircle2,
  XCircle,
  AlertCircle,
  BarChart3,
  Award,
  BookOpen,
  Download,
  RotateCcw,
  Clock,
  ChevronDown,
  ChevronUp,
  Eye,
} from 'lucide-react';

export function RecruitmentPage() {
  const [candidates, setCandidates] = useState<Candidate[]>(() => {
    const saved = localStorage.getItem('faraja_recruitment_candidates');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing recruitment candidates', e);
      }
    }
    return INITIAL_CANDIDATES;
  });

  useEffect(() => {
    localStorage.setItem('faraja_recruitment_candidates', JSON.stringify(candidates));
  }, [candidates]);

  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<'dossiers' | 'analytics' | 'commission' | 'criteria'>('dossiers');

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'dossiers' || tabParam === 'analytics' || tabParam === 'commission' || tabParam === 'criteria') {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFunnelStage, setSelectedFunnelStage] = useState<SelectionStage | 'all'>('all');
  const [selectedRank, setSelectedRank] = useState<CandidateRank | 'all'>('all');
  const [selectedUnit, setSelectedUnit] = useState<TargetUnit | 'all'>('all');
  const [selectedStatus, setSelectedStatus] = useState<CandidateStatus | 'all'>('all');
  const [expandedCandidateId, setExpandedCandidateId] = useState<string | null>(candidates[0]?.id ?? null);
  const [confirmReset, setConfirmReset] = useState(false);

  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [showNewCandidateModal, setShowNewCandidateModal] = useState(false);

  const handleUpdateCandidateStatus = (
    candidateId: string,
    newStatus: CandidateStatus,
    newStage?: SelectionStage,
    assignedAcademy?: string,
    rejectionReason?: string,
    commissionNote?: string
  ) => {
    setCandidates(prev =>
      prev.map(c => {
        if (c.id === candidateId) {
          return {
            ...c,
            status: newStatus,
            currentStage: newStage || c.currentStage,
            assignedAcademy: assignedAcademy || c.assignedAcademy,
            rejectionReason: rejectionReason || c.rejectionReason,
            commissionVote: commissionNote ? {
              approvedBy: 'کمیسیون عالی گزینش و استخدام فراجا',
              voteDate: '۱۴۰۴/۱۰/۲۲',
              commissionNotes: commissionNote
            } : c.commissionVote
          };
        }
        return c;
      })
    );

    if (selectedCandidate && selectedCandidate.id === candidateId) {
      setSelectedCandidate(prev => prev ? {
        ...prev,
        status: newStatus,
        currentStage: newStage || prev.currentStage,
        assignedAcademy: assignedAcademy || prev.assignedAcademy,
        rejectionReason: rejectionReason || prev.rejectionReason,
        commissionVote: commissionNote ? {
          approvedBy: 'کمیسیون عالی گزینش و استخدام فراجا',
          voteDate: '۱۴۰۴/۱۰/۲۲',
          commissionNotes: commissionNote
        } : prev.commissionVote
      } : null);
    }
  };

  const handleAddCandidate = (newCand: Candidate) => {
    setCandidates(prev => [newCand, ...prev]);
    setExpandedCandidateId(newCand.id);
  };

  const handleBatchApprove = (candidateIds: string[], targetAcademy: string) => {
    setCandidates(prev =>
      prev.map(c => {
        if (candidateIds.includes(c.id)) {
          return {
            ...c,
            status: 'تایید نهایی و آماده اعزام',
            currentStage: 'کمیسیون نهایی و اعزام',
            assignedAcademy: targetAcademy,
            commissionVote: {
              approvedBy: 'مصوبه هیئت عالی کمیسیون گزینش فراجا',
              voteDate: '۱۴۰۴/۱۰/۲۲',
              commissionNotes: `تصویب اعزام به ${targetAcademy} در جلسه رسمی کمیسیون`
            }
          };
        }
        return c;
      })
    );
  };

  const handleResetData = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 3500);
      return;
    }
    setCandidates(INITIAL_CANDIDATES);
    localStorage.removeItem('faraja_recruitment_candidates');
    setConfirmReset(false);
  };

  const handleExportData = () => {
    const header = ['کد داوطلبی', 'نام و نام خانوادگی', 'کدملی', 'مقطع', 'رده هدف', 'مرحله جاری', 'وضعیت', 'نمره کل', 'مرکز آموزش'];
    const rows = candidates.map(c => [
      c.trackingCode,
      c.fullName,
      c.nationalCode,
      c.rankTarget,
      c.targetUnit,
      c.currentStage,
      c.status,
      c.scores.overallScore,
      c.assignedAcademy || '-'
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [header.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'faraja_recruitment_report_1404.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredCandidates = candidates.filter(c => {
    const matchesSearch =
      c.fullName.includes(searchQuery) ||
      c.nationalCode.includes(searchQuery) ||
      c.trackingCode.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStage = selectedFunnelStage === 'all' || c.currentStage === selectedFunnelStage;
    const matchesRank = selectedRank === 'all' || c.rankTarget === selectedRank;
    const matchesUnit = selectedUnit === 'all' || c.targetUnit === selectedUnit;
    const matchesStatus = selectedStatus === 'all' || c.status === selectedStatus;

    return matchesSearch && matchesStage && matchesRank && matchesUnit && matchesStatus;
  });

  const totalCount = 3480;
  const activeSampleCount = candidates.length;
  const approvedCount = candidates.filter(c => c.status === 'تایید نهایی و آماده اعزام').length;
  const conditionalCount = candidates.filter(c => c.status === 'مشروط به معاینه مجدد').length;
  const rejectedCount = candidates.filter(c => c.status === 'رد صلاحیت شده').length;

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      {/* Top Header Card */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs text-slate-500 font-medium">
              مرکز گزینش و استخدام فراجا · دوره استخدامی سراسری زمستان ۱۴۰۴ · کد پیگیری <span className="font-mono">FR-REC-1404</span>
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              مدیریت فرآیندهای جذب، گزینش و ورود نیروی انسانی
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-3xl leading-relaxed">
              پایش پرونده داوطلبان، نتایج معاینات بهداری، آزمون‌های آمادگی جسمانی، مصاحبه و صدور امریه کمیسیون عالی
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap shrink-0">
            <button
              onClick={handleExportData}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              خروجی اکسل
            </button>
            <button
              onClick={() => setShowNewCandidateModal(true)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              ثبت داوطلب جدید
            </button>
            <button
              onClick={handleResetData}
              title="بازنشانی داده‌ها"
              className={`px-2.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1 ${
                confirmReset
                  ? 'bg-rose-50 text-rose-700 border border-rose-200'
                  : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
              }`}
            >
              <RotateCcw className="w-4 h-4" />
              {confirmReset && <span>تأیید بازنشانی</span>}
            </button>
          </div>
        </div>

        {/* 4 Navigation Tabs */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl overflow-x-auto">
            {[
              { id: 'dossiers', label: `کارتابل پرونده‌ها (${filteredCandidates.length})`, icon: Users },
              { id: 'analytics', label: 'تحلیل داده‌محور و گزارش‌ها', icon: BarChart3 },
              { id: 'commission', label: 'کمیسیون نهایی و اعزام', icon: Award },
              { id: 'criteria', label: 'ضوابط استخدامی فراجا', icon: BookOpen },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs transition cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-slate-900 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="text-xs text-slate-500">
            مرحله پایش: <strong className="text-slate-800">بررسی پرونده‌های اعزام بهمن‌ماه</strong>
          </div>
        </div>
      </div>

      {/* KPI Cards Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 block">کل ثبت‌نامی‌ها</span>
            <span className="text-xl font-bold text-slate-900 font-mono tabular-nums mt-0.5 block">{totalCount.toLocaleString('fa-IR')}</span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
            <Users className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 block">پرونده‌های فعال</span>
            <span className="text-xl font-bold text-slate-900 font-mono tabular-nums mt-0.5 block">{activeSampleCount} نفر</span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
            <Clock className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 block">تأیید نهایی کمیسیون</span>
            <span className="text-xl font-bold text-emerald-600 font-mono tabular-nums mt-0.5 block">{approvedCount} نفر</span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 block">مشروط / بهداری مجدد</span>
            <span className="text-xl font-bold text-amber-600 font-mono tabular-nums mt-0.5 block">{conditionalCount} نفر</span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <AlertCircle className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 block">رد صلاحیت شده</span>
            <span className="text-xl font-bold text-rose-600 font-mono tabular-nums mt-0.5 block">{rejectedCount} نفر</span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <XCircle className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Recruitment Funnel */}
      <RecruitmentFunnel
        selectedStage={selectedFunnelStage}
        onSelectStage={setSelectedFunnelStage}
      />

      {/* TAB CONTENT 1: Collapsible Dossiers */}
      {activeTab === 'dossiers' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200/90 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجوی داوطلب با نام، کدملی یا شماره پرونده..."
                className="w-full bg-slate-50/70 border border-slate-200 rounded-xl pr-9 pl-3 py-2 text-xs text-slate-800 focus:bg-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <select
                value={selectedRank}
                onChange={(e) => setSelectedRank(e.target.value as any)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 focus:outline-none focus:border-emerald-500"
              >
                <option value="all">همه مقاطع</option>
                <option value="درجه‌داری پیمانی">درجه‌داری پیمانی</option>
                <option value="دانشجوی دانشگاه امین">دانشجوی دانشگاه امین</option>
                <option value="افسری دانش‌آموخته">افسری دانش‌آموخته</option>
                <option value="بانوان (دانشکده کوثر)">بانوان (کوثر)</option>
              </select>

              <select
                value={selectedUnit}
                onChange={(e) => setSelectedUnit(e.target.value as any)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 focus:outline-none focus:border-emerald-500"
              >
                <option value="all">همه رده‌ها</option>
                <option value="فرماندهی مرزبانی">مرزبانی</option>
                <option value="پلیس پیشگیری (کلانتری و پاسگاه‌ها)">پلیس پیشگیری</option>
                <option value="یگان ویژه">یگان ویژه</option>
                <option value="پلیس آگاهی">پلیس آگاهی</option>
                <option value="پلیس راهور">راهور</option>
                <option value="پلیس فتا">پلیس فتا</option>
              </select>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as any)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 focus:outline-none focus:border-emerald-500"
              >
                <option value="all">همه وضعیت‌ها</option>
                <option value="در حال بررسی">در حال بررسی</option>
                <option value="مشروط به معاینه مجدد">مشروط به معاینه</option>
                <option value="تایید نهایی و آماده اعزام">تایید نهایی کمیسیون</option>
                <option value="رد صلاحیت شده">رد صلاحیت شده</option>
              </select>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden divide-y divide-slate-100">
            {filteredCandidates.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">
                پرونده‌ای مطابق با فیلترهای انتخابی یافت نشد.
              </div>
            ) : (
              filteredCandidates.map((c) => {
                const isExpanded = expandedCandidateId === c.id;
                const statusBadge =
                  c.status === 'تایید نهایی و آماده اعزام'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200/70'
                    : c.status === 'رد صلاحیت شده'
                    ? 'bg-rose-50 text-rose-700 border-rose-200/70'
                    : c.status === 'مشروط به معاینه مجدد'
                    ? 'bg-amber-50 text-amber-700 border-amber-200/70'
                    : 'bg-slate-100 text-slate-700 border-slate-200';

                return (
                  <div key={c.id}>
                    <button
                      type="button"
                      onClick={() => setExpandedCandidateId(isExpanded ? null : c.id)}
                      className="w-full p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-right hover:bg-slate-50/60 transition cursor-pointer"
                    >
                      <div className="flex items-start sm:items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-700 text-xs shrink-0">
                          {c.fullName.slice(0, 2)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-bold text-slate-900">{c.fullName}</span>
                            <span className="text-xs text-slate-400">·</span>
                            <span className="text-xs text-slate-600">{c.rankTarget}</span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5 font-mono tabular-nums">
                            {c.trackingCode} · کدملی {c.nationalCode} · {c.targetUnit}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3">
                        <span className="text-xs font-bold font-mono tabular-nums text-slate-800">
                          نمره {c.scores.overallScore}
                        </span>
                        <span className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold ${statusBadge}`}>
                          {c.status}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400" />
                        )}
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-4 pb-4 pt-3 border-t border-slate-100 bg-slate-50/40 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-1">
                          <div>
                            <span className="text-slate-400 block">مرحله جاری</span>
                            <span className="font-bold text-slate-800 mt-0.5 block">{c.currentStage}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 block">مشخصات فیزیکی</span>
                            <span className="font-mono text-slate-800 mt-0.5 block">
                              قد {c.height} · وزن {c.weight} (BMI {c.bmi})
                            </span>
                          </div>
                          <div>
                            <span className="text-slate-400 block">سهمیه / امتیاز ویژه</span>
                            <span className="font-medium text-slate-800 mt-0.5 block">
                              {c.quotas.length > 0 ? c.quotas.join('، ') : 'ندارد'}
                            </span>
                          </div>
                          <div>
                            <span className="text-slate-400 block">مرکز آموزش تخصیص‌یافته</span>
                            <span className="font-medium text-slate-800 mt-0.5 block">
                              {c.assignedAcademy || 'تعیین نشده'}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedCandidate(c)}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition cursor-pointer shrink-0"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          بررسی کامل پرونده
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {activeTab === 'analytics' && (
        <RecruitmentAnalyticsView candidates={candidates} />
      )}

      {activeTab === 'commission' && (
        <CommissionBoardView
          candidates={candidates}
          onApproveBatch={handleBatchApprove}
          onOpenCandidateModal={c => setSelectedCandidate(c)}
        />
      )}

      {activeTab === 'criteria' && (
        <SelectionCriteriaGuide />
      )}

      {selectedCandidate && (
        <CandidateDetailModal
          candidate={selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
          onUpdateStatus={handleUpdateCandidateStatus}
        />
      )}

      {showNewCandidateModal && (
        <NewCandidateModal
          onClose={() => setShowNewCandidateModal(false)}
          onAddCandidate={handleAddCandidate}
        />
      )}
    </div>
  );
}
export default RecruitmentPage;
