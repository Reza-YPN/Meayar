import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  PlayCircle,
  BookOpen,
  Headphones,
  Clock,
  Star,
  CheckCircle2,
  Search,
  Users,
  Target,
  BarChart as BarChartIcon,
  Award,
  BookOpenCheck,
  Eye,
  FileText,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useRole } from '../context/RoleContext';
import { QuizModal } from '../components/QuizModal';
import { ReferCourseModal } from '../components/ReferCourseModal';
import { PerformanceTrainingRecommendations } from '../components/PerformanceTrainingRecommendations';
import { CourseDetailModal, DetailedCourse } from '../components/training/CourseDetailModal';
import { FARAJA_COURSES_DATA } from '../data/farajaTrainingCoursesData';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

type TrainingTab = 'video' | 'text' | 'audio' | 'remediation' | 'analytics';

const TEAM_TRAINING_DATA = [
  { name: 'کلانتری ۱۰۳ گاندی', تکمیل: 88, درحال: 8, انجام_نشده: 4 },
  { name: 'کلانتری ۱۲۴ قلهک', تکمیل: 74, درحال: 18, انجام_نشده: 8 },
  { name: 'کلانتری ۱۴۵ ونک', تکمیل: 91, درحال: 5, انجام_نشده: 4 },
  { name: 'پلیس راهور منطقه ۳', تکمیل: 80, درحال: 14, انجام_نشده: 6 },
];

export function TrainingPage() {
  const { role } = useRole();
  const isManagerOrEvaluator = role === 'manager' || role === 'evaluator';

  const [searchParams, setSearchParams] = useSearchParams();
  const rawParamTab = searchParams.get('tab') as TrainingTab | null;

  const [managerMode, setManagerMode] = useState<'my_courses' | 'team_oversight'>('my_courses');

  const [activeTab, setActiveTab] = useState<TrainingTab>(
    rawParamTab && ['video', 'text', 'audio', 'remediation', 'analytics'].includes(rawParamTab)
      ? rawParamTab
      : 'video'
  );

  useEffect(() => {
    const tabFromUrl = searchParams.get('tab') as TrainingTab | null;
    if (tabFromUrl && ['video', 'text', 'audio', 'remediation', 'analytics'].includes(tabFromUrl)) {
      setActiveTab(tabFromUrl);
    }
  }, [searchParams]);

  const handleTabChange = (newTab: TrainingTab) => {
    setActiveTab(newTab);
    setSelectedDeptFilter('all');
    setSearchParams({ tab: newTab });
  };

  const [courses, setCourses] = useState<DetailedCourse[]>(FARAJA_COURSES_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<'all' | 'in_progress' | 'completed' | 'not_started'>('all');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState<string>('all');
  const [expandedPriorityId, setExpandedPriorityId] = useState<number | null>(1);

  const [selectedCourseForDetail, setSelectedCourseForDetail] = useState<DetailedCourse | null>(null);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [quizCourseTitle, setQuizCourseTitle] = useState('');

  const [referModalCourse, setReferModalCourse] = useState<{ id: number; name: string } | null>(null);
  const [referredCourses, setReferredCourses] = useState<number[]>([]);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const completedCount = useMemo(() => courses.filter((c) => c.status === 'completed').length, [courses]);
  const totalPointsEarned = useMemo(
    () => courses.filter((c) => c.status === 'completed').reduce((acc, c) => acc + c.pointsNum, 0),
    [courses]
  );

  const tabCourses = useMemo(() => {
    if (activeTab === 'remediation' || activeTab === 'analytics') return [];
    return courses.filter((c) => c.category === activeTab);
  }, [courses, activeTab]);

  const departments = useMemo(() => {
    const set = new Set(tabCourses.map((c) => c.department));
    return ['all', ...Array.from(set)];
  }, [tabCourses]);

  const filteredCourses = useMemo(() => {
    return tabCourses.filter((course) => {
      const matchSearch =
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.shortDesc.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.department.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = selectedStatusFilter === 'all' || course.status === selectedStatusFilter;
      const matchDept = selectedDeptFilter === 'all' || course.department === selectedDeptFilter;
      return matchSearch && matchStatus && matchDept;
    });
  }, [tabCourses, searchTerm, selectedStatusFilter, selectedDeptFilter]);

  const handleCompleteCourse = (courseId: number) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, status: 'completed', progress: 100 } : c))
    );
    if (selectedCourseForDetail?.id === courseId) {
      setSelectedCourseForDetail((prev) => (prev ? { ...prev, status: 'completed', progress: 100 } : null));
    }
  };

  const handleOpenQuiz = (title: string) => {
    setQuizCourseTitle(title);
    setIsQuizOpen(true);
  };

  const handleConfirmRefer = (employeeIds: number[]) => {
    if (!referModalCourse) return;
    setReferredCourses((prev) => [...prev, referModalCourse.id]);
    showToast(`دوره «${referModalCourse.name}» با موفقیت به ${employeeIds.length} نفر از کارکنان زیرمجموعه ارجاع گردید.`);
    setReferModalCourse(null);
  };

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      {toastMessage && (
        <div className="fixed top-20 left-4 right-4 md:left-auto md:right-8 md:w-[440px] bg-white border border-emerald-200 text-slate-800 rounded-2xl shadow-lg p-4 z-60 flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <span className="text-xs font-medium leading-relaxed">{toastMessage}</span>
        </div>
      )}

      {/* Calm Header */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs text-slate-500 font-medium">
              سامانه آموزش و توسعه فردی فراجا · مرکز آموزش‌های تخصصی و مهارتی
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              یادگیری مهارت‌محور متصل به کارنامه عملکرد
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-3xl leading-relaxed">
              محتواها به تفکیک قالب آموزشی (ویدیویی، متنی و صوتی) دسته‌بندی شده‌اند. برای مشاهده سرفصل‌ها روی هر دوره کلیک کنید.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto shrink-0 flex-wrap">
            <div className="flex items-center gap-4 bg-slate-50 border border-slate-200/80 px-4 py-2 rounded-xl text-xs">
              <div>
                <span className="text-[11px] text-slate-400 block">تکمیل‌شده</span>
                <span className="font-bold text-emerald-600 font-mono tabular-nums">{completedCount} دوره</span>
              </div>
              <div className="w-px h-6 bg-slate-200" />
              <div>
                <span className="text-[11px] text-slate-400 block">امتیاز رفاهی</span>
                <span className="font-bold text-slate-900 font-mono tabular-nums">{totalPointsEarned} امتیاز</span>
              </div>
            </div>

            {isManagerOrEvaluator && (
              <div className="bg-slate-100/90 p-1 rounded-xl flex items-center gap-1">
                <button
                  onClick={() => setManagerMode('my_courses')}
                  className={`px-3 py-1.5 rounded-lg text-xs transition cursor-pointer ${
                    managerMode === 'my_courses'
                      ? 'bg-white text-slate-900 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  آموزش‌های من
                </button>
                <button
                  onClick={() => setManagerMode('team_oversight')}
                  className={`px-3 py-1.5 rounded-lg text-xs transition cursor-pointer ${
                    managerMode === 'team_oversight'
                      ? 'bg-white text-slate-900 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  نظارت و ارجاع پرسنل
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MANAGER OVERSIGHT VIEW */}
      {isManagerOrEvaluator && managerMode === 'team_oversight' ? (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-500">سرانه آموزش یگان</span>
                <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums mt-1">۴۶.۵ ساعت</div>
              </div>
              <div className="w-10 h-10 bg-slate-100 text-slate-600 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-500">نیازمند آموزش جبرانی</span>
                <div className="text-2xl font-bold text-amber-600 font-mono tabular-nums mt-1">۹ نفر</div>
              </div>
              <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-500">تحقق برنامه آموزشی</span>
                <div className="text-2xl font-bold text-emerald-600 font-mono tabular-nums mt-1">۸۸٪</div>
              </div>
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-4">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <BarChartIcon className="w-4 h-4 text-emerald-600" />
                وضعیت پیشرفت دوره‌ها در رده‌های زیرمجموعه
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={TEAM_TRAINING_DATA} margin={{ top: 15, right: 15, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#ffffff',
                        borderRadius: '12px',
                        border: '1px solid #e2e8f0',
                        direction: 'rtl',
                        textAlign: 'right',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="تکمیل" stackId="a" fill="#059669" radius={[0, 0, 4, 4]} />
                    <Bar dataKey="درحال" stackId="a" fill="#d97706" />
                    <Bar dataKey="انجام_نشده" stackId="a" fill="#e11d48" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
              <div className="p-5 border-b border-slate-100">
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Users className="w-4 h-4 text-emerald-600" />
                  دوره‌های اولویت‌دار جهت ارجاع به کارکنان
                </h3>
              </div>
              <div className="divide-y divide-slate-100">
                {[
                  { id: 1, name: 'فنون گشت‌زنی خودرویی و واکنش سریع ۱۱۰', target: 'رفع تاخیر رسیدن به صحنه (۷ نفر از ماموران گشت)' },
                  { id: 2, name: 'اصول ارتباط بدون خشونت و مدیریت تنش با شهروندان', target: 'بهبود شاخص رضایت مراجعین (۱۱ نفر)' },
                  { id: 3, name: 'کتابچه استاندارد نگارش صورتجلسه قضایی بدون نقص', target: 'کاهش موارد نقص پرونده در دادیاری (۶ نفر)' },
                  { id: 4, name: 'شیوه‌نامه صیانت از اسناد طبقه‌بندی‌شده و حفاظت اطلاعات', target: 'ارتقای چک‌لیست امنیتی (۵ نفر)' },
                ].map((item) => {
                  const isReferred = referredCourses.includes(item.id);
                  const isExpanded = expandedPriorityId === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        onClick={() => setExpandedPriorityId(isExpanded ? null : item.id)}
                        className="w-full p-4 flex items-center justify-between gap-3 text-right hover:bg-slate-50/60 transition cursor-pointer"
                      >
                        <span className="text-xs font-bold text-slate-900">{item.name}</span>
                        <div className="flex items-center gap-2 shrink-0">
                          {isReferred && (
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg">
                              ارجاع شده
                            </span>
                          )}
                          {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                        </div>
                      </button>
                      {isExpanded && (
                        <div className="px-4 pb-4 pt-2 border-t border-slate-100 bg-slate-50/40 flex items-center justify-between gap-3">
                          <p className="text-xs text-slate-600">{item.target}</p>
                          <button
                            onClick={() => {
                              if (isReferred) {
                                showToast(`دوره «${item.name}» قبلاً ارجاع شده است.`);
                              } else {
                                setReferModalCourse({ id: item.id, name: item.name });
                              }
                            }}
                            className={`text-xs font-bold px-3.5 py-2 rounded-xl transition cursor-pointer shrink-0 ${
                              isReferred
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                            }`}
                          >
                            {isReferred ? 'ارجاع داده شد' : 'ارجاع به پرسنل'}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Segmented Format Tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-100/90 rounded-xl overflow-x-auto">
            {[
              { id: 'video', label: `ویدیویی (${courses.filter((c) => c.category === 'video').length})`, icon: PlayCircle },
              { id: 'text', label: `متنی (${courses.filter((c) => c.category === 'text').length})`, icon: BookOpen },
              { id: 'audio', label: `صوتی (${courses.filter((c) => c.category === 'audio').length})`, icon: Headphones },
              { id: 'remediation', label: 'دوره‌های جبرانی عملکرد', icon: Target },
              { id: 'analytics', label: 'کارنامه مهارت و آزمون', icon: BookOpenCheck },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id as TrainingTab)}
                  className={`flex items-center gap-2 py-2 px-3.5 rounded-lg text-xs transition cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-slate-900 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {(activeTab === 'video' || activeTab === 'text' || activeTab === 'audio') && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200/90 p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 overflow-x-auto flex-1">
                  {[
                    { id: 'all', label: `همه (${tabCourses.length})` },
                    { id: 'in_progress', label: `در حال گذراندن (${tabCourses.filter((c) => c.status === 'in_progress').length})` },
                    { id: 'completed', label: `تکمیل‌شده (${tabCourses.filter((c) => c.status === 'completed').length})` },
                    { id: 'not_started', label: `شروع‌نشده (${tabCourses.filter((c) => c.status === 'not_started').length})` },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setSelectedStatusFilter(f.id as any)}
                      className={`px-3 py-1.5 rounded-xl text-xs transition cursor-pointer whitespace-nowrap ${
                        selectedStatusFilter === f.id
                          ? 'bg-emerald-600 text-white font-bold'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}

                  {departments.length > 2 && (
                    <select
                      value={selectedDeptFilter}
                      onChange={(e) => setSelectedDeptFilter(e.target.value)}
                      className="text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-slate-700 focus:outline-none focus:border-emerald-500"
                    >
                      <option value="all">همه رده‌ها</option>
                      {departments.filter((d) => d !== 'all').map((dept) => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  )}
                </div>

                <div className="relative w-full md:w-64 shrink-0">
                  <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="جستجوی دوره..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-3 pr-9 py-2 bg-slate-50/70 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition"
                  />
                </div>
              </div>

              {filteredCourses.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-2xl border border-slate-200/90 text-slate-400 text-xs space-y-2">
                  <BookOpen className="w-7 h-7 mx-auto text-slate-300" />
                  <p>دوره‌ای با شرایط انتخاب‌شده یافت نشد.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredCourses.map((course) => {
                    const isCompleted = course.status === 'completed';
                    const isInProgress = course.status === 'in_progress';

                    return (
                      <div
                        key={course.id}
                        onClick={() => setSelectedCourseForDetail(course)}
                        className="bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-emerald-300 transition flex flex-col justify-between cursor-pointer group"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1.5">
                              {course.category === 'video' && <PlayCircle className="w-3.5 h-3.5 text-emerald-600" />}
                              {course.category === 'text' && <FileText className="w-3.5 h-3.5 text-emerald-600" />}
                              {course.category === 'audio' && <Headphones className="w-3.5 h-3.5 text-emerald-600" />}
                              {course.department}
                            </span>

                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border ${
                              isCompleted
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200/70'
                                : isInProgress
                                ? 'bg-amber-50 text-amber-700 border-amber-200/70'
                                : 'bg-slate-50 text-slate-500 border-slate-200'
                            }`}>
                              {isCompleted ? 'تکمیل شده' : isInProgress ? 'در حال گذراندن' : 'شروع نشده'}
                            </span>
                          </div>

                          <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug line-clamp-1">
                            {course.title}
                          </h3>

                          <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                            {course.shortDesc}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-slate-100 mt-4 space-y-3">
                          <div className="flex items-center justify-between text-xs text-slate-500">
                            <div className="flex items-center gap-1 text-amber-700 font-bold">
                              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                              <span>{course.points}</span>
                            </div>
                            <div className="flex items-center gap-1 text-[11px] font-mono">
                              <Clock className="w-3.5 h-3.5" />
                              <span>{course.time}</span>
                            </div>
                          </div>

                          {course.progress > 0 && (
                            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                              <div
                                className="bg-emerald-600 h-full rounded-full"
                                style={{ width: `${course.progress}%` }}
                              />
                            </div>
                          )}

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedCourseForDetail(course);
                            }}
                            className={`w-full py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                              isCompleted
                                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                            }`}
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>{isCompleted ? 'مرور مجدد' : 'مشاهده جزئیات و شروع'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'remediation' && (
            <PerformanceTrainingRecommendations
              onStartCourse={(c) => {
                showToast(`دوره جبرانی «${c.title}» فعال گردید.`);
              }}
              showToast={showToast}
            />
          )}

          {activeTab === 'analytics' && (
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-600" />
                  کارنامه پیشرفت مهارتی و آزمون‌های گذرانده‌شده
                </h3>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-3 py-1 rounded-xl font-mono tabular-nums">
                  معدل قبولی: ۹۲٪
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-200/80 text-center">
                  <span className="text-xs text-slate-500 block">مجموع ساعات آموزش</span>
                  <span className="text-xl font-bold text-slate-900 font-mono tabular-nums mt-1 block">۴۲ ساعت</span>
                </div>
                <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-200/80 text-center">
                  <span className="text-xs text-slate-500 block">آزمون‌های قبول‌شده</span>
                  <span className="text-xl font-bold text-emerald-600 font-mono tabular-nums mt-1 block">۷ آزمون</span>
                </div>
                <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-200/80 text-center">
                  <span className="text-xs text-slate-500 block">گواهی‌نامه‌های صادره</span>
                  <span className="text-xl font-bold text-slate-900 font-mono tabular-nums mt-1 block">۵ گواهی</span>
                </div>
              </div>

              <div className="divide-y divide-slate-100 border border-slate-200/80 rounded-xl overflow-hidden">
                {[
                  { title: 'آزمون مهارتی قانون به‌کارگیری سلاح و حقوق ضابطین', date: '۱۴۰۵/۰۲/۱۲', score: 95, status: 'قبول - ممتاز' },
                  { title: 'کوییز تخصصی مهارت‌های ارتباط بدون خشونت و آرام‌سازی', date: '۱۴۰۵/۰۲/۰۱', score: 88, status: 'قبول' },
                  { title: 'سنجش درک مطلب شیوه‌نامه صیانت از اسناد محرمانه', date: '۱۴۰۴/۱۲/۲۰', score: 92, status: 'قبول' },
                ].map((exam, i) => (
                  <div key={i} className="p-3.5 bg-white flex items-center justify-between text-xs gap-3">
                    <div>
                      <span className="font-bold text-slate-900">{exam.title}</span>
                      <span className="text-[11px] text-slate-400 block mt-0.5 font-mono">تاریخ ثبت: {exam.date}</span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono tabular-nums font-bold text-slate-700">{exam.score} از ۱۰۰</span>
                      <span className="bg-emerald-50 text-emerald-700 text-[11px] font-bold px-2.5 py-0.5 rounded-lg border border-emerald-200/70">
                        {exam.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <CourseDetailModal
        course={selectedCourseForDetail}
        isOpen={!!selectedCourseForDetail}
        onClose={() => setSelectedCourseForDetail(null)}
        onComplete={handleCompleteCourse}
        onOpenQuiz={handleOpenQuiz}
      />

      <QuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        courseTitle={quizCourseTitle}
        onComplete={(score, passed) => {
          setIsQuizOpen(false);
          if (passed) {
            showToast(`تبریک! با نمره ${score} در آزمون «${quizCourseTitle}» قبول شدید و امتیاز ثبت شد.`);
          }
        }}
      />

      <ReferCourseModal
        isOpen={!!referModalCourse}
        onClose={() => setReferModalCourse(null)}
        courseTitle={referModalCourse?.name || ''}
        onConfirm={handleConfirmRefer}
      />
    </div>
  );
}
