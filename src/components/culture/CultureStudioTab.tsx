import React, { useState, useRef, useMemo } from "react";
import {
  Upload,
  Download,
  CheckCircle2,
  AlertTriangle,
  Search,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { DepartmentCultureData, CultureSheetItem } from "../../types/culture";
import {
  parseCultureExcelFile,
  downloadCultureSampleExcel,
  exportCultureReportToExcel,
} from "../../services/cultureExcelService";
import { INITIAL_DEPARTMENTS } from "../../services/cultureData";
import { cn } from "../../lib/utils";
import type { CultureSubTab } from "../../pages/CulturePage";

interface CultureStudioTabProps {
  departments: DepartmentCultureData[];
  onDepartmentsChange: (newDepts: DepartmentCultureData[]) => void;
  onOpenLiveDb: () => void;
  onNavigateTab: (tabId: CultureSubTab) => void;
}

export function CultureStudioTab({
  departments,
  onDepartmentsChange,
}: CultureStudioTabProps) {
  const [selectedDeptId, setSelectedDeptId] = useState<string>("all");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState<string | null>(null);
  const [lastUploadedFileName, setLastUploadedFileName] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLayerFilter, setSelectedLayerFilter] = useState<string>("all");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeItems = useMemo<CultureSheetItem[]>(() => {
    if (selectedDeptId !== "all") {
      const dept = departments.find((d) => d.id === selectedDeptId);
      return dept ? dept.sampleItems : [];
    }
    return departments.flatMap((d) => d.sampleItems);
  }, [departments, selectedDeptId]);

  const filteredItems = useMemo(() => {
    return activeItems.filter((item) => {
      const matchQuery =
        !searchQuery.trim() ||
        item.indicator.includes(searchQuery) ||
        item.category.includes(searchQuery) ||
        item.manifestation.includes(searchQuery);

      const matchLayer =
        selectedLayerFilter === "all" || item.layer === selectedLayerFilter;

      return matchQuery && matchLayer;
    });
  }, [activeItems, searchQuery, selectedLayerFilter]);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage) || 1;
  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredItems.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredItems, currentPage]);

  const handleFileUpload = async (file: File) => {
    if (!file.name.endsWith(".xlsx") && !file.name.endsWith(".xls") && !file.name.endsWith(".csv")) {
      setUploadError("فرمت فایل نامعتبر است. لطفاً فایل اکسل (.xlsx یا .xls) انتخاب کنید.");
      return;
    }

    setIsUploading(true);
    setUploadError(null);
    setUploadSuccessMsg(null);

    try {
      const parsed = await parseCultureExcelFile(file);
      if (parsed.length === 0) {
        setUploadError("هیچ داده نظرسنجی در این فایل یافت نشد.");
      } else {
        onDepartmentsChange(parsed);
        setSelectedDeptId("all");
        setLastUploadedFileName(file.name);
        setCurrentPage(1);
        setUploadSuccessMsg(
          `فایل «${file.name}» با موفقیت تحلیل شد (${parsed.length} شیت سازمانی).`
        );
      }
    } catch (err: any) {
      console.error(err);
      setUploadError("خطا در خواندن فایل اکسل. لطفاً ساختار ستون‌ها را بررسی کنید.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleResetToStandardSample = () => {
    onDepartmentsChange(INITIAL_DEPARTMENTS);
    setSelectedDeptId("all");
    setCurrentPage(1);
    setLastUploadedFileName("داده‌های مرجع فراجا");
    setUploadSuccessMsg("داده‌های نمونه استاندارد بازنشانی شد.");
  };

  const handleExportExcel = () => {
    const ids = selectedDeptId === "all" ? departments.map((d) => d.id) : [selectedDeptId];
    exportCultureReportToExcel(departments, ids);
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-200" dir="rtl">
      {/* Compact Upload & Export Toolbar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-sm sm:text-base font-black text-slate-900">
              ورود و بررسی فایل اکسل نظرسنجی
            </h2>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
              <span>منبع فعال: {lastUploadedFileName || "داده‌های مرجع فراجا"}</span>
              <span aria-hidden="true">·</span>
              <span>{departments.length} شیت</span>
              <span aria-hidden="true">·</span>
              <span>{activeItems.length} گویه</span>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleFileUpload(e.target.files[0]);
                }
              }}
              accept=".xlsx, .xls, .csv"
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{isUploading ? "در حال پردازش..." : "بارگذاری اکسل"}</span>
            </button>

            <button
              type="button"
              onClick={downloadCultureSampleExcel}
              className="bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold px-3.5 py-2 rounded-xl border border-slate-200 transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>قالب نمونه</span>
            </button>

            <button
              type="button"
              onClick={handleExportExcel}
              className="bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold px-3.5 py-2 rounded-xl border border-slate-200 transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-emerald-600" />
              <span>خروجی گزارش</span>
            </button>

            <button
              type="button"
              onClick={handleResetToStandardSample}
              className="bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold p-2 rounded-xl border border-slate-200 transition cursor-pointer"
              title="بازنشانی به داده‌های نمونه"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {uploadError && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold rounded-xl flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{uploadError}</span>
          </div>
        )}

        {uploadSuccessMsg && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-xl flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{uploadSuccessMsg}</span>
            </div>
            <button
              type="button"
              onClick={() => setUploadSuccessMsg(null)}
              className="text-xs text-emerald-700 hover:underline cursor-pointer"
            >
              بستن
            </button>
          </div>
        )}
      </div>

      {/* Filter Bar & Clean Table */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap flex-1">
            <div className="relative flex-1 min-w-[190px] max-w-xs">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="جستجو در شاخص‌ها..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs pr-9 pl-3 py-2 rounded-xl focus:border-emerald-500 focus:bg-white outline-none transition"
              />
            </div>

            <select
              value={selectedDeptId}
              onChange={(e) => {
                setSelectedDeptId(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold px-3 py-2 rounded-xl focus:border-emerald-500 outline-none cursor-pointer"
            >
              <option value="all">همه یگان‌ها ({departments.length})</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs">
              {[
                { id: "all", label: "همه" },
                { id: "artifacts", label: "مصنوعات" },
                { id: "values", label: "ارزش‌ها" },
                { id: "assumptions", label: "مفروضات" },
              ].map((layer) => (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => {
                    setSelectedLayerFilter(layer.id);
                    setCurrentPage(1);
                  }}
                  className={cn(
                    "px-2.5 py-1 rounded-lg transition cursor-pointer whitespace-nowrap",
                    selectedLayerFilter === layer.id
                      ? "bg-white text-slate-900 shadow-2xs font-black"
                      : "text-slate-600 hover:text-slate-900 font-medium"
                  )}
                >
                  {layer.label}
                </button>
              ))}
            </div>
          </div>

          <span className="text-xs text-slate-400 tabular-nums shrink-0">
            {filteredItems.length} مورد
          </span>
        </div>

        <div className="border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                <tr>
                  <th className="py-3 px-3 w-12 text-center">#</th>
                  <th className="py-3 px-3">شاخص فرهنگی</th>
                  <th className="py-3 px-3">لایه</th>
                  <th className="py-3 px-3">مصداق رفتاری</th>
                  <th className="py-3 px-3 w-24 text-center">امتیاز</th>
                  <th className="py-3 px-3 w-24 text-center">وضعیت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {paginatedItems.map((item, idx) => {
                  const globalIdx = (currentPage - 1) * itemsPerPage + idx + 1;
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-2.5 px-3 text-center font-mono text-slate-400 tabular-nums">
                        {globalIdx}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-slate-900">
                        {item.indicator}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap">
                        {item.scheinLevel}
                      </td>
                      <td className="py-2.5 px-3 text-slate-500 max-w-md truncate">
                        {item.manifestation}
                      </td>
                      <td className="py-2.5 px-3 text-center font-mono font-bold text-slate-900 tabular-nums">
                        {item.weight}٪
                      </td>
                      <td className="py-2.5 px-3 text-center font-bold whitespace-nowrap">
                        <span
                          className={cn(
                            item.weight >= 80
                              ? "text-emerald-700"
                              : item.weight >= 60
                              ? "text-amber-700"
                              : "text-rose-700"
                          )}
                        >
                          {item.weight >= 80 ? "مطلوب" : item.weight >= 60 ? "متوسط" : "نیازمند توجه"}
                        </span>
                      </td>
                    </tr>
                  );
                })}

                {paginatedItems.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-400">
                      موردی یافت نشد.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="px-4 py-2.5 bg-slate-50/70 border-t border-slate-200 flex items-center justify-between text-xs">
            <span className="text-slate-500 tabular-nums">
              صفحه {currentPage} از {totalPages}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((c) => Math.max(c - 1, 1))}
                className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 transition cursor-pointer"
                aria-label="صفحه قبل"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((c) => Math.min(c + 1, totalPages))}
                className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 transition cursor-pointer"
                aria-label="صفحه بعد"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
