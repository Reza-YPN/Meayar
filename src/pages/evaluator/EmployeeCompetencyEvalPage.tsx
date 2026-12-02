import React from 'react';
import { useRole } from '../../context/RoleContext';
import { EmployeeEvaluationTab } from '../../components/competency/EmployeeEvaluationTab';
import { ShieldAlert, ArrowRight, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export function EmployeeCompetencyEvalPage() {
  const { role } = useRole();

  if (role === 'employee') {
    return (
      <div className="max-w-xl mx-auto my-10 bg-white rounded-2xl border border-slate-200/90 p-8 text-center space-y-4" dir="rtl">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
          <ShieldAlert className="w-7 h-7" />
        </div>
        <h2 className="text-lg font-bold text-slate-900">
          عدم دسترسی پرسنل به گزارش جامع بهره‌وری و ارزیابی شایستگی
        </h2>
        <p className="text-xs text-slate-600 leading-relaxed">
          این بخش مختص ارزیابان شایستگی و فرماندهان یگان جهت ارزیابی نهایی، رتبه‌بندی و تحلیل نمرات سازمانی است.
          کارکنان می‌توانند شناسنامه مشاغل و شایستگی‌ها و کارنامه فردی خود را از بخش‌های مجاز مشاهده کنند.
        </p>

        <div className="pt-3 flex items-center justify-center gap-3 flex-wrap">
          <Link
            to="/employee/competency-matrix"
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5"
          >
            <Award className="w-4 h-4" />
            مشاهده کارنامه شایستگی‌های من
          </Link>
          <Link
            to="/evaluator/competency-management"
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition flex items-center gap-1.5"
          >
            <ArrowRight className="w-4 h-4" />
            شناسنامه مشاغل و شایستگی‌ها
          </Link>
        </div>
      </div>
    );
  }

  return <EmployeeEvaluationTab />;
}
