import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useRole, Role } from '../context/RoleContext';
import { User, FileCheck, Shield } from 'lucide-react';
import {
  INITIAL_TRANSFER_APPLICATIONS,
  INITIAL_EARLY_WARNING_PERSONNEL,
  TransferApplication,
  EarlyWarningPersonnel,
} from '../data/transfersData';
import { EmployeeTransferView } from '../components/transfers/EmployeeTransferView';
import { EvaluatorTransferView } from '../components/transfers/EvaluatorTransferView';
import { ManagerTransferDSSView } from '../components/transfers/ManagerTransferDSSView';

export function FarajaTransfersPage() {
  const { role } = useRole();
  const [searchParams] = useSearchParams();

  const [activeTabRole, setActiveTabRole] = useState<Role>(role);

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'employee' || tabParam === 'evaluator' || tabParam === 'manager') {
      setActiveTabRole(tabParam);
    } else {
      setActiveTabRole(role);
    }
  }, [role, searchParams]);

  const [applications, setApplications] = useState<TransferApplication[]>(() => {
    const saved = localStorage.getItem('faraja_transfer_applications');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing transfer applications', e);
      }
    }
    return INITIAL_TRANSFER_APPLICATIONS;
  });

  const [personnelEws, setPersonnelEws] = useState<EarlyWarningPersonnel[]>(() => {
    const saved = localStorage.getItem('faraja_transfer_ews');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing ews personnel', e);
      }
    }
    return INITIAL_EARLY_WARNING_PERSONNEL;
  });

  useEffect(() => {
    localStorage.setItem('faraja_transfer_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('faraja_transfer_ews', JSON.stringify(personnelEws));
  }, [personnelEws]);

  const handleCreateApplication = (
    newApp: Omit<TransferApplication, 'id' | 'trackingCode' | 'requestDate' | 'status' | 'riskScore' | 'riskLevel'>
  ) => {
    const riskScore = newApp.housingRequested ? 45 : 75;
    const riskLevel: 'high' | 'medium' | 'low' = riskScore > 70 ? 'high' : riskScore > 40 ? 'medium' : 'low';
    const trackingCode = `TR-1404-${Math.floor(1000 + Math.random() * 9000)}`;

    const created: TransferApplication = {
      ...newApp,
      id: `tr-${Date.now()}`,
      trackingCode,
      requestDate: '۱۴۰۴/۱۰/۲۱',
      status: 'submitted',
      riskScore,
      riskLevel,
      recommendedPrescription: newApp.housingRequested
        ? `تخصیص سهمیه مسکن سازمانی در فرماندهی انتظامی ${newApp.targetProvince}`
        : `بررسی شرایط جابجایی در یگان‌های تابعه ${newApp.targetProvince}`
    };

    setApplications(prev => [created, ...prev]);
  };

  const handleUpdateAppStatus = (
    appId: string,
    newStatus: TransferApplication['status'],
    prescription?: string
  ) => {
    setApplications(prev =>
      prev.map(app => {
        if (app.id === appId) {
          return {
            ...app,
            status: newStatus,
            recommendedPrescription: prescription || app.recommendedPrescription
          };
        }
        return app;
      })
    );
  };

  const handleApproveApplication = (appId: string) => {
    setApplications(prev =>
      prev.map(app => {
        if (app.id === appId) {
          return {
            ...app,
            status: 'commission_approved'
          };
        }
        return app;
      })
    );
  };

  const handleUpdateEwsStatus = (
    personnelId: string,
    newStatus: EarlyWarningPersonnel['status']
  ) => {
    setPersonnelEws(prev =>
      prev.map(p => {
        if (p.personnelId === personnelId) {
          return {
            ...p,
            status: newStatus
          };
        }
        return p;
      })
    );
  };

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      {/* Calm Header */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs text-slate-500 font-medium">
              انتقالات هوشمند فراجا · مرکز تحقیقات کاربردی معاونت نیروی انسانی
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              سامانه مدیریت و تصمیم‌سازی انتقالات کارکنان
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-3xl leading-relaxed">
              پایش درخواست‌های جابجایی، پیش‌بینی ریسک ترک خدمت و بهینه‌سازی توزیع نیرو در رده‌های انتظامی
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs shrink-0 bg-slate-50 border border-slate-200/80 px-4 py-2.5 rounded-xl">
            <div className="text-center">
              <span className="text-[11px] text-slate-400 block">پرونده‌های فعال</span>
              <span className="text-base font-bold text-slate-900 font-mono tabular-nums">{applications.length}</span>
            </div>
            <div className="w-px h-7 bg-slate-200" />
            <div className="text-center">
              <span className="text-[11px] text-slate-400 block">هشدار EWS</span>
              <span className="text-base font-bold text-rose-600 font-mono tabular-nums">
                {personnelEws.filter(p => p.riskLevel === 'high').length}
              </span>
            </div>
            <div className="w-px h-7 bg-slate-200" />
            <div className="text-center">
              <span className="text-[11px] text-slate-400 block">دقت مدل AUC</span>
              <span className="text-base font-bold text-emerald-600 font-mono tabular-nums">۸۵٪</span>
            </div>
          </div>
        </div>

        {/* Triple Role Tabs Switcher */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl overflow-x-auto">
            {[
              { id: 'employee', label: 'کارمند / متقاضی انتقال', icon: User },
              { id: 'evaluator', label: 'ارزیاب منابع انسانی', icon: FileCheck },
              { id: 'manager', label: 'داشبورد تصمیم‌سازی فرماندهی (DSS)', icon: Shield },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTabRole === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTabRole(tab.id as Role)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs transition cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-slate-900 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="text-xs text-slate-500">
            نقش فعال سیستمی: <strong className="text-slate-800">{role === 'employee' ? 'کارمند' : role === 'evaluator' ? 'ارزیاب' : 'فرمانده / مدیر'}</strong>
          </div>
        </div>
      </div>

      {activeTabRole === 'employee' && (
        <EmployeeTransferView
          applications={applications}
          onSubmitApplication={handleCreateApplication}
        />
      )}

      {activeTabRole === 'evaluator' && (
        <EvaluatorTransferView
          applications={applications}
          personnelEws={personnelEws}
          onUpdateAppStatus={handleUpdateAppStatus}
          onUpdateEwsStatus={handleUpdateEwsStatus}
        />
      )}

      {activeTabRole === 'manager' && (
        <ManagerTransferDSSView
          applications={applications}
          personnelEws={personnelEws}
          onApproveApplication={handleApproveApplication}
        />
      )}
    </div>
  );
}
export default FarajaTransfersPage;
