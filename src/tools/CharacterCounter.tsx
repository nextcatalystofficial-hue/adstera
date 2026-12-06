import { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';

const PLATFORM_LIMITS = [
  { name: 'Google SEO Meta Title', limit: 60 },
  { name: 'Google SEO Meta Description', limit: 160 },
  { name: 'Standard SMS Message', limit: 160 },
  { name: 'Instagram Bio', limit: 150 },
  { name: 'LinkedIn Headline', limit: 220 },
  { name: 'X / Twitter Post', limit: 280 },
];

export function CharacterCounter() {
  const { lang, t } = useLanguage();
  const [text, setText] = useState(
    'Free online calculators, image compressor, and PDF utilities for students and creators.'
  );
  const [copied, setCopied] = useState(false);

  const metrics = useMemo(() => {
    const total = text.length;
    const withoutSpaces = text.replace(/\s/g, '').length;
    const spaces = total - withoutSpaces;
    const lines = text.length === 0 ? 0 : text.split(/\r\n|\r|\n/).length;
    const bytes = new TextEncoder().encode(text).length;
    return { total, withoutSpaces, spaces, lines, bytes };
  }, [text]);

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-3.5">
          <p className="text-xs font-medium text-blue-700">{lang === 'hi' ? 'कुल अक्षर' : 'Characters'}</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">{metrics.total}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <p className="text-xs text-slate-500">{lang === 'hi' ? 'बिना स्पेस' : 'No Spaces'}</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">{metrics.withoutSpaces}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <p className="text-xs text-slate-500">{lang === 'hi' ? 'स्पेस' : 'Spaces'}</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">{metrics.spaces}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <p className="text-xs text-slate-500">{lang === 'hi' ? 'पंक्तियाँ' : 'Lines'}</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">{metrics.lines}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <p className="text-xs text-slate-500">{lang === 'hi' ? 'UTF-8 बाइट्स' : 'UTF-8 Bytes'}</p>
          <p className="mt-1 font-mono text-2xl font-bold text-purple-700 tabular-nums">{metrics.bytes}</p>
        </div>
      </div>

      {/* Textarea */}
      <div>
        <label htmlFor="char-counter-input" className="mb-1.5 block text-sm font-medium text-slate-700">
          {lang === 'hi' ? 'अपना टेक्स्ट दर्ज करें' : 'Enter or paste text to check character limits'}
        </label>
        <textarea
          id="char-counter-input"
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={lang === 'hi' ? 'यहाँ टाइप करें...' : 'Paste your meta title, description, SMS, or social caption...'}
          className="w-full rounded-2xl border border-slate-300 bg-white p-4 text-base leading-relaxed text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap justify-end gap-2.5">
        <button
          type="button"
          onClick={handleCopy}
          disabled={!text}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-40 whitespace-nowrap"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? t(UI_COPY.common.copied) : lang === 'hi' ? 'टेक्स्ट कॉपी करें' : 'Copy Text'}
        </button>
        <button
          type="button"
          onClick={() => setText('')}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
        >
          <RotateCcw className="h-4 w-4" />
          {t(UI_COPY.common.reset)}
        </button>
      </div>

      {/* Live SEO & Social Limit Gauges */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
        <h3 className="mb-4 text-sm font-semibold text-slate-800">
          {lang === 'hi' ? 'SEO और सोशल मीडिया सीमा संकेतक' : 'SEO & Social Media Character Limits'}
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PLATFORM_LIMITS.map((item) => {
            const pct = Math.min(100, (metrics.total / item.limit) * 100);
            const over = metrics.total > item.limit;
            const remaining = item.limit - metrics.total;
            return (
              <div key={item.name} className="rounded-xl border border-slate-200 bg-white p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">{item.name}</span>
                  <span
                    className={`font-mono font-semibold tabular-nums ${
                      over ? 'text-red-600' : 'text-emerald-700'
                    }`}
                  >
                    {metrics.total} / {item.limit}{' '}
                    {over
                      ? `(${Math.abs(remaining)} over)`
                      : `(${remaining} left)`}
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    style={{ width: `${pct}%` }}
                    className={`h-full rounded-full transition-all duration-150 ${
                      over ? 'bg-red-500' : pct > 85 ? 'bg-amber-500' : 'bg-blue-600'
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
