import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Shield,
  Award,
  Lock,
  Edit3,
  FileCheck,
  CheckCircle2,
  Clock,
  X,
  Upload,
  ExternalLink,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useRole } from "../context/RoleContext";
import { Link } from "react-router-dom";
import { cn } from "../lib/utils";

export function ProfilePage() {
  const { role } = useRole();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editFieldType, setEditFieldType] = useState("اطلاعات تماس و آدرس");
  const [editValue, setEditValue] = useState("");
  const [editReason, setEditReason] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showRequests, setShowRequests] = useState(true);
  const [showSkills, setShowSkills] = useState(true);

  const [submittedRequests, setSubmittedRequests] = useState([
    {
      id: "REQ-INF-4041",
      field: "تغییر آدرس محل سکونت",
      newValue: "تهران، سعادت‌آباد، بلوار پاکنژاد، کوچه مریم، پلاک ۸",
      date: "۱۴۰۵/۱۱/۲۰",
      status: "در حال بررسی در کارتابل دبیرخانه",
    },
  ]);

  const user = {
    name: "محمدرضا یزدان‌پناه",
    rank:
      role === "manager"
        ? "فرمانده کل یگان"
        : role === "evaluator"
        ? "ارزیاب ارشد عملیات"
        : "کارشناس ارشد امنیت و عملیات",
    department: "اداره فناوری اطلاعات و ارتباطات فراجا",
    employeeId: "۹۸۷۶۵۴۳۲",
    nationalId: "۰۰۷۱۲۳۴۵۶۷",
    phone: "۰۹۱۰۲۵۹۵۷۴۱",
    email: "m.yazdanpanah@faraja.ir",
    address: "تهران، شهرک غرب، خیابان مهستان، پلاک ۱۲",
    birthDate: "۱۳۶۵/۰۴/۱۲",
    employmentDate: "۱۳۹۰/۰۷/۰۱",
    level: "رتبه ۳",
    score: "۸,۴۵۰",
    status: "شاغل فعال",
  };

  const handleCreateCorrectionRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editValue.trim()) return;

    const newReq = {
      id: `REQ-INF-${Math.floor(1000 + Math.random() * 9000)}`,
      field: editFieldType,
      newValue: editValue,
      date: "۱۴۰۵/۱۲/۱۸",
      status: "ثبت در میز خدمت (در انتظار تأیید منابع انسانی)",
    };

    setSubmittedRequests((prev) => [newReq, ...prev]);
    setIsEditModalOpen(false);
    setEditValue("");
    setEditReason("");
    setToastMessage(`درخواست اصلاح اطلاعات با کد رهگیری ${newReq.id} ثبت شد.`);
    setTimeout(() => setToastMessage(null), 5000);
  };

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right" dir="rtl">
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-6 left-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-2.5 text-xs font-bold"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Calm Profile Summary Card */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-emerald-700 flex items-center justify-center font-black text-xl shrink-0">
            م‌ی
          </div>

          <div>
            <h1 className="text-lg font-black text-slate-900">{user.name}</h1>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-1">
              <span className="font-semibold text-emerald-700 flex items-center gap-1">
                <Shield className="w-3.5 h-3.5" />
                {user.rank}
              </span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1">
                <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                {user.department}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-700 font-semibold">{user.status}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-200/80 text-center">
            <div className="text-[11px] text-slate-500">امتیاز کل</div>
            <div className="text-sm font-black text-slate-900 font-mono tabular-nums mt-0.5">
              {user.score}
            </div>
          </div>
          <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-200/80 text-center">
            <div className="text-[11px] text-slate-500">رتبه فعلی</div>
            <div className="text-sm font-black text-emerald-700 mt-0.5">{user.level}</div>
          </div>
          <button
            onClick={() => setIsEditModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer whitespace-nowrap"
          >
            <Edit3 className="w-4 h-4" />
            <span>درخواست اصلاح اطلاعات</span>
          </button>
        </div>
      </div>

      {/* Security Notice */}
      <div className="bg-amber-50/70 border border-amber-200/80 p-4 rounded-2xl flex items-start gap-3 text-xs text-amber-900 leading-relaxed">
        <Lock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <p>
          <strong>سیاست حفاظتی پرونده پرسنلی:</strong> به منظور صیانت از اسناد رسمی، اطلاعات شناسنامه‌ای و استخدامی قفل هستند و اصلاح آن‌ها تنها از طریق ثبت درخواست در کارتابل میز خدمت انجام می‌شود.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          {/* Identity Info */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <User className="w-4 h-4 text-emerald-600" />
                اطلاعات هویتی و سازمانی
              </h2>
              <span className="text-[11px] text-slate-400 flex items-center gap-1">
                <Lock className="w-3 h-3" /> غیرقابل ویرایش مستقیم
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <div className="text-slate-400 mb-1">کد پرسنلی</div>
                <div className="font-bold text-slate-900 font-mono tabular-nums">{user.employeeId}</div>
              </div>
              <div>
                <div className="text-slate-400 mb-1">کد ملی</div>
                <div className="font-bold text-slate-900 font-mono tabular-nums">{user.nationalId}</div>
              </div>
              <div>
                <div className="text-slate-400 mb-1">تاریخ تولد</div>
                <div className="font-bold text-slate-900 font-mono tabular-nums">{user.birthDate}</div>
              </div>
              <div>
                <div className="text-slate-400 mb-1">تاریخ استخدام</div>
                <div className="font-bold text-slate-900 font-mono tabular-nums">{user.employmentDate}</div>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-600" />
                اطلاعات تماس و محل سکونت
              </h2>
              <button
                onClick={() => {
                  setEditFieldType("اطلاعات تماس و آدرس");
                  setIsEditModalOpen(true);
                }}
                className="text-xs text-emerald-700 hover:text-emerald-800 font-bold flex items-center gap-1 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" /> اصلاح آدرس یا تلفن
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <div className="text-slate-400 mb-1 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" /> شماره موبایل
                </div>
                <div className="font-bold text-slate-900 font-mono tabular-nums">{user.phone}</div>
              </div>
              <div>
                <div className="text-slate-400 mb-1 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5" /> ایمیل سازمانی
                </div>
                <div className="font-bold text-slate-900 font-mono">{user.email}</div>
              </div>
              <div className="sm:col-span-2">
                <div className="text-slate-400 mb-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> آدرس محل سکونت
                </div>
                <div className="font-medium text-slate-800 leading-relaxed">{user.address}</div>
              </div>
            </div>
          </div>

          {/* Collapsible Correction Requests */}
          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
            <div className="p-4 sm:px-5 flex items-center justify-between border-b border-slate-100">
              <button
                onClick={() => setShowRequests((prev) => !prev)}
                className="flex items-center gap-2 text-xs sm:text-sm font-black text-slate-900 cursor-pointer"
              >
                <FileCheck className="w-4 h-4 text-emerald-600" />
                <span>درخواست‌های اصلاح اطلاعات ({submittedRequests.length})</span>
                <ChevronDown
                  className={cn(
                    "w-4 h-4 text-slate-400 transition-transform",
                    showRequests && "rotate-180"
                  )}
                />
              </button>
              <Link
                to="/service-desk/requests"
                className="text-xs text-emerald-700 font-bold flex items-center gap-1 hover:underline"
              >
                <span>مشاهده در میز خدمت</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>

            <AnimatePresence initial={false}>
              {showRequests && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="divide-y divide-slate-100 overflow-hidden"
                >
                  {submittedRequests.map((req, i) => (
                    <div
                      key={i}
                      className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-slate-500">{req.id}</span>
                          <span className="font-bold text-slate-900">{req.field}</span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-1">
                          مقدار درخواستی: {req.newValue}
                        </div>
                      </div>
                      <span className="flex items-center gap-1 text-amber-700 font-bold shrink-0">
                        <Clock className="w-3.5 h-3.5" /> {req.status}
                      </span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Sidebar Summary */}
        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 space-y-3">
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-600" />
              خلاصه وضعیت سرمایه انسانی
            </h2>
            <div className="space-y-2.5 text-xs">
              <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/70 flex items-center justify-between">
                <span className="text-slate-600">مانده مرخصی استحقاقی</span>
                <span className="font-bold text-slate-900 font-mono">۱۸ روز</span>
              </div>
              <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/70 flex items-center justify-between">
                <span className="text-slate-600">امتیاز رفاهی قابل استفاده</span>
                <span className="font-black text-emerald-700 font-mono tabular-nums">۲,۱۵۰</span>
              </div>
              <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/70 flex items-center justify-between">
                <span className="text-slate-600">دوره‌های در حال گذراندن</span>
                <span className="font-bold text-slate-900">۲ دوره</span>
              </div>
              <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-200/70 flex items-center justify-between">
                <span className="text-slate-600">هدف بعدی مسیر شغلی</span>
                <span className="font-bold text-emerald-700">کاردان اطلاعات</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
            <button
              onClick={() => setShowSkills((prev) => !prev)}
              className="w-full p-5 flex items-center justify-between text-sm font-black text-slate-900 cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                شایستگی‌های ارزیابی‌شده
              </span>
              <ChevronDown
                className={cn(
                  "w-4 h-4 text-slate-400 transition-transform",
                  showSkills && "rotate-180"
                )}
              />
            </button>

            <AnimatePresence initial={false}>
              {showSkills && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-5 pb-5 space-y-3.5 border-t border-slate-100 pt-4 overflow-hidden"
                >
                  {[
                    { name: "امنیت شبکه و عملیات فاوا", progress: 90 },
                    { name: "مدیریت بحران و صحنه جرم", progress: 75 },
                    { name: "گزارش‌نویسی و مستندسازی", progress: 85 },
                    { name: "مهارت‌های ارتباطی و مذاکره", progress: 80 },
                  ].map((skill, i) => (
                    <div key={i}>
                      <div className="flex justify-between items-center text-xs mb-1.5">
                        <span className="font-semibold text-slate-700">{skill.name}</span>
                        <span className="font-bold text-slate-900 font-mono tabular-nums">
                          {skill.progress}٪
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-emerald-600 h-1.5 rounded-full"
                          style={{ width: `${skill.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {isEditModalOpen && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-xl border border-slate-200 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-black text-slate-900 text-sm flex items-center gap-2">
                  <Edit3 className="w-4 h-4 text-emerald-600" />
                  ثبت درخواست اصلاح اطلاعات در میز خدمت
                </h3>
                <button
                  onClick={() => setIsEditModalOpen(false)}
                  className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateCorrectionRequest} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1.5">
                    بخش مورد نظر جهت اصلاح
                  </label>
                  <select
                    value={editFieldType}
                    onChange={(e) => setEditFieldType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                  >
                    <option value="اطلاعات تماس و آدرس">اطلاعات تماس و آدرس محل سکونت</option>
                    <option value="مدرک تحصیلی و رشته">مدرک تحصیلی و رشته جدید</option>
                    <option value="شماره حساب بانکی واریز حقوق">شماره شبا و حساب واریز حقوق</option>
                    <option value="اطلاعات هویتی و شناسنامه‌ای">اطلاعات هویتی و شناسنامه‌ای</option>
                    <option value="سایر مشخصات فردی">سایر مشخصات فردی</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1.5">
                    مقدار صحیح و جدید درخواستی
                  </label>
                  <textarea
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    placeholder="مقدار صحیح را وارد کنید..."
                    rows={3}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1.5">
                    دلیل اصلاح و توضیحات تکمیلی
                  </label>
                  <input
                    type="text"
                    value={editReason}
                    onChange={(e) => setEditReason(e.target.value)}
                    placeholder="مثال: تغییر محل سکونت"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                  />
                </div>

                <div className="border border-dashed border-slate-300 rounded-xl p-4 text-center bg-slate-50 space-y-1">
                  <Upload className="w-4 h-4 text-slate-400 mx-auto" />
                  <div className="text-[11px] font-bold text-slate-700">
                    پیوست مدارک مثبته (حداکثر ۵ مگابایت، اختیاری)
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold cursor-pointer"
                  >
                    انصراف
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    ثبت و ارسال به کارتابل
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
