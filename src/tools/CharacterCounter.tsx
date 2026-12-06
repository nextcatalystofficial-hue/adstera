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
        <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-3.5">
          <p className="text-xs font-medium text-blue-400">{lang === 'hi' ? 'कुल अक्षर' : 'Characters'}</p>
          <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">{metrics.total}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#080B12] p-3.5">
          <p className="text-xs text-slate-400">{lang === 'hi' ? 'बिना स्पेस' : 'No Spaces'}</p>
          <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">{metrics.withoutSpaces}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#080B12] p-3.5">
          <p className="text-xs text-slate-400">{lang === 'hi' ? 'स्पेस' : 'Spaces'}</p>
          <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">{metrics.spaces}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#080B12] p-3.5">
          <p className="text-xs text-slate-400">{lang === 'hi' ? 'पंक्तियाँ' : 'Lines'}</p>
          <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">{metrics.lines}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#080B12] p-3.5">
          <p className="text-xs text-slate-400">{lang === 'hi' ? 'UTF-8 बाइट्स' : 'UTF-8 Bytes'}</p>
          <p className="mt-1 font-mono text-2xl font-bold text-purple-400 tabular-nums">{metrics.bytes}</p>
        </div>
      </div>

      {/* Textarea */}
      <div>
        <label htmlFor="char-counter-input" className="mb-1.5 block text-sm font-medium text-slate-300">
          {lang === 'hi' ? 'अपना टेक्स्ट दर्ज करें' : 'Enter or paste text to check character limits'}
        </label>
        <textarea
          id="char-counter-input"
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={lang === 'hi' ? 'यहाँ टाइप करें...' : 'Paste your meta title, description, SMS, or social caption...'}
          className="w-full rounded-2xl border border-white/10 bg-[#080B12] p-4 text-base leading-relaxed text-white placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap justify-end gap-2.5">
        <button
          type="button"
          onClick={handleCopy}
          disabled={!text}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-purple-500 disabled:opacity-40 whitespace-nowrap"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? t(UI_COPY.common.copied) : lang === 'hi' ? 'टेक्स्ट कॉपी करें' : 'Copy Text'}
        </button>
        <button
          type="button"
          onClick={() => setText('')}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 whitespace-nowrap"
        >
          <RotateCcw className="h-4 w-4" />
          {t(UI_COPY.common.reset)}
        </button>
      </div>

      {/* Live SEO & Social Limit Gauges */}
      <div className="rounded-2xl border border-white/10 bg-[#080B12] p-5">
        <h3 className="mb-4 text-sm font-semibold text-slate-200">
          {lang === 'hi' ? 'SEO और सोशल मीडिया सीमा संकेतक' : 'SEO & Social Media Character Limits'}
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PLATFORM_LIMITS.map((item) => {
            const pct = Math.min(100, (metrics.total / item.limit) * 100);
            const over = metrics.total > item.limit;
            const remaining = item.limit - metrics.total;
            return (
              <div key={item.name} className="rounded-xl border border-white/10 bg-[#0D111C] p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">{item.name}</span>
                  <span
                    className={`font-mono font-semibold tabular-nums ${
                      over ? 'text-red-400' : 'text-emerald-400'
                    }`}
                  >
                    {metrics.total} / {item.limit}{' '}
                    {over
                      ? `(${Math.abs(remaining)} over)`
                      : `(${remaining} left)`}
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    style={{ width: `${pct}%` }}
                    className={`h-full rounded-full transition-all duration-150 ${
                      over ? 'bg-red-500' : pct > 85 ? 'bg-amber-500' : 'bg-blue-500'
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
