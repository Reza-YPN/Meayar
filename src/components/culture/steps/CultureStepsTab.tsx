import React, { useState } from "react";
import {
  Newspaper,
  GraduationCap,
  FileBadge2,
  Award,
} from "lucide-react";
import {
  AppointmentDecisionStatus,
  AmbassadorProfileRecord,
  CulturalCompetencyDossier,
  DESIRED_CULTURE_COMPONENTS,
  INITIAL_AMBASSADOR_PROFILES,
  INITIAL_CULTURAL_DOSSIERS,
  INITIAL_WEEKLY_STATEMENTS,
  SUBORDINATE_PERSONNEL_LIST,
  WeeklyCultureStatement,
} from "../../../data/cultureStepsData";
import { Step1WeeklyMedia } from "./Step1WeeklyMedia";
import { CommanderQuizRecord, Step2CommandersSchool } from "./Step2CommandersSchool";
import { Step4CulturalDossier } from "./Step4CulturalDossier";
import { Step5AmbassadorsAcademy } from "./Step5AmbassadorsAcademy";
import { cn } from "../../../lib/utils";

type CultureStepId = 1 | 2 | 4 | 5;

interface CultureStepsTabProps {
  onNavigateSection: (
    sectionId: "dashboard" | "assessment" | "steps" | "job_guide" | "studio" | "compare" | "strategic" | "personnel" | "manual"
  ) => void;
}

const STEPS_META: {
  id: CultureStepId;
  stepLabel: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 1,
    stepLabel: "گام اول",
    title: "رسانه هفتگی فرهنگ سازمانی",
    subtitle: "بیانیه ۵ بخشی چرخشی و بازخورد",
    icon: Newspaper,
  },
  {
    id: 2,
    stepLabel: "گام دوم",
    title: "مدرسه فرماندهان فرهنگ‌ساز",
    subtitle: "مقاله ۵ دقیقه‌ای و آزمون ۵ سؤالی",
    icon: GraduationCap,
  },
  {
    id: 4,
    stepLabel: "گام چهارم",
    title: "پرونده شایستگی فرهنگی کارکنان",
    subtitle: "استعلام انتصاب، ارتقا و نظر مرجع",
    icon: FileBadge2,
  },
  {
    id: 5,
    stepLabel: "گام پنجم",
    title: "آکادمی و استقرار سفیران فرهنگ",
    subtitle: "۱۰ واحد آموزشی و کارنامه یگان‌ها",
    icon: Award,
  },
];

export function CultureStepsTab({ onNavigateSection }: CultureStepsTabProps) {
  const [activeStep, setActiveStep] = useState<CultureStepId>(1);

  // Step 1 State
  const [statements, setStatements] = useState<WeeklyCultureStatement[]>(
    INITIAL_WEEKLY_STATEMENTS
  );
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [readIds, setReadIds] = useState<string[]>(["ws-08"]);

  // Step 2 State
  const [selectedCommanderId, setSelectedCommanderId] = useState<string>(
    SUBORDINATE_PERSONNEL_LIST[0].id
  );
  const [commanderRecords, setCommanderRecords] = useState<
    Record<string, Record<string, CommanderQuizRecord>>
  >({
    p1: {
      "ca-6": {
        articleId: "ca-6",
        score: 100,
        answers: [0, 0, 0, 0, 0],
        completedAt: "۱۴۰۵/۰۷/۱۴",
      },
    },
  });
  const [readArticlesByCommander, setReadArticlesByCommander] = useState<
    Record<string, string[]>
  >({
    p1: ["ca-6"],
  });

  // Step 4 State (Live linked with Step 2 & Step 3)
  const [dossiers, setDossiers] = useState<CulturalCompetencyDossier[]>(
    INITIAL_CULTURAL_DOSSIERS
  );
  const [selectedDossierPersonnelId, setSelectedDossierPersonnelId] = useState<string>(
    SUBORDINATE_PERSONNEL_LIST[0].id
  );

  // Step 5 State
  const [ambassadors, setAmbassadors] = useState<AmbassadorProfileRecord[]>(
    INITIAL_AMBASSADOR_PROFILES
  );
  const [selectedAmbassadorId, setSelectedAmbassadorId] = useState<string>(
    INITIAL_AMBASSADOR_PROFILES[0].id
  );

  // ---- Step 1 Handlers ----
  const handleToggleLike = (id: string) => {
    const already = likedIds.includes(id);
    setLikedIds((prev) =>
      already ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setStatements((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, likesCount: Math.max(0, s.likesCount + (already ? -1 : 1)) }
          : s
      )
    );
  };

  const handleMarkRead = (id: string) => {
    if (readIds.includes(id)) return;
    setReadIds((prev) => [...prev, id]);
    setStatements((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              viewsCount: s.viewsCount + 1,
              readCompletedCount: s.readCompletedCount + 1,
            }
          : s
      )
    );
  };

  const handleAddFeedback = (
    statementId: string,
    unit: string,
    role: string,
    text: string
  ) => {
    setStatements((prev) =>
      prev.map((s) =>
        s.id === statementId
          ? {
              ...s,
              feedbacks: [
                {
                  id: `fb-${Date.now()}`,
                  authorRole: role || "کاربر سامانه معیار",
                  unit,
                  text,
                  date: "امروز",
                  isPositive: true,
                },
                ...s.feedbacks,
              ],
            }
          : s
      )
    );
  };

  const handleAdvanceWeeklyCycle = () => {
    const latest = statements[0];
    const nextWeek = (latest?.weekNumber || 8) + 1;
    const latestCompIdx = DESIRED_CULTURE_COMPONENTS.findIndex(
      (c) => c.id === latest?.componentId
    );
    const nextComp =
      DESIRED_CULTURE_COMPONENTS[(latestCompIdx + 1) % DESIRED_CULTURE_COMPONENTS.length];
    const nextCycle = Math.ceil(nextWeek / 6);

    const autoStatement: WeeklyCultureStatement = {
      id: `ws-auto-${Date.now()}`,
      weekNumber: nextWeek,
      cycleNumber: nextCycle,
      publishDate: "۱۴۰۵/۰۸/۲۶",
      componentId: nextComp.id,
      title: `زاویه تازه در ${nextComp.title}: تعهد رفتاری در لحظات حساس شیفت`,
      culturalConcept: nextComp.summary,
      whyImportant:
        "تداوم یادآوری مصادیق رفتاری در چرخه جدید باعث می‌شود مؤلفه فرهنگی به عادت روزمره یگان تبدیل شود و تکرار ملال‌آور ایجاد نگردد.",
      desiredBehaviors: [
        "مرور ۲ دقیقه‌ای مصداق رفتاری همین هفته پیش از تحویل شیفت",
        "حمایت همکاران از رفتار استاندارد و شفاف در برخورد با مراجعین",
      ],
      undesiredBehaviors: [
        "اکتفا به بخشنامه بدون گفت‌وگوی عملی در تیم",
        "رها کردن پیگیری درخواست‌ها در میانه کار",
      ],
      messageOfWeek: `این هفته در هر تصمیم کاری بپرسیم: آیا این اقدام شاخص «${nextComp.shortTitle}» را در یگان تقویت می‌کند؟`,
      viewsCount: 1,
      readCompletedCount: 0,
      likesCount: 0,
      notificationSent: true,
      feedbacks: [],
    };
    setStatements((prev) => [autoStatement, ...prev]);
  };

  const handlePublishCustomStatement = (payload: {
    componentId: string;
    title: string;
    culturalConcept: string;
    whyImportant: string;
    desiredBehavior: string;
    undesiredBehavior: string;
    messageOfWeek: string;
    sendNotification: boolean;
  }) => {
    const nextWeek = (statements[0]?.weekNumber || 8) + 1;
    const newItem: WeeklyCultureStatement = {
      id: `ws-custom-${Date.now()}`,
      weekNumber: nextWeek,
      cycleNumber: Math.ceil(nextWeek / 6),
      publishDate: "امروز",
      componentId: payload.componentId,
      title: payload.title,
      culturalConcept: payload.culturalConcept,
      whyImportant: payload.whyImportant,
      desiredBehaviors: [payload.desiredBehavior],
      undesiredBehaviors: [payload.undesiredBehavior],
      messageOfWeek: payload.messageOfWeek,
      viewsCount: 1,
      readCompletedCount: 0,
      likesCount: 0,
      notificationSent: payload.sendNotification,
      feedbacks: [],
    };
    setStatements((prev) => [newItem, ...prev]);
  };

  // ---- Step 2 Handlers (Syncs directly with Step 4 Dossier!) ----
  const handleMarkArticleRead = (commanderId: string, articleId: string) => {
    setReadArticlesByCommander((prev) => {
      const current = prev[commanderId] || [];
      if (current.includes(articleId)) return prev;
      return { ...prev, [commanderId]: [...current, articleId] };
    });
  };

  const handleSubmitArticleQuiz = (
    commanderId: string,
    articleId: string,
    answers: number[],
    score: number
  ) => {
    const updatedMap = {
      ...(commanderRecords[commanderId] || {}),
      [articleId]: {
        articleId,
        score,
        answers,
        completedAt: "امروز",
      },
    };
    setCommanderRecords((prev) => ({ ...prev, [commanderId]: updatedMap }));

    // Propagate quiz results directly into Step 4 Dossier!
    const allScores = Object.values(updatedMap).map((r) => r.score);
    const liveQuizAvg = Math.round(
      allScores.reduce((a, b) => a + b, 0) / (allScores.length || 1)
    );

    setDossiers((prev) =>
      prev.map((dos) => {
        if (dos.personnelId !== commanderId) return dos;
        return {
          ...dos,
          commanderSchoolParticipationPercent: Math.min(
            100,
            Math.max(dos.commanderSchoolParticipationPercent, Math.round((allScores.length / 6) * 100))
          ),
          weeklyQuizAverageScore: Math.round((dos.weeklyQuizAverageScore + liveQuizAvg) / 2),
        };
      })
    );
  };

  // ---- Step 4 Handlers ----
  const handleSubmitAppointmentRequest = (
    personnelId: string,
    targetPosition: string,
    requestType: "انتصاب مدیریتی" | "ارتقای شغلی / درجه"
  ) => {
    setDossiers((prev) =>
      prev.map((dos) =>
        dos.personnelId === personnelId
          ? {
              ...dos,
              latestAppointmentRequest: {
                id: `APR-1405-${Math.floor(200 + Math.random() * 700)}`,
                targetPosition,
                requestType,
                submittedAt: "امروز",
                requesterRole: "مدیریت سرمایه انسانی سامانه معیار",
                status: "pending",
              },
            }
          : dos
      )
    );
  };

  const handleUpdateDecision = (
    personnelId: string,
    status: AppointmentDecisionStatus,
    note: string
  ) => {
    setDossiers((prev) =>
      prev.map((dos) =>
        dos.personnelId === personnelId
          ? {
              ...dos,
              latestAppointmentRequest: {
                ...dos.latestAppointmentRequest,
                status,
                decisionNote: note,
              },
            }
          : dos
      )
    );
  };

  // ---- Step 5 Handlers ----
  const handleCompleteAmbassadorQuiz = (
    ambassadorId: string,
    moduleId: string,
    score: number
  ) => {
    setAmbassadors((prev) =>
      prev.map((amb) => {
        if (amb.id !== ambassadorId) return amb;
        const completed = amb.completedModuleIds.includes(moduleId)
          ? amb.completedModuleIds
          : [...amb.completedModuleIds, moduleId];
        return {
          ...amb,
          completedModuleIds: completed,
          moduleScores: {
            ...amb.moduleScores,
            [moduleId]: score,
          },
        };
      })
    );
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-200" dir="rtl">
      {/* Compact 4-Step Segmented Selector */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-2">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-1.5">
          {STEPS_META.map((step) => {
            const Icon = step.icon;
            const isActive = activeStep === step.id;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStep(step.id)}
                className={cn(
                  "px-3.5 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-2.5 text-right",
                  isActive
                    ? "bg-emerald-50 text-emerald-950 border border-emerald-200/90"
                    : "hover:bg-slate-50 text-slate-700 border border-transparent"
                )}
              >
                <Icon
                  className={cn(
                    "w-4 h-4 shrink-0",
                    isActive ? "text-emerald-700" : "text-slate-400"
                  )}
                />
                <div className="min-w-0">
                  <div className="text-xs font-black truncate">{step.title}</div>
                  <div className="text-[10px] text-slate-500 truncate">{step.stepLabel}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Step Content */}
      {activeStep === 1 && (
        <Step1WeeklyMedia
          statements={statements}
          likedIds={likedIds}
          readIds={readIds}
          onToggleLike={handleToggleLike}
          onMarkRead={handleMarkRead}
          onAddFeedback={handleAddFeedback}
          onAdvanceWeeklyCycle={handleAdvanceWeeklyCycle}
          onPublishCustomStatement={handlePublishCustomStatement}
        />
      )}

      {activeStep === 2 && (
        <Step2CommandersSchool
          selectedCommanderId={selectedCommanderId}
          onSelectCommanderId={setSelectedCommanderId}
          commanderRecords={commanderRecords}
          readArticlesByCommander={readArticlesByCommander}
          onMarkArticleRead={handleMarkArticleRead}
          onSubmitArticleQuiz={handleSubmitArticleQuiz}
        />
      )}

      {activeStep === 4 && (
        <Step4CulturalDossier
          dossiers={dossiers}
          selectedPersonnelId={selectedDossierPersonnelId}
          onSelectPersonnelId={setSelectedDossierPersonnelId}
          onSubmitAppointmentRequest={handleSubmitAppointmentRequest}
          onUpdateDecision={handleUpdateDecision}
        />
      )}

      {activeStep === 5 && (
        <Step5AmbassadorsAcademy
          ambassadors={ambassadors}
          selectedAmbassadorId={selectedAmbassadorId}
          onSelectAmbassadorId={setSelectedAmbassadorId}
          onCompleteModuleQuiz={handleCompleteAmbassadorQuiz}
        />
      )}
    </div>
  );
}
