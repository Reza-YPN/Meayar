import { useState, useRef, useMemo } from "react";
import { Search, BookOpen, MessageSquare, ChevronDown, ChevronUp } from "lucide-react";
import { FeedbackHistoryModal } from "../components/FeedbackHistoryModal";
import { ProposeTrainingModal } from "../components/ProposeTrainingModal";
import { PerformancePrintPreviewModal, PrintPreviewButton } from "../components/performance/PerformancePrintPreviewModal";

const MOCK_EMPLOYEES = [
  { id: "150025811", name: "محمد رمضانی", role: "مامور گشت", unit: "فاتب", score: 45, change: "-15%", performance: "نیازمند بهبود", previous: "قابل قبول" },
  { id: "150023222", name: "حسین کاظمی", role: "کارشناس رتبه دو", unit: "فاوا", score: 55, change: "-5%", performance: "نیازمند بهبود", previous: "قابل قبول" },
  { id: "150002533", name: "امیر علیپور", role: "مامور گشت", unit: "فاتب", score: 30, change: "-25%", performance: "نیازمند بهبود جدی", previous: "نیازمند بهبود" },
];

export function ManagerNeedsImprovementPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(MOCK_EMPLOYEES[0].id);
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [isTrainingModalOpen, setIsTrainingModalOpen] = useState(false);
  const printableRef = useRef<HTMLDivElement>(null);
  const [isPrintPreviewOpen, setIsPrintPreviewOpen] = useState(false);

  const filtered = useMemo(() => {
    return MOCK_EMPLOYEES.filter(e =>
      e.name.includes(searchQuery) || e.id.includes(searchQuery) || e.role.includes(searchQuery)
    );
  }, [searchQuery]);

  const handleFeedback = (employee: any) => {
    setSelectedEmployee(employee);
    setIsFeedbackModalOpen(true);
  };

  const handleTraining = (employee: any) => {
    setSelectedEmployee(employee);
    setIsTrainingModalOpen(true);
  };

  return (
    <div ref={printableRef} dir="rtl" className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900">نیروهای نیازمند بهبود</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            ۳ نفر از نیروهای تحت امر نمره کمتر از حد انتظار کسب کرده‌اند و نیازمند بازخورد و آموزش هستند.
          </p>
        </div>
        <div className="print:hidden">
          <PrintPreviewButton onClick={() => setIsPrintPreviewOpen(true)} />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-1">
          <span className="text-xs text-slate-500 block">کل نیروها</span>
          <span className="text-2xl font-bold font-mono tabular-nums text-slate-900 block">۴۸</span>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-1">
          <span className="text-xs text-slate-500 block">نیروهای نیازمند بهبود</span>
          <span className="text-2xl font-bold font-mono tabular-nums text-amber-700 block">۳</span>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-1">
          <span className="text-xs text-slate-500 block">دوره‌های معرفی‌شده</span>
          <span className="text-2xl font-bold font-mono tabular-nums text-emerald-700 block">۵</span>
        </div>
      </div>

      {/* Collapsible Personnel List */}
      <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="font-bold text-slate-900 text-sm">فهرست نیروهای نیازمند پیگیری ({filtered.length} نفر)</h3>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="جستجوی نام یا کد..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-3 pr-8 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-emerald-600"
            />
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filtered.map((emp) => {
            const isOpen = expandedId === emp.id;
            return (
              <div key={emp.id}>
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : emp.id)}
                  className="w-full p-4 flex items-center justify-between gap-4 text-right hover:bg-slate-50/70 transition cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-slate-900">{emp.name}</div>
                    <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                      <span>{emp.role}</span>
                      <span aria-hidden="true">·</span>
                      <span>{emp.unit}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-amber-700 font-semibold">{emp.performance}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono tabular-nums text-sm font-bold text-rose-700">{emp.score}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 bg-slate-50/40 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-4 text-slate-600">
                      <span>کد کارکنان: <strong className="font-mono text-slate-800">{emp.id}</strong></span>
                      <span>فصل قبل: <strong className="text-slate-800">{emp.previous}</strong></span>
                      <span>تغییر: <strong className="font-mono text-rose-600" dir="ltr">{emp.change}</strong></span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleFeedback(emp)}
                        className="px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        بازخورد و ماموریت
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTraining(emp)}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        معرفی آموزش
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <FeedbackHistoryModal
        isOpen={isFeedbackModalOpen}
        onClose={() => setIsFeedbackModalOpen(false)}
        employee={selectedEmployee}
      />
      <ProposeTrainingModal
        isOpen={isTrainingModalOpen}
        onClose={() => setIsTrainingModalOpen(false)}
        employee={selectedEmployee}
      />

      <PerformancePrintPreviewModal
        isOpen={isPrintPreviewOpen}
        onClose={() => setIsPrintPreviewOpen(false)}
        sourceRef={printableRef}
        title="گزارش نیروهای نیازمند بهبود و برنامه‌های توانمندسازی"
        subtitle="فهرست نیروهای تحت هدایت و دوره‌های آموزشی پیشنهادی"
      />
    </div>
  );
}
