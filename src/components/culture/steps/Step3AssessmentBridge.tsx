import React, { useState, useMemo } from "react";
import {
  ShieldCheck,
  ArrowLeft,
  SlidersHorizontal,
  BookOpen,
  FileCheck2,
  TrendingUp,
} from "lucide-react";
import {
  CULTURAL_UNITS_LIST,
  CulturalCompetencyDossier,
  DESIRED_CULTURE_COMPONENTS,
  SUBORDINATE_PERSONNEL_LIST,
} from "../../../data/cultureStepsData";
import { cn } from "../../../lib/utils";

interface Step3AssessmentBridgeProps {
  dossiers: CulturalCompetencyDossier[];
  onOpenAssessmentSection: () => void;
  onGoToStep4: (personnelId?: string) => void;
  onGoToStep5: () => void;
}

export function Step3AssessmentBridge({
  dossiers,
  onOpenAssessmentSection,
  onGoToStep4,
  onGoToStep5,
}: Step3AssessmentBridgeProps) {
  const [unitFilter, setUnitFilter] = useState<string>("all");

  const filteredPersonnel = useMemo(() => {
    return SUBORDINATE_PERSONNEL_LIST.filter(
      (p) => unitFilter === "all" || p.unit === unitFilter
    ).map((person) => {
      const dossier = dossiers.find((d) => d.personnelId === person.id)!;
      return { person, dossier };
    });
  }, [unitFilter, dossiers]);

  const summary = useMemo(() => {
    const count = filteredPersonnel.length || 1;
    const avgOverall = Math.round(
      filteredPersonnel.reduce((acc, item) => acc + item.dossier.overallCulturalScore, 0) /
        count
    );
    const eligibleForAmbassadors = filteredPersonnel.filter(
      (item) => item.dossier.overallCulturalScore >= 87
    ).length;
    const needsImprovementCount = filteredPersonnel.filter(
      (item) => item.dossier.overallCulturalScore < 83
    ).length;

    const componentAverages = DESIRED_CULTURE_COMPONENTS.map((comp) => {
      const avg = Math.round(
        filteredPersonnel.reduce(
          (acc, item) => acc + (item.dossier.sixComponentsScores[comp.id] || 80),
          0
        ) / count
      );
      return { comp, avg };
    });

    return { avgOverall, eligibleForAmbassadors, needsImprovementCount, componentAverages };
  }, [filteredPersonnel]);

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-black text-slate-900">
              گام سوم: پیوند سنجش ۴ سطحی، برنامه‌های بهبود سجا و تغذیه پرونده فرهنگی
            </h3>
            <p className="text-xs text-slate-500">
              پل ارتباطی داده‌های پرسشنامه ۳۶۰ درجه (رئیس ۴۰٪ · مردم ۳۰٪ · همکار ۱۵٪ · خوداظهاری ۱۵٪) با پرونده انتصاب و انتخاب سفیران
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={unitFilter}
            onChange={(e) => setUnitFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none"
          >
            <option value="all">همه یگان‌ها ({SUBORDINATE_PERSONNEL_LIST.length} نفر)</option>
            {CULTURAL_UNITS_LIST.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onOpenAssessmentSection}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>ورود مستقیم به فرم‌های ارزیابی ۴ سطحی و هادی</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Data Flow Overview (Clean 3-Column Mechanism) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>میانگین امتیاز ارزیابی ۴ سطحی</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 tabular-nums">
            {summary.avgOverall} از ۱۰۰
          </div>
          <p className="text-xs text-slate-500 leading-5">
            تلفیق وزنی ارزیابی رئیس، مردم و مراجعین، هم‌قطاران و خوداظهاری در بخش «سنجش ۴ سطحی».
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>مشمولان برنامه توانمندسازی (سجا / هادی)</span>
            <BookOpen className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-black text-amber-700 tabular-nums">
            {summary.needsImprovementCount} نفر
          </div>
          <p className="text-xs text-slate-500 leading-5">
            دارای کانون نیازمند توانمندسازی؛ معرفی‌شده به دوره‌های سجا و ثبت‌شده در سوابق بهبود پرونده گام ۴.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>منتخبان واجد شرایط سفیر فرهنگ</span>
            <FileCheck2 className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-black text-indigo-700 tabular-nums">
            {summary.eligibleForAmbassadors} نفر
          </div>
          <p className="text-xs text-slate-500 leading-5">
            کسب امتیاز تراز بالای ۸۷ و انتقال خودکار به آکادمی سفیران فرهنگ (گام پنجم).
          </p>
        </div>
      </div>

      {/* 6 Components Status Strip */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-black text-slate-900">
              تراز عملکرد ۶ مؤلفه فرهنگ مطلوب (ورودی مستقیم به پرونده شایستگی فرهنگی)
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              شاخص‌های سنجش‌شده در پرسشنامه‌های معیار برای دامنه انتخاب‌شده
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToStep5}
            className="text-xs font-bold text-indigo-700 hover:text-indigo-900 flex items-center gap-1 cursor-pointer"
          >
            <span>مشاهده سفیران منتخب در گام پنجم</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {summary.componentAverages.map(({ comp, avg }) => (
            <div
              key={comp.id}
              className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/60 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-800 truncate">
                  {comp.order}. {comp.title}
                </span>
                <span className="text-sm font-black text-slate-900 tabular-nums shrink-0">
                  {avg}٪
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${avg}%`, backgroundColor: comp.accentColor }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Personnel Bridge Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-black text-slate-900">
              وضعیت پرسنل در حلقه اتصال سنجش ۴ سطحی، بهبود و پرونده فرهنگی
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              برای مشاهده کارنامه و صدور گزارش انتصاب هر فرد روی «باز کردن پرونده در گام ۴» کلیک کنید
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">نام و نشان / سمت</th>
                <th className="py-3 px-4">یگان</th>
                <th className="py-3 px-4">امتیاز ۴ سطحی</th>
                <th className="py-3 px-4">وضعیت برنامه بهبود</th>
                <th className="py-3 px-4">جایگاه در چرخه</th>
                <th className="py-3 px-4">اقدام</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              {filteredPersonnel.map(({ person, dossier }) => (
                <tr key={person.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{person.name}</div>
                    <div className="text-[11px] text-slate-500">{person.role}</div>
                  </td>
                  <td className="py-3 px-4 text-slate-700">{person.unit}</td>
                  <td className="py-3 px-4 font-black text-slate-900">
                    {dossier.overallCulturalScore} / ۱۰۰
                  </td>
                  <td className="py-3 px-4 text-slate-600 max-w-xs truncate">
                    {dossier.improvementActionsCompleted[0]}
                  </td>
                  <td className="py-3 px-4 font-bold">
                    {dossier.isSelectedAsAmbassador ? (
                      <span className="text-emerald-700">سفیر فرهنگ منتخب</span>
                    ) : dossier.overallCulturalScore >= 82 ? (
                      <span className="text-indigo-700">تراز مطلوب سازمانی</span>
                    ) : (
                      <span className="text-amber-700">در مسیر توانمندسازی</span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() => onGoToStep4(person.id)}
                      className="text-xs font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <span>پرونده گام ۴</span>
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
