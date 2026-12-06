import { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';

function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function AgeCalculator() {
  const { lang, t } = useLanguage();
  const todayStr = useMemo(() => formatIsoDate(new Date()), []);
  const [dob, setDob] = useState('2002-08-15');
  const [asOf, setAsOf] = useState(todayStr);
  const [copied, setCopied] = useState(false);

  type AgeResult =
    | { ok: false; error: string }
    | {
        ok: true;
        years: number;
        months: number;
        days: number;
        totalMonths: number;
        totalWeeks: number;
        remainingWeekDays: number;
        totalDays: number;
        totalHours: number;
        daysUntilBirthday: number;
        bornWeekday: string;
        nextBdayWeekday: string;
      };

  const result = useMemo<AgeResult | null>(() => {
    if (!dob || !asOf) return null;
    const birth = new Date(`${dob}T00:00:00`);
    const target = new Date(`${asOf}T00:00:00`);
    if (Number.isNaN(birth.getTime()) || Number.isNaN(target.getTime())) return null;
    if (birth > target) {
      return {
        ok: false,
        error:
          lang === 'hi'
            ? 'जन्म तिथि लक्षित तिथि से पहले होनी चाहिए।'
            : 'Date of birth must be on or before the target date.',
      };
    }

    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
      const prevMonthLastDay = new Date(target.getFullYear(), target.getMonth(), 0).getDate();
      days += prevMonthLastDay;
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }

    const diffMs = target.getTime() - birth.getTime();
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const remainingWeekDays = totalDays % 7;
    const totalMonths = years * 12 + months;
    const totalHours = totalDays * 24;

    // Next birthday countdown relative to target date
    let nextBday = new Date(target.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBday <= target) {
      nextBday = new Date(target.getFullYear() + 1, birth.getMonth(), birth.getDate());
    }
    const daysUntilBirthday = Math.ceil((nextBday.getTime() - target.getTime()) / (1000 * 60 * 60 * 24));

    const bornWeekday = birth.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-US', { weekday: 'long' });
    const nextBdayWeekday = nextBday.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-US', { weekday: 'long' });

    return {
      ok: true,
      years,
      months,
      days,
      totalMonths,
      totalWeeks,
      remainingWeekDays,
      totalDays,
      totalHours,
      daysUntilBirthday,
      bornWeekday,
      nextBdayWeekday,
    };
  }, [dob, asOf, lang]);

  const handleReset = () => {
    setDob('2002-08-15');
    setAsOf(todayStr);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!result || !result.ok) return;
    const text =
      lang === 'hi'
        ? `आयु: ${result.years} वर्ष, ${result.months} महीने, ${result.days} दिन (कुल ${result.totalDays.toLocaleString('en-IN')} दिन)`
        : `Age: ${result.years} years, ${result.months} months, ${result.days} days (Total ${result.totalDays.toLocaleString('en-IN')} days)`;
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
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="dob-input" className="mb-1.5 block text-sm font-medium text-slate-300">
            {lang === 'hi' ? 'जन्म तिथि (Date of Birth)' : 'Date of Birth'}
          </label>
          <input
            id="dob-input"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full min-h-[46px] rounded-xl border border-white/10 bg-[#080B12] px-4 py-2.5 font-mono text-base text-white [color-scheme:dark] focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="asof-input" className="mb-1.5 block text-sm font-medium text-slate-300">
            {lang === 'hi' ? 'इस तिथि तक आयु (Age As Of)' : 'Calculate Age As Of'}
          </label>
          <input
            id="asof-input"
            type="date"
            value={asOf}
            onChange={(e) => setAsOf(e.target.value)}
            className="w-full min-h-[46px] rounded-xl border border-white/10 bg-[#080B12] px-4 py-2.5 font-mono text-base text-white [color-scheme:dark] focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {result && !result.ok ? (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-300">
          {result.error}
        </div>
      ) : result && result.ok ? (
        <div className="space-y-4">
          <div className="rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-600/15 via-[#0B1020] to-purple-600/15 p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-blue-400">
                  {lang === 'hi' ? 'आपकी सटीक आयु' : 'Exact Chronological Age'}
                </p>
                <div className="mt-2 flex flex-wrap items-baseline gap-x-5 gap-y-2">
                  <div>
                    <span className="font-mono text-4xl font-bold text-white tabular-nums">{result.years}</span>
                    <span className="ml-1.5 text-sm font-medium text-slate-400">{lang === 'hi' ? 'वर्ष' : 'Years'}</span>
                  </div>
                  <div>
                    <span className="font-mono text-3xl font-bold text-blue-400 tabular-nums">{result.months}</span>
                    <span className="ml-1.5 text-sm font-medium text-slate-400">{lang === 'hi' ? 'महीने' : 'Months'}</span>
                  </div>
                  <div>
                    <span className="font-mono text-3xl font-bold text-purple-400 tabular-nums">{result.days}</span>
                    <span className="ml-1.5 text-sm font-medium text-slate-400">{lang === 'hi' ? 'दिन' : 'Days'}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-purple-500 whitespace-nowrap"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? t(UI_COPY.common.copied) : t(UI_COPY.common.copyResult)}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 whitespace-nowrap"
                >
                  <RotateCcw className="h-4 w-4" />
                  {t(UI_COPY.common.reset)}
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-white/10 bg-[#080B12] p-4">
              <p className="text-xs text-slate-400">{lang === 'hi' ? 'कुल महीने' : 'Total Months'}</p>
              <p className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">
                {result.totalMonths.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#080B12] p-4">
              <p className="text-xs text-slate-400">{lang === 'hi' ? 'कुल सप्ताह' : 'Total Weeks'}</p>
              <p className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">
                {result.totalWeeks.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#080B12] p-4">
              <p className="text-xs text-slate-400">{lang === 'hi' ? 'कुल दिन' : 'Total Days'}</p>
              <p className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">
                {result.totalDays.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#080B12] p-4">
              <p className="text-xs text-slate-400">{lang === 'hi' ? 'कुल घंटे' : 'Total Hours'}</p>
              <p className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">
                {result.totalHours.toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#080B12] px-5 py-4 text-sm text-slate-300">
            <div>
              <span className="text-slate-400">{lang === 'hi' ? 'जन्म का दिन: ' : 'Born on: '}</span>
              <span className="font-semibold text-white">{result.bornWeekday}</span>
            </div>
            <div>
              <span className="text-slate-400">{lang === 'hi' ? 'अगला जन्मदिन: ' : 'Next birthday in: '}</span>
              <span className="font-mono font-semibold text-blue-400 tabular-nums">
                {result.daysUntilBirthday} {lang === 'hi' ? 'दिन' : 'days'}
              </span>{' '}
              <span className="text-slate-400">({result.nextBdayWeekday})</span>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
