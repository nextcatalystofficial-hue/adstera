import { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'that', 'with', 'this', 'from', 'are', 'was', 'were', 'have', 'has', 'had',
  'not', 'but', 'you', 'your', 'our', 'can', 'will', 'all', 'any', 'into', 'over', 'also', 'their',
  'they', 'them', 'about', 'more', 'when', 'what', 'which', 'how', 'who', 'use', 'using',
]);

export function WordCounter() {
  const { lang, t } = useLanguage();
  const [text, setText] = useState(
    'RozKeTools provides fast, free online tools for students, bloggers, and professionals. Paste your essay or blog draft here to count words, sentences, reading time, and top keyword density instantly.'
  );
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const wordsArray = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
    const wordCount = wordsArray.length;
    const charWithSpaces = text.length;
    const charNoSpaces = text.replace(/\s/g, '').length;
    const sentences = trimmed
      ? trimmed.split(/[.!?।]+/).filter((s) => s.trim().length > 0).length
      : 0;
    const paragraphs = trimmed
      ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length
      : 0;

    const readingMinutes = wordCount > 0 ? Math.max(1, Math.ceil(wordCount / 225)) : 0;
    const speakingMinutes = wordCount > 0 ? Math.max(1, Math.ceil(wordCount / 135)) : 0;

    // Keyword density (words >= 3 chars excluding common stop words)
    const freq = new Map<string, number>();
    wordsArray.forEach((raw) => {
      const cleaned = raw.toLowerCase().replace(/^[^a-z0-9\u0900-\u097f]+|[^a-z0-9\u0900-\u097f]+$/g, '');
      if (cleaned.length >= 3 && !STOP_WORDS.has(cleaned)) {
        freq.set(cleaned, (freq.get(cleaned) || 0) + 1);
      }
    });

    const topKeywords = Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([word, count]) => ({
        word,
        count,
        density: wordCount > 0 ? ((count / wordCount) * 100).toFixed(1) : '0.0',
      }));

    return {
      wordCount,
      charWithSpaces,
      charNoSpaces,
      sentences,
      paragraphs,
      readingMinutes,
      speakingMinutes,
      topKeywords,
    };
  }, [text]);

  const handleCopy = async () => {
    const summary = `Words: ${stats.wordCount} | Characters: ${stats.charWithSpaces} (${stats.charNoSpaces} no spaces) | Sentences: ${stats.sentences} | Paragraphs: ${stats.paragraphs} | Reading Time: ~${stats.readingMinutes} min`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      {/* Live Metric Row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-3.5">
          <p className="text-xs font-medium text-blue-400">{lang === 'hi' ? 'शब्द (Words)' : 'Words'}</p>
          <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
            {stats.wordCount.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#080B12] p-3.5">
          <p className="text-xs text-slate-400">{lang === 'hi' ? 'अक्षर (कुल)' : 'Characters'}</p>
          <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
            {stats.charWithSpaces.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#080B12] p-3.5">
          <p className="text-xs text-slate-400">{lang === 'hi' ? 'बिना स्पेस' : 'No Spaces'}</p>
          <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
            {stats.charNoSpaces.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#080B12] p-3.5">
          <p className="text-xs text-slate-400">{lang === 'hi' ? 'वाक्य' : 'Sentences'}</p>
          <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
            {stats.sentences.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#080B12] p-3.5">
          <p className="text-xs text-slate-400">{lang === 'hi' ? 'पैराग्राफ' : 'Paragraphs'}</p>
          <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
            {stats.paragraphs.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#080B12] p-3.5">
          <p className="text-xs text-slate-400">{lang === 'hi' ? 'पढ़ने का समय' : 'Read Time'}</p>
          <p className="mt-1 font-mono text-2xl font-bold text-purple-400 tabular-nums">
            {stats.readingMinutes > 0 ? `${stats.readingMinutes}m` : '0m'}
          </p>
        </div>
      </div>

      {/* Textarea */}
      <div>
        <label htmlFor="word-counter-input" className="mb-1.5 block text-sm font-medium text-slate-300">
          {lang === 'hi' ? 'अपना टेक्स्ट यहाँ लिखें या पेस्ट करें' : 'Type or paste your text below'}
        </label>
        <textarea
          id="word-counter-input"
          rows={8}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={lang === 'hi' ? 'शब्द गिनने के लिए यहाँ टाइप करें...' : 'Start typing or paste an article, essay, or caption...'}
          className="w-full rounded-2xl border border-white/10 bg-[#080B12] p-4 text-base leading-relaxed text-white placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
        />
      </div>

      {/* Actions + Speaking Time */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-400">
          {lang === 'hi'
            ? `अनुमानित बोलने का समय: ~${stats.speakingMinutes} मिनट (135 शब्द/मिनट)`
            : `Estimated speaking time: ~${stats.speakingMinutes} min (at 135 wpm)`}
        </p>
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
            onClick={() => setText('')}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" />
            {t(UI_COPY.common.reset)}
          </button>
        </div>
      </div>

      {/* Top Keyword Density */}
      {stats.topKeywords.length > 0 && (
        <div className="rounded-xl border border-white/10 bg-[#080B12] p-4">
          <h3 className="mb-3 text-sm font-semibold text-slate-200">
            {lang === 'hi' ? 'शीर्ष कीवर्ड डेंसिटी (SEO)' : 'Top Keyword Density'}
          </h3>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {stats.topKeywords.map((kw) => (
              <div
                key={kw.word}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0D111C] px-3.5 py-2 text-sm"
              >
                <span className="truncate font-medium text-slate-200">{kw.word}</span>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {kw.count}× ({kw.density}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
