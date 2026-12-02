import React, { useState } from "react";
import { ChevronDown, ChevronUp, CheckSquare, Square } from "lucide-react";
import { DepartmentCultureData } from "../../types/culture";
import { cn } from "../../lib/utils";

interface ReceivedQuestionnairesProps {
  departments: DepartmentCultureData[];
  selectedIds: string[];
  onToggleSelect: (id: string) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
}

export function ReceivedQuestionnaires({
  departments,
  selectedIds,
  onToggleSelect,
  onSelectAll,
  onDeselectAll,
}: ReceivedQuestionnairesProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const isAllSelected = departments.length > 0 && selectedIds.length === departments.length;

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200/90 flex flex-col">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 mb-4">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={isAllSelected ? onDeselectAll : onSelectAll}
            className="text-slate-600 hover:text-slate-900 transition cursor-pointer"
            title={isAllSelected ? "لغو انتخاب همه" : "انتخاب همه"}
          >
            {isAllSelected ? (
              <CheckSquare className="w-4 h-4 text-emerald-600" />
            ) : (
              <Square className="w-4 h-4 text-slate-400" />
            )}
          </button>
          <h3 className="font-black text-slate-900 text-sm">
            فرم‌های بارگذاری‌شده یگان‌ها ({selectedIds.length} از {departments.length})
          </h3>
        </div>

        <button
          type="button"
          onClick={isAllSelected ? onDeselectAll : onSelectAll}
          className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
        >
          {isAllSelected ? "لغو همه" : "انتخاب همه"}
        </button>
      </div>

      <div className="space-y-2.5 overflow-y-auto max-h-[500px] pl-1">
        {departments.map((dept) => {
          const isSelected = selectedIds.includes(dept.id);
          const isExpanded = expandedId === dept.id;

          return (
            <div
              key={dept.id}
              className={cn(
                "rounded-xl border transition overflow-hidden",
                isSelected
                  ? "border-emerald-500/80 bg-emerald-50/20"
                  : "border-slate-200/90 bg-white hover:border-slate-300"
              )}
            >
              <div className="p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onToggleSelect(dept.id)}
                    className="w-4 h-4 accent-emerald-600 rounded cursor-pointer shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs sm:text-sm font-black text-slate-900 truncate">
                      {dept.name}
                    </h4>
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5 flex-wrap tabular-nums">
                      <span>انطباق {dept.complianceScore}٪</span>
                      <span aria-hidden="true">·</span>
                      <span>سلامت {dept.healthScore}٪</span>
                      <span aria-hidden="true">·</span>
                      <span>{dept.respondentCount} نفر</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleExpand(dept.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition shrink-0 cursor-pointer"
                  title="جزئیات بیشتر"
                >
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {isExpanded && (
                <div className="px-4 pb-3.5 pt-2.5 bg-slate-50/70 border-t border-slate-100 text-xs text-slate-600 space-y-2">
                  <p className="text-[11px] leading-relaxed">{dept.description}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {dept.sampleItems.slice(0, 4).map((item) => (
                      <div
                        key={item.id}
                        className="bg-white px-2.5 py-1.5 rounded-lg border border-slate-200/70 text-[11px] flex items-center justify-between gap-2"
                      >
                        <span className="font-bold text-slate-800 truncate">{item.indicator}</span>
                        <span className="text-slate-500 shrink-0 tabular-nums">{item.weight}٪</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
