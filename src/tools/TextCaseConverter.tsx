import { useState } from 'react';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';

const MINOR_WORDS = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'nor', 'of', 'on', 'or', 'so', 'the', 'to', 'up', 'yet']);

function toSentenceCase(input: string): string {
  return input
    .toLowerCase()
    .replace(/(^\s*[a-z])|([.!?]\s+[a-z])/g, (m) => m.toUpperCase());
}

function toTitleCase(input: string): string {
  const words = input.toLowerCase().split(/\s+/);
  return words
    .map((word, index) => {
      if (!word) return '';
      if (index !== 0 && index !== words.length - 1 && MINOR_WORDS.has(word)) {
        return word;
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

function toCamelCase(input: string): string {
  const words = input
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .toLowerCase()
    .split(/\s+/);
  return words
    .map((w, i) => (i === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join('');
}

function toPascalCase(input: string): string {
  return input
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map((w) => (w ? w.charAt(0).toUpperCase() + w.slice(1) : ''))
    .join('');
}

function toSnakeCase(input: string): string {
  return input
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .join('_');
}

function toKebabCase(input: string): string {
  return input
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .join('-');
}

function toAlternatingCase(input: string): string {
  let toggle = true;
  return input
    .split('')
    .map((ch) => {
      if (/[a-zA-Z]/.test(ch)) {
        const res = toggle ? ch.toUpperCase() : ch.toLowerCase();
        toggle = !toggle;
        return res;
      }
      return ch;
    })
    .join('');
}

export function TextCaseConverter() {
  const { lang, t } = useLanguage();
  const [text, setText] = useState(
    'free online tools to make your daily work easier with rozketools.'
  );
  const [lastAction, setLastAction] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const applyTransform = (label: string, fn: (val: string) => string) => {
    setText((prev) => fn(prev));
    setLastAction(label);
    setCopied(false);
  };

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

  const handleDownload = () => {
    if (!text) return;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rozketools-converted-text.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const buttons = [
    { label: 'Sentence case', fn: toSentenceCase },
    { label: 'Title Case', fn: toTitleCase },
    { label: 'UPPERCASE', fn: (s: string) => s.toUpperCase() },
    { label: 'lowercase', fn: (s: string) => s.toLowerCase() },
    { label: 'camelCase', fn: toCamelCase },
    { label: 'PascalCase', fn: toPascalCase },
    { label: 'snake_case', fn: toSnakeCase },
    { label: 'kebab-case', fn: toKebabCase },
    { label: 'aLtErNaTiNg', fn: toAlternatingCase },
    {
      label: lang === 'hi' ? 'अतिरिक्त स्पेस हटाएं' : 'Clean Extra Spaces',
      fn: (s: string) => s.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim(),
    },
  ];

  return (
    <div className="space-y-5">
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label htmlFor="case-converter-input" className="text-sm font-medium text-slate-300">
            {lang === 'hi' ? 'टेक्स्ट दर्ज करें और नीचे केस चुनें' : 'Enter text and click any case transformation below'}
          </label>
          {lastAction && (
            <span className="text-xs font-medium text-blue-400">
              {lang === 'hi' ? `लागू: ${lastAction}` : `Applied: ${lastAction}`}
            </span>
          )}
        </div>
        <textarea
          id="case-converter-input"
          rows={7}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={lang === 'hi' ? 'अपना टेक्स्ट यहाँ पेस्ट करें...' : 'Paste or type text here...'}
          className="w-full rounded-2xl border border-white/10 bg-[#080B12] p-4 text-base leading-relaxed text-white placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
        />
      </div>

      {/* Case Action Grid */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
        {buttons.map((b) => (
          <button
            key={b.label}
            type="button"
            onClick={() => applyTransform(b.label, b.fn)}
            className="min-h-[42px] rounded-xl border border-white/10 bg-[#080B12] px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-500/50 hover:bg-blue-500/15 hover:text-blue-300 sm:text-sm"
          >
            {b.label}
          </button>
        ))}
      </div>

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <p className="font-mono text-xs text-slate-400 tabular-nums">
          {text.length} {lang === 'hi' ? 'अक्षर' : 'chars'} · {text.trim() ? text.trim().split(/\s+/).length : 0}{' '}
          {lang === 'hi' ? 'शब्द' : 'words'}
        </p>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!text}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-purple-500 disabled:opacity-40 whitespace-nowrap"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? t(UI_COPY.common.copied) : t(UI_COPY.common.copyResult)}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            disabled={!text}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 disabled:opacity-40 whitespace-nowrap"
          >
            <Download className="h-4 w-4" />
            .txt
          </button>
          <button
            type="button"
            onClick={() => {
              setText('');
              setLastAction('');
            }}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" />
            {t(UI_COPY.common.reset)}
          </button>
        </div>
      </div>
    </div>
  );
}
