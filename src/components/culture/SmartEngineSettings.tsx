import React from "react";
import { FileText, AlertCircle, Check } from "lucide-react";
import { ScheinLayer, ProcessingAlgorithm } from "../../types/culture";
import { cn } from "../../lib/utils";

interface SmartEngineSettingsProps {
  activeLayers: Record<ScheinLayer, boolean>;
  onToggleLayer: (layer: ScheinLayer) => void;
  algorithm: ProcessingAlgorithm;
  onChangeAlgorithm: (algo: ProcessingAlgorithm) => void;
  selectedCount: number;
  onGenerateReport: () => void;
}

const ALGORITHM_OPTIONS: {
  id: ProcessingAlgorithm;
  title: string;
  desc: string;
}[] = [
  {
    id: "protective",
    title: "تحلیل صیانتی (تمرکز بر نقاط قوت)",
    desc: "برجسته‌سازی دستاوردها و انضباط معنوی یگان",
  },
  {
    id: "strategic",
    title: "تحلیل متعادل (پیشنهادی)",
    desc: "بررسی هم‌زمان فرصت‌ها و نقاط نیازمند بهبود",
  },
  {
    id: "diagnostic",
    title: "تحلیل آسیب‌شناسانه (سخت‌گیرانه)",
    desc: "تمرکز دقیق بر شکاف‌ها و گلوگاه‌های رفتاری",
  },
];

export function SmartEngineSettings({
  activeLayers,
  onToggleLayer,
  algorithm,
  onChangeAlgorithm,
  selectedCount,
  onGenerateReport,
}: SmartEngineSettingsProps) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200/90 flex flex-col justify-between space-y-5">
      <div className="space-y-5">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="font-black text-slate-900 text-sm">تنظیمات استخراج فرهنگ</h3>
        </div>

        {/* Schein Layers Selection */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-700">
            لایه‌های فرهنگی مورد بررسی:
          </label>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "artifacts", label: "مصنوعات" },
                { id: "values", label: "ارزش‌ها" },
                { id: "assumptions", label: "مفروضات" },
              ] as const
            ).map((layer) => {
              const active = activeLayers[layer.id];
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => onToggleLayer(layer.id)}
                  className={cn(
                    "px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer border",
                    active
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                  )}
                >
                  {active && <Check className="w-3.5 h-3.5" />}
                  <span>{layer.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Analysis Mode Selection */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-700">
            رویکرد تحلیل گزارش:
          </label>

          <div className="space-y-2">
            {ALGORITHM_OPTIONS.map((opt) => {
              const isSelected = algorithm === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeAlgorithm(opt.id)}
                  className={cn(
                    "w-full text-right p-3.5 rounded-xl border transition cursor-pointer flex items-start justify-between gap-3",
                    isSelected
                      ? "border-emerald-500 bg-emerald-50/40"
                      : "border-slate-200/80 hover:border-slate-300 bg-white"
                  )}
                >
                  <div>
                    <span className="font-bold text-xs text-slate-900 block">{opt.title}</span>
                    <span className="text-[11px] text-slate-500 mt-0.5 block">{opt.desc}</span>
                  </div>
                  <span
                    className={cn(
                      "w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5",
                      isSelected ? "border-emerald-600 bg-emerald-600" : "border-slate-300"
                    )}
                  >
                    {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Primary Action */}
      <div className="pt-4 border-t border-slate-100 space-y-2">
        <button
          type="button"
          onClick={onGenerateReport}
          disabled={selectedCount === 0}
          className={cn(
            "w-full py-3 px-4 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer",
            selectedCount > 0
              ? "bg-emerald-600 hover:bg-emerald-700 text-white"
              : "bg-slate-100 text-slate-400 cursor-not-allowed"
          )}
        >
          <FileText className="w-4 h-4" />
          <span>استخراج فرهنگ و گزارش ({selectedCount} یگان)</span>
        </button>

        {selectedCount === 0 && (
          <p className="text-[11px] text-rose-600 font-medium text-center flex items-center justify-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>حداقل یک یگان را انتخاب کنید.</span>
          </p>
        )}
      </div>
    </div>
  );
}
