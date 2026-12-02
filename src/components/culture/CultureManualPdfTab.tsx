import React, { useMemo, useRef, useState } from "react";
import {
  FileText,
  Download,
  Printer,
  Search,
  ZoomIn,
  ZoomOut,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  BookOpen,
} from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import {
  CULTURE_MANUAL_META,
  CULTURE_MANUAL_PAGES,
  CultureManualPage,
  ManualBlock,
} from "../../data/cultureManualData";
import type { CultureSubTab } from "../../pages/CulturePage";
import { cn } from "../../lib/utils";

interface CultureManualPdfTabProps {
  onNavigateTab?: (tabId: CultureSubTab) => void;
}

const PDF_SHEET_STYLES = `
  .cm-a4-page,
  .cm-a4-page * {
    box-sizing: border-box;
    letter-spacing: 0 !important;
    word-spacing: 0 !important;
    font-feature-settings: normal !important;
    font-variant-ligatures: normal !important;
  }
  .cm-a4-page {
    width: 794px;
    min-height: 1122px;
    background-color: #ffffff;
    color: #0f172a;
    font-family: "Vazirmatn", Tahoma, Arial, sans-serif;
    direction: rtl;
    text-align: right;
    padding: 26px 34px 22px 34px;
    display: flex;
    flex-direction: column;
    border: 1px solid #cbd5e1;
    box-shadow: 0 6px 20px rgba(15, 23, 42, 0.08);
    position: relative;
  }
  .cm-page-main {
    flex: 1 0 auto;
    display: flex;
    flex-direction: column;
  }
  .cm-page-header {
    border-bottom: 2px solid #0f172a;
    padding-bottom: 10px;
    margin-bottom: 13px;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 14px;
  }
  .cm-header-meta {
    font-size: 10px;
    font-weight: 700;
    color: #047857;
    margin-bottom: 3px;
  }
  .cm-page-title {
    font-size: 15.5px;
    font-weight: 900;
    color: #0f172a;
    line-height: 1.45;
    margin: 0 0 3px 0;
  }
  .cm-page-subtitle {
    font-size: 10.5px;
    color: #475569;
    line-height: 1.55;
    margin: 0;
  }
  .cm-doc-stamp {
    background-color: #0f172a;
    color: #ffffff;
    padding: 7px 11px;
    border-radius: 8px;
    text-align: center;
    min-width: 122px;
    flex-shrink: 0;
  }
  .cm-doc-stamp-code {
    font-size: 9.5px;
    font-weight: 700;
    color: #6ee7b7;
    display: block;
    margin-bottom: 2px;
    text-align: center;
  }
  .cm-doc-stamp-page {
    font-size: 11px;
    font-weight: 900;
    color: #ffffff;
    display: block;
    text-align: center;
  }
  .cm-page-body {
    display: flex;
    flex-direction: column;
    gap: 11px;
  }
  .cm-section-title {
    font-size: 12px;
    font-weight: 900;
    color: #0f172a;
    margin: 0 0 5px 0;
  }
  .cm-paragraph {
    font-size: 10.8px;
    line-height: 1.75;
    color: #1e293b;
    text-align: right;
    margin: 0;
  }
  .cm-callout {
    border-radius: 9px;
    padding: 9px 12px;
    border: 1px solid #cbd5e1;
    background-color: #f8fafc;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .cm-callout-info {
    background-color: #ecfdf5;
    border-color: #a7f3d0;
  }
  .cm-callout-rule {
    background-color: #fffbeb;
    border-color: #fde68a;
  }
  .cm-callout-title {
    font-size: 11px;
    font-weight: 900;
    color: #0f172a;
    margin: 0 0 3px 0;
  }
  .cm-callout-text {
    font-size: 10.3px;
    line-height: 1.72;
    color: #334155;
    margin: 0;
  }
  .cm-steps-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .cm-step-row {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    background-color: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 7px;
    padding: 7px 10px;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .cm-step-num {
    width: 20px;
    height: 20px;
    border-radius: 5px;
    background-color: #0f172a;
    color: #ffffff;
    font-size: 10px;
    font-weight: 900;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 2px;
    text-align: center;
  }
  .cm-step-text {
    font-size: 10.3px;
    line-height: 1.7;
    color: #1e293b;
    margin: 0;
  }
  .cm-table {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
    font-size: 9.8px;
    border: 1px solid #cbd5e1;
    word-wrap: break-word;
    overflow-wrap: break-word;
  }
  .cm-table th {
    background-color: #0f172a;
    color: #ffffff;
    font-weight: 800;
    text-align: right;
    padding: 6px 8px;
    border: 1px solid #334155;
    line-height: 1.5;
  }
  .cm-table td {
    padding: 5.5px 8px;
    border: 1px solid #cbd5e1;
    color: #1e293b;
    line-height: 1.6;
    vertical-align: top;
    text-align: right;
  }
  .cm-table tr {
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .cm-table tr:nth-child(even) td {
    background-color: #f8fafc;
  }
  .cm-two-col {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .cm-col-box {
    border: 1px solid #cbd5e1;
    border-radius: 9px;
    padding: 9px 11px;
    background-color: #f8fafc;
  }
  .cm-col-title {
    font-size: 11px;
    font-weight: 900;
    color: #0f172a;
    margin: 0 0 6px 0;
    padding-bottom: 4px;
    border-bottom: 1px solid #cbd5e1;
  }
  .cm-col-list {
    margin: 0;
    padding-right: 15px;
    font-size: 10.2px;
    line-height: 1.68;
    color: #334155;
  }
  .cm-col-list li {
    margin-bottom: 3.5px;
  }
  .cm-page-footer {
    border-top: 1px solid #cbd5e1;
    padding-top: 8px;
    margin-top: 16px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 9.5px;
    color: #64748b;
    font-weight: 600;
  }
`;

function renderManualBlock(block: ManualBlock, idx: number) {
  if (block.type === "paragraph") {
    return (
      <div key={idx}>
        {block.title && <h3 className="cm-section-title">{block.title}</h3>}
        {block.text && <p className="cm-paragraph">{block.text}</p>}
      </div>
    );
  }

  if (block.type === "callout") {
    const variantClass =
      block.calloutVariant === "info"
        ? "cm-callout cm-callout-info"
        : block.calloutVariant === "rule"
        ? "cm-callout cm-callout-rule"
        : "cm-callout";
    return (
      <div key={idx} className={variantClass}>
        {block.title && <div className="cm-callout-title">{block.title}</div>}
        {block.text && <p className="cm-callout-text">{block.text}</p>}
      </div>
    );
  }

  if (block.type === "steps") {
    return (
      <div key={idx}>
        {block.title && <h3 className="cm-section-title">{block.title}</h3>}
        <div className="cm-steps-list">
          {(block.items || []).map((item, sIdx) => (
            <div key={sIdx} className="cm-step-row">
              <div className="cm-step-num">{sIdx + 1}</div>
              <p className="cm-step-text">{item}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (block.type === "table" && block.table) {
    return (
      <div key={idx}>
        {block.title && <h3 className="cm-section-title">{block.title}</h3>}
        <table className="cm-table">
          <thead>
            <tr>
              {block.table.headers.map((h, hIdx) => (
                <th key={hIdx}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.table.rows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    style={cIdx === 0 ? { fontWeight: 800, color: "#0f172a", width: "18%" } : undefined}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (block.type === "two_column") {
    return (
      <div key={idx}>
        {block.title && <h3 className="cm-section-title">{block.title}</h3>}
        <div className="cm-two-col">
          <div className="cm-col-box">
            {block.leftTitle && <div className="cm-col-title">{block.leftTitle}</div>}
            <ul className="cm-col-list">
              {(block.leftItems || []).map((item, lIdx) => (
                <li key={lIdx}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="cm-col-box">
            {block.rightTitle && <div className="cm-col-title">{block.rightTitle}</div>}
            <ul className="cm-col-list">
              {(block.rightItems || []).map((item, rIdx) => (
                <li key={rIdx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

function ManualPageSheet({
  page,
  idPrefix,
  onHover,
}: {
  page: CultureManualPage;
  idPrefix: string;
  onHover?: (pageNum: number) => void;
}) {
  return (
    <div
      id={`${idPrefix}-${page.pageNumber}`}
      data-cm-a4-page="true"
      onMouseEnter={onHover ? () => onHover(page.pageNumber) : undefined}
      className="cm-a4-page shrink-0"
    >
      <div className="cm-page-main">
        {/* A4 Header */}
        <div className="cm-page-header">
          <div>
            <div className="cm-header-meta">
              {CULTURE_MANUAL_META.systemName} · {page.chapterCode}
            </div>
            <h2 className="cm-page-title">{page.title}</h2>
            <p className="cm-page-subtitle">{page.subtitle}</p>
          </div>
          <div className="cm-doc-stamp">
            <span className="cm-doc-stamp-code">{CULTURE_MANUAL_META.docCode}</span>
            <span className="cm-doc-stamp-page">
              صفحه {page.pageNumber} از {CULTURE_MANUAL_META.totalPages}
            </span>
          </div>
        </div>

        {/* A4 Body Blocks */}
        <div className="cm-page-body">
          {page.blocks.map((block, bIdx) => renderManualBlock(block, bIdx))}
        </div>
      </div>

      {/* A4 Footer */}
      <div className="cm-page-footer">
        <span>دستورالعمل رسمی بهره‌برداری زیرسامانه فرهنگ سازمانی فراجا</span>
        <span>
          صفحه {page.pageNumber} / {CULTURE_MANUAL_META.totalPages}
        </span>
      </div>
    </div>
  );
}

export function CultureManualPdfTab({ onNavigateTab }: CultureManualPdfTabProps) {
  const [activePageNum, setActivePageNum] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [zoomPercent, setZoomPercent] = useState<number>(95);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);
  const [pdfProgress, setPdfProgress] = useState<{ current: number; total: number } | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  // Separate unscaled offscreen capture stage so zoom transform never distorts html2canvas coordinates
  const captureStageRef = useRef<HTMLDivElement>(null);

  const filteredPages = useMemo<CultureManualPage[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CULTURE_MANUAL_PAGES;
    return CULTURE_MANUAL_PAGES.filter((page) => {
      if (
        page.title.toLowerCase().includes(q) ||
        page.subtitle.toLowerCase().includes(q) ||
        page.chapterCode.toLowerCase().includes(q)
      ) {
        return true;
      }
      return page.blocks.some((b) => {
        if (b.title?.toLowerCase().includes(q) || b.text?.toLowerCase().includes(q)) return true;
        if (b.items?.some((i) => i.toLowerCase().includes(q))) return true;
        if (b.leftItems?.some((i) => i.toLowerCase().includes(q))) return true;
        if (b.rightItems?.some((i) => i.toLowerCase().includes(q))) return true;
        if (b.table?.rows.some((r) => r.some((cell) => cell.toLowerCase().includes(q)))) return true;
        return false;
      });
    });
  }, [searchQuery]);

  const scrollToPage = (pageNum: number) => {
    setActivePageNum(pageNum);
    const target = document.getElementById(`cm-pdf-page-${pageNum}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Real binary multi-page A4 .pdf export via unscaled captureStageRef + html2canvas + jsPDF
  const handleDownloadRealPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    setStatusMessage(null);
    setPdfProgress({ current: 0, total: filteredPages.length });

    try {
      // Wait for React to mount the unscaled offscreen capture stage and for Vazirmatn font to finish loading
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );

      if (!captureStageRef.current) {
        throw new Error("Capture stage not mounted");
      }

      const pageNodes = Array.from(
        captureStageRef.current.querySelectorAll<HTMLElement>("[data-cm-a4-page]")
      );
      if (pageNodes.length === 0) return;

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      const a4W = 210;
      const a4H = 297;

      for (let i = 0; i < pageNodes.length; i++) {
        const pageEl = pageNodes[i];
        setPdfProgress({ current: i + 1, total: pageNodes.length });

        const elWidth = 794;
        const elHeight = Math.max(1122, pageEl.scrollHeight);

        const canvas = await html2canvas(pageEl, {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
          width: elWidth,
          height: elHeight,
          windowWidth: 1024,
          scrollX: 0,
          scrollY: 0,
          onclone: (clonedDoc) => {
            // Keep ONLY our pure-hex stylesheet and Google Fonts Vazirmatn stylesheet (strip Tailwind oklch)
            const styleTags = Array.from(clonedDoc.querySelectorAll('style, link[rel="stylesheet"]'));
            styleTags.forEach((node) => {
              const id = node.getAttribute("id") || "";
              const href = node.getAttribute("href") || "";
              if (
                id === "culture-manual-pdf-styles" ||
                href.includes("fonts.googleapis.com") ||
                href.includes("Vazirmatn")
              ) {
                return;
              }
              node.remove();
            });

            // Reset root body styles so no inherited letter-spacing or overflow affects capture
            clonedDoc.body.style.margin = "0";
            clonedDoc.body.style.padding = "0";
            clonedDoc.body.style.background = "#ffffff";
            clonedDoc.body.style.letterSpacing = "0";
            clonedDoc.body.style.fontFamily = '"Vazirmatn", Tahoma, Arial, sans-serif';

            const clonedStage = clonedDoc.querySelector<HTMLElement>("[data-cm-capture-stage]");
            if (clonedStage) {
              clonedStage.style.position = "static";
              clonedStage.style.left = "0";
              clonedStage.style.top = "0";
              clonedStage.style.transform = "none";
            }

            const clonedPage = clonedDoc.getElementById(pageEl.id);
            if (clonedPage) {
              clonedPage.style.boxShadow = "none";
              clonedPage.style.border = "none";
              clonedPage.style.margin = "0";
            }
          },
        });

        const imgData = canvas.toDataURL("image/jpeg", 0.95);
        if (i > 0) {
          pdf.addPage("a4", "portrait");
        }

        // Fit cleanly within A4 bounds without clipping or stretching
        const ratio = Math.min(a4W / canvas.width, a4H / canvas.height);
        const renderW = canvas.width * ratio;
        const renderH = canvas.height * ratio;
        const offsetX = (a4W - renderW) / 2;

        pdf.addImage(imgData, "JPEG", offsetX, 0, renderW, renderH, undefined, "FAST");
      }

      pdf.save("Dastoorolamal-Farhang-Sazmani-Meyar.pdf");
      setStatusMessage({
        type: "success",
        text: `فایل PDF دستورالعمل جامع فرهنگ سازمانی (${pageNodes.length} صفحه A4) با موفقیت تولید و دانلود شد.`,
      });
    } catch (err) {
      console.error("Culture manual PDF export failed:", err);
      setStatusMessage({
        type: "error",
        text: "در تولید مستقیم فایل PDF خطایی رخ داد؛ لطفاً از دکمه «چاپ / ذخیره PDF برداری (A4)» استفاده فرمایید.",
      });
    } finally {
      setIsGeneratingPdf(false);
      setPdfProgress(null);
    }
  };

  // Vector A4 print / browser Save as PDF via isolated iframe with fonts.ready wait
  const handleVectorPrintPdf = () => {
    const stageNode = document.querySelector("[data-cm-preview-pages]");
    if (!stageNode) return;
    const pagesHtml = Array.from(stageNode.querySelectorAll<HTMLElement>("[data-cm-a4-page]"))
      .map((el) => el.outerHTML)
      .join("\n");

    const fullHtml = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <title>${CULTURE_MANUAL_META.docTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <style>
    @page {
      size: A4 portrait;
      margin: 10mm 11mm;
    }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #0f172a;
      font-family: "Vazirmatn", Tahoma, Arial, sans-serif;
      direction: rtl;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    ${PDF_SHEET_STYLES}
    @media screen {
      body { padding: 16px; background: #e2e8f0; }
      .cm-a4-page { margin: 0 auto 20px auto; }
    }
    @media print {
      body { margin: 0; padding: 0; background: #ffffff; }
      .cm-a4-page {
        width: 100% !important;
        max-width: 100% !important;
        min-height: 274mm !important;
        height: auto !important;
        padding: 0 !important;
        margin: 0 !important;
        border: none !important;
        box-shadow: none !important;
        page-break-after: always;
        break-after: page;
      }
      .cm-a4-page:last-child {
        page-break-after: auto;
        break-after: auto;
      }
    }
  </style>
</head>
<body>
  ${pagesHtml}
</body>
</html>`;

    let printFrame = document.getElementById("faraja-culture-manual-print-frame") as HTMLIFrameElement | null;
    if (!printFrame) {
      printFrame = document.createElement("iframe");
      printFrame.id = "faraja-culture-manual-print-frame";
      printFrame.style.position = "fixed";
      printFrame.style.left = "-9999px";
      printFrame.style.top = "0";
      printFrame.style.width = "210mm";
      printFrame.style.height = "297mm";
      printFrame.style.border = "none";
      document.body.appendChild(printFrame);
    }

    const doc = printFrame.contentWindow?.document || printFrame.contentDocument;
    if (!doc) return;

    doc.open();
    doc.write(fullHtml);
    doc.close();

    const triggerPrint = async () => {
      try {
        const fontSet = (doc as Document & { fonts?: FontFaceSet }).fonts;
        if (fontSet?.ready) {
          await Promise.race([
            fontSet.ready,
            new Promise((resolve) => setTimeout(resolve, 1800)),
          ]);
        }
      } catch {
        // Fallback silently if font API unavailable
      }
      setTimeout(() => {
        printFrame?.contentWindow?.focus();
        printFrame?.contentWindow?.print();
      }, 180);
    };

    if (doc.readyState === "complete") {
      void triggerPrint();
    } else {
      printFrame.onload = () => {
        void triggerPrint();
      };
    }
  };

  const activePageMeta =
    CULTURE_MANUAL_PAGES.find((p) => p.pageNumber === activePageNum) || CULTURE_MANUAL_PAGES[0];

  return (
    <div className="space-y-5" dir="rtl">
      {/* Dedicated pure-hex stylesheet used on screen, html2canvas capture, and print */}
      <style id="culture-manual-pdf-styles">{PDF_SHEET_STYLES}</style>

      {/* Unscaled Offscreen Capture Stage (only mounted during direct PDF generation) */}
      {isGeneratingPdf && (
        <div
          ref={captureStageRef}
          data-cm-capture-stage="true"
          aria-hidden="true"
          style={{
            position: "fixed",
            left: "-12000px",
            top: 0,
            width: "794px",
            backgroundColor: "#ffffff",
            zIndex: -1,
            pointerEvents: "none",
          }}
        >
          {filteredPages.map((page) => (
            <ManualPageSheet
              key={`cap-${page.pageNumber}`}
              page={page}
              idPrefix="cm-pdf-cap"
            />
          ))}
        </div>
      )}

      {/* Top PDF Reader Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-4 print:hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-emerald-300 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900">
                {CULTURE_MANUAL_META.docTitle}
              </h2>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-0.5 tabular-nums">
                <span>شناسه سند: {CULTURE_MANUAL_META.docCode}</span>
                <span aria-hidden="true">·</span>
                <span>{CULTURE_MANUAL_META.totalPages} صفحه استاندارد A4</span>
                <span aria-hidden="true">·</span>
                <span>{CULTURE_MANUAL_META.version}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleDownloadRealPdf}
              disabled={isGeneratingPdf}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>
                {isGeneratingPdf && pdfProgress
                  ? `در حال ساخت PDF (صفحه ${pdfProgress.current} از ${pdfProgress.total})...`
                  : "دانلود مستقیم فایل PDF"}
              </span>
            </button>

            <button
              type="button"
              onClick={handleVectorPrintPdf}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              <span>چاپ / ذخیره PDF برداری (A4)</span>
            </button>
          </div>
        </div>

        {/* Search, Page Jump Indicator & Zoom Controls */}
        <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجو در فصول، فرم بینش، شاین، مشاغل یا نکات اجرایی..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-9 pl-3 py-2 text-xs text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap tabular-nums">
            <span className="text-xs font-bold text-slate-600 ml-2">
              نمای فعلی: صفحه {activePageNum} از {CULTURE_MANUAL_PAGES.length}
            </span>

            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setZoomPercent((z) => Math.max(75, z - 10))}
                className="p-1.5 rounded-lg hover:bg-white text-slate-700 transition cursor-pointer"
                title="کوچک‌نمایی"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-black text-slate-800 px-2 min-w-[44px] text-center">
                {zoomPercent}٪
              </span>
              <button
                type="button"
                onClick={() => setZoomPercent((z) => Math.min(115, z + 10))}
                className="p-1.5 rounded-lg hover:bg-white text-slate-700 transition cursor-pointer"
                title="بزرگ‌نمایی"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            {onNavigateTab && activePageMeta.targetTab && activePageMeta.targetTab !== "manual" && (
              <button
                type="button"
                onClick={() => onNavigateTab(activePageMeta.targetTab!)}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <span>{activePageMeta.targetTabLabel || "ورود به بخش مرتبط"}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {statusMessage && (
        <div
          className={cn(
            "px-4 py-3 rounded-xl border text-xs font-bold flex items-center gap-2 print:hidden",
            statusMessage.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : "bg-rose-50 border-rose-200 text-rose-900"
          )}
        >
          {statusMessage.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* PDF Reader Split Workspace: Right Chapter TOC (3 cols) + Left A4 Paper Canvas (9 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Right Sidebar: Chapter TOC */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-4 space-y-3 lg:sticky lg:top-4 print:hidden">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-black text-slate-900 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              فهرست صفحات PDF
            </span>
            <span className="text-[11px] text-slate-400 tabular-nums">
              {filteredPages.length} صفحه
            </span>
          </div>

          {filteredPages.length > 0 ? (
            <div className="space-y-1.5 max-h-[640px] overflow-y-auto pl-1">
              {filteredPages.map((page) => {
                const isSelected = activePageNum === page.pageNumber;
                return (
                  <button
                    key={page.pageNumber}
                    type="button"
                    onClick={() => scrollToPage(page.pageNumber)}
                    className={cn(
                      "w-full text-right p-2.5 rounded-xl border transition cursor-pointer space-y-1",
                      isSelected
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-slate-50/70 hover:bg-slate-100 border-slate-200/80 text-slate-800"
                    )}
                  >
                    <div
                      className={cn(
                        "text-[10px] font-bold tabular-nums",
                        isSelected ? "text-emerald-300" : "text-emerald-700"
                      )}
                    >
                      {page.chapterCode}
                    </div>
                    <div className="text-xs font-bold leading-5 line-clamp-2">{page.title}</div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="py-8 text-center space-y-2">
              <p className="text-xs text-slate-500">صفحه‌ای با این عبارت یافت نشد.</p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
              >
                پاک کردن جستجو
              </button>
            </div>
          )}
        </div>

        {/* Left PDF A4 Pages Viewport */}
        <div className="lg:col-span-9 bg-slate-200/75 rounded-2xl border border-slate-300/80 p-4 sm:p-6 overflow-x-auto print:bg-white print:border-none print:p-0 print:col-span-12">
          {filteredPages.length > 0 ? (
            <div
              data-cm-preview-pages="true"
              className="flex flex-col items-center gap-6 origin-top transition-transform duration-150 print:transform-none"
              style={{
                transform: zoomPercent !== 100 ? `scale(${zoomPercent / 100})` : undefined,
                marginBottom: zoomPercent > 100 ? `${(zoomPercent - 100) * 18}px` : undefined,
              }}
            >
              {filteredPages.map((page) => (
                <ManualPageSheet
                  key={page.pageNumber}
                  page={page}
                  idPrefix="cm-pdf-page"
                  onHover={setActivePageNum}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl p-12 text-center space-y-2 border border-slate-200">
              <p className="text-sm font-bold text-slate-700">
                موردی مطابق جستجوی شما در صفحات دستورالعمل یافت نشد.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl cursor-pointer"
              >
                نمایش همه ۱۰ صفحه دستورالعمل
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
