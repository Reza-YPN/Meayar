import React, { useState } from "react";
import {
  Building2,
  CheckCircle2,
  Send,
  MessageSquare,
  BookOpen,
} from "lucide-react";
import { DepartmentCultureData } from "../../types/culture";
import { CORE_PRINCIPLES } from "../../services/cultureData";
import { cn } from "../../lib/utils";
import type { CultureSubTab } from "../../pages/CulturePage";

interface PersonnelCultureViewProps {
  departments: DepartmentCultureData[];
  onNavigateTab?: (tabId: CultureSubTab) => void;
}

const SURVEY_ITEMS = [
  {
    id: 1,
    title: "عدالت و شفافیت در توزیع شیفت‌ها و تشویقی‌ها",
    desc: "شفافیت معیارهای تصمیم‌گیری فرماندهی در یگان",
  },
  {
    id: 2,
    title: "همدلی و پشتیبانی تیمی در مأموریت‌ها و فوریت‌های ۱۱۰",
    desc: "حمایت و همکاری همکاران در شرایط پرفشار",
  },
  {
    id: 3,
    title: "پایبندی به منشور اخلاقی و تکریم شهروندان",
    desc: "حفظ کرامت مراجعان حتی در شرایط خستگی",
  },
  {
    id: 4,
    title: "امنیت روانی و آزادی بیان در جلسات هم‌اندیشی",
    desc: "راحتی در بیان دغدغه‌ها و نواقص کاری",
  },
];

const SCORE_LABELS: Record<number, string> = {
  1: "خیلی ضعیف",
  2: "ضعیف",
  3: "متوسط",
  4: "خوب",
  5: "خیلی خوب",
};

export function PersonnelCultureView({ departments }: PersonnelCultureViewProps) {
  const [selectedDeptId, setSelectedDeptId] = useState<string>(departments[0]?.id || "edari-1");
  const [activeView, setActiveView] = useState<"survey" | "charter">("survey");
  const dept = departments.find((d) => d.id === selectedDeptId) || departments[0];

  const [surveyAnswers, setSurveyAnswers] = useState<Record<number, number>>({
    1: 4,
    2: 5,
    3: 4,
    4: 4,
  });
  const [suggestionText, setSuggestionText] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmitSurvey = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-200" dir="rtl">
      {/* Compact Control Row: Unit Selector + 2-Tab Switcher */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
            <Building2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>یگان خدمتی:</span>
          </div>
          <select
            value={selectedDeptId}
            onChange={(e) => setSelectedDeptId(e.target.value)}
            className="bg-slate-50 text-xs font-black text-slate-900 border border-slate-200 rounded-xl px-3.5 py-2 focus:outline-none focus:border-emerald-500 min-w-[210px] cursor-pointer"
          >
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        {/* Clean 2-Option Segmented Control */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl self-start md:self-auto">
          <button
            type="button"
            onClick={() => setActiveView("survey")}
            className={cn(
              "px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap",
              activeView === "survey"
                ? "bg-white text-slate-900 shadow-2xs font-black"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
            <span>نظرسنجی محرمانه</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveView("charter")}
            className={cn(
              "px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap",
              activeView === "charter"
                ? "bg-white text-slate-900 shadow-2xs font-black"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            <BookOpen className="w-3.5 h-3.5 text-slate-500" />
            <span>انتظارات و منشور یگان</span>
          </button>
        </div>
      </div>

      {/* Quiet 3-Metric Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 flex items-center justify-between gap-3">
          <div>
            <span className="text-xs text-slate-500 font-medium block">انطباق فرهنگی یگان</span>
            <span className="text-2xl font-black font-mono text-emerald-700 tabular-nums mt-0.5 block">
              {dept.complianceScore}٪
            </span>
          </div>
          <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden shrink-0">
            <div
              className="h-full bg-emerald-600 rounded-full"
              style={{ width: `${dept.complianceScore}%` }}
            />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 flex items-center justify-between gap-3">
          <div>
            <span className="text-xs text-slate-500 font-medium block">سلامت سازمانی</span>
            <span className="text-2xl font-black font-mono text-sky-700 tabular-nums mt-0.5 block">
              {dept.healthScore}٪
            </span>
          </div>
          <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden shrink-0">
            <div
              className="h-full bg-sky-600 rounded-full"
              style={{ width: `${dept.healthScore}%` }}
            />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 flex flex-col justify-center">
          <span className="text-xs text-slate-500 font-medium">وضعیت فعلی</span>
          <div className="flex items-center justify-between gap-2 mt-1">
            <span
              className={cn(
                "text-sm font-black",
                dept.status === "stable" ? "text-emerald-700" : "text-amber-700"
              )}
            >
              {dept.status === "stable" ? "پایدار و مطلوب" : "نیازمند توجه"}
            </span>
            <span className="text-[11px] text-slate-400 tabular-nums">
              {dept.respondentCount} پاسخ‌دهنده
            </span>
          </div>
        </div>
      </div>

      {/* View 1: Confidential Personnel Survey */}
      {activeView === "survey" && (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 space-y-5">
          <div className="pb-4 border-b border-slate-100 space-y-1">
            <h2 className="text-sm sm:text-base font-black text-slate-900">
              ثبت نظر محرمانه درباره فرهنگ کاری {dept.name}
            </h2>
            <p className="text-xs text-slate-500">
              پاسخ شما بدون ثبت نام و به‌صورت ناشناس در پایش فصلی یگان لحاظ می‌شود.
            </p>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmitSurvey} className="space-y-5">
              <div className="divide-y divide-slate-100">
                {SURVEY_ITEMS.map((item, idx) => (
                  <div key={item.id} className="py-4 first:pt-0 last:pb-0 space-y-3">
                    <div>
                      <span className="text-xs sm:text-sm font-bold text-slate-900 block">
                        {idx + 1}. {item.title}
                      </span>
                      <span className="text-[11px] text-slate-500 mt-0.5 block">{item.desc}</span>
                    </div>

                    <div className="grid grid-cols-5 gap-2">
                      {[1, 2, 3, 4, 5].map((score) => (
                        <button
                          key={score}
                          type="button"
                          onClick={() =>
                            setSurveyAnswers((prev) => ({ ...prev, [item.id]: score }))
                          }
                          className={cn(
                            "py-2 px-1 rounded-xl text-[11px] sm:text-xs font-bold transition cursor-pointer border text-center",
                            surveyAnswers[item.id] === score
                              ? "bg-emerald-600 text-white border-emerald-600"
                              : "bg-slate-50/70 text-slate-700 border-slate-200 hover:bg-slate-100"
                          )}
                        >
                          <span className="block">{SCORE_LABELS[score]}</span>
                          <span className="text-[10px] opacity-80 font-mono tabular-nums">({score})</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">
                  پیشنهاد یا دیدگاه تکمیلی (اختیاری)
                </label>
                <textarea
                  value={suggestionText}
                  onChange={(e) => setSuggestionText(e.target.value)}
                  rows={3}
                  placeholder="اگر پیشنهادی برای بهبود فضای کاری یا رفع موانع خدمتی دارید بنویسید..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 placeholder-slate-400 focus:border-emerald-500 focus:bg-white outline-none transition"
                />
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>ثبت محرمانه نظر</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="py-8 text-center space-y-3">
              <div className="w-11 h-11 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-black text-slate-900">
                دیدگاه شما با موفقیت و به‌صورت محرمانه ثبت شد
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                از مشارکت شما سپاسگزاریم. پاسخ‌های پرسنل مستقیماً در تحلیل وضعیت فرهنگی یگان لحاظ می‌شود.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setSuggestionText("");
                }}
                className="text-xs text-emerald-700 font-bold hover:underline pt-1 cursor-pointer"
              >
                ثبت نظر جدید
              </button>
            </div>
          )}
        </div>
      )}

      {/* View 2: Behavioral Expectations & 5 Core Principles */}
      {activeView === "charter" && (
        <div className="space-y-5">
          {/* 3 Schein Layers */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 space-y-4">
            <h3 className="text-sm font-black text-slate-900">
              انتظارات رفتاری از پرسنل {dept.name} در ۳ لایه فرهنگی
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                <h4 className="text-xs font-black text-emerald-800">۱. مصنوعات و ظواهر</h4>
                <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed list-disc list-inside">
                  <li>آراستگی لباس فرم و نصب اتیکت سازمانی</li>
                  <li>روشن بودن دوربین البسه در مأموریت‌های گشت</li>
                  <li>انضباط فیزیکی خودروها و دفاتر اداری</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                <h4 className="text-xs font-black text-sky-800">۲. ارزش‌های رسمی</h4>
                <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed list-disc list-inside">
                  <li>تکریم مراجعان و شاکیان با صبر و سعه صدر</li>
                  <li>دست‌پاکی و انضباط مالی در انجام وظایف</li>
                  <li>پایبندی به قانون و پرهیز از برخورد سلیقه‌ای</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                <h4 className="text-xs font-black text-indigo-800">۳. باورهای بنیادین</h4>
                <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed list-disc list-inside">
                  <li>نگاه ارزشمند و مسئولانه به خدمت انتظامی</li>
                  <li>اعتماد به حمایت قانونی و فرماندهی در اجرای وظیفه</li>
                  <li>خودکنترلی و وجدان کاری در همه شرایط</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 5 Core Principles */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 space-y-4">
            <h3 className="text-sm font-black text-slate-900">
              ۵ ارزش محوری منشور اخلاقی فراجا
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {CORE_PRINCIPLES.map((cp) => (
                <div
                  key={cp.id}
                  className="p-3.5 bg-slate-50/80 rounded-xl border border-slate-200/80 space-y-1.5"
                >
                  <span className="text-[11px] font-black text-emerald-700 font-mono tabular-nums">
                    ۰{cp.id}
                  </span>
                  <h4 className="text-xs font-black text-slate-900">{cp.title}</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{cp.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
