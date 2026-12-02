import { useState, useMemo } from "react";
import { Search, CheckCircle2, XCircle, Clock, Eye, ChevronDown, ChevronUp, FileText } from "lucide-react";
import { RequestDetailsModal } from "../components/RequestDetailsModal";
import { MoreDocsModal } from "../components/MoreDocsModal";

const MOCK_REQUESTS = [
  {
    id: "150025896",
    applicant: "بهار رستمی",
    role: "کارشناس رتبه یک",
    date: "۱۴۰۵/۰۷/۰۶",
    type: "مرخصی استعلاجی",
    description: "به علت شکستگی پا و با تشخیص دکتر، درخواست ۲۰ روز مرخصی استعلاجی دارم.",
    status: "pending",
  },
  {
    id: "150023258",
    applicant: "سید علی رحمتی عنبرآبادی",
    role: "مامور گشت",
    date: "۱۴۰۵/۰۷/۰۴",
    type: "مرخصی استعلاجی",
    description: "به علت سرماخوردگی شدید و تجویز پزشک، نیاز به ۳ روز مرخصی استعلاجی دارم.",
    status: "pending",
  },
  {
    id: "150002586",
    applicant: "علیرضا محمدی",
    role: "رئیس کلانتری",
    date: "۱۴۰۵/۰۷/۰۵",
    type: "مرخصی استحقاقی",
    description: "درخواست ۵ روز مرخصی استحقاقی برای امور شخصی.",
    status: "approved",
  },
  {
    id: "150001258",
    applicant: "محمد آشوری",
    role: "کارمند رتبه سه",
    date: "۱۴۰۵/۰۶/۰۶",
    type: "وام فرزند آوری",
    description: "درخواست وام فرزندآوری طبق بخشنامه جدید.",
    status: "rejected",
  },
  {
    id: "150000256",
    applicant: "مریم حیدرزاده گیلانی",
    role: "مامور گشت",
    date: "۱۴۰۵/۰۶/۰۴",
    type: "نامه اشتغال به کار",
    description: "جهت ارائه به بانک ملی برای دریافت تسهیلات.",
    status: "pending",
  },
];

export function ManagerRequestsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");
  const [expandedId, setExpandedId] = useState<string | null>(MOCK_REQUESTS[0].id);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isMoreDocsModalOpen, setIsMoreDocsModalOpen] = useState(false);

  const filteredRequests = useMemo(() => {
    const q = searchQuery.trim();
    return MOCK_REQUESTS.filter((req) => {
      const matchesStatus = statusFilter === "all" || req.status === statusFilter;
      const matchesSearch =
        !q ||
        req.applicant.includes(q) ||
        req.type.includes(q) ||
        req.role.includes(q) ||
        req.id.includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [searchQuery, statusFilter]);

  const handleReview = (request: any) => {
    setSelectedRequest(request);
    setIsDetailsModalOpen(true);
  };

  const handleNeedMoreDocs = () => {
    setIsDetailsModalOpen(false);
    setIsMoreDocsModalOpen(true);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-emerald-50 text-emerald-700 border-emerald-200/70";
      case "rejected":
        return "bg-rose-50 text-rose-700 border-rose-200/70";
      case "pending":
        return "bg-amber-50 text-amber-700 border-amber-200/70";
      default:
        return "bg-slate-100 text-slate-600 border-slate-200";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "approved":
        return "تایید شده";
      case "rejected":
        return "رد شده";
      case "pending":
        return "در انتظار بررسی";
      default:
        return "نامشخص";
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      {/* Calm Header */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">مدیریت درخواست نیروها</h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              بررسی، تطبیق مستندات و اقدام بر روی درخواست‌های اداری و رفاهی کارکنان زیرمجموعه
            </p>
          </div>
          <div className="text-xs text-slate-500 font-mono tabular-nums">
            مجموع پرونده‌های ثبت‌شده: <strong className="text-slate-900">{MOCK_REQUESTS.length} مورد</strong>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">در انتظار بررسی</p>
            <p className="text-2xl font-bold text-amber-600 font-mono tabular-nums mt-1">۱۰</p>
          </div>
          <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">تایید شده</p>
            <p className="text-2xl font-bold text-emerald-600 font-mono tabular-nums mt-1">۸۰</p>
          </div>
          <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">رد شده</p>
            <p className="text-2xl font-bold text-rose-600 font-mono tabular-nums mt-1">۳</p>
          </div>
          <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center">
            <XCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filters & Collapsible Requests List */}
      <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100/90 rounded-xl overflow-x-auto">
            {[
              { id: "all", label: "همه" },
              { id: "pending", label: "در انتظار بررسی" },
              { id: "approved", label: "تایید شده" },
              { id: "rejected", label: "رد شده" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs transition whitespace-nowrap cursor-pointer ${
                  statusFilter === tab.id
                    ? "bg-white text-slate-900 font-bold shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="جستجو بر اساس نام، سمت یا نوع درخواست..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-3 pr-9 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50/70 focus:bg-white focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredRequests.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              درخواستی مطابق با فیلترهای انتخابی یافت نشد.
            </div>
          ) : (
            filteredRequests.map((req) => {
              const isExpanded = expandedId === req.id;
              return (
                <div key={req.id} className="transition-colors">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : req.id)}
                    className="w-full p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-right hover:bg-slate-50/60 transition cursor-pointer"
                  >
                    <div className="flex items-start sm:items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-bold text-slate-900">{req.applicant}</span>
                          <span className="text-xs text-slate-400">·</span>
                          <span className="text-xs text-slate-600 font-medium">{req.type}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5 font-mono tabular-nums">
                          {req.role} · کد پرونده {req.id} · {req.date}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3">
                      <span className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold ${getStatusBadge(req.status)}`}>
                        {getStatusLabel(req.status)}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 pt-3 border-t border-slate-100 bg-slate-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                        <span className="font-bold text-slate-800 ml-1.5">شرح درخواست:</span>
                        {req.description}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleReview(req)}
                        className="inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        بررسی و اقدام
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      <RequestDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        request={selectedRequest}
        onNeedMoreDocs={handleNeedMoreDocs}
      />

      <MoreDocsModal
        isOpen={isMoreDocsModalOpen}
        onClose={() => setIsMoreDocsModalOpen(false)}
        request={selectedRequest}
      />
    </div>
  );
}
