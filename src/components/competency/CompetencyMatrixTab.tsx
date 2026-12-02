import React, { useState } from 'react';
import { Printer, Layers, FileSpreadsheet, Award } from 'lucide-react';
import {
  competencyService,
  Competency,
  CompetencyLevel,
  CompetencyImpact,
} from '../../services/competencyService';
import { exportCompetencyMatrixToExcel, printCompetencyReport } from '../../utils/exportUtils';

export function CompetencyMatrixTab({ readOnly = false }: { readOnly?: boolean }) {
  const jobs = competencyService.getJobs();
  const [selectedJobId, setSelectedJobId] = useState<string>(jobs[0]?.id || '');
  const [selectedCompetency, setSelectedCompetency] = useState<Competency | null>(null);

  const selectedJob = jobs.find((j) => j.id === selectedJobId);
  const competencies = competencyService.getCompetenciesByJob(selectedJobId);
  const employees = competencyService.getEmployees();
  const evaluations = competencyService.getAllEvaluations();

  const functionalLevels: { key: CompetencyLevel; label: string; desc: string }[] = [
    { key: 'individual', label: 'سطح فردی', desc: 'دانش و مهارت فردی' },
    { key: 'team', label: 'سطح گروهی', desc: 'هماهنگی تیمی' },
    { key: 'organizational', label: 'سطح سازمانی', desc: 'فرآیندها و مقررات' },
    { key: 'social', label: 'سطح اجتماعی', desc: 'تکریم ارباب‌رجوع' },
  ];

  const impactLevels: { key: CompetencyImpact; label: string; desc: string }[] = [
    { key: 'input', label: '۱. درون‌داد', desc: 'آمادگی و دانش' },
    { key: 'process', label: '۲. فرآیند', desc: 'روش‌ها و اجرا' },
    { key: 'product', label: '۳. محصول', desc: 'مستندسازی' },
    { key: 'output', label: '۴. برون‌داد', desc: 'دستاورد عملیاتی' },
    { key: 'outcome', label: '۵. پیامد', desc: 'امنیت و رضایت' },
  ];

  const handleExportExcel = () => {
    exportCompetencyMatrixToExcel({
      jobs,
      duties: competencyService.getAllDuties(),
      competencies,
      employees,
      evaluations,
      selectedJobTitle: selectedJob?.title,
    });
  };

  const handlePrint = () => {
    const tableRows = competencies
      .map(
        (c, i) => `
      <tr>
        <td style="text-align: center;">${i + 1}</td>
        <td><strong>${c.title}</strong></td>
        <td>${c.level}</td>
        <td>${c.impact}</td>
        <td style="text-align: center;">سطح ${c.proficiencyLevel} از ۵</td>
        <td style="text-align: center;"><strong>${c.expectedScore}٪</strong></td>
        <td><small>${c.evaluationCriteria || '-'}</small></td>
      </tr>
    `
      )
      .join('');

    const html = `
      <div class="person-badge-box">
        <div><span>عنوان شغل:</span> <strong>${selectedJob?.title || 'کلیه مشاغل'}</strong></div>
        <div><span>تعداد شایستگی‌ها:</span> <strong>${competencies.length} مورد</strong></div>
      </div>
      <table>
        <thead>
          <tr><th>ردیف</th><th>عنوان شایستگی</th><th>کارکرد</th><th>اثرگذاری</th><th>تسلط</th><th>هدف</th><th>معیار</th></tr>
        </thead>
        <tbody>${tableRows}</tbody>
      </table>
    `;
    printCompetencyReport(`ماتریس_شایستگی_${selectedJob?.title}`, html);
  };

  return (
    <div className="space-y-4" dir="rtl">
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Layers className="w-5 h-5 text-emerald-600" />
          <div>
            <h2 className="text-sm font-black text-slate-900">ماتریس تطابق ۵×۴</h2>
            <p className="text-xs text-slate-500">چیدمان شایستگی‌ها در ۵ سطح اثرگذاری و ۴ لایه کارکرد</p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={selectedJobId}
            onChange={(e) => setSelectedJobId(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:border-emerald-500"
          >
            {jobs.map((j) => (
              <option key={j.id} value={j.id}>{j.title}</option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleExportExcel}
            className="bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>اکسل</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
          >
            <Printer className="w-4 h-4 text-slate-600" />
            <span>چاپ PDF</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[900px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="p-3.5 text-right text-xs font-black text-slate-700 w-40 border-l border-slate-200">
                  کارکرد / اثرگذاری
                </th>
                {impactLevels.map((impact) => (
                  <th key={impact.key} className="p-3 text-right text-xs font-black text-slate-800 border-l border-slate-200 last:border-l-0">
                    <div>{impact.label}</div>
                    <div className="text-[11px] font-normal text-slate-400 mt-0.5">{impact.desc}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {functionalLevels.map((funcLevel) => (
                <tr key={funcLevel.key}>
                  <td className="p-3.5 border-l border-slate-200 bg-slate-50/50 align-top">
                    <span className="text-xs font-black text-slate-900 block">{funcLevel.label}</span>
                    <span className="text-[11px] text-slate-500 block mt-0.5">{funcLevel.desc}</span>
                  </td>
                  {impactLevels.map((impact) => {
                    const matchedComps = competencies.filter((c) => c.level === funcLevel.key && c.impact === impact.key);
                    return (
                      <td key={impact.key} className="p-2.5 border-l border-slate-200 last:border-l-0 align-top">
                        {matchedComps.length === 0 ? (
                          <div className="h-16 flex items-center justify-center text-slate-300 text-xs">—</div>
                        ) : (
                          <div className="space-y-2">
                            {matchedComps.map((comp) => (
                              <div
                                key={comp.id}
                                onClick={() => setSelectedCompetency(comp)}
                                className="bg-white border border-slate-200 hover:border-emerald-400 rounded-xl p-2.5 cursor-pointer transition space-y-1.5"
                              >
                                <h5 className="font-bold text-xs text-slate-800 leading-snug line-clamp-2">{comp.title}</h5>
                                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100 tabular-nums">
                                  <span>سطح {comp.proficiencyLevel}/۵</span>
                                  <span className="font-mono font-bold text-emerald-700">هدف {comp.expectedScore}٪</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedCompetency && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 space-y-4" dir="rtl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-black text-slate-900 text-sm flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-600" />
                جزئیات شایستگی
              </h3>
              <button type="button" onClick={() => setSelectedCompetency(null)} className="text-slate-400 hover:text-slate-600 text-lg font-bold cursor-pointer">
                ×
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <h4 className="text-sm font-black text-slate-900">{selectedCompetency.title}</h4>
              {selectedCompetency.description && (
                <p className="text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                  {selectedCompetency.description}
                </p>
              )}
              <div className="grid grid-cols-2 gap-3 tabular-nums">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block mb-0.5">سطح تسلط</span>
                  <strong className="text-slate-900">{selectedCompetency.proficiencyLevel} از ۵</strong>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block mb-0.5">نمره هدف</span>
                  <strong className="text-emerald-700 font-mono">{selectedCompetency.expectedScore}٪</strong>
                </div>
              </div>
              {selectedCompetency.evaluationCriteria && (
                <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-200/70">
                  <span className="text-emerald-700 font-bold block mb-0.5">معیار ارزیابی:</span>
                  <p className="text-slate-800 font-bold">{selectedCompetency.evaluationCriteria}</p>
                </div>
              )}
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedCompetency(null)}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-xl transition cursor-pointer"
                >
                  بستن
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
