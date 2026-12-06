import { useRef, useState } from 'react';
import { Download, Lock, RotateCcw, ShieldCheck, Unlock, Upload } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';

const PRESETS = [
  { label: 'Passport Photo (35×45mm)', w: 413, h: 531 },
  { label: 'Instagram Square', w: 1080, h: 1080 },
  { label: 'YouTube Thumbnail', w: 1280, h: 720 },
  { label: 'LinkedIn Banner', w: 1584, h: 396 },
  { label: 'Web HD Blog', w: 1200, h: 675 },
];

export function ImageResizer() {
  const { lang, t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState('');
  const [origW, setOrigW] = useState(0);
  const [origH, setOrigH] = useState(0);

  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [lockRatio, setLockRatio] = useState(true);
  const [format, setFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/jpeg');

  const [resizedUrl, setResizedUrl] = useState('');
  const [resizedSize, setResizedSize] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg(lang === 'hi' ? 'कृपया मान्य इमेज फाइल चुनें।' : 'Please choose a valid image file.');
      return;
    }
    setErrorMsg('');
    if (sourceUrl) URL.revokeObjectURL(sourceUrl);
    if (resizedUrl) URL.revokeObjectURL(resizedUrl);
    setResizedUrl('');
    setResizedSize(0);

    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setSourceFile(file);
      setSourceUrl(url);
      setOrigW(img.naturalWidth);
      setOrigH(img.naturalHeight);
      setWidth(String(img.naturalWidth));
      setHeight(String(img.naturalHeight));
    };
    img.onerror = () => {
      setErrorMsg('Unable to read image dimensions.');
    };
    img.src = url;
  };

  const handleWidthChange = (val: string) => {
    setWidth(val);
    const num = parseInt(val, 10);
    if (lockRatio && origW > 0 && origH > 0 && num > 0) {
      setHeight(String(Math.max(1, Math.round((num / origW) * origH))));
    }
  };

  const handleHeightChange = (val: string) => {
    setHeight(val);
    const num = parseInt(val, 10);
    if (lockRatio && origW > 0 && origH > 0 && num > 0) {
      setWidth(String(Math.max(1, Math.round((num / origH) * origW))));
    }
  };

  const applyPreset = (w: number, h: number) => {
    setLockRatio(false);
    setWidth(String(w));
    setHeight(String(h));
  };

  const handleResize = () => {
    if (!sourceUrl) return;
    const targetW = Math.min(8000, Math.max(1, parseInt(width, 10) || origW));
    const targetH = Math.min(8000, Math.max(1, parseInt(height, 10) || origH));

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      if (format === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);
      }
      ctx.drawImage(img, 0, 0, targetW, targetH);
      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          if (resizedUrl) URL.revokeObjectURL(resizedUrl);
          setResizedUrl(URL.createObjectURL(blob));
          setResizedSize(blob.size);
        },
        format,
        0.92
      );
    };
    img.src = sourceUrl;
  };

  const handleDownload = () => {
    if (!resizedUrl || !sourceFile) return;
    const ext = format === 'image/webp' ? 'webp' : format === 'image/png' ? 'png' : 'jpg';
    const baseName = sourceFile.name.replace(/\.[^.]+$/, '');
    const a = document.createElement('a');
    a.href = resizedUrl;
    a.download = `${baseName}-${width}x${height}.${ext}`;
    a.click();
  };

  const handleReset = () => {
    if (sourceUrl) URL.revokeObjectURL(sourceUrl);
    if (resizedUrl) URL.revokeObjectURL(resizedUrl);
    setSourceFile(null);
    setSourceUrl('');
    setResizedUrl('');
    setResizedSize(0);
    setWidth('');
    setHeight('');
    setOrigW(0);
    setOrigH(0);
    setErrorMsg('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
        <div>
          <span className="font-semibold text-emerald-300">{t(UI_COPY.common.privacyBannerTitle)}: </span>
          <span>{t(UI_COPY.common.privacyBannerText)}</span>
        </div>
      </div>

      {/* Upload Box */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/15 bg-[#080B12] px-6 py-9 text-center transition-colors hover:border-blue-500/60"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => handleFile(e.target.files?.[0])}
          className="hidden"
        />
        <Upload className="h-8 w-8 text-blue-400" />
        <p className="mt-3 text-base font-semibold text-white">
          {sourceFile
            ? `${sourceFile.name} (${origW} × ${origH} px)`
            : lang === 'hi'
            ? 'रीसाइज़ करने के लिए फोटो चुनें या ड्रॉप करें'
            : 'Drop an image here or select from your device'}
        </p>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-purple-500"
        >
          {sourceFile ? (lang === 'hi' ? 'दूसरी फोटो चुनें' : 'Change Image') : (lang === 'hi' ? 'इमेज चुनें' : 'Select Image')}
        </button>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {errorMsg}
        </div>
      )}

      {sourceFile && (
        <div className="space-y-5">
          {/* Quick Presets */}
          <div>
            <p className="mb-2 text-xs font-semibold text-slate-400">
              {lang === 'hi' ? 'लोकप्रिय साइज प्रीसेट:' : 'Quick Dimension Presets:'}
            </p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => applyPreset(p.w, p.h)}
                  className="min-h-[38px] rounded-lg border border-white/10 bg-[#080B12] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-blue-500/50 hover:bg-blue-500/15 hover:text-blue-300"
                >
                  {p.label} ({p.w}×{p.h})
                </button>
              ))}
            </div>
          </div>

          {/* Dimension Controls */}
          <div className="grid grid-cols-1 items-end gap-4 rounded-2xl border border-white/10 bg-[#080B12] p-5 sm:grid-cols-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-300">
                {lang === 'hi' ? 'चौड़ाई (Width px)' : 'Width (px)'}
              </label>
              <input
                type="number"
                min="1"
                max="8000"
                value={width}
                onChange={(e) => handleWidthChange(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-white/10 bg-[#0D111C] px-3.5 py-2 font-mono text-sm text-white tabular-nums focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-300">
                {lang === 'hi' ? 'ऊंचाई (Height px)' : 'Height (px)'}
              </label>
              <input
                type="number"
                min="1"
                max="8000"
                value={height}
                onChange={(e) => handleHeightChange(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-white/10 bg-[#0D111C] px-3.5 py-2 font-mono text-sm text-white tabular-nums focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-300">
                {lang === 'hi' ? 'फॉर्मेट' : 'Format'}
              </label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as 'image/jpeg' | 'image/png' | 'image/webp')}
                className="w-full min-h-[44px] rounded-xl border border-white/10 bg-[#0D111C] px-3 py-2 text-sm font-medium text-white focus:border-blue-500 focus:outline-none"
              >
                <option value="image/jpeg">JPEG (.jpg)</option>
                <option value="image/png">PNG (.png)</option>
                <option value="image/webp">WebP (.webp)</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => setLockRatio((v) => !v)}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                lockRatio
                  ? 'border-blue-500/40 bg-blue-500/15 text-blue-300'
                  : 'border-white/10 bg-white/5 text-slate-400'
              }`}
            >
              {lockRatio ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
              {lockRatio ? (lang === 'hi' ? 'अनुपात लॉक' : 'Ratio Locked') : (lang === 'hi' ? 'मुक्त अनुपात' : 'Free Ratio')}
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleResize}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-purple-500"
            >
              {lang === 'hi' ? 'इमेज रीसाइज़ करें' : 'Resize Image'}
            </button>
            {resizedUrl && (
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-purple-500/40 bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-purple-500"
              >
                <Download className="h-4 w-4" />
                {lang === 'hi' ? 'रीसाइज़्ड इमेज डाउनलोड करें' : 'Download Resized Image'}
              </button>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10"
            >
              <RotateCcw className="h-4 w-4" />
              {t(UI_COPY.common.reset)}
            </button>
          </div>

          {/* Output Result */}
          {resizedUrl && (
            <div className="rounded-2xl border border-blue-500/25 bg-blue-500/10 p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-semibold text-white">
                  {lang === 'hi' ? 'रीसाइज़्ड आउटपुट तैयार है' : 'Resized Output Ready'}
                </span>
                <span className="font-mono text-xs text-blue-300 tabular-nums">
                  {width} × {height} px · {(resizedSize / 1024).toFixed(1)} KB
                </span>
              </div>
              <img
                src={resizedUrl}
                alt="Resized image preview"
                className="max-h-72 w-full rounded-xl bg-[#04060A] object-contain p-2"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
