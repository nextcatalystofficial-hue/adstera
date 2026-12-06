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
      <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1.5">
        <button
          type="button"
          onClick={() => setTaxMode('exclusive')}
          className={`min-h-[42px] rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
            taxMode === 'exclusive'
              ? 'bg-white text-blue-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {lang === 'hi' ? 'GST जोड़ें (Exclusive)' : 'Add GST (Exclusive)'}
        </button>
        <button
          type="button"
          onClick={() => setTaxMode('inclusive')}
          className={`min-h-[42px] rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
            taxMode === 'inclusive'
              ? 'bg-white text-purple-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {lang === 'hi' ? 'GST हटाएं (Inclusive)' : 'Remove GST (Inclusive)'}
        </button>
      </div>

      {/* Amount & Rate */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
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
            className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-base text-slate-900 tabular-nums focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            {lang === 'hi' ? 'GST दर (%)' : 'GST Rate (%)'}
          </label>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            max="100"
            value={gstRateStr}
            onChange={(e) => setGstRateStr(e.target.value)}
            className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-base text-slate-900 tabular-nums focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-none"
          />
        </div>
      </div>

      {/* GST Slab Buttons + Supply Type */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500">
            {lang === 'hi' ? 'भारतीय स्लैब:' : 'GST Slabs:'}
          </span>
          {SLABS.map((slab) => (
            <button
              key={slab}
              type="button"
              onClick={() => setGstRateStr(String(slab))}
              className={`min-h-[38px] rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                Number(gstRateStr) === slab
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {slab}%
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setSupplyType('intra')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              supplyType === 'intra' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            CGST + SGST
          </button>
          <button
            type="button"
            onClick={() => setSupplyType('inter')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              supplyType === 'inter' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            IGST
          </button>
        </div>
      </div>

      {/* Output Summary */}
      <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/70 via-white to-purple-50/40 p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs text-slate-500">{lang === 'hi' ? 'मूल राशि (Net)' : 'Net Base Amount'}</p>
            <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">{fmt(netAmount)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">
              {lang === 'hi' ? `कुल GST (${rate}%)` : `Total GST (${rate}%)`}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-purple-700 tabular-nums">{fmt(gstAmount)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">{lang === 'hi' ? 'कुल देय राशि' : 'Total Invoice Amount'}</p>
            <p className="mt-1 font-mono text-2xl font-bold text-blue-700 tabular-nums">{fmt(totalAmount)}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-4">
          <div className="flex flex-wrap gap-6 text-sm text-slate-700">
            {supplyType === 'intra' ? (
              <>
                <span>
                  CGST ({rate / 2}%): <strong className="font-mono tabular-nums">{fmt(halfGst)}</strong>
                </span>
                <span>
                  SGST ({rate / 2}%): <strong className="font-mono tabular-nums">{fmt(halfGst)}</strong>
                </span>
              </>
            ) : (
              <span>
                IGST ({rate}%): <strong className="font-mono tabular-nums">{fmt(gstAmount)}</strong>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? t(UI_COPY.common.copied) : t(UI_COPY.common.copyResult)}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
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
