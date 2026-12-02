import React, { useState } from "react";
import {
  Shield,
  CheckCircle2,
  X,
  Printer,
  Copy,
  Check,
  Send,
  FileCheck2,
} from "lucide-react";
import { CulturalTrainingProgram, PlatformInsightForm } from "../../data/cultureAssessmentData";
import { cn } from "../../lib/utils";

interface InsightFormModalProps {
  course: CulturalTrainingProgram;
  insightForm: PlatformInsightForm;
  isOpen: boolean;
  onClose: () => void;
  onDispatchToHadi?: (courseId: string) => void;
}

export function InsightFormModal({
  course,
  insightForm,
  isOpen,
  onClose,
  onDispatchToHadi,
}: InsightFormModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopySummary = () => {
    const summaryText = `[فرم بینش ارسالی از طرف سکو به سامانه جامع هادی فراجا]
شناسه فرم: ${insightForm.id}
عنوان مسئله: ${insightForm.issueTitle}
شکاف شناختی: ${insightForm.cognitiveGap}
شاهد تجمیعی و بی‌نام: ${insightForm.evidenceAggregatedAnonymous}
جامعه هدف: ${insightForm.targetAudience}
شاخص رفع مسئله: ${insightForm.resolutionIndicator}
خط مبنا: ${insightForm.baselineMetric}
وضعیت در سامانه هادی: ${insightForm.status}
تماس مسئول (نقش حقوقی): ${insightForm.responsibleContactRole}
تأییدکننده: ${insightForm.approverRole}`;

    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const isDispatched = course.status === "ابلاغ‌شده به واحد، پرسنل و سامانه هادی";

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-in fade-in duration-200"
      dir="rtl"
    >
      <div className="bg-white rounded-2xl max-w-4xl w-full text-slate-900 shadow-2xl overflow-hidden my-auto border border-slate-200 flex flex-col max-h-[92vh]">
        {/* Clean Light Header */}
        <div className="flex items-center justify-between gap-3 p-4 sm:p-5 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
              <FileCheck2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap text-[11px] text-slate-500">
                <span className="font-bold text-emerald-700">فرم بینش گام ۱ (سامانه هادی)</span>
                <span aria-hidden="true">·</span>
                <span dir="ltr" className="font-mono font-bold text-slate-700 inline-block">
                  {insightForm.id}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-black text-slate-900 mt-0.5 truncate">
                فرم بینش رفتاری، تحلیل مسئله و تجویز مداخله آموزشی
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopySummary}
              className="bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 transition flex items-center gap-1.5 cursor-pointer"
              title="کپی خلاصه فرم بینش"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">{copied ? "کپی شد" : "کپی متن"}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 transition flex items-center gap-1.5 cursor-pointer"
              title="چاپ رسمی سند فرم بینش"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">چاپ</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition cursor-pointer"
              title="بستن"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto text-xs leading-relaxed">
          {/* Quiet 3-Rule Compliance Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px] bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
            <div className="flex items-center gap-2 text-slate-700 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>۱. فقط داده تجمیعی و بی‌نام</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>۲. متکی بر شاهد آماری مستند</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>۳. دارای شاخص شفاف رفع مسئله</span>
            </div>
          </div>

          {/* Sections الف تا ه with clean hairline dividers */}
          <div className="divide-y divide-slate-200/80 border border-slate-200/90 rounded-2xl overflow-hidden">
            {/* بخش الف */}
            <section className="p-4 sm:p-5 space-y-3 bg-white">
              <div className="flex items-center justify-between">
                <h4 className="text-xs sm:text-sm font-black text-slate-900">
                  الف. مشخصات شناسنامه‌ای فرم بینش
                </h4>
                <span className="font-mono text-[11px] text-slate-500" dir="ltr">
                  {insightForm.id}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-500 block">ارسال‌کننده:</span>
                  <strong className="text-slate-900">{insightForm.sender}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">تماس مسئول (نقش حقوقی):</span>
                  <strong className="text-slate-900">{insightForm.responsibleContactRole}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">تاریخ ثبت:</span>
                  <span className="text-slate-800 font-mono">{insightForm.registeredDate}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">بازه داده مبنا:</span>
                  <span className="text-slate-800">{insightForm.baselineDataDate}</span>
                </div>
              </div>
            </section>

            {/* بخش ب */}
            <section className="p-4 sm:p-5 space-y-3 bg-white">
              <h4 className="text-xs sm:text-sm font-black text-slate-900">
                ب. مسئله، شکاف شناختی و شواهد تجمیعی
              </h4>
              <div className="space-y-2.5">
                <div className="p-3 bg-amber-50/50 border border-amber-200/70 rounded-xl">
                  <span className="text-[11px] font-bold text-amber-900 block">عنوان مسئله:</span>
                  <p className="text-slate-900 font-bold mt-0.5">{insightForm.issueTitle}</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold block">شکاف شناختی:</span>
                  <p className="text-slate-800 mt-0.5">{insightForm.cognitiveGap}</p>
                </div>
                <div className="p-3 bg-emerald-50/40 border border-emerald-200/70 rounded-xl">
                  <span className="text-[11px] font-bold text-emerald-900 block">
                    شاهد مستند (تجمیعی و بی‌نام):
                  </span>
                  <p className="text-slate-800 mt-0.5">{insightForm.evidenceAggregatedAnonymous}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 pt-1">
                  <span>
                    <strong className="text-slate-700">منبع داده:</strong>{" "}
                    {insightForm.dataSourcePeriod}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    <strong className="text-slate-700">حوزه تجمیع:</strong>{" "}
                    {insightForm.aggregatedGeographicScope}
                  </span>
                </div>
              </div>
            </section>

            {/* بخش ج */}
            <section className="p-4 sm:p-5 space-y-2.5 bg-white">
              <h4 className="text-xs sm:text-sm font-black text-slate-900">
                ج. مخاطب، محتوا و ریسک‌های اولیه
              </h4>
              <div>
                <span className="text-slate-500 font-semibold block">جامعه هدف پیشنهادی:</span>
                <p className="text-slate-800 mt-0.5">{insightForm.targetAudience}</p>
              </div>
              <div>
                <span className="text-slate-500 font-semibold block">ریسک‌های حوزه (فصل ۹):</span>
                <p className="text-slate-800 mt-0.5">{insightForm.initialRisksChapter9}</p>
              </div>
              {insightForm.suggestedCorrectiveMessage && (
                <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl">
                  <span className="text-[11px] font-bold text-slate-700 block">
                    پیام تصحیحی پیشنهادی:
                  </span>
                  <p className="text-slate-900 font-semibold mt-0.5">
                    {insightForm.suggestedCorrectiveMessage}
                  </p>
                </div>
              )}
            </section>

            {/* بخش د */}
            <section className="p-4 sm:p-5 space-y-2.5 bg-white">
              <h4 className="text-xs sm:text-sm font-black text-slate-900">
                د. سنجش، خط مبنا و گروه کنترل
              </h4>
              <div>
                <span className="text-slate-500 font-semibold block">شاخص رفع مسئله:</span>
                <p className="text-slate-800 mt-0.5">{insightForm.resolutionIndicator}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <span className="text-slate-500 font-semibold block">خط مبنا (Baseline):</span>
                  <p className="text-slate-900 font-bold mt-0.5">{insightForm.baselineMetric}</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold block">
                    امکان گروه کنترل:{" "}
                    <strong
                      className={cn(
                        insightForm.controlGroupFeasibility.feasible
                          ? "text-emerald-700"
                          : "text-slate-700"
                      )}
                    >
                      {insightForm.controlGroupFeasibility.feasible ? "بله" : "خیر"}
                    </strong>
                  </span>
                  <p className="text-slate-600 text-[11px] mt-0.5">
                    {insightForm.controlGroupFeasibility.rationale}
                  </p>
                </div>
              </div>
            </section>

            {/* بخش ه */}
            <section className="p-4 sm:p-5 space-y-3 bg-white">
              <h4 className="text-xs sm:text-sm font-black text-slate-900">
                ه. کنترل مرزهای ممنوعه و تأیید صیانتی
              </h4>
              <div className="flex flex-wrap items-center gap-4 text-[11px] text-emerald-800 font-semibold">
                <span className="inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  عدم درج داده فردی
                </span>
                <span className="inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  عدم جعل مشارکت
                </span>
                <span className="inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  پرهیز از ایجاد ترس بی‌پشتوانه
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                {insightForm.forbiddenBoundariesChecked.complianceNote}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                <div>
                  <span className="text-slate-500 block">مقام تأییدکننده:</span>
                  <strong className="text-slate-900">{insightForm.approverRole}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">وضعیت پذیرش در هادی:</span>
                  <strong
                    className={cn(
                      insightForm.status === "پذیرفته‌شده" ? "text-emerald-700" : "text-amber-700"
                    )}
                  >
                    {insightForm.status}
                  </strong>
                  <span className="text-[11px] text-slate-500 block">
                    {insightForm.statusReason || "انطباق کامل با ضوابط"}
                  </span>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Clean Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex items-center gap-2 text-slate-600 min-w-0">
            <Shield className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="truncate">
              دوره متناظر: <strong className="text-slate-900">{course.courseTitle}</strong> (
              <span dir="ltr" className="font-mono inline-block">
                {course.courseCode}
              </span>
              )
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {!isDispatched && onDispatchToHadi && (
              <button
                type="button"
                onClick={() => {
                  onDispatchToHadi(course.id);
                  onClose();
                }}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5 shrink-0" />
                <span>ابلاغ و ارسال به هادی</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-bold px-4 py-2 rounded-xl transition cursor-pointer"
            >
              بستن
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
