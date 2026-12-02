import React, { useState, useMemo } from "react";
import {
  Search,
  CheckCircle2,
  XCircle,
  Printer,
  Plus,
  Send,
  AlertCircle,
  CheckSquare,
  Square,
} from "lucide-react";
import { competencyService, Duty, Job } from "../../services/competencyService";
import { DESIRED_CULTURE_COMPONENTS } from "../../data/cultureStepsData";
import { buildCulturalGuideForDuty } from "../../data/jobCultureGuidesData";
import { cn } from "../../lib/utils";

interface JobCulturalExecutionTabProps {
  onNavigateTab?: (
    tabId:
      | "dashboard"
      | "assessment"
      | "steps"
      | "job_guide"
      | "studio"
      | "compare"
      | "strategic"
      | "personnel"
      | "manual"
  ) => void;
}

export function JobCulturalExecutionTab({}: JobCulturalExecutionTabProps) {
  const allJobs = useMemo<Job[]>(() => competencyService.getJobs(), []);
  const departments = useMemo(
    () => Array.from(new Set(allJobs.map((j) => j.department))),
    [allJobs]
  );

  const [selectedDepartment, setSelectedDepartment] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedJobId, setSelectedJobId] = useState<string>(
    allJobs.find((j) => j.id === "j_prev_moto_patrol_lead")?.id || allJobs[0]?.id || ""
  );
  const [selectedDutyId, setSelectedDutyId] = useState<string>("");

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [customTipsByDuty, setCustomTipsByDuty] = useState<Record<string, string[]>>({});
  const [newTipText, setNewTipText] = useState<string>("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allJobs.filter((job) => {
      const matchDept = selectedDepartment === "all" || job.department === selectedDepartment;
      if (!matchDept) return false;
      if (!q) return true;
      if (
        job.title.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        (job.category || "").toLowerCase().includes(q)
      ) {
        return true;
      }
      const dutiesOfJob = competencyService.getDutiesByJob(job.id);
      return dutiesOfJob.some((d) => d.title.toLowerCase().includes(q));
    });
  }, [allJobs, selectedDepartment, searchQuery]);

  const activeJob = useMemo(() => {
    return allJobs.find((j) => j.id === selectedJobId) || filteredJobs[0] || allJobs[0];
  }, [allJobs, filteredJobs, selectedJobId]);

  const jobDuties = useMemo<Duty[]>(() => {
    if (!activeJob) return [];
    const list = competencyService.getDutiesByJob(activeJob.id);
    if (list.length > 0) return list;
    return [
      {
        id: `fallback_${activeJob.id}`,
        jobId: activeJob.id,
        title: `اجرای استاندارد وظایف تخصصی شغل «${activeJob.title}»`,
        description: `انجام مأموریت‌ها و خدمات تخصصی در ${activeJob.department} مطابق آیین‌نامه‌های فراجا`,
        formula: "شاخص کیفیت اجرای وظایف شغلی = (اقدامات استاندارد / کل اقدامات) × ۱۰۰",
      },
    ];
  }, [activeJob]);

  const activeDuty = useMemo(() => {
    return jobDuties.find((d) => d.id === selectedDutyId) || jobDuties[0];
  }, [jobDuties, selectedDutyId]);

  const activeGuide = useMemo(() => {
    if (!activeJob || !activeDuty) return null;
    return buildCulturalGuideForDuty(activeJob, activeDuty);
  }, [activeJob, activeDuty]);

  const primaryComponent = useMemo(() => {
    return (
      DESIRED_CULTURE_COMPONENTS.find((c) => c.id === activeGuide?.primaryComponentId) ||
      DESIRED_CULTURE_COMPONENTS[0]
    );
  }, [activeGuide]);

  const secondaryComponent = useMemo(() => {
    return (
      DESIRED_CULTURE_COMPONENTS.find((c) => c.id === activeGuide?.secondaryComponentId) ||
      DESIRED_CULTURE_COMPONENTS[1]
    );
  }, [activeGuide]);

  const jobChecklistProgress = useMemo(() => {
    if (!activeJob) return { total: 0, checked: 0, percent: 0 };
    let total = 0;
    let checked = 0;
    jobDuties.forEach((duty) => {
      const g = buildCulturalGuideForDuty(activeJob, duty);
      g.selfCheckChecklist.forEach((_, idx) => {
        total += 1;
        if (checkedItems[`${duty.id}_${idx}`]) checked += 1;
      });
    });
    const percent = total > 0 ? Math.round((checked / total) * 100) : 0;
    return { total, checked, percent };
  }, [activeJob, jobDuties, checkedItems]);

  const handleToggleCheck = (dutyId: string, idx: number) => {
    const key = `${dutyId}_${idx}`;
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAddCustomTip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTipText.trim() || !activeDuty) return;
    setCustomTipsByDuty((prev) => ({
      ...prev,
      [activeDuty.id]: [...(prev[activeDuty.id] || []), newTipText.trim()],
    }));
    setNewTipText("");
    setToastMsg("نکته جدید به راهنمای این وظیفه اضافه شد.");
    setTimeout(() => setToastMsg(null), 3500);
  };

  if (!activeJob || !activeDuty || !activeGuide) return null;

  const customTips = customTipsByDuty[activeDuty.id] || [];

  return (
    <div className="space-y-5 animate-in fade-in duration-200" dir="rtl">
      {/* Compact Single-Row Filter & Action Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 flex flex-col md:flex-row md:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجوی شغل یا وظیفه (مثال: گشت موتوری، پذیرش، مالی)..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-9 pl-3 py-2 text-xs text-slate-900 outline-none focus:border-emerald-500 focus:bg-white transition"
          />
        </div>

        <select
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
          className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-emerald-500 cursor-pointer"
        >
          <option value="all">همه رسته‌ها ({allJobs.length} شغل)</option>
          {departments.map((dep) => (
            <option key={dep} value={dep}>
              {dep} ({allJobs.filter((j) => j.department === dep).length})
            </option>
          ))}
        </select>

        <div className="flex items-center gap-3 shrink-0 justify-between md:justify-end">
          <span className="text-xs text-slate-500 tabular-nums">
            خودارزیابی:{" "}
            <strong className="text-emerald-700 font-black">
              {jobChecklistProgress.checked}/{jobChecklistProgress.total} ({jobChecklistProgress.percent}٪)
            </strong>
          </span>

          <button
            type="button"
            onClick={() => window.print()}
            className="px-3.5 py-2 text-xs font-bold rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap print:hidden"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>چاپ کارت شغل</span>
          </button>
        </div>
      </div>

      {toastMsg && (
        <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Clean Split Workspace: Job List (4 cols) + Active Cultural Guide (8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Jobs List */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/90 p-4 space-y-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-black text-slate-900">انتخاب شغل</h3>
            <span className="text-[11px] text-slate-400 tabular-nums">{filteredJobs.length} شغل</span>
          </div>

          {filteredJobs.length > 0 ? (
            <div className="space-y-1.5 max-h-[620px] overflow-y-auto pl-1">
              {filteredJobs.map((job) => {
                const isSelected = job.id === activeJob.id;
                const dCount = competencyService.getDutiesByJob(job.id).length || 1;
                return (
                  <button
                    key={job.id}
                    type="button"
                    onClick={() => {
                      setSelectedJobId(job.id);
                      setSelectedDutyId("");
                    }}
                    className={cn(
                      "w-full text-right p-3 rounded-xl border transition cursor-pointer space-y-0.5",
                      isSelected
                        ? "bg-emerald-50/70 border-emerald-500 text-slate-900"
                        : "bg-white hover:bg-slate-50 border-slate-200/80 text-slate-800"
                    )}
                  >
                    <div className="text-xs font-black leading-5">{job.title}</div>
                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 tabular-nums">
                      <span className="truncate">{job.department}</span>
                      <span className="shrink-0">{dCount} وظیفه</span>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="py-10 text-center space-y-2">
              <p className="text-xs text-slate-500">شغلی یافت نشد.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedDepartment("all");
                }}
                className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
              >
                نمایش همه مشاغل
              </button>
            </div>
          )}
        </div>

        {/* Active Job & Duty Playbook */}
        <div className="lg:col-span-8 space-y-5">
          {/* Job Header & Duty Selector */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                  <span className="font-bold text-emerald-700">{activeJob.department}</span>
                  <span aria-hidden="true">·</span>
                  <span>کد {activeJob.code}</span>
                </div>
                <h2 className="text-base sm:text-lg font-black text-slate-900">{activeJob.title}</h2>
              </div>
              <span className="text-xs text-slate-500 tabular-nums">{jobDuties.length} وظیفه</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {jobDuties.map((duty, idx) => {
                const isActiveDuty = duty.id === activeDuty.id;
                return (
                  <button
                    key={duty.id}
                    type="button"
                    onClick={() => setSelectedDutyId(duty.id)}
                    className={cn(
                      "text-right p-3 rounded-xl border transition cursor-pointer space-y-0.5",
                      isActiveDuty
                        ? "bg-emerald-50/70 border-emerald-500 text-slate-900"
                        : "bg-slate-50/60 hover:bg-slate-100 border-slate-200/80 text-slate-700"
                    )}
                  >
                    <div className="text-[11px] font-bold text-emerald-700 tabular-nums">
                      وظیفه {idx + 1}
                    </div>
                    <div className="text-xs font-bold leading-5 line-clamp-2">{duty.title}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cultural Guide Details */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 space-y-5">
            <div className="space-y-2 pb-4 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-bold text-emerald-700">{primaryComponent.title}</span>
                <span aria-hidden="true">·</span>
                <span>{secondaryComponent.title}</span>
              </div>
              <h3 className="text-sm sm:text-base font-black text-slate-900 leading-snug">
                {activeDuty.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">{activeDuty.description}</p>
            </div>

            {/* Clean Cultural Principle Callout */}
            <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-xl p-4 space-y-1">
              <span className="text-[11px] font-bold text-emerald-800 block">اصل فرهنگی این وظیفه</span>
              <p className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
                {activeGuide.culturalPrinciple}
              </p>
            </div>

            {/* Step-by-step Instructions */}
            <div className="space-y-2.5">
              <h4 className="text-xs sm:text-sm font-black text-slate-900">
                گام‌های انجام درست این کار
              </h4>
              <div className="space-y-2">
                {activeGuide.howToExecuteSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-xl bg-slate-50/80 border border-slate-200/70"
                  >
                    <span className="w-5 h-5 rounded-md bg-emerald-600 text-white text-[11px] font-black flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-xs text-slate-700 leading-6">{step}</p>
                  </div>
                ))}

                {customTips.map((tip, idx) => (
                  <div
                    key={`custom-${idx}`}
                    className="flex items-start gap-3 p-3 rounded-xl bg-indigo-50/50 border border-indigo-200/80"
                  >
                    <span className="w-5 h-5 rounded-md bg-indigo-600 text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                      +
                    </span>
                    <p className="text-xs text-slate-800 leading-6">{tip}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right vs Wrong Behavior */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/30 p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-black text-emerald-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>رفتار درست</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700 leading-6 list-disc list-inside">
                  {activeGuide.rightBehaviors.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-rose-200/70 bg-rose-50/25 p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-black text-rose-900">
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>خطای فرهنگی</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700 leading-6 list-disc list-inside">
                  {activeGuide.wrongBehaviors.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Critical Field Moment Scenario */}
            <div className="bg-slate-50/80 rounded-xl p-4 border border-slate-200/80 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-black text-slate-900">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>واکنش درست در موقعیت حساس</span>
              </div>
              <p className="text-xs text-slate-600 leading-6">
                <strong className="text-slate-900">موقعیت: </strong>
                {activeGuide.criticalMomentScenario.situation}
              </p>
              <p className="text-xs text-emerald-900 leading-6">
                <strong className="text-emerald-800">واکنش صحیح: </strong>
                {activeGuide.criticalMomentScenario.rightReaction}
              </p>
            </div>

            {/* Daily Self-Check Checklist */}
            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-slate-900">چک‌لیست خودارزیابی روزانه</h4>
                <span className="text-[11px] text-slate-500 tabular-nums">
                  {activeGuide.selfCheckChecklist.filter((_, i) => checkedItems[`${activeDuty.id}_${i}`]).length} از{" "}
                  {activeGuide.selfCheckChecklist.length}
                </span>
              </div>

              <div className="space-y-1.5">
                {activeGuide.selfCheckChecklist.map((item, idx) => {
                  const isChecked = Boolean(checkedItems[`${activeDuty.id}_${idx}`]);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleToggleCheck(activeDuty.id, idx)}
                      className={cn(
                        "w-full text-right p-2.5 rounded-xl border transition flex items-center gap-2.5 cursor-pointer",
                        isChecked
                          ? "bg-emerald-50/60 border-emerald-300 text-emerald-950"
                          : "bg-white hover:bg-slate-50 border-slate-200 text-slate-700"
                      )}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <span className="text-xs">{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add Custom Tip */}
            <form onSubmit={handleAddCustomTip} className="pt-4 border-t border-slate-100 space-y-2 print:hidden">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5 text-emerald-600" />
                <span>افزودن تجربه میدانی جدید به این وظیفه</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTipText}
                  onChange={(e) => setNewTipText(e.target.value)}
                  placeholder="نکته اجرایی خود را بنویسید..."
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-900 outline-none focus:border-emerald-500 focus:bg-white"
                />
                <button
                  type="submit"
                  disabled={!newTipText.trim()}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>افزودن</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
