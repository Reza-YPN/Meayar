import { useState } from "react";
import { ArrowRight, CheckCircle2, Circle, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import deductionIllustration from "../assets/images/salary_deduction_form_illustration_1783491869814.jpg";

export function SalaryDeductionRequestPage() {
  const [step, setStep] = useState(1);
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6">
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/service-desk"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-xl transition"
          >
            <ArrowRight className="w-4 h-4" />
            بازگشت به میز خدمت
          </Link>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900">
            درخواست نامه کسر از حقوق
          </h1>
          <div className="w-24 hidden sm:block" />
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-center w-full max-w-2xl mx-auto relative">
          <div className="absolute top-3 left-0 right-0 h-0.5 bg-slate-200 -z-10" />
          {[
            { num: 1, label: "۱. تکمیل فرم" },
            { num: 2, label: "۲. اعلام رضایت" },
            { num: 3, label: "۳. ثبت نهایی" },
          ].map((s) => (
            <div key={s.num} className="flex-1 flex flex-col items-center gap-1.5 bg-white px-2">
              {step >= s.num ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-600 bg-white" />
              ) : (
                <Circle className="w-6 h-6 text-slate-300 bg-white" />
              )}
              <span className={`text-xs font-bold ${step >= s.num ? "text-emerald-700" : "text-slate-400"}`}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 flex flex-col justify-between">
          {step === 1 && (
            <div className="space-y-5">
              <h3 className="font-bold text-slate-900 text-base">
                اطلاعات تسهیلات و کسر از حقوق
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">نام بانک</label>
                  <select className="w-full bg-slate-50/70 border border-slate-200 rounded-xl py-2.5 px-3 text-xs outline-none focus:bg-white focus:border-emerald-500">
                    <option>بانک سپه</option>
                    <option>بانک قرض‌الحسنه مهر</option>
                    <option>بانک ملی ایران</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">شعبه</label>
                  <select className="w-full bg-slate-50/70 border border-slate-200 rounded-xl py-2.5 px-3 text-xs outline-none focus:bg-white focus:border-emerald-500">
                    <option>شعبه مرکزی تهران</option>
                    <option>شعبه میدان ونک</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">نوع وام</label>
                <select className="w-full bg-slate-50/70 border border-slate-200 rounded-xl py-2.5 px-3 text-xs outline-none focus:bg-white focus:border-emerald-500">
                  <option>وام ضروری پرسنلی</option>
                  <option>وام ودیعه مسکن</option>
                  <option>تسهیلات ازدواج و فرزندآوری</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">مبلغ قسط ماهیانه (ریال)</label>
                  <input
                    type="text"
                    placeholder="مبلغ را به ریال بنویسید"
                    className="w-full bg-slate-50/70 border border-slate-200 rounded-xl py-2.5 px-3 text-xs outline-none focus:bg-white focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">مدت بازپرداخت</label>
                  <select className="w-full bg-slate-50/70 border border-slate-200 rounded-xl py-2.5 px-3 text-xs outline-none focus:bg-white focus:border-emerald-500">
                    <option>۳۶ ماهه</option>
                    <option>۶۰ ماهه</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">تاریخ شروع کسر از حقوق</label>
                <div className="relative">
                  <select className="w-full bg-slate-50/70 border border-slate-200 rounded-xl py-2.5 px-3 pr-9 text-xs appearance-none outline-none focus:bg-white focus:border-emerald-500">
                    <option>شهریور ۱۴۰۵</option>
                    <option>مهر ۱۴۰۵</option>
                  </select>
                  <Calendar className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-7 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer"
                >
                  مرحله بعدی
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 flex-1 flex flex-col">
              <h3 className="font-bold text-slate-900 text-base leading-relaxed">
                اعلام رضایت کارمند جهت کسر اقساط از حقوق ماهیانه
              </h3>

              <p className="text-slate-600 text-xs leading-loose text-justify">
                بدین‌وسیله اینجانب با اطلاع و رضایت کامل، درخواست تنظیم نامه کسر از حقوق با اطلاعات ذکر شده می‌نمایم.
                سازمان مجاز است تا زمان تسویه کامل وام، در صورت درخواست بانک عامل، مبالغ اقساط را از حقوق اینجانب کسر و به حساب آن بانک واریز نماید.
              </p>

              <label className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 cursor-pointer select-none">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                />
                <span className="text-xs font-bold text-slate-800">
                  موارد فوق را مطالعه نموده و تایید می‌نمایم.
                </span>
              </label>

              <div className="pt-4 flex justify-end gap-2.5 mt-auto">
                <button
                  onClick={() => setStep(1)}
                  className="border border-slate-200 text-slate-700 hover:bg-slate-50 px-5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer"
                >
                  مرحله قبل
                </button>
                <button
                  disabled={!accepted}
                  onClick={() => setStep(3)}
                  className={`px-7 py-2.5 rounded-xl text-xs font-bold transition ${
                    accepted
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                      : "bg-slate-100 text-slate-400 cursor-not-allowed"
                  }`}
                >
                  ثبت نهایی درخواست
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5 flex-1 flex flex-col items-center justify-center text-center py-6">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-1.5 max-w-md">
                <h3 className="text-xl font-bold text-slate-900">درخواست شما ثبت شد</h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  در صفحه فهرست درخواست‌های میز خدمت می‌توانید وضعیت تایید و صدور گواهی را پیگیری کنید.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm pt-2">
                <Link
                  to="/service-desk/requests"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 px-5 rounded-xl transition text-center"
                >
                  فهرست درخواست‌ها
                </Link>
                <Link
                  to="/service-desk"
                  className="flex-1 border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold py-2.5 px-5 rounded-xl transition text-center"
                >
                  بازگشت به خدمات
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden min-h-[380px]">
          <img
            src={deductionIllustration}
            alt="کسر از حقوق"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
