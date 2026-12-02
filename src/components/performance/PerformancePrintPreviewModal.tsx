import React, { useEffect, useState, useCallback } from 'react';
import {
  Printer,
  X,
  FileCheck2,
  SlidersHorizontal,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  CheckSquare,
  Square,
  Maximize2,
  AlignRight,
} from 'lucide-react';

export interface PerformancePrintPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  sourceRef: React.RefObject<HTMLElement | null>;
  title: string;
  subtitle?: string;
  unitName?: string;
  officerName?: string;
}

type PrintOrientation = 'portrait' | 'landscape';
type CardPaddingMode = 'compact' | 'standard' | 'spacious';
type FontScaleMode = 90 | 100 | 110;
type MarginMode = 'normal' | 'narrow';

const CARD_PADDING_VALUES: Record<CardPaddingMode, string> = {
  compact: '10pt 12pt',
  standard: '14pt 16pt',
  spacious: '18pt 20pt',
};

const MARGIN_VALUES: Record<MarginMode, number> = {
  normal: 12,
  narrow: 8,
};

function sanitizeDirectionalTextNodes(root: HTMLElement) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodesToProcess: Text[] = [];
  let node = walker.nextNode();
  while (node) {
    if (node.nodeType === Node.TEXT_NODE && node.nodeValue) {
      if (/>>|<<|»|«/.test(node.nodeValue)) {
        nodesToProcess.push(node as Text);
      }
    }
    node = walker.nextNode();
  }

  for (const textNode of nodesToProcess) {
    const parent = textNode.parentElement;
    if (!parent || parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE') continue;
    const raw = textNode.nodeValue || '';
    const parts = raw.split(/(>>|<<)/g);
    if (parts.length <= 1) continue;

    const frag = document.createDocumentFragment();
    for (const part of parts) {
      if (part === '>>' || part === '<<') {
        const span = document.createElement('span');
        span.setAttribute('dir', 'rtl');
        span.style.unicodeBidi = 'isolate';
        span.style.display = 'inline-block';
        span.style.marginInline = '2px';
        span.textContent = part;
        frag.appendChild(span);
      } else if (part) {
        frag.appendChild(document.createTextNode(part));
      }
    }
    parent.replaceChild(frag, textNode);
  }
}

function buildPrintableCloneHtml(sourceEl: HTMLElement): string {
  const clone = sourceEl.cloneNode(true) as HTMLElement;

  // Preserve exact dimensions of Recharts / custom SVGs before serialization
  const sourceSvgs = Array.from(sourceEl.querySelectorAll('svg'));
  const clonedSvgs = Array.from(clone.querySelectorAll('svg'));
  clonedSvgs.forEach((svgEl, idx) => {
    const origSvg = sourceSvgs[idx];
    if (origSvg) {
      const rect = origSvg.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        svgEl.setAttribute('width', `${Math.round(rect.width)}`);
        svgEl.setAttribute('height', `${Math.round(rect.height)}`);
        svgEl.style.maxWidth = '100%';
        svgEl.style.height = 'auto';
      }
    }
  });

  // Convert any <canvas> elements to crisp inline images
  const sourceCanvases = Array.from(sourceEl.querySelectorAll('canvas'));
  const clonedCanvases = Array.from(clone.querySelectorAll('canvas'));
  clonedCanvases.forEach((canvasEl, idx) => {
    const origCanvas = sourceCanvases[idx];
    if (origCanvas) {
      try {
        const img = document.createElement('img');
        img.src = origCanvas.toDataURL('image/png');
        img.style.maxWidth = '100%';
        img.style.height = 'auto';
        canvasEl.parentNode?.replaceChild(img, canvasEl);
      } catch {
        // Ignore tainted canvas
      }
    }
  });

  // Remove interactive overlays, print-hidden toolbars, modals, and inputs that shouldn't appear on paper
  clone
    .querySelectorAll(
      '.print\\:hidden, .print-hidden, .no-print, [data-print-exclude="true"], .fixed.inset-0'
    )
    .forEach((el) => el.remove());

  // Strip sticky positioning, opacity: 0, transforms, and horizontal scroll clipping
  clone.querySelectorAll<HTMLElement>('*').forEach((el) => {
    if (el.classList.contains('sticky') || el.className?.toString().includes('sticky')) {
      el.style.position = 'static';
      el.style.top = 'auto';
    }
    if (el.style.opacity === '0') {
      el.style.opacity = '1';
    }
    if (el.style.transform && !el.closest('svg')) {
      el.style.transform = 'none';
    }
    if (el.getAttribute('dir') === 'ltr' || el.classList.contains('font-mono')) {
      el.style.unicodeBidi = 'isolate';
    }
  });

  // Ensure root clone enforces RTL right-alignment and handles >> / << safely
  clone.setAttribute('dir', 'rtl');
  clone.style.direction = 'rtl';
  clone.style.textAlign = 'right';
  sanitizeDirectionalTextNodes(clone);

  return clone.innerHTML;
}

export function PerformancePrintPreviewModal({
  isOpen,
  onClose,
  sourceRef,
  title,
  subtitle = 'گزارش رسمی ارزیابی عملکرد و بهره‌وری — سامانه جامع معیار فراجا',
  unitName = 'کلانتری ۱۰۳ گاندی • فرماندهی انتظامی تهران بزرگ',
  officerName = 'ستوان‌دوم محمدرضا یزدان‌پناه',
}: PerformancePrintPreviewModalProps) {
  const [orientation, setOrientation] = useState<PrintOrientation>('portrait');
  const [cardPadding, setCardPadding] = useState<CardPaddingMode>('standard');
  const [fontScale, setFontScale] = useState<FontScaleMode>(100);
  const [marginMode, setMarginMode] = useState<MarginMode>('normal');
  const [avoidCardBreak, setAvoidCardBreak] = useState<boolean>(true);
  const [includeOfficialHeader, setIncludeOfficialHeader] = useState<boolean>(true);
  const [includeSignatureFooter, setIncludeSignatureFooter] = useState<boolean>(true);
  const [previewZoom, setPreviewZoom] = useState<number>(85);
  const [snapshotHtml, setSnapshotHtml] = useState<string>('');
  const [isPrinting, setIsPrinting] = useState<boolean>(false);

  const captureSnapshot = useCallback(() => {
    if (!sourceRef.current) return;
    setSnapshotHtml(buildPrintableCloneHtml(sourceRef.current));
  }, [sourceRef]);

  useEffect(() => {
    if (isOpen) {
      captureSnapshot();
    }
  }, [isOpen, captureSnapshot]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handlePrintNow = async () => {
    if (!snapshotHtml || isPrinting) return;
    setIsPrinting(true);

    const existingStyle = document.getElementById('perf-dynamic-print-style');
    if (existingStyle) existingStyle.remove();
    const existingPortal = document.getElementById('performance-printable-document');
    if (existingPortal) existingPortal.remove();

    const marginMm = MARGIN_VALUES[marginMode];
    const dynamicStyle = document.createElement('style');
    dynamicStyle.id = 'perf-dynamic-print-style';
    dynamicStyle.textContent = `
      @media print {
        @page {
          size: A4 ${orientation};
          margin: ${marginMm}mm ${marginMm}mm ${marginMm + 2}mm ${marginMm}mm;
        }
        :root {
          --perf-card-padding: ${CARD_PADDING_VALUES[cardPadding]};
        }
        #performance-printable-document {
          font-size: ${fontScale}% !important;
        }
      }
    `;
    document.head.appendChild(dynamicStyle);

    const portal = document.createElement('div');
    portal.id = 'performance-printable-document';
    portal.setAttribute('dir', 'rtl');
    portal.className = `perf-print-sheet ${avoidCardBreak ? 'perf-avoid-breaks' : ''}`;
    portal.style.setProperty('--perf-card-padding', CARD_PADDING_VALUES[cardPadding]);

    const todayFa = new Date().toLocaleDateString('fa-IR');

    portal.innerHTML = `
      ${
        includeOfficialHeader
          ? `
        <div style="border: 1.5px solid #1e293b; border-radius: 10px; padding: 12pt 14pt; margin-bottom: 12pt; background: #f8fafc; page-break-inside: avoid; break-inside: avoid;">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; border-bottom: 1px solid #cbd5e1; padding-bottom: 8pt; margin-bottom: 8pt;">
            <div>
              <div style="font-size: 10pt; font-weight: 900; color: #0f2438;">فرماندهی انتظامی جمهوری اسلامی ایران (فراجا) • سامانه جامع ارزیابی معیار</div>
              <div style="font-size: 13pt; font-weight: 900; color: #0f172a; margin-top: 3pt;">${title}</div>
              <div style="font-size: 8.5pt; color: #475569; margin-top: 2pt;">${subtitle}</div>
            </div>
            <div style="text-align: left; font-size: 8.5pt; color: #334155; white-space: nowrap;">
              <div><strong>تاریخ چاپ:</strong> <span dir="ltr" style="unicode-bidi: isolate;">${todayFa}</span></div>
              <div><strong>رده خدمتی:</strong> ${unitName}</div>
              <div><strong>پرسنل ذی‌ربط:</strong> ${officerName}</div>
            </div>
          </div>
        </div>
      `
          : ''
      }
      <div style="font-size: ${fontScale}%;">
        ${snapshotHtml}
      </div>
      ${
        includeSignatureFooter
          ? `
        <div style="margin-top: 16pt; border-top: 1.5px dashed #94a3b8; padding-top: 12pt; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12pt; page-break-inside: avoid; break-inside: avoid; font-size: 9pt; color: #1e293b;">
          <div style="border: 1px solid #cbd5e1; border-radius: 8px; padding: 10pt; min-height: 54pt;">
            <div style="font-weight: 800;">۱. تایید و امضای پرسنل / متصدی</div>
            <div style="font-size: 8pt; color: #64748b; margin-top: 4pt;">تاریخ و امضاء:</div>
          </div>
          <div style="border: 1px solid #cbd5e1; border-radius: 8px; padding: 10pt; min-height: 54pt;">
            <div style="font-weight: 800;">۲. ارزیاب و افسر بازرسی یگان</div>
            <div style="font-size: 8pt; color: #64748b; margin-top: 4pt;">تاریخ، مهر و امضاء:</div>
          </div>
          <div style="border: 1px solid #cbd5e1; border-radius: 8px; padding: 10pt; min-height: 54pt;">
            <div style="font-weight: 800;">۳. فرمانده / رئیس یگان</div>
            <div style="font-size: 8pt; color: #64748b; margin-top: 4pt;">تایید نهایی و ابلاغ:</div>
          </div>
        </div>
      `
          : ''
      }
    `;

    document.body.appendChild(portal);
    document.body.classList.add('perf-print-active');

    let cleanedUp = false;
    const cleanup = () => {
      if (cleanedUp) return;
      cleanedUp = true;
      document.body.classList.remove('perf-print-active');
      portal.remove();
      dynamicStyle.remove();
      setIsPrinting(false);
    };

    window.addEventListener('afterprint', cleanup, { once: true });

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      );
      window.print();
    } finally {
      setTimeout(cleanup, 1200);
    }
  };

  if (!isOpen) return null;

  const paperWidthMm = orientation === 'portrait' ? 210 : 297;
  const paperMinHeightMm = orientation === 'portrait' ? 297 : 210;
  const todayFa = new Date().toLocaleDateString('fa-IR');

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex flex-col print:hidden"
      dir="rtl"
    >
      {/* Top Toolbar */}
      <div className="bg-slate-900 text-white border-b border-slate-700 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-sm shrink-0">
            <FileCheck2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-black text-white leading-tight">
              پیش‌نمایش و تنظیمات چاپ — {title}
            </h2>
            <p className="text-[11px] text-slate-300 font-medium">
              بررسی شکست صفحه، فاصله کارت‌ها، تراز راست‌به‌چپ و مقیاس فونت پیش از خروجی نهایی
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={captureSnapshot}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
            title="به‌روزرسانی محتوای پیش‌نمایش"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>بازخوانی</span>
          </button>

          <button
            type="button"
            onClick={handlePrintNow}
            disabled={isPrinting}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-xs font-black flex items-center gap-1.5 shadow-sm transition cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            <span>{isPrinting ? 'در حال آماده‌سازی...' : 'چاپ / ذخیره PDF'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white transition cursor-pointer"
            title="بستن پیش‌نمایش"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Split Workspace: Controls Sidebar + Interactive Paper Viewport */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
        {/* Settings Panel */}
        <aside className="w-full lg:w-80 bg-white border-b lg:border-b-0 lg:border-l border-slate-200 p-4 sm:p-5 overflow-y-auto shrink-0 space-y-5 text-right">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
            <h3 className="text-xs font-black text-slate-900">تنظیمات صفحه و چیدمان چاپ</h3>
          </div>

          {/* Orientation */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-600 block">جهت برگه (A4)</label>
            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setOrientation('portrait')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  orientation === 'portrait'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                عمودی (Portrait)
              </button>
              <button
                type="button"
                onClick={() => setOrientation('landscape')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  orientation === 'landscape'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                افقی (Landscape)
              </button>
            </div>
          </div>

          {/* Card Padding */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-600 block">
              فاصله داخلی کارت‌ها (Padding)
            </label>
            <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl">
              {[
                { id: 'compact', label: 'فشرده (۱۰pt)' },
                { id: 'standard', label: 'استاندارد (۱۴pt)' },
                { id: 'spacious', label: 'باز (۱۸pt)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCardPadding(opt.id as CardPaddingMode)}
                  className={`py-1.5 px-2 rounded-lg text-[11px] font-bold transition cursor-pointer whitespace-nowrap ${
                    cardPadding === opt.id
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Font Scale */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-600 block">مقیاس اندازه فونت</label>
            <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl">
              {([90, 100, 110] as FontScaleMode[]).map((scale) => (
                <button
                  key={scale}
                  type="button"
                  onClick={() => setFontScale(scale)}
                  className={`py-1.5 px-2 rounded-lg text-xs font-bold tabular-nums transition cursor-pointer whitespace-nowrap ${
                    fontScale === scale
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {scale === 90 ? '۹۰٪' : scale === 100 ? '۱۰۰٪' : '۱۱۰٪'}
                </button>
              ))}
            </div>
          </div>

          {/* Page Margin */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-600 block">حاشیه صفحه</label>
            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setMarginMode('normal')}
                className={`py-1.5 px-2 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  marginMode === 'normal'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                استاندارد (۱۲mm)
              </button>
              <button
                type="button"
                onClick={() => setMarginMode('narrow')}
                className={`py-1.5 px-2 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  marginMode === 'narrow'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                باریک (۸mm)
              </button>
            </div>
          </div>

          {/* Checkboxes */}
          <div className="space-y-2.5 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setAvoidCardBreak((v) => !v)}
              className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800 transition cursor-pointer"
            >
              <span>جلوگیری از شکست کارت و جدول بین صفحات</span>
              {avoidCardBreak ? (
                <CheckSquare className="w-4 h-4 text-indigo-600 shrink-0" />
              ) : (
                <Square className="w-4 h-4 text-slate-400 shrink-0" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIncludeOfficialHeader((v) => !v)}
              className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800 transition cursor-pointer"
            >
              <span>نمایش سربرگ رسمی گزارش فراجا</span>
              {includeOfficialHeader ? (
                <CheckSquare className="w-4 h-4 text-indigo-600 shrink-0" />
              ) : (
                <Square className="w-4 h-4 text-slate-400 shrink-0" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIncludeSignatureFooter((v) => !v)}
              className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800 transition cursor-pointer"
            >
              <span>نمایش کادر امضاء و تایید فرماندهی</span>
              {includeSignatureFooter ? (
                <CheckSquare className="w-4 h-4 text-indigo-600 shrink-0" />
              ) : (
                <Square className="w-4 h-4 text-slate-400 shrink-0" />
              )}
            </button>
          </div>

          {/* Zoom Controls */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-600">
              <span>بزرگ‌نمایی پیش‌نمایش</span>
              <span className="font-mono text-slate-900" dir="ltr">
                {previewZoom}%
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPreviewZoom((z) => Math.max(55, z - 15))}
                className="flex-1 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer"
                title="کوچک‌نمایی"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setPreviewZoom(85)}
                className="flex-1 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>تنظیم خودکار</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewZoom((z) => Math.min(115, z + 15))}
                className="flex-1 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer"
                title="بزرگ‌نمایی"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* RTL Guarantee Note */}
          <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-100 text-[11px] text-indigo-900 leading-relaxed flex items-start gap-2">
            <AlignRight className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
            <span>
              ایزوله‌سازی جهت متن (RTL/LTR) و استانداردسازی فاصله داخلی کارت‌ها برای جلوگیری از هم‌پوشانی حروف در چاپ فعال است.
            </span>
          </div>
        </aside>

        {/* Live A4 Paper Preview Area */}
        <div className="flex-1 bg-slate-200/90 overflow-auto p-4 sm:p-8" dir="rtl">
          <div
            style={{
              width: `${paperWidthMm}mm`,
              minHeight: `${paperMinHeightMm}mm`,
              padding: `${MARGIN_VALUES[marginMode]}mm`,
              zoom: previewZoom / 100,
            }}
            className="mx-auto bg-white shadow-2xl border border-slate-300 rounded-sm transition-all duration-200"
          >
            <div
              dir="rtl"
              className={`perf-print-sheet ${avoidCardBreak ? 'perf-avoid-breaks' : ''}`}
              style={
                {
                  '--perf-card-padding': CARD_PADDING_VALUES[cardPadding],
                  fontSize: `${fontScale}%`,
                } as React.CSSProperties
              }
            >
              {includeOfficialHeader && (
                <div className="border-[1.5px] border-slate-800 rounded-xl p-4 mb-4 bg-slate-50 print-avoid-break">
                  <div className="flex flex-wrap justify-between items-start gap-3 border-b border-slate-300 pb-2.5 mb-2">
                    <div>
                      <div className="text-[11px] font-black text-slate-800">
                        فرماندهی انتظامی جمهوری اسلامی ایران (فراجا) • سامانه جامع ارزیابی معیار
                      </div>
                      <h1 className="text-base font-black text-slate-950 mt-1">{title}</h1>
                      <p className="text-[11px] text-slate-600 mt-0.5">{subtitle}</p>
                    </div>
                    <div className="text-[11px] text-slate-700 space-y-0.5 text-left whitespace-nowrap">
                      <div>
                        <strong>تاریخ چاپ:</strong>{' '}
                        <span dir="ltr" className="font-mono">
                          {todayFa}
                        </span>
                      </div>
                      <div>
                        <strong>رده خدمتی:</strong> {unitName}
                      </div>
                      <div>
                        <strong>پرسنل ذی‌ربط:</strong> {officerName}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div dangerouslySetInnerHTML={{ __html: snapshotHtml }} />

              {includeSignatureFooter && (
                <div className="mt-6 border-t-2 border-dashed border-slate-300 pt-4 grid grid-cols-3 gap-3 print-avoid-break text-[11px] text-slate-800">
                  <div className="border border-slate-300 rounded-lg p-3 min-h-[68px]">
                    <div className="font-black">۱. تایید و امضای پرسنل / متصدی</div>
                    <div className="text-[10px] text-slate-500 mt-1">تاریخ و امضاء:</div>
                  </div>
                  <div className="border border-slate-300 rounded-lg p-3 min-h-[68px]">
                    <div className="font-black">۲. ارزیاب و افسر بازرسی یگان</div>
                    <div className="text-[10px] text-slate-500 mt-1">تاریخ، مهر و امضاء:</div>
                  </div>
                  <div className="border border-slate-300 rounded-lg p-3 min-h-[68px]">
                    <div className="font-black">۳. فرمانده / رئیس یگان</div>
                    <div className="text-[10px] text-slate-500 mt-1">تایید نهایی و ابلاغ:</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface PrintPreviewButtonProps {
  onClick: () => void;
  variant?: 'default' | 'dark' | 'subtle';
  className?: string;
  label?: string;
}

export function PrintPreviewButton({
  onClick,
  variant = 'default',
  className = '',
  label = 'نسخه قابل چاپ (Print Preview)',
}: PrintPreviewButtonProps) {
  const baseClass =
    variant === 'dark'
      ? 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
      : variant === 'subtle'
      ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200'
      : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-xs font-black px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap print:hidden ${baseClass} ${className}`}
      title="مشاهده پیش‌نمایش و تنظیمات پیش از چاپ"
    >
      <Printer className="w-3.5 h-3.5 shrink-0" />
      <span>{label}</span>
    </button>
  );
}
