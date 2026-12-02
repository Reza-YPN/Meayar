import React, { useState, useMemo } from "react";
import {
  ShieldCheck,
  Users,
  GraduationCap,
  Scale,
  Zap,
  HeartHandshake,
  Clock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  User,
  Sparkles,
  RotateCcw,
  Save,
  Building2,
  Calculator,
  Info,
  UserPlus,
  FileSpreadsheet,
  Printer,
  TrendingUp,
  AlertTriangle,
  Eye,
  Check,
  FileText,
  BadgeCheck,
  BookOpen,
  Plus,
  Send,
  Video,
  Play,
  Pause,
  Volume2,
  X,
  MonitorPlay,
  CheckSquare,
  FileCheck2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import { useRole } from "../../context/RoleContext";
import {
  CULTURE_DIMENSIONS,
  CITIZEN_DIMENSIONS,
  LIKERT_SCALE_MANAGER_EMPLOYEE,
  LIKERT_SCALE_CITIZEN,
  SUBORDINATE_PERSONNEL_LIST,
  PEER_COWORKERS_LIST,
  CITIZEN_SAMPLE_REFERRALS,
  buildDefaultAllAnswers,
  calculateDimensionScore,
  calculateCitizenDimensionScore,
  calculateTotalAssessmentSummary,
  calculateCitizenTotalSummary,
  calculateCultureNumericalScores,
  exportCultureAssessmentReportToExcel,
  NumericalCultureMetrics,
  CulturalTrainingProgram,
  PlatformInsightForm,
} from "../../data/cultureAssessmentData";
import {
  INITIAL_PLATFORM_INSIGHT_FORMS,
  generatePlatformInsightForm,
} from "../../data/insightFormsData";
import { InsightFormModal } from "./InsightFormModal";
import { cn } from "../../lib/utils";

type AssessmentMode = "manager_eval" | "peer_eval" | "citizen_eval" | "employee_self";
type Step2SubView = "forms" | "scorecard" | "training" | "matrix" | "certificate";

const UNIT_OPTIONS = [
  "کلانتری ۱۴ ابوریحان",
  "کلانتری ۱۲ چمران",
  "پلیس راهور منطقه ۳",
  "کلانتری ۱۰۳ گاندی",
  "فرماندهی انتظامی شهرستان",
];

export function CultureAssessmentTab() {
  const { role } = useRole();

  const [subView, setSubView] = useState<Step2SubView>("forms");
  const [scorecardScope, setScorecardScope] = useState<"individual" | "unit">("individual");
  const [expandedCourseIds, setExpandedCourseIds] = useState<Record<string, boolean>>({});

  const [assessmentMode, setAssessmentMode] = useState<AssessmentMode>(
    role === "employee" ? "employee_self" : "manager_eval"
  );

  const [selectedStation, setSelectedStation] = useState<string>("کلانتری ۱۴ ابوریحان");
  const [selectedPersonnelId, setSelectedPersonnelId] = useState<string>(
    SUBORDINATE_PERSONNEL_LIST[0].id
  );
  const [selectedPeerId, setSelectedPeerId] = useState<string>(PEER_COWORKERS_LIST[0].id);
  const [selectedCitizenId, setSelectedCitizenId] = useState<string>(
    CITIZEN_SAMPLE_REFERRALS[0].id
  );

  const [activeDimensionIndex, setActiveDimensionIndex] = useState<number>(0);
  const [showLiveDrawer, setShowLiveDrawer] = useState<boolean>(true);

  const [allAnswers, setAllAnswers] = useState<Record<string, Record<string, number>>>(() =>
    buildDefaultAllAnswers()
  );

  const [trainingPrograms, setTrainingPrograms] = useState<CulturalTrainingProgram[]>(() => {
    const initial = calculateCultureNumericalScores(
      buildDefaultAllAnswers(),
      SUBORDINATE_PERSONNEL_LIST[0].id,
      CITIZEN_SAMPLE_REFERRALS[0].id,
      PEER_COWORKERS_LIST[0].id
    );
    return initial.recommendedTrainings.map((tr) => ({
      ...tr,
      insightForm:
        tr.insightForm || INITIAL_PLATFORM_INSIGHT_FORMS[tr.id] || generatePlatformInsightForm(tr),
    }));
  });

  const [selectedInsightCourse, setSelectedInsightCourse] =
    useState<CulturalTrainingProgram | null>(null);
  const [trainingViewMode, setTrainingViewMode] = useState<"cards" | "insight_dossiers">("cards");
  const [trainingUnitFilter, setTrainingUnitFilter] = useState<string>("all");
  const [isBuilderOpen, setIsBuilderOpen] = useState<boolean>(false);

  const [newIssueTitle, setNewIssueTitle] = useState<string>("");
  const [newIssueRootCause, setNewIssueRootCause] = useState<string>("");
  const [newCourseTitle, setNewCourseTitle] = useState<string>("");
  const [newDimensionId, setNewDimensionId] = useState<string>("dim2");
  const [newInstructorName, setNewInstructorName] = useState<string>("سرهنگ دکتر جواد صادقی");
  const [newInstructorRole, setNewInstructorRole] = useState<string>(
    "استاد دانشگاه علوم انتظامی امین و مشاور صیانت"
  );
  const [newModality, setNewModality] = useState<CulturalTrainingProgram["modality"]>(
    "آموزش ویدیویی و چندرسانه‌ای برخط (E-Learning)"
  );
  const [newDurationHours, setNewDurationHours] = useState<number>(10);
  const [newVideoSessions, setNewVideoSessions] = useState<number>(6);
  const [newHasOnlineQuiz, setNewHasOnlineQuiz] = useState<boolean>(true);
  const [newTargetUnits, setNewTargetUnits] = useState<string[]>(["کلانتری ۱۴ ابوریحان"]);
  const [newTargetPersonnelIds, setNewTargetPersonnelIds] = useState<string[]>(["p1", "p3"]);

  const [trainingToast, setTrainingToast] = useState<{
    message: string;
    trackingCode: string;
  } | null>(null);
  const [savedTrackingCode, setSavedTrackingCode] = useState<string>("");
  const [isSavedToast, setIsSavedToast] = useState(false);

  const [previewVideoModalCourse, setPreviewVideoModalCourse] =
    useState<CulturalTrainingProgram | null>(null);
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(true);
  const [activeVideoTab, setActiveVideoTab] = useState<"player" | "quiz">("player");

  const handleSelectOfficerProfile = (officerId: string) => {
    setSelectedPersonnelId(officerId);
    const officer = SUBORDINATE_PERSONNEL_LIST.find((p) => p.id === officerId);
    if (officer) {
      setSelectedPeerId(officer.peerId);
      setSelectedCitizenId(officer.citizenId);
    }
  };

  const handleSelectStation = (stationName: string) => {
    setSelectedStation(stationName);
    if (stationName !== "all") {
      const stationOfficers = SUBORDINATE_PERSONNEL_LIST.filter((p) => p.unit === stationName);
      if (stationOfficers.length > 0) {
        handleSelectOfficerProfile(stationOfficers[0].id);
      }
    }
  };

  const filteredStationPersonnel = useMemo(() => {
    if (selectedStation === "all") return SUBORDINATE_PERSONNEL_LIST;
    return SUBORDINATE_PERSONNEL_LIST.filter((p) => p.unit === selectedStation);
  }, [selectedStation]);

  const currentSessionKey = useMemo(() => {
    if (assessmentMode === "manager_eval") return `manager:${selectedPersonnelId}`;
    if (assessmentMode === "peer_eval") return `peer:${selectedPeerId}`;
    if (assessmentMode === "citizen_eval") return `citizen:${selectedCitizenId}`;
    return `employee_self:self`;
  }, [assessmentMode, selectedPersonnelId, selectedPeerId, selectedCitizenId]);

  const currentAnswers = allAnswers[currentSessionKey] || {};

  const handleSelectAnswer = (questionId: string, value: number) => {
    setAllAnswers((prev) => ({
      ...prev,
      [currentSessionKey]: {
        ...(prev[currentSessionKey] || {}),
        [questionId]: value,
      },
    }));
  };

  const isCitizenMode = assessmentMode === "citizen_eval";
  const activeDimensionsList = isCitizenMode ? CITIZEN_DIMENSIONS : CULTURE_DIMENSIONS;
  const safeDimensionIndex = Math.min(activeDimensionIndex, activeDimensionsList.length - 1);
  const currentDimension: any = activeDimensionsList[safeDimensionIndex];
  const activeLikertScale = isCitizenMode ? LIKERT_SCALE_CITIZEN : LIKERT_SCALE_MANAGER_EMPLOYEE;

  const handleAutoFillAllDefaults = () => {
    setAllAnswers(buildDefaultAllAnswers());
  };

  const handleResetCurrent = () => {
    setAllAnswers((prev) => ({
      ...prev,
      [currentSessionKey]: {},
    }));
  };

  const currentSummary = useMemo(() => {
    return isCitizenMode
      ? calculateCitizenTotalSummary(currentAnswers)
      : calculateTotalAssessmentSummary(currentAnswers);
  }, [isCitizenMode, currentAnswers]);

  const currentDimStats = useMemo(() => {
    return isCitizenMode
      ? calculateCitizenDimensionScore(currentDimension, currentAnswers)
      : calculateDimensionScore(currentDimension, currentAnswers);
  }, [isCitizenMode, currentDimension, currentAnswers]);

  const currentSubordinate = useMemo(() => {
    return (
      SUBORDINATE_PERSONNEL_LIST.find((p) => p.id === selectedPersonnelId) ||
      SUBORDINATE_PERSONNEL_LIST[0]
    );
  }, [selectedPersonnelId]);

  const numericalMetrics: NumericalCultureMetrics = useMemo(() => {
    return calculateCultureNumericalScores(
      allAnswers,
      selectedPersonnelId,
      selectedCitizenId,
      selectedPeerId
    );
  }, [allAnswers, selectedPersonnelId, selectedCitizenId, selectedPeerId]);

  const radarData = useMemo(() => {
    return CULTURE_DIMENSIONS.map((dim, idx) => {
      const mAns = allAnswers[`manager:${selectedPersonnelId}`] || {};
      const dScore = calculateDimensionScore(dim, mAns).score;
      const officerDimScore =
        dScore > 0
          ? dScore
          : Math.min(
              100,
              Math.max(60, numericalMetrics.individualCompositeScore + (idx % 2 === 0 ? 3 : -2))
            );
      const unitDimScore = Math.min(
        100,
        Math.max(62, numericalMetrics.unitCultureScore + (idx % 3 === 0 ? 2 : -2))
      );
      return {
        subject: dim.title,
        officer: officerDimScore,
        unit: unitDimScore,
        target: 90,
      };
    });
  }, [allAnswers, selectedPersonnelId, numericalMetrics]);

  const handleSaveAssessment = () => {
    setSavedTrackingCode(`CULT-${Date.now().toString().slice(-6)}`);
    setIsSavedToast(true);
    setTimeout(() => setIsSavedToast(false), 3500);
  };

  const handleExportExcel = () => {
    exportCultureAssessmentReportToExcel(
      numericalMetrics,
      currentSubordinate.name,
      currentSubordinate.code,
      currentSubordinate.unit
    );
  };

  const handlePrint = () => {
    window.print();
  };

  const handleAssignTrainingProgram = (programId: string) => {
    const generatedHadiCode = `HADI-1405-TR${Math.floor(1000 + Math.random() * 9000)}`;
    const syncTime = `${new Date().toLocaleTimeString("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
    })} - ${new Date().toLocaleDateString("fa-IR")}`;

    setTrainingPrograms((prev) =>
      prev.map((tr) => {
        if (tr.id === programId) {
          const currentInsight =
            tr.insightForm ||
            INITIAL_PLATFORM_INSIGHT_FORMS[tr.id] ||
            generatePlatformInsightForm(tr);
          const updatedInsight: PlatformInsightForm = {
            ...currentInsight,
            status: "پذیرفته‌شده",
            statusReason: `پروتکل بینش و مداخله با موفقیت به وب‌سرویس سامانه هادی مخابره شد (کد رهگیری: ${
              tr.hadiTrackingCode || generatedHadiCode
            }).`,
          };
          return {
            ...tr,
            status: "ابلاغ‌شده به واحد، پرسنل و سامانه هادی",
            hadiTrackingCode: tr.hadiTrackingCode || generatedHadiCode,
            hadiSyncTimestamp: tr.hadiSyncTimestamp || syncTime,
            insightForm: updatedInsight,
          };
        }
        return tr;
      })
    );
    const found = trainingPrograms.find((t) => t.id === programId);
    if (found) {
      const code = found.hadiTrackingCode || generatedHadiCode;
      const insightId = found.insightForm?.id || `INSIGHT-1405-${code.slice(-5)}`;
      setTrainingToast({
        message: `دوره «${found.courseTitle}» و فرم بینش (${insightId}) به واحدهای (${found.targetUnits.join(
          "، "
        )}) و سامانه هادی ارسال شد.`,
        trackingCode: code,
      });
      setTimeout(() => setTrainingToast(null), 5500);
    }
  };

  const handleCreateCustomTraining = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIssueTitle.trim() || !newCourseTitle.trim()) return;

    const dimObj = CULTURE_DIMENSIONS.find((d) => d.id === newDimensionId) || CULTURE_DIMENSIONS[1];
    const selectedPeople = numericalMetrics.personnelRoster
      .filter((p) => newTargetPersonnelIds.includes(p.id))
      .map((p) => ({
        id: p.id,
        name: p.name,
        code: p.code,
        role: p.role,
        unit: p.unit,
        empowermentNeed: p.primaryEmpowermentNeed,
        currentDimScore: p.compositeScore,
      }));

    const isVideo = newModality === "آموزش ویدیویی و چندرسانه‌ای برخط (E-Learning)";
    const hadiCode = `HADI-1405-TR${Math.floor(1000 + Math.random() * 9000)}`;
    const syncTime = `${new Date().toLocaleTimeString("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
    })} - ${new Date().toLocaleDateString("fa-IR")}`;

    const created: CulturalTrainingProgram = {
      id: `tr_custom_${Date.now()}`,
      culturalIssueTitle: newIssueTitle.trim(),
      culturalIssueRootCause:
        newIssueRootCause.trim() ||
        "شناسایی‌شده بر اساس کانون‌های نیازمند توانمندسازی در ارزیابی چهارسطحی فرهنگ سازمانی و بازخورد مراجعان.",
      dimensionId: dimObj.id,
      dimensionTitle: `${dimObj.orderNumber}: ${dimObj.title}`,
      courseTitle: newCourseTitle.trim(),
      courseCode: `CULT-${isVideo ? "VID" : "TR"}-${Math.floor(700 + Math.random() * 200)}`,
      instructorName: newInstructorName.trim() || "سرهنگ دکتر جواد صادقی",
      instructorRole: newInstructorRole.trim() || "استاد دانشگاه علوم انتظامی امین و مشاور صیانت",
      modality: newModality,
      durationHours: newDurationHours,
      ...(isVideo && {
        videoDetails: {
          totalSessions: newVideoSessions,
          platform: "سامانه آموزش مجازی سجا فراجا (LMS سازمانی)",
          hasOnlineQuiz: newHasOnlineQuiz,
          sampleLessonTitle: `درس اول: کالبدشکافی سناریو و حل تعارض رفتاری در ${newCourseTitle.trim()}`,
          previewVideoUrl: "/assets/videos/faraja-sample-lesson.mp4",
        },
      }),
      targetUnits: newTargetUnits.length > 0 ? newTargetUnits : [currentSubordinate.unit],
      targetPersonnel: selectedPeople,
      syllabusModules: [
        "تحلیل مصادیق عینی عارضه رفتاری-فرهنگی در محیط واقعی کلانتری و یگان",
        "تمرین عملی استانداردهای رفتاری منطبق با منشور اخلاقی فراجا",
        "ارزیابی پس‌آزمون و پایش تغییر رفتار در دوره سه‌ماهه بعدی",
      ],
      expectedUnitImpact: `+۱۲٪ ارتقای شاخص تطابق فرهنگ در ${newTargetUnits.join("، ")}`,
      expectedIndividualImpact: "+۱۵٪ بهبود نمره شاخص رفتاری افراد هدف",
      hadiTrackingCode: hadiCode,
      hadiSyncTimestamp: syncTime,
      status: "ابلاغ‌شده به واحد، پرسنل و سامانه هادی",
    };

    created.insightForm = generatePlatformInsightForm(
      created,
      Math.floor(700 + Math.random() * 200)
    );

    setTrainingPrograms((prev) => [created, ...prev]);
    setIsBuilderOpen(false);
    setNewIssueTitle("");
    setNewIssueRootCause("");
    setNewCourseTitle("");
    setTrainingToast({
      message: `دوره آموزشی «${created.courseTitle}» و فرم بینش (${created.insightForm.id}) ایجاد و به سامانه هادی ارسال شد.`,
      trackingCode: hadiCode,
    });
    setTimeout(() => setTrainingToast(null), 5500);
  };

  const filteredTrainings = useMemo(() => {
    if (trainingUnitFilter === "all") return trainingPrograms;
    return trainingPrograms.filter((tr) => tr.targetUnits.includes(trainingUnitFilter));
  }, [trainingPrograms, trainingUnitFilter]);

  const toggleCourseExpand = (id: string) => {
    setExpandedCourseIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getDimensionIcon = (name: string, className?: string) => {
    switch (name) {
      case "ShieldCheck":
        return <ShieldCheck className={className} />;
      case "Users":
        return <Users className={className} />;
      case "GraduationCap":
        return <GraduationCap className={className} />;
      case "Scale":
        return <Scale className={className} />;
      case "Zap":
        return <Zap className={className} />;
      case "HeartHandshake":
        return <HeartHandshake className={className} />;
      default:
        return <Sparkles className={className} />;
    }
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-200" dir="rtl">
      {/* Unified Clean Top Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-3.5 print:hidden">
        {/* Row 1: Sub-view Segmented Tabs + Utility Actions */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
          <div className="inline-flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl flex-wrap">
            {[
              { id: "forms", title: "پرسشنامه‌ها", icon: FileText },
              { id: "scorecard", title: "کارنامه", icon: Calculator },
              {
                id: "training",
                title: "آموزش و هادی",
                icon: BookOpen,
                count: trainingPrograms.length,
              },
              { id: "matrix", title: "رتبه‌بندی پرسنل", icon: Users },
              { id: "certificate", title: "نسخه چاپی", icon: BadgeCheck },
            ].map((v) => {
              const Icon = v.icon;
              const isActive = subView === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSubView(v.id as Step2SubView)}
                  className={cn(
                    "px-3.5 py-2 rounded-lg transition flex items-center gap-1.5 cursor-pointer text-xs whitespace-nowrap shrink-0",
                    isActive
                      ? "bg-white text-slate-900 shadow-2xs font-black"
                      : "text-slate-600 hover:text-slate-900 font-medium"
                  )}
                >
                  <Icon
                    className={cn(
                      "w-3.5 h-3.5 shrink-0",
                      isActive ? "text-emerald-600" : "text-slate-400"
                    )}
                  />
                  <span>{v.title}</span>
                  {v.count !== undefined && (
                    <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                      ({v.count})
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Utility Buttons */}
          <div className="flex items-center gap-2 flex-wrap shrink-0">
            {subView === "forms" && (
              <>
                <button
                  type="button"
                  onClick={() => setShowLiveDrawer((prev) => !prev)}
                  className={cn(
                    "px-3 py-2 rounded-xl border text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap",
                    showLiveDrawer
                      ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                  )}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>خلاصه زنده</span>
                </button>

                <button
                  type="button"
                  onClick={handleAutoFillAllDefaults}
                  className="bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  title="بازگردانی پاسخ‌های پیش‌فرض"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span>پیش‌فرض</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetCurrent}
                  className="bg-white hover:bg-rose-50 text-slate-500 hover:text-rose-600 text-xs p-2 rounded-xl border border-slate-200 transition cursor-pointer"
                  title="پاک کردن پاسخ‌های فرم فعلی"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={handleExportExcel}
              className="bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
              <span>اکسل</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>چاپ</span>
            </button>
          </div>
        </div>

        {/* Row 2: Station & Officer Selectors + Quiet Inline Score Readout */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <select
              value={selectedStation}
              onChange={(e) => handleSelectStation(e.target.value)}
              aria-label="انتخاب واحد"
              className="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-semibold px-3.5 py-2 rounded-xl focus:border-emerald-500 outline-none cursor-pointer"
            >
              <option value="all">همه واحدها (۱۹ مأمور)</option>
              <option value="کلانتری ۱۴ ابوریحان">کلانتری ۱۴ ابوریحان (۴)</option>
              <option value="کلانتری ۱۲ چمران">کلانتری ۱۲ چمران (۴)</option>
              <option value="پلیس راهور منطقه ۳">پلیس راهور منطقه ۳ (۴)</option>
              <option value="کلانتری ۱۰۳ گاندی">کلانتری ۱۰۳ گاندی (۴)</option>
              <option value="فرماندهی انتظامی شهرستان">فرماندهی انتظامی شهرستان (۳)</option>
            </select>

            <select
              value={selectedPersonnelId}
              onChange={(e) => handleSelectOfficerProfile(e.target.value)}
              aria-label="انتخاب مأمور"
              className="bg-slate-50 border border-slate-200 text-slate-900 text-xs font-bold px-3.5 py-2 rounded-xl focus:border-emerald-500 outline-none cursor-pointer max-w-[290px]"
            >
              {filteredStationPersonnel.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {p.role}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3 flex-wrap text-xs text-slate-500 tabular-nums">
            <span>
              تراز فردی:{" "}
              <strong className="font-mono font-black text-emerald-700">
                {numericalMetrics.individualCompositeScore}٪
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              تراز واحد:{" "}
              <strong className="font-mono font-black text-slate-900">
                {numericalMetrics.unitCultureScore}٪
              </strong>
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline text-slate-500">
              {numericalMetrics.maturityTier.title}
            </span>
          </div>
        </div>
      </div>

      {/* Floating Fixed Toast (never shifts layout) */}
      {(isSavedToast || trainingToast) && (
        <div
          className="fixed bottom-5 left-5 right-5 sm:right-auto z-50 max-w-lg p-4 bg-slate-900 text-white border border-slate-700 text-xs rounded-2xl flex items-start justify-between gap-3 shadow-xl animate-in fade-in print:hidden"
          role="status"
        >
          <div className="flex items-start gap-2.5 min-w-0">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-1 min-w-0">
              <p className="leading-relaxed text-slate-100 font-medium">
                {trainingToast?.message ||
                  `نمرات ارزیابی ثبت شد و در کارنامه فردی (${currentSubordinate.name}) و شاخص واحد (${currentSubordinate.unit}: ${numericalMetrics.unitCultureScore}٪) اعمال گردید.`}
              </p>
              <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-300 font-mono">
                <span>کد رهگیری:</span>
                <span dir="ltr">
                  {trainingToast?.trackingCode || savedTrackingCode || "CULT-1405"}
                </span>
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setTrainingToast(null);
              setIsSavedToast(false);
            }}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition cursor-pointer shrink-0"
            aria-label="بستن اعلان"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-VIEW 1: QUESTIONNAIRES & FORMS                                        */}
      {/* ========================================================================= */}
      {subView === "forms" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Main Questionnaire Column */}
          <div className={cn("space-y-4", showLiveDrawer ? "lg:col-span-8" : "lg:col-span-12")}>
            {/* 4-Angle Mode Selector + Contextual Target Picker */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200/90 space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
                <span className="font-bold text-slate-700">زاویه ارزیابی</span>
                <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                  تکمیل‌شده:{" "}
                  <strong className="text-emerald-700 font-bold">
                    {currentSummary.totalAnswered} از {currentSummary.totalQuestions}
                  </strong>{" "}
                  ({currentSummary.completionPercentage}٪)
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                {[
                  { id: "manager_eval", label: "ارزیابی رئیس", weight: "۴۰٪", icon: UserCheck },
                  { id: "peer_eval", label: "ارزیابی همکار", weight: "۱۵٪", icon: UserPlus },
                  { id: "citizen_eval", label: "نظر مراجعان", weight: "۳۰٪", icon: Users },
                  { id: "employee_self", label: "خوداظهاری", weight: "۱۵٪", icon: User },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = assessmentMode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setAssessmentMode(item.id as AssessmentMode);
                        setActiveDimensionIndex(0);
                      }}
                      className={cn(
                        "px-3 py-2.5 rounded-xl border text-right transition cursor-pointer flex items-center justify-between gap-2",
                        isActive
                          ? "border-emerald-600 bg-emerald-50/50 text-slate-900"
                          : "border-slate-200 hover:bg-slate-50 bg-white text-slate-700"
                      )}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Icon
                          className={cn(
                            "w-4 h-4 shrink-0",
                            isActive ? "text-emerald-600" : "text-slate-400"
                          )}
                        />
                        <span className="text-xs font-bold truncate">{item.label}</span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400 tabular-nums shrink-0">
                        {item.weight}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Contextual Peer / Citizen Picker inside the same clean card */}
              {assessmentMode === "peer_eval" && (
                <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                  <span className="text-slate-600 font-medium">همکار هم‌شیفت مورد ارزیابی:</span>
                  <select
                    value={selectedPeerId}
                    onChange={(e) => setSelectedPeerId(e.target.value)}
                    className="bg-slate-50 border border-slate-200 text-slate-900 text-xs font-bold px-3 py-2 rounded-xl focus:border-emerald-500 outline-none cursor-pointer sm:min-w-[260px]"
                  >
                    {PEER_COWORKERS_LIST.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {assessmentMode === "citizen_eval" && (
                <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                  <span className="text-slate-600 font-medium">پرونده نظر مراجعه‌کننده:</span>
                  <select
                    value={selectedCitizenId}
                    onChange={(e) => setSelectedCitizenId(e.target.value)}
                    className="bg-slate-50 border border-slate-200 text-slate-900 text-xs font-bold px-3 py-2 rounded-xl focus:border-emerald-500 outline-none cursor-pointer sm:min-w-[260px]"
                  >
                    {CITIZEN_SAMPLE_REFERRALS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.citizenName} — {c.officerInCharge}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Clean Dimension Selector Strip */}
            <div
              className={cn(
                "grid gap-2",
                isCitizenMode
                  ? "grid-cols-2 sm:grid-cols-5"
                  : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
              )}
            >
              {activeDimensionsList.map((dim: any, idx: number) => {
                const stats = isCitizenMode
                  ? calculateCitizenDimensionScore(dim, currentAnswers)
                  : calculateDimensionScore(dim, currentAnswers);
                const isCurrent = idx === safeDimensionIndex;
                const isComplete = stats.answeredCount === stats.totalCount;

                return (
                  <button
                    key={dim.id}
                    type="button"
                    onClick={() => setActiveDimensionIndex(idx)}
                    className={cn(
                      "p-3 rounded-xl text-right transition cursor-pointer flex flex-col justify-between gap-1.5 border",
                      isCurrent
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-white hover:bg-slate-50 text-slate-800 border-slate-200/90"
                    )}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={cn(
                          "text-[10px] font-semibold",
                          isCurrent ? "text-slate-300" : "text-slate-400"
                        )}
                      >
                        {dim.orderNumber}
                      </span>
                      {isComplete ? (
                        <CheckCircle2
                          className={cn(
                            "w-3.5 h-3.5 shrink-0",
                            isCurrent ? "text-emerald-400" : "text-emerald-600"
                          )}
                        />
                      ) : (
                        <span className="text-[10px] font-mono text-slate-400 tabular-nums">
                          {stats.answeredCount}/{stats.totalCount}
                        </span>
                      )}
                    </div>
                    <div>
                      <span className="text-xs font-bold block leading-tight line-clamp-1">
                        {dim.title}
                      </span>
                      <span
                        className={cn(
                          "text-[11px] font-mono font-bold tabular-nums block mt-1",
                          isCurrent ? "text-emerald-400" : "text-emerald-700"
                        )}
                      >
                        {stats.score}٪
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Dimension Questions Card (Flat, Hairline Dividers, Zero Nested Cards) */}
            <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
              {/* Dimension Header */}
              <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500">
                    <span className="font-bold text-emerald-700">{currentDimension.orderNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentDimension.badge}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {currentDimension.estimatedTimeSec} ثانیه
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-2 pt-0.5">
                    {getDimensionIcon(currentDimension.iconName, "w-4 h-4 text-emerald-600 shrink-0")}
                    <span>{currentDimension.title}</span>
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-2xl">
                    {currentDimension.description}
                  </p>
                </div>

                <div className="text-right sm:text-left shrink-0 tabular-nums">
                  <span className="text-[11px] text-slate-400 block">امتیاز محور</span>
                  <div className="flex items-baseline sm:justify-end gap-1.5">
                    <span className="text-2xl font-black font-mono text-slate-900">
                      {currentDimStats.score}٪
                    </span>
                    <span className="text-[11px] text-slate-400">
                      ({currentDimStats.answeredCount}/{currentDimStats.totalCount})
                    </span>
                  </div>
                </div>
              </div>

              {/* Optional Dimension Note */}
              {currentDimension.note && (
                <div className="px-5 py-3 bg-amber-50/50 border-b border-amber-100 text-amber-900 text-xs flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    <strong className="font-bold text-amber-950 ml-1">نکته اجرایی:</strong>
                    {currentDimension.note}
                  </p>
                </div>
              )}

              {/* Questions List with Clean Hairline Dividers */}
              <div className="divide-y divide-slate-100">
                {currentDimension.questions.map((q: any, qIndex: number) => {
                  const selectedVal = currentAnswers[q.id];
                  const activeQuestionText = isCitizenMode
                    ? q.citizenQuestion
                    : assessmentMode === "manager_eval"
                    ? q.managerQuestion
                    : assessmentMode === "peer_eval"
                    ? q.peerQuestion
                    : q.employeeQuestion;

                  return (
                    <div key={q.id} className="p-5 space-y-3.5 hover:bg-slate-50/40 transition-colors">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                        <div className="space-y-1 flex-1">
                          <div className="flex items-center gap-2 flex-wrap text-[11px] text-slate-500">
                            <span className="font-mono font-bold text-slate-900">
                              {qIndex + 1}.
                            </span>
                            <span className="font-semibold text-slate-700">{q.indicator}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">ضریب {q.weight}×</span>
                            {q.isReverseScored && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-amber-700 font-semibold">
                                  امتیازدهی معکوس
                                </span>
                              </>
                            )}
                          </div>
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
                            {activeQuestionText}
                          </h4>
                        </div>

                        {selectedVal && (
                          <span className="shrink-0 text-[11px] font-bold text-emerald-700 inline-flex items-center gap-1 self-start">
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            {activeLikertScale.find((opt) => opt.value === selectedVal)?.label}
                          </span>
                        )}
                      </div>

                      {/* Clean 5-Point Likert Options */}
                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                        {activeLikertScale.map((opt) => {
                          const isSelected = selectedVal === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => handleSelectAnswer(q.id, opt.value)}
                              className={cn(
                                "px-3 py-2.5 rounded-xl text-center border transition cursor-pointer flex flex-col items-center justify-center gap-0.5",
                                isSelected
                                  ? "bg-emerald-600 text-white border-emerald-600"
                                  : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300"
                              )}
                            >
                              <span
                                className={cn(
                                  "text-xs font-bold leading-tight",
                                  isSelected ? "text-white" : "text-slate-800"
                                )}
                              >
                                {opt.value}. {opt.label}
                              </span>
                              <span
                                className={cn(
                                  "text-[10px] line-clamp-1",
                                  isSelected ? "text-emerald-100" : "text-slate-400"
                                )}
                              >
                                {opt.desc}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Prev / Next Footer */}
              <div className="px-5 py-4 bg-slate-50/70 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={safeDimensionIndex === 0}
                  onClick={() => setActiveDimensionIndex((prev) => Math.max(0, prev - 1))}
                  className={cn(
                    "w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 border",
                    safeDimensionIndex === 0
                      ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
                      : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200 cursor-pointer"
                  )}
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>محور قبلی</span>
                </button>

                <span className="text-xs text-slate-500 tabular-nums">
                  محور {safeDimensionIndex + 1} از {activeDimensionsList.length}
                </span>

                {safeDimensionIndex < activeDimensionsList.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveDimensionIndex((prev) =>
                        Math.min(activeDimensionsList.length - 1, prev + 1)
                      )
                    }
                    className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>محور بعدی: {activeDimensionsList[safeDimensionIndex + 1].title}</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      handleSaveAssessment();
                      setSubView("scorecard");
                    }}
                    className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>ثبت و مشاهده کارنامه</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Clean Unified White Live Summary Drawer (4 cols) */}
          {showLiveDrawer && (
            <aside className="lg:col-span-4 sticky top-4">
              <div className="bg-white rounded-2xl border border-slate-200/90 divide-y divide-slate-100 overflow-hidden">
                {/* Individual Score */}
                <div className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] text-slate-400 block">تراز زنده فردی</span>
                      <h4 className="text-sm font-black text-slate-900 mt-0.5">
                        {currentSubordinate.name}
                      </h4>
                    </div>
                    <span className="text-2xl font-mono font-black text-emerald-700 tabular-nums">
                      {numericalMetrics.individualCompositeScore}٪
                    </span>
                  </div>

                  <div className="space-y-2 text-xs tabular-nums pt-1">
                    {[
                      { label: "ارزیابی رئیس (۴۰٪)", val: numericalMetrics.managerEvaluationScore },
                      { label: "نظر مراجعان (۳۰٪)", val: numericalMetrics.citizenEvaluationScore },
                      { label: "ارزیابی همکار (۱۵٪)", val: numericalMetrics.peerEvaluationScore },
                      { label: "خوداظهاری (۱۵٪)", val: numericalMetrics.employeeSelfScore },
                    ].map((row) => (
                      <div key={row.label} className="flex items-center justify-between text-slate-600">
                        <span>{row.label}</span>
                        <span className="font-mono font-bold text-slate-900">{row.val}٪</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Unit Score */}
                <div className="p-4 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] text-slate-400 block">شاخص فرهنگ واحد</span>
                    <span className="text-xs font-bold text-slate-900">
                      {numericalMetrics.unitName}
                    </span>
                  </div>
                  <span className="text-xl font-mono font-black text-slate-900 tabular-nums">
                    {numericalMetrics.unitCultureScore}٪
                  </span>
                </div>

                {/* Highlights */}
                <div className="p-4 space-y-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-emerald-50/50 border border-emerald-200/70">
                    <span className="text-[11px] font-bold text-emerald-800 block">
                      نقطه قوت برتر
                    </span>
                    <span className="text-slate-700 font-medium block mt-0.5">
                      {numericalMetrics.topStrengths[0]?.title}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-50/50 border border-amber-200/70">
                    <span className="text-[11px] font-bold text-amber-800 block">
                      اولویت توانمندسازی
                    </span>
                    <span className="text-slate-700 font-medium block mt-0.5">
                      {numericalMetrics.improvementAreas[0]?.title}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="p-3.5 bg-slate-50/60 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSubView("scorecard")}
                    className="py-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 font-bold text-xs rounded-xl transition cursor-pointer"
                  >
                    کارنامه کامل
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubView("training")}
                    className="py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition cursor-pointer"
                  >
                    دوره‌های آموزشی
                  </button>
                </div>
              </div>
            </aside>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-VIEW 2: SCORECARD & DIAGNOSTIC OUTPUT                                 */}
      {/* ========================================================================= */}
      {subView === "scorecard" && (
        <div className="space-y-5">
          {/* 4 Uniform Flat White KPI Cards (matching Tab 5 CultureDashboardTab) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">تراز فردی کارمند</span>
                <span className="text-[11px] font-bold text-emerald-700">
                  {numericalMetrics.maturityTier.title}
                </span>
              </div>
              <div className="text-2xl font-black font-mono text-slate-900 tabular-nums">
                {numericalMetrics.individualCompositeScore}٪
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-600 h-full rounded-full"
                  style={{ width: `${numericalMetrics.individualCompositeScore}%` }}
                />
              </div>
              <span className="text-[11px] text-slate-500 block truncate">
                {currentSubordinate.name}
              </span>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">تراز فرهنگ واحد</span>
                <span className="text-[11px] text-slate-400 tabular-nums">
                  {numericalMetrics.unitImprovementAreas.length} اولویت
                </span>
              </div>
              <div className="text-2xl font-black font-mono text-slate-900 tabular-nums">
                {numericalMetrics.unitCultureScore}٪
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-slate-700 h-full rounded-full"
                  style={{ width: `${numericalMetrics.unitCultureScore}%` }}
                />
              </div>
              <span className="text-[11px] text-slate-500 block truncate">
                {numericalMetrics.unitName}
              </span>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/90 p-4 flex flex-col justify-between space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">همسویی ادراکی</span>
                <span className="text-[11px] font-bold text-emerald-700">
                  {numericalMetrics.perceptionGap.riskRating}
                </span>
              </div>
              <div>
                <span className="text-base font-black text-slate-900 block">
                  {numericalMetrics.perceptionGap.alignmentLevel}
                </span>
                <span className="text-[11px] text-slate-500 block mt-0.5 tabular-nums">
                  اختلاف خوداظهاری و مراجعان: {numericalMetrics.perceptionGap.selfVsCitizenGap}٪
                </span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/90 p-4 flex flex-col justify-between space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">وضعیت ترفیع و آموزش</span>
                <button
                  type="button"
                  onClick={() => setSubView("training")}
                  className="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer"
                >
                  مشاهده آموزش‌ها
                </button>
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 leading-relaxed block">
                  {numericalMetrics.maturityTier.promotionStatus}
                </span>
                <span className="text-[11px] text-slate-500 block mt-1 tabular-nums">
                  {numericalMetrics.improvementAreas.length} کانون توانمندسازی فردی
                </span>
              </div>
            </div>
          </div>

          {/* Diagnostic Panel with Clean Individual / Unit Segmented Switch */}
          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl self-start">
                <button
                  type="button"
                  onClick={() => setScorecardScope("individual")}
                  className={cn(
                    "px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap",
                    scorecardScope === "individual"
                      ? "bg-white text-slate-900 shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  <User className="w-3.5 h-3.5 text-emerald-600" />
                  <span>تحلیل فردی ({currentSubordinate.name})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setScorecardScope("unit")}
                  className={cn(
                    "px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap",
                    scorecardScope === "unit"
                      ? "bg-white text-slate-900 shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  <Building2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>تحلیل واحد ({numericalMetrics.unitName})</span>
                </button>
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-500 flex-wrap">
                <span className="font-mono text-[11px]" dir="ltr">
                  HADI-CULT-{currentSubordinate.code}
                </span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => {
                    if (scorecardScope === "unit") {
                      setTrainingUnitFilter(numericalMetrics.unitName);
                    }
                    setSubView("training");
                  }}
                  className="text-emerald-700 hover:text-emerald-800 font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>تجویز و ارسال به هادی</span>
                </button>
              </div>
            </div>

            {scorecardScope === "individual" ? (
              <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Individual Strengths */}
                <div className="space-y-3">
                  <h4 className="text-xs font-black text-emerald-900 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>نقاط قوت رفتاری فرد ({numericalMetrics.topStrengths.length})</span>
                  </h4>
                  <div className="space-y-2.5">
                    {numericalMetrics.topStrengths.map((s, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-emerald-50/40 rounded-xl border border-emerald-200/70 space-y-1.5"
                      >
                        <div className="flex items-center justify-between text-xs gap-2">
                          <span className="font-bold text-slate-900">{s.title}</span>
                          <span className="font-mono font-black text-emerald-700 tabular-nums">
                            {s.score}٪
                          </span>
                        </div>
                        <span className="text-[11px] text-emerald-800 block">
                          {s.dimensionTitle}
                        </span>
                        <p className="text-xs text-slate-600 leading-relaxed">{s.evidenceNote}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Individual Empowerment Needs */}
                <div className="space-y-3">
                  <h4 className="text-xs font-black text-amber-900 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>کانون‌های نیازمند توانمندسازی ({numericalMetrics.improvementAreas.length})</span>
                  </h4>
                  <div className="space-y-2.5">
                    {numericalMetrics.improvementAreas.map((a) => (
                      <div
                        key={a.id}
                        className="p-4 bg-amber-50/40 rounded-xl border border-amber-200/70 space-y-2"
                      >
                        <div className="flex items-center justify-between text-xs gap-2">
                          <span className="font-bold text-slate-900">{a.title}</span>
                          <span className="font-mono font-black text-amber-800 tabular-nums">
                            {a.score}٪
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-slate-500">
                          <span>{a.dimensionTitle}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-amber-800 font-semibold">{a.urgency}</span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {a.culturalBottleneck}
                        </p>
                        <div className="pt-2 border-t border-amber-200/60 flex items-center justify-between gap-2 text-xs">
                          <span className="text-slate-800 font-semibold truncate">
                            پیشنهاد: {a.suggestedCourseTitle}
                          </span>
                          <button
                            type="button"
                            onClick={() => setSubView("training")}
                            className="shrink-0 text-emerald-700 hover:underline font-bold cursor-pointer"
                          >
                            ابلاغ به هادی
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-5 space-y-5">
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200/70">
                  <strong className="text-slate-900 font-bold ml-1">
                    جمع‌بندی وضعیت {numericalMetrics.unitName}:
                  </strong>
                  {numericalMetrics.unitDiagnosedSummary}
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* Unit Strengths */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-emerald-900 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>نقاط قوت تثبیت‌شده واحد</span>
                    </h4>
                    <div className="space-y-2.5">
                      {numericalMetrics.unitStrengths.map((us, idx) => (
                        <div
                          key={idx}
                          className="p-4 bg-emerald-50/40 rounded-xl border border-emerald-200/70 space-y-1.5"
                        >
                          <div className="flex items-center justify-between text-xs gap-2">
                            <span className="font-bold text-slate-900">{us.title}</span>
                            <span className="font-mono font-black text-emerald-700 tabular-nums">
                              {us.score}٪
                            </span>
                          </div>
                          <span className="text-[11px] text-emerald-800 block">
                            {us.dimensionTitle}
                          </span>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {us.evidenceNote}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Unit Empowerment Areas */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-amber-900 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>اولویت‌های توانمندسازی واحد</span>
                    </h4>
                    <div className="space-y-2.5">
                      {numericalMetrics.unitImprovementAreas.map((ua) => (
                        <div
                          key={ua.id}
                          className="p-4 bg-amber-50/40 rounded-xl border border-amber-200/70 space-y-2"
                        >
                          <div className="flex items-center justify-between text-xs gap-2">
                            <span className="font-bold text-slate-900">{ua.title}</span>
                            <span className="font-mono font-black text-amber-800 tabular-nums">
                              {ua.score}٪
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-500 block">
                            {ua.dimensionTitle}
                          </span>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {ua.culturalBottleneck}
                          </p>
                          <div className="pt-2 border-t border-amber-200/60 flex items-center justify-between gap-2 text-xs">
                            <span className="text-slate-800 font-semibold truncate">
                              بسته مداخله: {ua.suggestedCourseTitle}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setTrainingUnitFilter(numericalMetrics.unitName);
                                setSubView("training");
                              }}
                              className="shrink-0 text-emerald-700 hover:underline font-bold cursor-pointer"
                            >
                              ابلاغ یگانی
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Radar Chart & 6-Dimension Progress Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-slate-200/90 flex flex-col justify-between space-y-3">
              <div>
                <h4 className="text-sm font-black text-slate-900">نمودار راداری ۶ محور</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  مقایسه کارمند با میانگین واحد و حد نصاب فراجا
                </p>
              </div>

              <div className="h-68 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                    <PolarGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                    <PolarAngleAxis
                      dataKey="subject"
                      tick={{ fill: "#334155", fontSize: 10, fontWeight: 700 }}
                    />
                    <PolarRadiusAxis domain={[0, 100]} stroke="#cbd5e1" />
                    <Radar
                      name={currentSubordinate.name}
                      dataKey="officer"
                      stroke="#059669"
                      strokeWidth={2}
                      fill="#10b981"
                      fillOpacity={0.22}
                    />
                    <Radar
                      name={numericalMetrics.unitName}
                      dataKey="unit"
                      stroke="#475569"
                      strokeWidth={1.75}
                      fill="#64748b"
                      fillOpacity={0.1}
                    />
                    <Radar
                      name="حد نصاب فراجا"
                      dataKey="target"
                      stroke="#d97706"
                      strokeDasharray="4 4"
                      strokeWidth={1.5}
                      fill="none"
                    />
                    <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />
                    <Tooltip
                      formatter={(val: any, name: any) => [`${val}٪`, name]}
                      contentStyle={{
                        backgroundColor: "#ffffff",
                        color: "#0f172a",
                        borderRadius: "12px",
                        border: "1px solid #e2e8f0",
                        fontSize: "12px",
                        direction: "rtl",
                        textAlign: "right",
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-2xl p-5 border border-slate-200/90 flex flex-col justify-between space-y-4">
              <div>
                <h4 className="text-sm font-black text-slate-900">
                  امتیاز تفکیکی محورهای شش‌گانه
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">{currentSubordinate.name}</p>
              </div>

              <div className="space-y-3.5">
                {CULTURE_DIMENSIONS.map((dim, idx) => {
                  const mAns = allAnswers[`manager:${selectedPersonnelId}`] || {};
                  const dimStats = calculateDimensionScore(dim, mAns);
                  const effectiveScore = dimStats.score;

                  return (
                    <div key={dim.id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-mono text-slate-400 text-[11px] tabular-nums">
                            {idx + 1}.
                          </span>
                          <span className="font-bold text-slate-800 truncate">{dim.title}</span>
                          <span className="text-[11px] text-slate-400 hidden sm:inline">
                            · {dim.badge}
                          </span>
                        </div>
                        <span className="font-mono font-black text-slate-900 tabular-nums shrink-0">
                          {effectiveScore}٪
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all duration-500",
                            effectiveScore >= 85
                              ? "bg-emerald-600"
                              : effectiveScore >= 75
                              ? "bg-slate-700"
                              : "bg-amber-500"
                          )}
                          style={{ width: `${effectiveScore}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-VIEW 3: TRAINING RECOMMENDATIONS & HADI DISPATCH                      */}
      {/* ========================================================================= */}
      {subView === "training" && (
        <div className="space-y-5">
          {/* Compact Light Toolbar */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl self-start">
              <button
                type="button"
                onClick={() => setTrainingViewMode("cards")}
                className={cn(
                  "px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap",
                  trainingViewMode === "cards"
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                )}
              >
                <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                <span>دوره‌های پیشنهادی ({filteredTrainings.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setTrainingViewMode("insight_dossiers")}
                className={cn(
                  "px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap",
                  trainingViewMode === "insight_dossiers"
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                )}
              >
                <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>فرم‌های بینش هادی (گام ۱)</span>
              </button>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              <select
                value={trainingUnitFilter}
                onChange={(e) => setTrainingUnitFilter(e.target.value)}
                aria-label="فیلتر واحد"
                className="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-semibold px-3.5 py-2 rounded-xl focus:border-emerald-500 outline-none cursor-pointer"
              >
                <option value="all">همه واحدها (۵ یگان)</option>
                {UNIT_OPTIONS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setIsBuilderOpen((prev) => !prev)}
                className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isBuilderOpen ? "بستن فرم" : "ساخت دوره جدید"}</span>
              </button>
            </div>
          </div>

          {/* Clean Light Course Builder Form */}
          {isBuilderOpen && (
            <form
              onSubmit={handleCreateCustomTraining}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 space-y-5 animate-in fade-in"
            >
              <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
                <div>
                  <h4 className="text-sm font-black text-slate-900">
                    ساخت دوره آموزشی جدید و ارسال به هادی
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    موضوع رفتاری، مدرس و واحدهای مشمول را مشخص کنید.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsBuilderOpen(false)}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  انصراف
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 block">عنوان عارضه رفتاری-فرهنگی</label>
                  <input
                    type="text"
                    required
                    value={newIssueTitle}
                    onChange={(e) => setNewIssueTitle(e.target.value)}
                    placeholder="مثال: تأخیر در اطلاع‌رسانی مراحل پرونده به مراجعان"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 block">عنوان دوره یا کارگاه</label>
                  <input
                    type="text"
                    required
                    value={newCourseTitle}
                    onChange={(e) => setNewCourseTitle(e.target.value)}
                    placeholder="مثال: کارگاه عملی ارتباط همدلانه و پاسخگویی شفاف"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 block">نام و درجه مدرس</label>
                  <input
                    type="text"
                    required
                    value={newInstructorName}
                    onChange={(e) => setNewInstructorName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 block">سمت تخصصی مدرس</label>
                  <input
                    type="text"
                    required
                    value={newInstructorRole}
                    onChange={(e) => setNewInstructorRole(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 block">محور فرهنگی مرتبط</label>
                  <select
                    value={newDimensionId}
                    onChange={(e) => setNewDimensionId(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-emerald-500"
                  >
                    {CULTURE_DIMENSIONS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.orderNumber}: {d.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-700 block">قالب آموزشی</label>
                    <select
                      value={newModality}
                      onChange={(e) => setNewModality(e.target.value as any)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-900 focus:outline-none focus:border-emerald-500"
                    >
                      <option value="آموزش ویدیویی و چندرسانه‌ای برخط (E-Learning)">
                        ویدیویی برخط (سجا)
                      </option>
                      <option value="کارگاه عملیاتی و شبیه‌ساز میدانی">کارگاه عملیاتی</option>
                      <option value="دوره مهارتی حضوری">دوره مهارتی حضوری</option>
                      <option value="کوچینگ رفتاری و کلینیک صیانت">کوچینگ رفتاری</option>
                      <option value="سمینار تخصصی یگانی">سمینار تخصصی یگانی</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-700 block">مدت (ساعت)</label>
                    <input
                      type="number"
                      min={2}
                      max={40}
                      value={newDurationHours}
                      onChange={(e) => setNewDurationHours(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-900 font-mono focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                {newModality === "آموزش ویدیویی و چندرسانه‌ای برخط (E-Learning)" && (
                  <>
                    <div className="space-y-1.5">
                      <label className="font-bold text-slate-700 block">
                        تعداد جلسات ویدیویی (سجا)
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={20}
                        value={newVideoSessions}
                        onChange={(e) => setNewVideoSessions(Number(e.target.value))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-mono focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div className="flex items-end">
                      <label className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3.5 py-2.5 rounded-xl border border-slate-200 w-full">
                        <input
                          type="checkbox"
                          checked={newHasOnlineQuiz}
                          onChange={(e) => setNewHasOnlineQuiz(e.target.checked)}
                          className="rounded text-emerald-600 focus:ring-0"
                        />
                        <span className="font-semibold text-slate-700 text-xs">
                          همراه با آزمون و گواهی هوشمند سجا
                        </span>
                      </label>
                    </div>
                  </>
                )}
              </div>

              <div className="space-y-1.5 text-xs">
                <label className="font-bold text-slate-700 block">شرح ریشه‌ای و هدف توانمندسازی</label>
                <textarea
                  rows={2}
                  value={newIssueRootCause}
                  onChange={(e) => setNewIssueRootCause(e.target.value)}
                  placeholder="توضیح مختصر درباره ریشه عارضه و اثر مورد انتظار..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-700 block">واحدهای مشمول</span>
                  <div className="grid grid-cols-2 gap-2">
                    {UNIT_OPTIONS.map((uName) => {
                      const checked = newTargetUnits.includes(uName);
                      return (
                        <button
                          key={uName}
                          type="button"
                          onClick={() =>
                            setNewTargetUnits((prev) =>
                              prev.includes(uName)
                                ? prev.filter((item) => item !== uName)
                                : [...prev, uName]
                            )
                          }
                          className={cn(
                            "p-2.5 rounded-xl border text-right text-xs font-semibold transition flex items-center justify-between cursor-pointer",
                            checked
                              ? "bg-emerald-50 border-emerald-500 text-emerald-950"
                              : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                          )}
                        >
                          <span className="truncate">{uName}</span>
                          {checked && <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-700 block">پرسنل هدف</span>
                  <div className="space-y-1.5 max-h-36 overflow-y-auto pl-1">
                    {numericalMetrics.personnelRoster.map((person) => {
                      const checked = newTargetPersonnelIds.includes(person.id);
                      return (
                        <button
                          key={person.id}
                          type="button"
                          onClick={() =>
                            setNewTargetPersonnelIds((prev) =>
                              prev.includes(person.id)
                                ? prev.filter((id) => id !== person.id)
                                : [...prev, person.id]
                            )
                          }
                          className={cn(
                            "w-full p-2 rounded-xl border text-right text-xs transition flex items-center justify-between cursor-pointer",
                            checked
                              ? "bg-emerald-50 border-emerald-400 text-slate-900 font-bold"
                              : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                          )}
                        >
                          <span className="truncate">
                            {person.name} ({person.unit})
                          </span>
                          {checked && <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-3 border-t border-slate-100">
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>ثبت دوره و ارسال به سامانه هادی</span>
                </button>
              </div>
            </form>
          )}

          {/* Training Cards View */}
          {trainingViewMode === "cards" ? (
            <div className="space-y-4">
              {filteredTrainings.map((tr) => {
                const isAssigned = tr.status === "ابلاغ‌شده به واحد، پرسنل و سامانه هادی";
                const isVideoCourse =
                  tr.modality === "آموزش ویدیویی و چندرسانه‌ای برخط (E-Learning)" ||
                  !!tr.videoDetails;
                const isExpanded = !!expandedCourseIds[tr.id];

                return (
                  <div
                    key={tr.id}
                    className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden"
                  >
                    {/* Main Card Content */}
                    <div className="p-5 space-y-4">
                      {/* Header Row */}
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                        <div className="space-y-1.5 flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500">
                            <span className="font-semibold text-slate-700">
                              {tr.dimensionTitle}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono" dir="ltr">
                              {tr.courseCode}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{tr.durationHours} ساعت</span>
                            {isVideoCourse && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-emerald-700 font-semibold">
                                  ویدیویی (سجا)
                                </span>
                              </>
                            )}
                          </div>

                          <h4 className="text-sm sm:text-base font-black text-slate-900 leading-snug">
                            {tr.courseTitle}
                          </h4>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            <strong className="text-slate-800 font-bold">موضوع شناسایی‌شده: </strong>
                            {tr.culturalIssueTitle} — {tr.culturalIssueRootCause}
                          </p>
                        </div>

                        {/* Quiet Status Readout */}
                        <div className="flex flex-col items-start md:items-end gap-1 shrink-0 text-xs">
                          <span
                            className={cn(
                              "font-bold inline-flex items-center gap-1.5 whitespace-nowrap",
                              isAssigned ? "text-emerald-700" : "text-amber-700"
                            )}
                          >
                            {isAssigned ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            ) : (
                              <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                            )}
                            <span>{isAssigned ? "ارسال‌شده به هادی" : tr.status}</span>
                          </span>
                          {tr.hadiTrackingCode && (
                            <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                              کد رهگیری:{" "}
                              <span dir="ltr" className="font-bold text-slate-700">
                                {tr.hadiTrackingCode}
                              </span>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Clean Inline Metadata Strip */}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 pt-3 border-t border-slate-100">
                        <span>
                          مدرس: <strong className="text-slate-900">{tr.instructorName}</strong>
                        </span>
                        <span className="text-slate-300" aria-hidden="true">
                          ·
                        </span>
                        <span>{tr.modality}</span>
                        <span className="text-slate-300" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-emerald-700 font-semibold">
                          اثر مورد انتظار: {tr.expectedUnitImpact}
                        </span>
                      </div>

                      {/* Action Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-slate-100">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleCourseExpand(tr.id)}
                            className="bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold px-3 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                          >
                            {isExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                            <span>
                              سرفصل و مشمولین ({tr.targetUnits.length} واحد ·{" "}
                              {tr.targetPersonnel.length} نفر)
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setSelectedInsightCourse(tr)}
                            className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold px-3 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                          >
                            <FileCheck2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>فرم بینش هادی</span>
                          </button>

                          {isVideoCourse && (
                            <button
                              type="button"
                              onClick={() => setPreviewVideoModalCourse(tr)}
                              className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold px-3 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                            >
                              <MonitorPlay className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span>پیش‌نمایش ویدیو</span>
                            </button>
                          )}
                        </div>

                        {!isAssigned ? (
                          <button
                            type="button"
                            onClick={() => handleAssignTrainingProgram(tr.id)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                          >
                            <Send className="w-3.5 h-3.5 shrink-0" />
                            <span>ارسال به سامانه هادی</span>
                          </button>
                        ) : (
                          <span className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1.5 whitespace-nowrap">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>ثبت‌شده در سامانه هادی</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Collapsible Clean Details Drawer (Syllabus + Target Units & Personnel) */}
                    {isExpanded && (
                      <div className="p-5 bg-slate-50/70 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs">
                        <div className="lg:col-span-5 space-y-2">
                          <h5 className="font-black text-slate-800">سرفصل‌های دوره</h5>
                          <ol className="space-y-1.5 text-slate-600 list-decimal list-inside leading-relaxed">
                            {tr.syllabusModules.map((mod, mIdx) => (
                              <li key={mIdx}>{mod}</li>
                            ))}
                          </ol>
                        </div>

                        <div className="lg:col-span-3 space-y-2">
                          <h5 className="font-black text-slate-800">
                            واحدهای مشمول ({tr.targetUnits.length})
                          </h5>
                          <ul className="space-y-1.5 text-slate-700">
                            {tr.targetUnits.map((u, idx) => (
                              <li key={idx} className="font-medium">
                                • {u}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="lg:col-span-4 space-y-2">
                          <h5 className="font-black text-slate-800">
                            پرسنل هدف ({tr.targetPersonnel.length} نفر)
                          </h5>
                          <div className="space-y-2">
                            {tr.targetPersonnel.map((person) => (
                              <div
                                key={person.id}
                                className="p-2.5 bg-white rounded-xl border border-slate-200/80 space-y-0.5"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-bold text-slate-900">{person.name}</span>
                                  <span className="text-[11px] font-mono text-slate-400">
                                    {person.code}
                                  </span>
                                </div>
                                <span className="text-[11px] text-slate-500 block">
                                  {person.unit} · {person.empowermentNeed}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            /* Clean Light Insight Dossiers Cartable */
            <div className="space-y-4 animate-in fade-in">
              {/* Quiet Summary & 3 Rules Card */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200/90 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
                  <div>
                    <h3 className="text-sm sm:text-base font-black text-slate-900">
                      کارتابل فرم‌های بینش ارسالی به سامانه هادی (گام ۱)
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      زنجیره استاندارد: مسئله ← جامعه هدف ← محتوا ← سنجش (داده تجمیعی و بی‌نام)
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-slate-600 tabular-nums shrink-0">
                    <span>
                      کل فرم‌ها:{" "}
                      <strong className="font-mono text-slate-900 font-black">
                        {filteredTrainings.length}
                      </strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      ابلاغ‌شده:{" "}
                      <strong className="font-mono text-emerald-700 font-black">
                        {filteredTrainings.filter((t) => t.status.includes("هادی")).length}
                      </strong>
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-600">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                    <strong className="text-slate-900 block mb-0.5">۱. داده تجمیعی و بی‌نام</strong>
                    بدون درج نام مأمور یا مکان ریز؛ فقط روندهای کلان واحدها.
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                    <strong className="text-slate-900 block mb-0.5">۲. اتکا به شاهد آماری</strong>
                    متکی بر داده‌های ۱۹۷، بازرسی ادواری و سنجش ۴ سطحی.
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                    <strong className="text-slate-900 block mb-0.5">۳. شاخص شفاف سنجش</strong>
                    ورود به گام ۲ منوط به تعریف خط مبنا و شاخص رفع مسئله است.
                  </div>
                </div>
              </div>

              {/* Dossier Cards */}
              {filteredTrainings.map((tr) => {
                const form = tr.insightForm || generatePlatformInsightForm(tr);
                const isAssigned = tr.status === "ابلاغ‌شده به واحد، پرسنل و سامانه هادی";

                return (
                  <div
                    key={tr.id}
                    className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden"
                  >
                    {/* Header */}
                    <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500">
                          <span className="font-mono font-bold text-slate-800" dir="ltr">
                            {form.id}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono" dir="ltr">
                            {tr.courseCode}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>ثبت: {form.registeredDate}</span>
                          {tr.hadiTrackingCode && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-emerald-700 font-mono font-bold" dir="ltr">
                                {tr.hadiTrackingCode}
                              </span>
                            </>
                          )}
                        </div>
                        <h4 className="text-sm font-black text-slate-900">{form.issueTitle}</h4>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 flex-wrap">
                        <button
                          type="button"
                          onClick={() => setSelectedInsightCourse(tr)}
                          className="bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 text-xs font-bold px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                        >
                          <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>مشاهده و چاپ سند کامل</span>
                        </button>

                        {!isAssigned ? (
                          <button
                            type="button"
                            onClick={() => handleAssignTrainingProgram(tr.id)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>ارسال رسمی به هادی</span>
                          </button>
                        ) : (
                          <span className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1 whitespace-nowrap px-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>ثبت‌شده در هادی</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Clean 5-Section Structured Summary Grid */}
                    <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                      <div className="space-y-1">
                        <span className="font-black text-slate-900 block">الف. مشخصات ثبتی</span>
                        <p className="text-slate-600">ارسال‌کننده: {form.sender}</p>
                        <p className="text-slate-600">مسئول: {form.responsibleContactRole}</p>
                      </div>

                      <div className="space-y-1">
                        <span className="font-black text-slate-900 block">ب. شکاف و شاهد تجمیعی</span>
                        <p className="text-slate-600 line-clamp-2">{form.cognitiveGap}</p>
                        <p className="text-[11px] text-slate-500 line-clamp-2">
                          {form.evidenceAggregatedAnonymous}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="font-black text-slate-900 block">ج. جامعه هدف و سنجش</span>
                        <p className="text-slate-600">مخاطب: {form.targetAudience}</p>
                        <p className="text-emerald-700 font-semibold">
                          خط مبنا: {form.baselineMetric}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-VIEW 4: PERSONNEL CULTURE RANKING TABLE                               */}
      {/* ========================================================================= */}
      {subView === "matrix" && (
        <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm sm:text-base font-black text-slate-900">
                رتبه‌بندی کارکنان بر اساس امتیاز فرهنگ سازمانی
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                مرتب‌شده از بالاترین نمره فرهنگی به پایین‌ترین ({numericalMetrics.personnelRoster.length} نفر)
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportExcel}
              className="bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 self-start cursor-pointer shrink-0"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
              <span>دریافت اکسل رتبه‌بندی</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="bg-slate-50/80 text-slate-500 border-b border-slate-200/80 font-bold">
                <tr>
                  <th className="py-3 px-4 text-center w-14">رتبه</th>
                  <th className="py-3 px-4">مأمور و یگان</th>
                  <th className="py-3 px-3 text-center">رئیس (۴۰٪)</th>
                  <th className="py-3 px-3 text-center">مردم (۳۰٪)</th>
                  <th className="py-3 px-3 text-center">همکار (۱۵٪)</th>
                  <th className="py-3 px-3 text-center">خود (۱۵٪)</th>
                  <th className="py-3 px-4 text-center">نمره نهایی</th>
                  <th className="py-3 px-4">نقطه قوت</th>
                  <th className="py-3 px-4">اولویت توانمندسازی</th>
                  <th className="py-3 px-4 text-center">اقدام</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {numericalMetrics.personnelRoster.map((p, idx) => {
                  const isSelected = p.id === selectedPersonnelId;
                  const rank = idx + 1;
                  return (
                    <tr
                      key={p.id}
                      className={cn(
                        "transition-colors",
                        isSelected ? "bg-emerald-50/40" : "hover:bg-slate-50/70"
                      )}
                    >
                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={cn(
                            "inline-flex items-center justify-center w-6 h-6 rounded-lg font-mono font-bold text-xs",
                            rank <= 3
                              ? "bg-emerald-100 text-emerald-800"
                              : "text-slate-500"
                          )}
                        >
                          {rank}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-slate-900 block">{p.name}</span>
                        <span className="text-[11px] text-slate-500 block mt-0.5">
                          {p.unit} · {p.role}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center font-mono text-slate-700">
                        {p.managerScore}٪
                      </td>
                      <td className="py-3.5 px-3 text-center font-mono text-slate-700">
                        {p.citizenScore}٪
                      </td>
                      <td className="py-3.5 px-3 text-center font-mono text-slate-700">
                        {p.peerScore}٪
                      </td>
                      <td className="py-3.5 px-3 text-center font-mono text-slate-700">
                        {p.selfScore}٪
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={cn(
                            "font-mono font-black text-sm",
                            p.compositeScore >= 85
                              ? "text-emerald-700"
                              : p.compositeScore >= 75
                              ? "text-slate-900"
                              : "text-amber-700"
                          )}
                        >
                          {p.compositeScore}٪
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 max-w-[180px]">
                        {p.topStrengthTitle}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 max-w-[190px]">
                        {p.primaryEmpowermentNeed}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              handleSelectOfficerProfile(p.id);
                              setSubView("scorecard");
                            }}
                            className="text-xs font-bold text-emerald-700 hover:text-emerald-900 hover:underline cursor-pointer"
                          >
                            کارنامه
                          </button>
                          <span className="text-slate-300" aria-hidden="true">
                            ·
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              handleSelectOfficerProfile(p.id);
                              setTrainingUnitFilter(p.unit);
                              setSubView("training");
                            }}
                            className="text-xs font-semibold text-slate-600 hover:text-slate-900 hover:underline cursor-pointer"
                          >
                            آموزش
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-VIEW 5: OFFICIAL PRINTABLE CERTIFICATE                                */}
      {/* ========================================================================= */}
      {subView === "certificate" && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 flex items-center justify-between gap-4 print:hidden">
            <div>
              <h3 className="text-sm font-black text-slate-900">
                نسخه چاپی کارنامه فرهنگ سازمانی
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                آماده چاپ با قالب رسمی فراجا و شناسه ثبت سامانه هادی
              </p>
            </div>
            <button
              type="button"
              onClick={handlePrint}
              className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>چاپ کارنامه رسمی</span>
            </button>
          </div>

          <div
            className="bg-white rounded-2xl border border-slate-300 p-8 sm:p-10 space-y-7 text-right max-w-4xl mx-auto print:p-0 print:border-none print:shadow-none"
            id="printable-culture-cert"
          >
            <div className="flex items-center justify-between border-b-2 border-slate-800 pb-5">
              <div className="space-y-1">
                <span className="text-[11px] font-semibold text-slate-500 block">
                  جمهوری اسلامی ایران
                </span>
                <h2 className="text-base sm:text-lg font-black text-slate-900">
                  فرماندهی کل انتظامی جمهوری اسلامی ایران (فراجا)
                </h2>
                <h3 className="text-xs font-bold text-slate-700">
                  معاونت نیروی انسانی و نظارت صیانتی · کارنامه فرهنگ و توانمندسازی رفتاری
                </h3>
              </div>
              <div className="text-left space-y-1 font-mono text-[11px] text-slate-600 tabular-nums">
                <div>شماره سند: CULT-1405-8842</div>
                <div>تاریخ صدور: {new Date().toLocaleDateString("fa-IR")}</div>
                <div>طبقه‌بندی: محرمانه - پرسنلی</div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px]">نام و رده:</span>
                <span className="font-bold text-slate-900">{currentSubordinate.name}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">کد پرسنلی:</span>
                <span className="font-mono font-bold text-slate-900">{currentSubordinate.code}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">پست سازمانی:</span>
                <span className="font-bold text-slate-900">{currentSubordinate.role}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">یگان خدمت:</span>
                <span className="font-bold text-slate-900">
                  {currentSubordinate.unit} ({numericalMetrics.unitCultureScore}٪)
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-black text-slate-900 border-b border-slate-200 pb-2">
                ۱. جدول نمرات چهارسطحی و نتیجه نهایی
              </h4>

              <table className="w-full text-right text-xs border border-slate-300 tabular-nums">
                <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-300">
                  <tr>
                    <th className="p-3 border-l border-slate-300">زاویه ارزیابی</th>
                    <th className="p-3 border-l border-slate-300 text-center">وزن</th>
                    <th className="p-3 border-l border-slate-300 text-center">امتیاز (۱۰۰)</th>
                    <th className="p-3 text-center">تأثیر در کل</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-3 border-l border-slate-300 font-semibold">
                      ۱. ارزیابی رئیس و سرپرست مستقیم
                    </td>
                    <td className="p-3 border-l border-slate-300 text-center font-mono">۴۰٪</td>
                    <td className="p-3 border-l border-slate-300 text-center font-mono font-bold">
                      {numericalMetrics.managerEvaluationScore}٪
                    </td>
                    <td className="p-3 text-center font-mono font-bold">
                      {(numericalMetrics.managerEvaluationScore * 0.4).toFixed(1)}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 border-l border-slate-300 font-semibold">
                      ۲. ارزیابی شهروندان و مراجعان
                    </td>
                    <td className="p-3 border-l border-slate-300 text-center font-mono">۳۰٪</td>
                    <td className="p-3 border-l border-slate-300 text-center font-mono font-bold">
                      {numericalMetrics.citizenEvaluationScore}٪
                    </td>
                    <td className="p-3 text-center font-mono font-bold">
                      {(numericalMetrics.citizenEvaluationScore * 0.3).toFixed(1)}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 border-l border-slate-300 font-semibold">
                      ۳. ارزیابی همکار هم‌شیفت
                    </td>
                    <td className="p-3 border-l border-slate-300 text-center font-mono">۱۵٪</td>
                    <td className="p-3 border-l border-slate-300 text-center font-mono font-bold">
                      {numericalMetrics.peerEvaluationScore}٪
                    </td>
                    <td className="p-3 text-center font-mono font-bold">
                      {(numericalMetrics.peerEvaluationScore * 0.15).toFixed(1)}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 border-l border-slate-300 font-semibold">
                      ۴. خوداظهاری کارمند
                    </td>
                    <td className="p-3 border-l border-slate-300 text-center font-mono">۱۵٪</td>
                    <td className="p-3 border-l border-slate-300 text-center font-mono font-bold">
                      {numericalMetrics.employeeSelfScore}٪
                    </td>
                    <td className="p-3 text-center font-mono font-bold">
                      {(numericalMetrics.employeeSelfScore * 0.15).toFixed(1)}
                    </td>
                  </tr>
                  <tr className="bg-slate-50 font-black">
                    <td className="p-3 border-l border-slate-300" colSpan={2}>
                      امتیاز کل انطباق فرهنگ فردی و سطح بلوغ
                    </td>
                    <td className="p-3 border-l border-slate-300 text-center font-mono text-base text-emerald-700">
                      {numericalMetrics.individualCompositeScore}٪
                    </td>
                    <td className="p-3 text-center text-slate-900">
                      {numericalMetrics.maturityTier.title}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl border border-slate-300 space-y-2">
                <h5 className="font-black text-slate-900 border-b border-slate-200 pb-1.5">
                  ۲. خلاصه وضعیت فردی ({currentSubordinate.name})
                </h5>
                <p className="text-emerald-800 font-semibold">
                  • نقطه قوت: {numericalMetrics.topStrengths[0]?.title} (
                  {numericalMetrics.topStrengths[0]?.score}٪)
                </p>
                <p className="text-amber-800 font-semibold">
                  • اولویت توانمندسازی: {numericalMetrics.improvementAreas[0]?.title} (
                  {numericalMetrics.improvementAreas[0]?.score}٪)
                </p>
                <p className="text-slate-700">
                  • آموزش پیشنهادی: {numericalMetrics.improvementAreas[0]?.suggestedCourseTitle}
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-300 space-y-2">
                <h5 className="font-black text-slate-900 border-b border-slate-200 pb-1.5">
                  ۳. خلاصه وضعیت واحد ({numericalMetrics.unitName})
                </h5>
                <p className="text-emerald-800 font-semibold">
                  • نقطه قوت واحد: {numericalMetrics.unitStrengths[0]?.title} (
                  {numericalMetrics.unitStrengths[0]?.score}٪)
                </p>
                <p className="text-amber-800 font-semibold">
                  • اولویت واحد: {numericalMetrics.unitImprovementAreas[0]?.title} (
                  {numericalMetrics.unitImprovementAreas[0]?.score}٪)
                </p>
                <p className="text-slate-700">
                  • مداخله یگانی: {numericalMetrics.unitImprovementAreas[0]?.suggestedCourseTitle}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t-2 border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs text-center">
              <div className="space-y-7">
                <span className="font-bold text-slate-700 block">ارزیابی‌شونده</span>
                <span className="text-[11px] text-slate-500 block">ثبت دیجیتال</span>
              </div>
              <div className="space-y-7">
                <span className="font-bold text-slate-700 block">رئیس واحد / سرپرست مستقیم</span>
                <span className="text-[11px] text-emerald-700 font-semibold block">تأیید نهایی</span>
              </div>
              <div className="space-y-7">
                <span className="font-bold text-slate-700 block">معاونت آموزش و نظارت صیانتی</span>
                <span className="text-[11px] text-slate-600 font-mono block">ثبت سامانه معیار</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-slate-700">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  شناسه ثبت در سامانه هادی فراجا:{" "}
                  <strong dir="ltr" className="font-mono text-slate-900">
                    HADI-1405-{currentSubordinate.code}
                  </strong>
                </span>
              </div>
              <span className="text-[11px] font-semibold text-emerald-700">
                همگام‌سازی‌شده با سوابق خدمتی
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* VIDEO COURSE PREVIEW MODAL (Clean Light Shell + Dark Player)              */}
      {/* ========================================================================= */}
      {previewVideoModalCourse && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full text-slate-900 shadow-2xl overflow-hidden my-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-100">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-emerald-700">سامانه آموزش مجازی سجا</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono" dir="ltr">
                    {previewVideoModalCourse.courseCode}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 mt-0.5 truncate">
                  {previewVideoModalCourse.courseTitle}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setPreviewVideoModalCourse(null)}
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition cursor-pointer shrink-0"
                title="بستن"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-5 space-y-4">
              {/* Video Player Canvas */}
              <div className="relative aspect-video w-full bg-slate-900 rounded-xl overflow-hidden flex flex-col justify-between p-4 text-white">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>پخش آموزشی ۱۰۸۰p</span>
                  <span className="font-mono text-emerald-400">LMS سجا</span>
                </div>

                <div className="text-center space-y-2 my-auto">
                  <button
                    type="button"
                    onClick={() => setIsPlayingVideo((prev) => !prev)}
                    className="w-14 h-14 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center mx-auto transition cursor-pointer"
                  >
                    {isPlayingVideo ? (
                      <Pause className="w-6 h-6" />
                    ) : (
                      <Play className="w-6 h-6 mr-0.5" />
                    )}
                  </button>
                  <div className="text-xs font-bold text-white">
                    {previewVideoModalCourse.videoDetails?.sampleLessonTitle ||
                      "تحلیل سناریوی واقعی مواجهه با مراجعان"}
                  </div>
                  <div className="text-[11px] text-slate-300">
                    مدرس: {previewVideoModalCourse.instructorName}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[38%] rounded-full" />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-300 font-mono">
                    <div className="flex items-center gap-2">
                      <span>۰۴:۳۵ / ۱۸:۲۰</span>
                      <Volume2 className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                    <span>1.0x · 1080p</span>
                  </div>
                </div>
              </div>

              {/* Sub-tabs */}
              <div className="inline-flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setActiveVideoTab("player")}
                  className={cn(
                    "px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer",
                    activeVideoTab === "player"
                      ? "bg-white text-slate-900 shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  جلسات دوره ({previewVideoModalCourse.videoDetails?.totalSessions || 6})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveVideoTab("quiz")}
                  className={cn(
                    "px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1.5",
                    activeVideoTab === "quiz"
                      ? "bg-white text-slate-900 shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  <CheckSquare className="w-3.5 h-3.5 text-emerald-600" />
                  <span>آزمون اثربخشی</span>
                </button>
              </div>

              {activeVideoTab === "player" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {previewVideoModalCourse.syllabusModules.map((module, idx) => (
                    <div
                      key={idx}
                      className={cn(
                        "p-3 rounded-xl border text-xs flex items-center justify-between gap-2",
                        idx === 0
                          ? "bg-emerald-50/60 border-emerald-200 text-slate-900"
                          : "bg-slate-50 border-slate-200/80 text-slate-700"
                      )}
                    >
                      <span className="font-medium line-clamp-2">
                        {idx + 1}. {module}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 shrink-0">
                        {idx === 0 ? "در حال پخش" : "۱۵ دقیقه"}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">نمونه سؤال سناریومحور</span>
                    <span className="text-[11px] font-mono text-emerald-700 font-bold">
                      حدنصاب قبولی: ۸۰٪
                    </span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    «در صورتی که شاکی با حالتی پرخاشگرانه نسبت به اطاله دادرسی اعتراض کند، نخستین گام
                    مأمور پلیس بر اساس تکنیک ۹۰ ثانیه اول چیست؟»
                  </p>
                  <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 font-semibold flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>پاسخ صحیح: استماع کامل بدون قطع کلام و پذیرش هیجان در گام اول</span>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <span className="text-slate-500">
                مشمولین: {previewVideoModalCourse.targetPersonnel.length} نفر
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewVideoModalCourse(null)}
                  className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-bold px-4 py-2 rounded-xl transition cursor-pointer"
                >
                  بستن
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleAssignTrainingProgram(previewVideoModalCourse.id);
                    setPreviewVideoModalCourse(null);
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>ابلاغ به پرسنل و سامانه هادی</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Official Platform Insight Form Modal */}
      {selectedInsightCourse && (
        <InsightFormModal
          course={selectedInsightCourse}
          insightForm={
            selectedInsightCourse.insightForm ||
            generatePlatformInsightForm(selectedInsightCourse)
          }
          isOpen={!!selectedInsightCourse}
          onClose={() => setSelectedInsightCourse(null)}
          onDispatchToHadi={handleAssignTrainingProgram}
        />
      )}
    </div>
  );
}
