import { useState, useRef, useMemo } from "react";
import { Search, TrendingUp, TrendingDown, ChevronDown, ChevronUp } from "lucide-react";
import { RewardModal } from "../components/RewardModal";
import { PerformancePrintPreviewModal, PrintPreviewButton } from "../components/performance/PerformancePrintPreviewModal";

const MOCK_EMPLOYEES = [
  { id: "150025896", name: "بهار رستمی", role: "کارشناس رتبه یک", unit: "فاتب", score: 125, change: "+50%", performance: "خیلی خوب", previous: "خیلی خوب" },
  { id: "150023258", name: "سید علی رحمتی عصرآبادی", role: "مامور گشت", unit: "فاوا", score: 200, change: "+22%", performance: "خوب", previous: "خوب" },
  { id: "150002586", name: "علیرضا محمدی", role: "رئیس کلانتری", unit: "فاتب", score: 50, change: "0%", performance: "خیلی خوب", previous: "خیلی خوب" },
  { id: "150001258", name: "محمد آشوری", role: "کارمند رتبه سه", unit: "فاتب", score: 300, change: "+11%", performance: "خوب", previous: "خوب" },
  { id: "150000256", name: "مریم حیدرزاده گیلانی", role: "مامور گشت", unit: "فاوا", score: 47, change: "+40%", performance: "خیلی خوب", previous: "خیلی خوب" },
  { id: "150000235", name: "سید مجتبی علیزاده", role: "کارمند رتبه دو", unit: "فاوا", score: 5, change: "-10%", performance: "خوب", previous: "خیلی خوب" },
  { id: "150000345", name: "رضا میرآبادانی", role: "کارشناس رتبه یک", unit: "فاتب", score: 123, change: "-5%", performance: "خوب", previous: "خیلی خوب" },
  { id: "150000367", name: "شاهین اکبری", role: "مامور گشت", unit: "فاوا", score: 12, change: "0%", performance: "خیلی خوب", previous: "خیلی خوب" },
  { id: "150000657", name: "سجاد فرج پور", role: "مامور گشت", unit: "فاتب", score: 11, change: "+36%", performance: "خوب", previous: "خوب" },
  { id: "150000689", name: "آزاده اکبری", role: "کارشناس رتبه یک", unit: "فاوا", score: 14, change: "-20%", performance: "خوب", previous: "خوب" },
];

export function ManagerGoodPerformancePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [unitFilter, setUnitFilter] = useState("all");
  const [expandedId, setExpandedId] = useState<string | null>(MOCK_EMPLOYEES[0].id);
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [isRewardModalOpen, setIsRewardModalOpen] = useState(false);
  const printableRef = useRef<HTMLDivElement>(null);
  const [isPrintPreviewOpen, setIsPrintPreviewOpen] = useState(false);

  const filtered = useMemo(() => {
    return MOCK_EMPLOYEES.filter((e) => {
      const matchSearch = e.name.includes(searchQuery) || e.id.includes(searchQuery) || e.role.includes(searchQuery);
      const matchUnit = unitFilter === "all" || e.unit === unitFilter;
      return matchSearch && matchUnit;
    });
  }, [searchQuery, unitFilter]);

  const handleReward = (employee: any) => {
    setSelectedEmployee(employee);
    setIsRewardModalOpen(true);
  };

  return (
    <div ref={printableRef} dir="rtl" className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900">نیروها با عملکرد خوب و خیلی خوب</h2>
          <p className="text-xs text-slate-500 mt-0.5">بیش از ۶۲٪ از نیروها (۳۰ نفر) موفق به کسب رتبه خوب و خیلی خوب شده‌اند</p>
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
          <span className="text-xs text-slate-500 block">عملکرد خوب و خیلی خوب</span>
          <span className="text-2xl font-bold font-mono tabular-nums text-emerald-700 block">۳۰</span>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-1">
          <span className="text-xs text-slate-500 block">پاداش‌های اعطاشده</span>
          <span className="text-2xl font-bold font-mono tabular-nums text-slate-900 block">۱۲</span>
        </div>
      </div>

      {/* Collapsible Personnel List */}
      <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="font-bold text-slate-900 text-sm">فهرست نیروهای برتر ({filtered.length} نفر)</h3>

          <div className="flex items-center gap-2 flex-wrap">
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

            <select
              value={unitFilter}
              onChange={(e) => setUnitFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="all">همه واحدها</option>
              <option value="فاتب">فاتب</option>
              <option value="فاوا">فاوا</option>
            </select>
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
                      <span className="text-emerald-700 font-semibold">{emp.performance}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono tabular-nums text-sm font-bold text-slate-900">{emp.score}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 bg-slate-50/40 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-4 text-slate-600">
                      <span>کد کارکنان: <strong className="font-mono text-slate-800">{emp.id}</strong></span>
                      <span className="inline-flex items-center gap-1">
                        تغییر فصل قبل:
                        <strong className={emp.change.startsWith('+') ? 'text-emerald-700' : emp.change.startsWith('-') ? 'text-rose-600' : 'text-slate-600'} dir="ltr">
                          {emp.change.startsWith('+') && <TrendingUp className="w-3 h-3 inline ml-0.5" />}
                          {emp.change.startsWith('-') && <TrendingDown className="w-3 h-3 inline ml-0.5" />}
                          {emp.change}
                        </strong>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleReward(emp)}
                      className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold transition cursor-pointer"
                    >
                      ثبت پاداش و تشویق
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <RewardModal
        isOpen={isRewardModalOpen}
        onClose={() => setIsRewardModalOpen(false)}
        employee={selectedEmployee}
      />

      <PerformancePrintPreviewModal
        isOpen={isPrintPreviewOpen}
        onClose={() => setIsPrintPreviewOpen(false)}
        sourceRef={printableRef}
        title="گزارش نیروهای برتر با عملکرد خوب و خیلی خوب"
        subtitle="فهرست کارنامه نیروهای منتخب و سوابق پاداش فصلی"
      />
    </div>
  );
}
