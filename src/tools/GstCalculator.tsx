import { useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';

const SLABS = [3, 5, 12, 18, 28];

export function GstCalculator() {
  const { lang, t } = useLanguage();
  const [amountStr, setAmountStr] = useState('10000');
  const [gstRateStr, setGstRateStr] = useState('18');
  const [taxMode, setTaxMode] = useState<'exclusive' | 'inclusive'>('exclusive');
  const [supplyType, setSupplyType] = useState<'intra' | 'inter'>('intra');
  const [copied, setCopied] = useState(false);

  const amount = parseFloat(amountStr) || 0;
  const rate = Math.max(0, parseFloat(gstRateStr) || 0);

  let netAmount = 0;
  let gstAmount = 0;
  let totalAmount = 0;

  if (taxMode === 'exclusive') {
    netAmount = amount;
    gstAmount = (amount * rate) / 100;
    totalAmount = amount + gstAmount;
  } else {
    totalAmount = amount;
    netAmount = amount / (1 + rate / 100);
    gstAmount = totalAmount - netAmount;
  }

  const halfGst = gstAmount / 2;

  const fmt = (n: number) =>
    `₹${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const handleReset = () => {
    setAmountStr('10000');
    setGstRateStr('18');
    setTaxMode('exclusive');
    setSupplyType('intra');
    setCopied(false);
  };

  const handleCopy = async () => {
    const lines = [
      `Base Amount: ${fmt(netAmount)}`,
      supplyType === 'intra'
        ? `CGST (${rate / 2}%): ${fmt(halfGst)} | SGST (${rate / 2}%): ${fmt(halfGst)}`
        : `IGST (${rate}%): ${fmt(gstAmount)}`,
      `Total GST (${rate}%): ${fmt(gstAmount)}`,
      `Total Invoice Value: ${fmt(totalAmount)}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      {/* Mode Toggle */}
      <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-[#080B12] p-1.5">
        <button
          type="button"
          onClick={() => setTaxMode('exclusive')}
          className={`min-h-[42px] rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
            taxMode === 'exclusive'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-400 hover:bg-white/5 hover:text-white'
          }`}
        >
          {lang === 'hi' ? 'GST जोड़ें (Exclusive)' : 'Add GST (Exclusive)'}
        </button>
        <button
          type="button"
          onClick={() => setTaxMode('inclusive')}
          className={`min-h-[42px] rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
            taxMode === 'inclusive'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'text-slate-400 hover:bg-white/5 hover:text-white'
          }`}
        >
          {lang === 'hi' ? 'GST हटाएं (Inclusive)' : 'Remove GST (Inclusive)'}
        </button>
      </div>

      {/* Amount & Rate */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-300">
            {taxMode === 'exclusive'
              ? lang === 'hi' ? 'मूल राशि (₹)' : 'Base Amount (₹)'
              : lang === 'hi' ? 'कुल बिल राशि (GST सहित ₹)' : 'Total Inclusive Amount (₹)'}
          </label>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            value={amountStr}
            onChange={(e) => setAmountStr(e.target.value)}
            className="w-full min-h-[46px] rounded-xl border border-white/10 bg-[#080B12] px-4 py-2.5 font-mono text-base text-white tabular-nums focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-300">
            {lang === 'hi' ? 'GST दर (%)' : 'GST Rate (%)'}
          </label>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            max="100"
            value={gstRateStr}
            onChange={(e) => setGstRateStr(e.target.value)}
            className="w-full min-h-[46px] rounded-xl border border-white/10 bg-[#080B12] px-4 py-2.5 font-mono text-base text-white tabular-nums focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* GST Slab Buttons + Supply Type */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-400">
            {lang === 'hi' ? 'भारतीय स्लैब:' : 'GST Slabs:'}
          </span>
          {SLABS.map((slab) => (
            <button
              key={slab}
              type="button"
              onClick={() => setGstRateStr(String(slab))}
              className={`min-h-[38px] rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                Number(gstRateStr) === slab
                  ? 'border-blue-500 bg-blue-600 text-white'
                  : 'border-white/10 bg-[#080B12] text-slate-300 hover:bg-white/5'
              }`}
            >
              {slab}%
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#080B12] p-1">
          <button
            type="button"
            onClick={() => setSupplyType('intra')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              supplyType === 'intra' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            CGST + SGST
          </button>
          <button
            type="button"
            onClick={() => setSupplyType('inter')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              supplyType === 'inter' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            IGST
          </button>
        </div>
      </div>

      {/* Output Summary */}
      <div className="rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-600/15 via-[#0B1020] to-purple-600/15 p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs text-slate-400">{lang === 'hi' ? 'मूल राशि (Net)' : 'Net Base Amount'}</p>
            <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">{fmt(netAmount)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">
              {lang === 'hi' ? `कुल GST (${rate}%)` : `Total GST (${rate}%)`}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-purple-400 tabular-nums">{fmt(gstAmount)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">{lang === 'hi' ? 'कुल देय राशि' : 'Total Invoice Amount'}</p>
            <p className="mt-1 font-mono text-2xl font-bold text-blue-400 tabular-nums">{fmt(totalAmount)}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
          <div className="flex flex-wrap gap-6 text-sm text-slate-300">
            {supplyType === 'intra' ? (
              <>
                <span>
                  CGST ({rate / 2}%): <strong className="font-mono text-white tabular-nums">{fmt(halfGst)}</strong>
                </span>
                <span>
                  SGST ({rate / 2}%): <strong className="font-mono text-white tabular-nums">{fmt(halfGst)}</strong>
                </span>
              </>
            ) : (
              <span>
                IGST ({rate}%): <strong className="font-mono text-white tabular-nums">{fmt(gstAmount)}</strong>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-purple-500 whitespace-nowrap"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? t(UI_COPY.common.copied) : t(UI_COPY.common.copyResult)}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 whitespace-nowrap"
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
