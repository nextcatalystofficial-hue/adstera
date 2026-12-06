import React, { useEffect, useRef, useState } from 'react';
import { Download, RotateCcw, ShieldCheck, Upload } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';

type OutputMime = 'image/jpeg' | 'image/webp' | 'image/png';

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function ImageCompressor() {
  const { lang, t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState<string>('');
  const [dimensions, setDimensions] = useState<{ w: number; h: number } | null>(null);

  const [quality, setQuality] = useState<number>(75);
  const [format, setFormat] = useState<OutputMime>('image/jpeg');
  const [compressedUrl, setCompressedUrl] = useState<string>('');
  const [compressedSize, setCompressedSize] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg(lang === 'hi' ? 'कृपया मान्य JPG, PNG या WebP इमेज चुनें।' : 'Please choose a valid JPG, PNG, or WebP image file.');
      return;
    }
    setErrorMsg('');
    if (sourceUrl) URL.revokeObjectURL(sourceUrl);
    const nextUrl = URL.createObjectURL(file);
    setSourceFile(file);
    setSourceUrl(nextUrl);
  };

  useEffect(() => {
    if (!sourceFile || !sourceUrl) return;
    let active = true;
    setIsProcessing(true);

    const img = new Image();
    img.onload = () => {
      if (!active) return;
      setDimensions({ w: img.naturalWidth, h: img.naturalHeight });
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setIsProcessing(false);
        return;
      }
      if (format === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0);
      canvas.toBlob(
        (blob) => {
          if (!active) return;
          setIsProcessing(false);
          if (!blob) {
            setErrorMsg('Compression failed in this browser for the selected format.');
            return;
          }
          setCompressedUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
          setCompressedSize(blob.size);
        },
        format,
        quality / 100
      );
    };
    img.onerror = () => {
      if (!active) return;
      setIsProcessing(false);
      setErrorMsg('Could not decode this image file.');
    };
    img.src = sourceUrl;

    return () => {
      active = false;
    };
  }, [sourceFile, sourceUrl, quality, format]);

  const handleReset = () => {
    if (sourceUrl) URL.revokeObjectURL(sourceUrl);
    if (compressedUrl) URL.revokeObjectURL(compressedUrl);
    setSourceFile(null);
    setSourceUrl('');
    setCompressedUrl('');
    setCompressedSize(0);
    setDimensions(null);
    setErrorMsg('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDownload = () => {
    if (!compressedUrl || !sourceFile) return;
    const ext = format === 'image/webp' ? 'webp' : format === 'image/png' ? 'png' : 'jpg';
    const baseName = sourceFile.name.replace(/\.[^.]+$/, '');
    const a = document.createElement('a');
    a.href = compressedUrl;
    a.download = `${baseName}-compressed.${ext}`;
    a.click();
  };

  const savedPercent =
    sourceFile && compressedSize > 0
      ? Math.round(((sourceFile.size - compressedSize) / sourceFile.size) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Privacy Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
        <div>
          <span className="font-semibold text-emerald-300">{t(UI_COPY.common.privacyBannerTitle)}: </span>
          <span>{t(UI_COPY.common.privacyBannerText)}</span>
        </div>
      </div>

      {/* Upload Dropzone */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/15 bg-[#080B12] px-6 py-10 text-center transition-colors hover:border-blue-500/60 hover:bg-blue-500/5"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => handleFile(e.target.files?.[0])}
          className="hidden"
          id="image-compressor-upload"
        />
        <Upload className="h-8 w-8 text-blue-400" />
        <p className="mt-3 text-base font-semibold text-white">
          {sourceFile
            ? sourceFile.name
            : lang === 'hi'
            ? 'कंप्रेस करने के लिए इमेज चुनें या यहाँ ड्रॉप करें'
            : 'Drop an image here or click to choose a file'}
        </p>
        <p className="mt-1 text-xs text-slate-400">
          {lang === 'hi' ? 'JPG, PNG और WebP समर्थित — पूर्ण ब्राउज़र सुरक्षा' : 'Supports JPG, PNG, and WebP · Processed locally on your device'}
        </p>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-purple-500"
        >
          {sourceFile
            ? lang === 'hi' ? 'दूसरी इमेज चुनें' : 'Choose Another Image'
            : lang === 'hi' ? 'इमेज चुनें' : 'Select Image'}
        </button>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {errorMsg}
        </div>
      )}

      {/* Controls & Comparison */}
      {sourceFile && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-5 rounded-2xl border border-white/10 bg-[#080B12] p-5 sm:grid-cols-2">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <label htmlFor="quality-range" className="font-medium text-slate-300">
                  {lang === 'hi' ? 'कम्प्रेशन क्वालिटी' : 'Compression Quality'}
                </label>
                <span className="font-mono font-bold text-blue-400 tabular-nums">{quality}%</span>
              </div>
              <input
                id="quality-range"
                type="range"
                min="10"
                max="95"
                step="1"
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                <span>{lang === 'hi' ? 'छोटा साइज (10%)' : 'Smaller Size (10%)'}</span>
                <span>{lang === 'hi' ? 'उच्च गुणवत्ता (95%)' : 'Higher Quality (95%)'}</span>
              </div>
            </div>

            <div>
              <label htmlFor="output-format" className="mb-2 block text-sm font-medium text-slate-300">
                {lang === 'hi' ? 'आउटपुट फॉर्मेट' : 'Output Format'}
              </label>
              <select
                id="output-format"
                value={format}
                onChange={(e) => setFormat(e.target.value as OutputMime)}
                className="w-full min-h-[44px] rounded-xl border border-white/10 bg-[#0D111C] px-3.5 py-2 text-sm font-medium text-white focus:border-blue-500 focus:outline-none"
              >
                <option value="image/jpeg">JPEG (.jpg) — Best for Photos &amp; Exam Forms</option>
                <option value="image/webp">WebP (.webp) — Smallest Size for Websites</option>
                <option value="image/png">PNG (.png) — Lossless Transparency</option>
              </select>
            </div>
          </div>

          {/* Results Summary */}
          <div className="rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-600/15 via-[#0B1020] to-purple-600/15 p-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <p className="text-xs text-slate-400">{lang === 'hi' ? 'मूल साइज' : 'Original Size'}</p>
                <p className="mt-1 font-mono text-lg font-bold text-white tabular-nums">
                  {formatBytes(sourceFile.size)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">{lang === 'hi' ? 'कंप्रेस्ड साइज' : 'Compressed Size'}</p>
                <p className="mt-1 font-mono text-lg font-bold text-blue-400 tabular-nums">
                  {isProcessing ? '...' : formatBytes(compressedSize)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">{lang === 'hi' ? 'बचत (Saved)' : 'Reduction'}</p>
                <p
                  className={`mt-1 font-mono text-lg font-bold tabular-nums ${
                    savedPercent > 0 ? 'text-emerald-400' : 'text-amber-400'
                  }`}
                >
                  {isProcessing ? '...' : savedPercent >= 0 ? `-${savedPercent}%` : `+${Math.abs(savedPercent)}%`}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">{lang === 'hi' ? 'आकार (Pixels)' : 'Dimensions'}</p>
                <p className="mt-1 font-mono text-lg font-semibold text-slate-200 tabular-nums">
                  {dimensions ? `${dimensions.w}×${dimensions.h}` : '—'}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={handleDownload}
                disabled={!compressedUrl || isProcessing}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-purple-500 disabled:opacity-40"
              >
                <Download className="h-4 w-4" />
                {lang === 'hi' ? 'कंप्रेस्ड इमेज डाउनलोड करें' : 'Download Compressed Image'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10"
              >
                <RotateCcw className="h-4 w-4" />
                {t(UI_COPY.common.reset)}
              </button>
            </div>
          </div>

          {/* Preview */}
          {compressedUrl && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-[#080B12] p-3">
                <p className="mb-2 text-xs font-semibold text-slate-400">
                  {lang === 'hi' ? 'मूल प्रीव्यू' : 'Original Preview'} ({formatBytes(sourceFile.size)})
                </p>
                <img
                  src={sourceUrl}
                  alt="Original uploaded preview"
                  className="max-h-64 w-full rounded-lg bg-[#04060A] object-contain"
                />
              </div>
              <div className="rounded-xl border border-white/10 bg-[#080B12] p-3">
                <p className="mb-2 text-xs font-semibold text-blue-400">
                  {lang === 'hi' ? 'कंप्रेस्ड प्रीव्यू' : 'Compressed Preview'} ({formatBytes(compressedSize)})
                </p>
                <img
                  src={compressedUrl}
                  alt="Compressed output preview"
                  className="max-h-64 w-full rounded-lg bg-[#04060A] object-contain"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
