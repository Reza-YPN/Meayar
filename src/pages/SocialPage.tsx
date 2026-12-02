import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, Heart, Coins, TrendingUp } from "lucide-react";

export function SocialPage() {
  const [amount, setAmount] = useState("");
  const [cause, setCause] = useState("mosques");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [totalDonated, setTotalDonated] = useState(1500000);

  const handleDonate = () => {
    if (!amount) return;
    setIsModalOpen(true);
  };

  const confirmDonation = () => {
    setIsModalOpen(false);
    setTotalDonated((prev) => prev + parseInt(amount.replace(/,/g, ""), 10) / 10);
    setAmount("");
  };

  const pointsEarned = amount
    ? Math.floor(parseInt(amount.replace(/,/g, "") || "0", 10) / 1000000)
    : 0;

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right" dir="rtl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-slate-500 text-xs font-medium block mb-1">
                مجموع مشارکت‌های شما
              </span>
              <div className="text-2xl font-black text-slate-900 font-mono tabular-nums">
                {totalDonated.toLocaleString()}{" "}
                <span className="text-xs font-sans font-semibold text-slate-500">تومان</span>
              </div>
            </div>
            <div className="w-10 h-10 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5" />
            </div>
          </div>
          <div className="text-xs font-semibold text-emerald-700 bg-emerald-50/70 border border-emerald-200/70 px-3 py-2 rounded-xl">
            معادل {(totalDonated / 100000).toFixed(0)} امتیاز رفاهی کسب‌شده
          </div>
        </div>

        <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-center">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-emerald-700 shrink-0">
              <Coins className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-black text-slate-900 text-base mb-1.5">
                مشارکت‌های اجتماعی (مسئولیت اجتماعی)
              </h1>
              <p className="text-slate-600 text-xs leading-relaxed">
                به پاس اقدام خیرخواهانه شما، به ازای هر{" "}
                <strong className="text-slate-900">۱۰۰ هزار تومان</strong> مشارکت اجتماعی در طرح‌های مصوب،{" "}
                <strong className="text-emerald-700">۱ امتیاز رفاهی</strong> به کارنامه شما افزوده می‌شود.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6">
        <h2 className="text-sm font-black text-slate-900 mb-5 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-emerald-600" />
          ثبت مشارکت جدید
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mb-6">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-2">
              محل مصرف مشارکت خیرخواهانه
            </label>
            <select
              value={cause}
              onChange={(e) => setCause(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 cursor-pointer"
              dir="rtl"
            >
              <option value="mosques">مشارکت در ساخت، تجهیز و توسعه مساجد و نمازخانه‌های فراجا</option>
              <option value="orphans">کمک به خانواده‌های ایتام و نیازمند فراجا</option>
              <option value="health">حمایت از بیماران صعب‌العلاج ناجا</option>
              <option value="school">مشارکت در ساخت مدارس در مناطق محروم مرزی</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-2">
              مبلغ مشارکت (ریال)
            </label>
            <input
              type="text"
              value={amount}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "");
                setAmount(val ? parseInt(val, 10).toLocaleString() : "");
              }}
              placeholder="مثال: ۱,۰۰۰,۰۰۰"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3.5 text-xs font-bold font-mono text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 text-left"
              dir="ltr"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl bg-slate-50 p-4 rounded-xl border border-slate-200/80">
          <div className="flex items-center gap-2 text-slate-700 text-xs font-medium">
            <Coins className="w-4 h-4 text-emerald-600" />
            <span>امتیاز رفاهی دریافتی تقریبی:</span>
            <span className="font-black text-base text-emerald-700 font-mono tabular-nums">
              {pointsEarned}
            </span>
            <span>امتیاز</span>
          </div>
          <button
            onClick={handleDonate}
            disabled={!amount}
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-7 py-2.5 rounded-xl text-xs font-bold transition-colors disabled:opacity-40 cursor-pointer"
          >
            پرداخت و ثبت مشارکت
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-sm shadow-xl border border-slate-200 p-6 text-center"
            >
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black text-slate-900 mb-2">تأیید مشارکت</h3>
              <p className="text-xs text-slate-600 mb-5 leading-relaxed">
                مبلغ <strong className="text-slate-900 font-mono">{amount} ریال</strong> جهت مشارکت اجتماعی کسر خواهد شد. آیا تأیید می‌کنید؟
              </p>
              <div className="flex gap-2.5">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  onClick={confirmDonation}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors cursor-pointer"
                >
                  بله، پرداخت
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
