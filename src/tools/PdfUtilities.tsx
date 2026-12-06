import { useRef, useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { ArrowDown, ArrowUp, Download, FilePlus2, RotateCcw, ShieldCheck, Trash2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';

type PdfTab = 'merge' | 'split' | 'img2pdf' | 'inspect';

function triggerPdfDownload(bytes: Uint8Array, filename: string) {
  const safeBytes = new Uint8Array(bytes);
  const blob = new Blob([safeBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function parsePageRanges(rangeStr: string, totalPages: number): number[] {
  const indices = new Set<number>();
  const parts = rangeStr
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);

  for (const part of parts) {
    if (part.includes('-')) {
      const [startStr, endStr] = part.split('-');
      const start = Math.max(1, parseInt(startStr, 10));
      const end = Math.min(totalPages, parseInt(endStr, 10));
      if (!Number.isNaN(start) && !Number.isNaN(end) && start <= end) {
        for (let i = start; i <= end; i++) indices.add(i - 1);
      }
    } else {
      const p = parseInt(part, 10);
      if (!Number.isNaN(p) && p >= 1 && p <= totalPages) {
        indices.add(p - 1);
      }
    }
  }
  return Array.from(indices).sort((a, b) => a - b);
}

export function PdfUtilities() {
  const { lang, t } = useLanguage();
  const [tab, setTab] = useState<PdfTab>('merge');
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Merge state
  const [mergeFiles, setMergeFiles] = useState<File[]>([]);
  const mergeInputRef = useRef<HTMLInputElement | null>(null);

  // Split state
  const [splitFile, setSplitFile] = useState<File | null>(null);
  const [splitPageCount, setSplitPageCount] = useState<number>(0);
  const [pageRange, setPageRange] = useState('1');
  const splitInputRef = useRef<HTMLInputElement | null>(null);

  // Images to PDF state
  const [imgFiles, setImgFiles] = useState<File[]>([]);
  const [pageSizing, setPageSizing] = useState<'a4' | 'fit'>('a4');
  const imgInputRef = useRef<HTMLInputElement | null>(null);

  // Inspect & Clean Metadata state
  const [inspectFile, setInspectFile] = useState<File | null>(null);
  const [pdfMeta, setPdfMeta] = useState<{
    pages: number;
    title: string;
    author: string;
    creator: string;
    sizeKb: string;
  } | null>(null);
  const inspectInputRef = useRef<HTMLInputElement | null>(null);

  const clearFeedback = () => {
    setErrorMsg('');
    setStatusMsg('');
  };

  // --- Merge Handlers ---
  const handleAddMergeFiles = (files: FileList | null) => {
    if (!files) return;
    clearFeedback();
    const valid = Array.from(files).filter((f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf'));
    if (valid.length === 0) {
      setErrorMsg('Please select PDF (.pdf) files only.');
      return;
    }
    setMergeFiles((prev) => [...prev, ...valid]);
  };

  const moveMergeFile = (idx: number, dir: -1 | 1) => {
    setMergeFiles((prev) => {
      const next = [...prev];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const handleMergePdf = async () => {
    if (mergeFiles.length < 2) {
      setErrorMsg(lang === 'hi' ? 'मर्ज करने के लिए कम से कम 2 पीडीएफ फाइलें जोड़ें।' : 'Add at least 2 PDF files to merge.');
      return;
    }
    clearFeedback();
    setBusy(true);
    try {
      const mergedPdf = await PDFDocument.create();
      for (const file of mergeFiles) {
        const buffer = await file.arrayBuffer();
        const src = await PDFDocument.load(buffer);
        const copiedPages = await mergedPdf.copyPages(src, src.getPageIndices());
        copiedPages.forEach((p) => mergedPdf.addPage(p));
      }
      const bytes = await mergedPdf.save();
      triggerPdfDownload(bytes, 'rozketools-merged.pdf');
      setStatusMsg(
        lang === 'hi'
          ? `${mergeFiles.length} पीडीएफ फाइलें सफलतापूर्वक मर्ज और डाउनलोड की गईं!`
          : `Successfully merged ${mergeFiles.length} PDFs (${mergedPdf.getPageCount()} pages) and started download.`
      );
    } catch {
      setErrorMsg('One of the PDF files appears encrypted or unreadable. Please try standard unlocked PDFs.');
    } finally {
      setBusy(false);
    }
  };

  // --- Split Handlers ---
  const handleSelectSplitFile = async (file: File | undefined) => {
    if (!file) return;
    clearFeedback();
    try {
      const buf = await file.arrayBuffer();
      const doc = await PDFDocument.load(buf);
      const count = doc.getPageCount();
      setSplitFile(file);
      setSplitPageCount(count);
      setPageRange(count > 1 ? `1-${Math.min(2, count)}` : '1');
    } catch {
      setErrorMsg('Could not open this PDF. Encrypted PDFs are not supported.');
    }
  };

  const handleExtractPages = async () => {
    if (!splitFile) return;
    clearFeedback();
    const indices = parsePageRanges(pageRange, splitPageCount);
    if (indices.length === 0) {
      setErrorMsg(`Please enter valid page numbers between 1 and ${splitPageCount} (e.g. 1-3, 5).`);
      return;
    }
    setBusy(true);
    try {
      const buf = await splitFile.arrayBuffer();
      const src = await PDFDocument.load(buf);
      const outDoc = await PDFDocument.create();
      const pages = await outDoc.copyPages(src, indices);
      pages.forEach((p) => outDoc.addPage(p));
      const bytes = await outDoc.save();
      const baseName = splitFile.name.replace(/\.pdf$/i, '');
      triggerPdfDownload(bytes, `${baseName}-extracted.pdf`);
      setStatusMsg(`Extracted ${indices.length} page(s) into a new PDF file.`);
    } catch {
      setErrorMsg('Failed to extract pages from this PDF.');
    } finally {
      setBusy(false);
    }
  };

  // --- Images to PDF Handlers ---
  const handleAddImgFiles = (files: FileList | null) => {
    if (!files) return;
    clearFeedback();
    const valid = Array.from(files).filter((f) => f.type === 'image/jpeg' || f.type === 'image/png');
    if (valid.length === 0) {
      setErrorMsg('Please choose JPG or PNG image files.');
      return;
    }
    setImgFiles((prev) => [...prev, ...valid]);
  };

  const handleImagesToPdf = async () => {
    if (imgFiles.length === 0) return;
    clearFeedback();
    setBusy(true);
    try {
      const pdfDoc = await PDFDocument.create();
      for (const file of imgFiles) {
        const bytes = await file.arrayBuffer();
        const embedded =
          file.type === 'image/png' ? await pdfDoc.embedPng(bytes) : await pdfDoc.embedJpg(bytes);

        if (pageSizing === 'a4') {
          const a4W = 595.28;
          const a4H = 841.89;
          const margin = 36;
          const page = pdfDoc.addPage([a4W, a4H]);
          const maxW = a4W - margin * 2;
          const maxH = a4H - margin * 2;
          const scale = Math.min(maxW / embedded.width, maxH / embedded.height);
          const drawW = embedded.width * scale;
          const drawH = embedded.height * scale;
          page.drawImage(embedded, {
            x: (a4W - drawW) / 2,
            y: (a4H - drawH) / 2,
            width: drawW,
            height: drawH,
          });
        } else {
          const page = pdfDoc.addPage([embedded.width, embedded.height]);
          page.drawImage(embedded, {
            x: 0,
            y: 0,
            width: embedded.width,
            height: embedded.height,
          });
        }
      }
      const outBytes = await pdfDoc.save();
      triggerPdfDownload(outBytes, 'rozketools-images.pdf');
      setStatusMsg(`Created PDF with ${imgFiles.length} image page(s).`);
    } catch {
      setErrorMsg('Could not convert one of the images. Ensure files are valid JPG or PNG images.');
    } finally {
      setBusy(false);
    }
  };

  // --- Inspect & Clean Metadata Handlers ---
  const handleInspectFile = async (file: File | undefined) => {
    if (!file) return;
    clearFeedback();
    try {
      const buf = await file.arrayBuffer();
      const doc = await PDFDocument.load(buf);
      setInspectFile(file);
      setPdfMeta({
        pages: doc.getPageCount(),
        title: doc.getTitle() || '—',
        author: doc.getAuthor() || '—',
        creator: doc.getCreator() || '—',
        sizeKb: (file.size / 1024).toFixed(1),
      });
    } catch {
      setErrorMsg('Could not inspect this PDF file.');
    }
  };

  const handleCleanMetadata = async () => {
    if (!inspectFile) return;
    clearFeedback();
    setBusy(true);
    try {
      const buf = await inspectFile.arrayBuffer();
      const doc = await PDFDocument.load(buf);
      doc.setTitle('');
      doc.setAuthor('');
      doc.setSubject('');
      doc.setKeywords([]);
      doc.setProducer('');
      doc.setCreator('');
      const bytes = await doc.save();
      const baseName = inspectFile.name.replace(/\.pdf$/i, '');
      triggerPdfDownload(bytes, `${baseName}-cleaned.pdf`);
      setStatusMsg('PDF metadata (Title, Author, Creator, Subject) stripped and clean copy downloaded.');
    } catch {
      setErrorMsg('Could not clean metadata for this PDF.');
    } finally {
      setBusy(false);
    }
  };

  const tabs: { id: PdfTab; en: string; hi: string }[] = [
    { id: 'merge', en: 'Merge PDFs', hi: 'पीडीएफ मर्ज करें' },
    { id: 'split', en: 'Extract Pages', hi: 'पेज निकालें' },
    { id: 'img2pdf', en: 'Images to PDF', hi: 'इमेज से पीडीएफ' },
    { id: 'inspect', en: 'Inspect & Clean Info', hi: 'मेटाडेटा साफ करें' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
        <div>
          <span className="font-semibold text-emerald-300">{t(UI_COPY.common.privacyBannerTitle)}: </span>
          <span>{t(UI_COPY.common.privacyBannerText)}</span>
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-[#080B12] p-1.5 sm:grid-cols-4">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setTab(item.id);
              clearFeedback();
            }}
            className={`min-h-[42px] rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              tab === item.id
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            {lang === 'hi' ? item.hi : item.en}
          </button>
        ))}
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-300">
          {errorMsg}
        </div>
      )}
      {statusMsg && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-300">
          {statusMsg}
        </div>
      )}

      {/* TAB 1: MERGE PDF */}
      {tab === 'merge' && (
        <div className="space-y-4">
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/15 bg-[#080B12] px-6 py-8 text-center">
            <input
              ref={mergeInputRef}
              type="file"
              accept="application/pdf"
              multiple
              onChange={(e) => handleAddMergeFiles(e.target.files)}
              className="hidden"
            />
            <FilePlus2 className="h-8 w-8 text-blue-400" />
            <p className="mt-2 text-sm font-semibold text-white">
              {lang === 'hi' ? 'मर्ज करने के लिए 2 या अधिक PDF फाइलें जोड़ें' : 'Select 2 or more PDF files to combine into one PDF'}
            </p>
            <button
              type="button"
              onClick={() => mergeInputRef.current?.click()}
              className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2 text-sm font-semibold text-white hover:from-blue-500 hover:to-purple-500"
            >
              {lang === 'hi' ? 'पीडीएफ फाइलें चुनें' : 'Add PDF Files'}
            </button>
          </div>

          {mergeFiles.length > 0 && (
            <div className="space-y-2">
              {mergeFiles.map((file, idx) => (
                <div
                  key={`${file.name}-${idx}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#080B12] px-4 py-3 text-sm"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-white">
                      {idx + 1}. {file.name}
                    </p>
                    <p className="font-mono text-xs text-slate-400 tabular-nums">
                      {(file.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => moveMergeFile(idx, -1)}
                      disabled={idx === 0}
                      aria-label="Move up"
                      className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white disabled:opacity-30"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveMergeFile(idx, 1)}
                      disabled={idx === mergeFiles.length - 1}
                      aria-label="Move down"
                      className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white disabled:opacity-30"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setMergeFiles((prev) => prev.filter((_, i) => i !== idx))}
                      aria-label="Remove file"
                      className="rounded-lg p-2 text-slate-400 hover:bg-red-500/15 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleMergePdf}
                  disabled={busy || mergeFiles.length < 2}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-blue-500 hover:to-purple-500 disabled:opacity-40"
                >
                  <Download className="h-4 w-4" />
                  {busy ? 'Merging...' : lang === 'hi' ? 'पीडीएफ मर्ज और डाउनलोड करें' : 'Merge & Download PDF'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMergeFiles([]);
                    clearFeedback();
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/10"
                >
                  <RotateCcw className="h-4 w-4" />
                  {t(UI_COPY.common.reset)}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: EXTRACT PAGES */}
      {tab === 'split' && (
        <div className="space-y-4">
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/15 bg-[#080B12] px-6 py-8 text-center">
            <input
              ref={splitInputRef}
              type="file"
              accept="application/pdf"
              onChange={(e) => handleSelectSplitFile(e.target.files?.[0])}
              className="hidden"
            />
            <p className="text-sm font-semibold text-white">
              {splitFile
                ? `${splitFile.name} (${splitPageCount} pages)`
                : lang === 'hi'
                ? 'पेज निकालने के लिए एक PDF चुनें'
                : 'Select a PDF file to extract specific pages'}
            </p>
            <button
              type="button"
              onClick={() => splitInputRef.current?.click()}
              className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2 text-sm font-semibold text-white hover:from-blue-500 hover:to-purple-500"
            >
              {splitFile ? 'Change PDF' : 'Select PDF'}
            </button>
          </div>

          {splitFile && (
            <div className="space-y-4 rounded-2xl border border-white/10 bg-[#080B12] p-5">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">
                  {lang === 'hi'
                    ? `पेज रेंज दर्ज करें (1 से ${splitPageCount}, जैसे 1-3, 5)`
                    : `Pages to Extract (1 to ${splitPageCount}, e.g. 1-3, 5)`}
                </label>
                <input
                  type="text"
                  value={pageRange}
                  onChange={(e) => setPageRange(e.target.value)}
                  placeholder="1-3, 5"
                  className="w-full min-h-[44px] rounded-xl border border-white/10 bg-[#0D111C] px-4 py-2 font-mono text-sm text-white focus:border-blue-500 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={handleExtractPages}
                disabled={busy}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-blue-500 hover:to-purple-500 disabled:opacity-40"
              >
                <Download className="h-4 w-4" />
                {busy ? 'Extracting...' : lang === 'hi' ? 'चयनित पेज डाउनलोड करें' : 'Extract & Download PDF'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: IMAGES TO PDF */}
      {tab === 'img2pdf' && (
        <div className="space-y-4">
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/15 bg-[#080B12] px-6 py-8 text-center">
            <input
              ref={imgInputRef}
              type="file"
              accept="image/jpeg,image/png"
              multiple
              onChange={(e) => handleAddImgFiles(e.target.files)}
              className="hidden"
            />
            <p className="text-sm font-semibold text-white">
              {lang === 'hi'
                ? 'JPG या PNG फोटो चुनें जिन्हें एक PDF में जोड़ना है'
                : 'Select JPG or PNG images to bundle into a multi-page PDF'}
            </p>
            <button
              type="button"
              onClick={() => imgInputRef.current?.click()}
              className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2 text-sm font-semibold text-white hover:from-blue-500 hover:to-purple-500"
            >
              {lang === 'hi' ? 'इमेज जोड़ें' : 'Add JPG / PNG Images'}
            </button>
          </div>

          {imgFiles.length > 0 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold text-slate-400">Page Layout:</span>
                <button
                  type="button"
                  onClick={() => setPageSizing('a4')}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                    pageSizing === 'a4'
                      ? 'border-blue-500 bg-blue-500/20 text-blue-300'
                      : 'border-white/10 bg-[#080B12] text-slate-400'
                  }`}
                >
                  Standard A4 Sheet
                </button>
                <button
                  type="button"
                  onClick={() => setPageSizing('fit')}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                    pageSizing === 'fit'
                      ? 'border-blue-500 bg-blue-500/20 text-blue-300'
                      : 'border-white/10 bg-[#080B12] text-slate-400'
                  }`}
                >
                  Original Image Size
                </button>
              </div>

              <div className="space-y-2">
                {imgFiles.map((f, i) => (
                  <div
                    key={`${f.name}-${i}`}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#080B12] px-4 py-2.5 text-sm"
                  >
                    <span className="truncate font-medium text-slate-200">
                      {i + 1}. {f.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => setImgFiles((prev) => prev.filter((_, idx) => idx !== i))}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-red-500/15 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleImagesToPdf}
                  disabled={busy}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-blue-500 hover:to-purple-500 disabled:opacity-40"
                >
                  <Download className="h-4 w-4" />
                  {busy ? 'Creating PDF...' : lang === 'hi' ? 'पीडीएफ बनाएं और डाउनलोड करें' : 'Create & Download PDF'}
                </button>
                <button
                  type="button"
                  onClick={() => setImgFiles([])}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/10"
                >
                  <RotateCcw className="h-4 w-4" />
                  {t(UI_COPY.common.reset)}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: INSPECT & CLEAN METADATA */}
      {tab === 'inspect' && (
        <div className="space-y-4">
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/15 bg-[#080B12] px-6 py-8 text-center">
            <input
              ref={inspectInputRef}
              type="file"
              accept="application/pdf"
              onChange={(e) => handleInspectFile(e.target.files?.[0])}
              className="hidden"
            />
            <p className="text-sm font-semibold text-white">
              {inspectFile ? inspectFile.name : 'Select a PDF to view document metadata or strip identifying info'}
            </p>
            <button
              type="button"
              onClick={() => inspectInputRef.current?.click()}
              className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2 text-sm font-semibold text-white hover:from-blue-500 hover:to-purple-500"
            >
              {inspectFile ? 'Select Another PDF' : 'Inspect PDF'}
            </button>
          </div>

          {pdfMeta && (
            <div className="space-y-4 rounded-2xl border border-white/10 bg-[#080B12] p-5">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <p className="text-xs text-slate-400">Pages</p>
                  <p className="mt-0.5 font-mono text-lg font-bold text-white tabular-nums">{pdfMeta.pages}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">File Size</p>
                  <p className="mt-0.5 font-mono text-lg font-bold text-white tabular-nums">{pdfMeta.sizeKb} KB</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Embedded Author</p>
                  <p className="mt-0.5 truncate text-sm font-medium text-slate-200">{pdfMeta.author}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Creator App</p>
                  <p className="mt-0.5 truncate text-sm font-medium text-slate-200">{pdfMeta.creator}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCleanMetadata}
                disabled={busy}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-500 disabled:opacity-40"
              >
                <Download className="h-4 w-4" />
                {busy ? 'Cleaning...' : 'Strip Metadata & Download Clean PDF'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
