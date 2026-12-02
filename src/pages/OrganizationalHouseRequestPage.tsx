import { useState } from "react";
import { ArrowRight, CheckCircle2, Download, Printer, Building2, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../lib/utils";

interface House {
  id: number;
  name: string;
  location: string;
  area: number;
  rooms: number;
  floor: number;
}

const HOUSES: House[] = [
  {
    id: 1,
    name: "مجتمع مسکونی امین - ولنجک",
    location: "تهران، منطقه ۱، ولنجک",
    area: 105,
    rooms: 3,
    floor: 4,
  },
  {
    id: 2,
    name: "شهرک سازمانی غدیر - پاسداران",
    location: "تهران، منطقه ۴، پاسداران",
    area: 85,
    rooms: 2,
    floor: 2,
  },
  {
    id: 3,
    name: "مجتمع مسکونی کوثر - تهرانپارس",
    location: "تهران، منطقه ۸، تهرانپارس",
    area: 95,
    rooms: 2,
    floor: 5,
  },
];

export function OrganizationalHouseRequestPage() {
  const [step, setStep] = useState(1);
  const [conditions, setConditions] = useState({
    noPreviousRequest: true,
    noPreviousResidence: false,
    tenYearsService: false,
    activeOfficer: false,
    married: false,
    noHomeLoanHistory: false,
    noPrivateHome: false,
  });
  const [selectedHouseId, setSelectedHouseId] = useState<number | null>(null);
  const [contractAccepted, setContractAccepted] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const handleToggleCondition = (key: keyof typeof conditions) => {
    setConditions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right" dir="rtl">
      {toast && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-3.5 text-xs font-bold">
          {toast}
        </div>
      )}

      {/* Header with Calm 4-Step Stepper */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Link
              to="/service-desk"
              className="p-2 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors text-slate-700 border border-slate-200/80"
            >
              <ArrowRight className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="text-base sm:text-lg font-black text-slate-900">
                درخواست خانه سازمانی
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                بررسی شرایط احراز، انتخاب مجتمع مسکونی و تأیید تعهدنامه الکترونیک
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
          {[
            { num: 1, label: "۱. بررسی شرایط" },
            { num: 2, label: "۲. انتخاب مسکن" },
            { num: 3, label: "۳. تعهدنامه و قرارداد" },
            { num: 4, label: "۴. ثبت نهایی" },
          ].map((s) => {
            const active = step === s.num;
            const done = step > s.num;
            return (
              <div
                key={s.num}
                className={cn(
                  "flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-xs font-bold transition-colors",
                  active
                    ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                    : done
                    ? "bg-slate-50 border-slate-200 text-emerald-700"
                    : "bg-white border-slate-200/70 text-slate-400"
                )}
              >
                <span
                  className={cn(
                    "w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-mono shrink-0",
                    active || done
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-200 text-slate-600"
                  )}
                >
                  {done ? <Check className="w-3 h-3" /> : s.num}
                </span>
                <span className="truncate">{s.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step 1: Conditions */}
      {step === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <h2 className="font-black text-slate-900 text-sm mb-4">
                شرایط مورد نیاز جهت ثبت درخواست
              </h2>

              <div className="space-y-2.5">
                {[
                  { key: "noPreviousRequest", label: "نداشتن سابقه درخواست منزل سازمانی" },
                  { key: "noPreviousResidence", label: "نداشتن سابقه سکونت در منزل سازمانی" },
                  { key: "tenYearsService", label: "خدمت بالای ده سال در سازمان" },
                  { key: "activeOfficer", label: "مشغول به خدمت به صورت پایور" },
                  { key: "married", label: "متأهل / دارای سرپرستی خانوار" },
                  { key: "noHomeLoanHistory", label: "نداشتن سابقه دریافت وام مسکن سازمانی" },
                  { key: "noPrivateHome", label: "نداشتن منزل شخصی به نام خود و یا همسر" },
                ].map((item) => (
                  <label
                    key={item.key}
                    className="flex items-center justify-between p-3 bg-slate-50/70 hover:bg-slate-50 rounded-xl border border-slate-200/80 cursor-pointer transition-colors select-none"
                  >
                    <span className="text-xs font-semibold text-slate-700">{item.label}</span>
                    <input
                      type="checkbox"
                      checked={conditions[item.key as keyof typeof conditions]}
                      onChange={() => handleToggleCondition(item.key as keyof typeof conditions)}
                      className="w-4 h-4 rounded border-slate-300 accent-emerald-600 cursor-pointer"
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="pt-5 flex justify-end">
              <button
                onClick={() => setStep(2)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-7 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span>مرحله بعدی</span>
                <ArrowRight className="w-4 h-4 rotate-180" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between bg-slate-50/40">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-emerald-700 flex items-center justify-center">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="font-black text-slate-900 text-sm">ضوابط واگذاری منازل سازمانی</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                امتیازبندی اولویت واگذاری بر اساس سنوات خدمت، وضعیت تأهل، محل خدمت و شاخص عملکردی سامانه معیار انجام می‌شود.
              </p>
            </div>
            <div className="text-[11px] text-slate-500 border-t border-slate-200/80 pt-3 mt-6">
              پس از تکمیل مدارک، نتیجه تخصیص از طریق کارتابل اطلاع‌رسانی اعلام خواهد شد.
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Select Housing */}
      {step === 2 && (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <h2 className="font-black text-slate-900 text-sm">انتخاب مجتمع مسکونی سازمانی</h2>
            <span className="text-xs text-slate-500">
              یکی از گزینه‌های قابل واگذاری زیر را انتخاب نمایید.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {HOUSES.map((house) => {
              const selected = selectedHouseId === house.id;
              return (
                <div
                  key={house.id}
                  onClick={() => setSelectedHouseId(house.id)}
                  className={cn(
                    "border rounded-2xl p-5 cursor-pointer transition-colors flex flex-col justify-between gap-4",
                    selected
                      ? "border-emerald-500 bg-emerald-50/30"
                      : "border-slate-200/90 bg-white hover:border-emerald-300"
                  )}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <Building2 className="w-4 h-4 text-emerald-600" />
                      <span className="font-mono font-bold text-emerald-700">{house.area} متر</span>
                    </div>
                    <h3 className="font-black text-slate-900 text-sm">{house.name}</h3>
                    <p className="text-xs text-slate-500">{house.location}</p>

                    <div className="grid grid-cols-3 gap-2 pt-3 text-center text-xs font-semibold text-slate-700">
                      <div className="bg-slate-50 border border-slate-200/70 rounded-lg p-2">
                        <span className="block text-slate-400 text-[10px]">تعداد اتاق</span>
                        <span className="font-mono">{house.rooms}</span>
                      </div>
                      <div className="bg-slate-50 border border-slate-200/70 rounded-lg p-2">
                        <span className="block text-slate-400 text-[10px]">طبقه</span>
                        <span className="font-mono">{house.floor}</span>
                      </div>
                      <div className="bg-slate-50 border border-slate-200/70 rounded-lg p-2">
                        <span className="block text-slate-400 text-[10px]">متراژ</span>
                        <span className="font-mono">{house.area}م</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    className={cn(
                      "w-full py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer",
                      selected
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    )}
                  >
                    {selected ? "انتخاب شده" : "انتخاب این واحد"}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
            <button
              onClick={() => setStep(1)}
              className="border border-slate-200 text-slate-700 hover:bg-slate-50 px-6 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              مرحله قبلی
            </button>
            <button
              disabled={selectedHouseId === null}
              onClick={() => setStep(3)}
              className={cn(
                "px-7 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer",
                selectedHouseId !== null
                  ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                  : "bg-slate-200 text-slate-400 cursor-not-allowed"
              )}
            >
              <span>مرحله بعدی</span>
              <ArrowRight className="w-4 h-4 rotate-180" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Contract */}
      {step === 3 && (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 space-y-5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h2 className="font-black text-slate-900 text-sm">
                قرارداد و تعهدنامه تخصیص منزل سازمانی
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                مطالعه و تأیید مفاد قرارداد برای نهایی‌سازی درخواست الزامی است.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => triggerToast("فایل PDF قرارداد دریافت شد.")}
                className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4 text-emerald-600" />
                <span>دانلود قرارداد</span>
              </button>
              <button
                onClick={() => window.print()}
                className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4 text-slate-600" />
                <span>چاپ</span>
              </button>
            </div>
          </div>

          <div
            className="border border-slate-200 rounded-xl p-5 bg-slate-50/70 max-h-80 overflow-y-auto text-slate-700 text-xs leading-loose space-y-3"
            dir="rtl"
          >
            <p className="font-black text-slate-900 text-center text-sm">
              تعهدنامه و قرارداد تخصیص منزل مسکونی سازمانی فراجا
            </p>
            <p>
              <strong>ماده ۱: طرفین قرارداد</strong> — این قرارداد فی‌مابین فرماندهی انتظامی جمهوری اسلامی ایران از یک طرف و کارکنان متقاضی محترم از طرف دیگر منعقد می‌گردد.
            </p>
            <p>
              <strong>ماده ۲: شرایط تحویل و نگهداری</strong> — بهره‌بردار متعهد می‌شود ضمن حفظ و نگهداری اصولی از واحد مسکونی، در پایان دوره مأموریت یا بازنشستگی مطابق مقررات نسبت به تحویل واحد اقدام نماید.
            </p>
            <p>
              <strong>ماده ۳: پرداخت هزینه‌های شارژ و انشعابات</strong> — کلیه هزینه‌های مصرفی آب، برق، گاز و شارژ ساختمان در مدت سکونت بر عهده بهره‌بردار است.
            </p>
          </div>

          <label className="flex items-center gap-3 bg-emerald-50/60 p-4 rounded-xl border border-emerald-200/80 cursor-pointer select-none">
            <input
              type="checkbox"
              id="accept-contract"
              checked={contractAccepted}
              onChange={(e) => setContractAccepted(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 accent-emerald-600 cursor-pointer"
            />
            <span className="text-xs font-bold text-slate-800">
              تمامی مفاد و شرایط فوق مورد تأیید اینجانب است.
            </span>
          </label>

          <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
            <button
              onClick={() => setStep(2)}
              className="border border-slate-200 text-slate-700 hover:bg-slate-50 px-6 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              مرحله قبلی
            </button>
            <button
              disabled={!contractAccepted}
              onClick={() => setStep(4)}
              className={cn(
                "px-7 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer",
                contractAccepted
                  ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                  : "bg-slate-200 text-slate-400 cursor-not-allowed"
              )}
            >
              ثبت نهایی درخواست
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Success */}
      {step === 4 && (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-10 flex flex-col items-center justify-center text-center space-y-5">
          <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-2xl flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-1.5 max-w-md">
            <h2 className="text-lg font-black text-slate-900">درخواست شما ثبت شد</h2>
            <p className="text-slate-500 text-xs leading-relaxed">
              درخواست مسکن سازمانی شما در دبیرخانه رفاهی ثبت گردید و از طریق لیست درخواست‌ها قابل پیگیری است.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 w-full max-w-md">
            <Link
              to="/service-desk/requests"
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 px-5 rounded-xl transition-colors text-center"
            >
              لیست درخواست‌ها
            </Link>
            <Link
              to="/service-desk"
              className="flex-1 border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold py-2.5 px-5 rounded-xl transition-colors text-center"
            >
              بازگشت به میز خدمت
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
