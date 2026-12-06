import { useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';

type Mode = 'percent_of' | 'what_percent' | 'percent_change' | 'add_sub';

export function PercentageCalculator() {
  const { lang, t } = useLanguage();
  const [mode, setMode] = useState<Mode>('percent_of');
  const [valA, setValA] = useState('18');
  const [valB, setValB] = useState('2500');
  const [addSubOp, setAddSubOp] = useState<'add' | 'sub'>('add');
  const [copied, setCopied] = useState(false);

  const a = parseFloat(valA);
  const b = parseFloat(valB);
  const hasValidNumbers = !Number.isNaN(a) && !Number.isNaN(b);

  let primaryAnswer = '';
  let formulaLine = '';
  let secondaryDetail = '';

  if (hasValidNumbers) {
    if (mode === 'percent_of') {
      const res = (a / 100) * b;
      primaryAnswer = Number.isFinite(res) ? res.toLocaleString('en-IN', { maximumFractionDigits: 4 }) : '—';
      formulaLine = `(${a} ÷ 100) × ${b} = ${primaryAnswer}`;
      secondaryDetail =
        lang === 'hi'
          ? `${b} का ${a}% = ${primaryAnswer}`
          : `${a}% of ${b.toLocaleString('en-IN')} is ${primaryAnswer}`;
    } else if (mode === 'what_percent') {
      if (b !== 0) {
        const res = (a / b) * 100;
        primaryAnswer = `${res.toLocaleString('en-IN', { maximumFractionDigits: 2 })}%`;
        formulaLine = `(${a} ÷ ${b}) × 100 = ${primaryAnswer}`;
        secondaryDetail =
          lang === 'hi'
            ? `${a}, ${b} का ${primaryAnswer} है`
            : `${a} is ${primaryAnswer} of ${b}`;
      } else {
        primaryAnswer = lang === 'hi' ? '0 से भाग संभव नहीं' : 'Cannot divide by 0';
      }
    } else if (mode === 'percent_change') {
      if (a !== 0) {
        const diff = b - a;
        const pct = (diff / Math.abs(a)) * 100;
        const direction = diff > 0 ? (lang === 'hi' ? 'वृद्धि' : 'Increase') : diff < 0 ? (lang === 'hi' ? 'कमी' : 'Decrease') : (lang === 'hi' ? 'कोई बदलाव नहीं' : 'No change');
        primaryAnswer = `${pct > 0 ? '+' : ''}${pct.toLocaleString('en-IN', { maximumFractionDigits: 2 })}%`;
        formulaLine = `((${b} − ${a}) ÷ ${Math.abs(a)}) × 100 = ${primaryAnswer}`;
        secondaryDetail = `${direction} (${diff > 0 ? '+' : ''}${diff.toLocaleString('en-IN', { maximumFractionDigits: 4 })})`;
      } else {
        primaryAnswer = lang === 'hi' ? 'प्रारंभिक मान 0 नहीं हो सकता' : 'Starting value cannot be 0';
      }
    } else if (mode === 'add_sub') {
      const delta = (a * b) / 100;
      const finalVal = addSubOp === 'add' ? a + delta : a - delta;
      primaryAnswer = finalVal.toLocaleString('en-IN', { maximumFractionDigits: 4 });
      formulaLine = `${a} ${addSubOp === 'add' ? '+' : '−'} ${b}% (${delta.toLocaleString('en-IN', { maximumFractionDigits: 4 })}) = ${primaryAnswer}`;
      secondaryDetail =
        lang === 'hi'
          ? `${addSubOp === 'add' ? 'जोड़ने' : 'घटाने'} के बाद अंतिम मान`
          : `Final value after ${addSubOp === 'add' ? 'adding' : 'subtracting'} ${b}%`;
    }
  }

  const handleReset = () => {
    setValA('');
    setValB('');
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!primaryAnswer) return;
    try {
      await navigator.clipboard.writeText(`${secondaryDetail || primaryAnswer} (${formulaLine})`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const modes: { id: Mode; en: string; hi: string }[] = [
    { id: 'percent_of', en: 'X% of Y', hi: 'Y का X%' },
    { id: 'what_percent', en: 'X is what % of Y', hi: 'X, Y का कितना %' },
    { id: 'percent_change', en: '% Increase / Decrease', hi: '% वृद्धि / कमी' },
    { id: 'add_sub', en: 'Add / Subtract %', hi: '% जोड़ें / घटाएं' },
  ];

  const labelA =
    mode === 'percent_of'
      ? lang === 'hi' ? 'प्रतिशत (%)' : 'Percentage (%)'
      : mode === 'what_percent'
      ? lang === 'hi' ? 'भाग (X)' : 'Part Value (X)'
      : mode === 'percent_change'
      ? lang === 'hi' ? 'पुराना मान (Initial)' : 'Original Value (From)'
      : lang === 'hi' ? 'मूल राशि (Amount)' : 'Base Number';

  const labelB =
    mode === 'percent_of'
      ? lang === 'hi' ? 'कुल संख्या (Y)' : 'Of Number (Y)'
      : mode === 'what_percent'
      ? lang === 'hi' ? 'कुल मान (Y)' : 'Whole Value (Y)'
      : mode === 'percent_change'
      ? lang === 'hi' ? 'नया मान (Final)' : 'New Value (To)'
      : lang === 'hi' ? 'प्रतिशत (%)' : 'Percentage (%)';

  return (
    <div className="space-y-6">
      {/* Mode Segmented Bar */}
      <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1.5 sm:grid-cols-4">
        {modes.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setMode(m.id);
              if (m.id === 'percent_of') {
                setValA('18');
                setValB('2500');
              } else if (m.id === 'what_percent') {
                setValA('435');
                setValB('500');
              } else if (m.id === 'percent_change') {
                setValA('1200');
                setValB('1500');
              } else {
                setValA('2000');
                setValB('15');
              }
            }}
            className={`min-h-[42px] rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              mode === m.id
                ? 'bg-white text-blue-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {lang === 'hi' ? m.hi : m.en}
          </button>
        ))}
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">{labelA}</label>
          <input
            type="number"
            inputMode="decimal"
            value={valA}
            onChange={(e) => setValA(e.target.value)}
            placeholder="0"
            className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-base text-slate-900 tabular-nums focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">{labelB}</label>
          <input
            type="number"
            inputMode="decimal"
            value={valB}
            onChange={(e) => setValB(e.target.value)}
            placeholder="0"
            className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-base text-slate-900 tabular-nums focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-none"
          />
        </div>
      </div>

      {mode === 'add_sub' && (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAddSubOp('add')}
            className={`min-h-[40px] rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
              addSubOp === 'add'
                ? 'border-blue-600 bg-blue-50 text-blue-700'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {lang === 'hi' ? '+ प्रतिशत जोड़ें (Add)' : '+ Add Percentage'}
          </button>
          <button
            type="button"
            onClick={() => setAddSubOp('sub')}
            className={`min-h-[40px] rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
              addSubOp === 'sub'
                ? 'border-purple-600 bg-purple-50 text-purple-700'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {lang === 'hi' ? '− प्रतिशत घटाएं (Discount)' : '− Subtract Percentage'}
          </button>
        </div>
      )}

      {/* Result Card */}
      <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/70 via-white to-purple-50/50 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-blue-700">
              {lang === 'hi' ? 'सटीक परिणाम' : 'Calculated Result'}
            </p>
            <p className="mt-1 font-mono text-3xl font-bold text-slate-900 tabular-nums sm:text-4xl">
              {hasValidNumbers ? primaryAnswer : '—'}
            </p>
            {hasValidNumbers && secondaryDetail && (
              <p className="mt-1.5 text-sm text-slate-600">{secondaryDetail}</p>
            )}
            {hasValidNumbers && formulaLine && (
              <p className="mt-1 font-mono text-xs text-slate-500 tabular-nums">{formulaLine}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!hasValidNumbers}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-40 whitespace-nowrap"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? t(UI_COPY.common.copied) : t(UI_COPY.common.copyResult)}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" />
              {t(UI_COPY.common.reset)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
