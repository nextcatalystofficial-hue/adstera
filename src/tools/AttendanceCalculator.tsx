import { useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';

const TARGETS = [65, 75, 80, 85];

export function AttendanceCalculator() {
  const { lang, t } = useLanguage();
  const [attendedStr, setAttendedStr] = useState('42');
  const [totalStr, setTotalStr] = useState('60');
  const [targetStr, setTargetStr] = useState('75');
  const [copied, setCopied] = useState(false);

  const attended = Math.max(0, Math.floor(Number(attendedStr) || 0));
  const total = Math.max(0, Math.floor(Number(totalStr) || 0));
  const target = Math.min(99, Math.max(1, Number(targetStr) || 75));

  const invalid = total === 0 || attended > total;
  const currentPct = !invalid ? (attended / total) * 100 : 0;
  const targetRatio = target / 100;

  let classesNeeded = 0;
  let classesCanMiss = 0;

  if (!invalid) {
    if (currentPct < target) {
      // (attended + x) / (total + x) >= targetRatio => x >= (targetRatio * total - attended) / (1 - targetRatio)
      classesNeeded = Math.max(0, Math.ceil((targetRatio * total - attended) / (1 - targetRatio)));
    } else {
      // attended / (total + y) >= targetRatio => y <= attended / targetRatio - total
      classesCanMiss = Math.max(0, Math.floor(attended / targetRatio - total));
    }
  }

  const handleReset = () => {
    setAttendedStr('42');
    setTotalStr('60');
    setTargetStr('75');
    setCopied(false);
  };

  const statusText = invalid
    ? lang === 'hi'
      ? 'कृपया सही संख्या दर्ज करें (उपस्थित कक्षाएं कुल कक्षाओं से अधिक नहीं हो सकतीं)।'
      : 'Please enter valid numbers (attended classes cannot exceed total classes).'
    : currentPct < target
    ? lang === 'hi'
      ? `${target}% उपस्थिति तक पहुंचने के लिए आपको अगली लगातार ${classesNeeded} कक्षाएं अटेंड करनी होंगी।`
      : `You need to attend the next ${classesNeeded} consecutive ${classesNeeded === 1 ? 'class' : 'classes'} to reach ${target}%.`
    : classesCanMiss > 0
    ? lang === 'hi'
      ? `आप सुरक्षित हैं! आप ${target}% से ऊपर रहते हुए अगली ${classesCanMiss} कक्षाएं छोड़ सकते हैं।`
      : `You are on track! You can safely miss up to ${classesCanMiss} upcoming ${classesCanMiss === 1 ? 'class' : 'classes'} and stay at or above ${target}%.`
    : lang === 'hi'
    ? `आप ठीक ${target}% लक्ष्य पर हैं — अगली कक्षा मिस करने पर प्रतिशत नीचे गिर जाएगा।`
    : `You are right on your ${target}% target — do not miss the next class.`;

  const handleCopy = async () => {
    if (invalid) return;
    try {
      await navigator.clipboard.writeText(`Current Attendance: ${currentPct.toFixed(2)}% (${attended}/${total}). ${statusText}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            {lang === 'hi' ? 'अटेंड की गई कक्षाएं' : 'Classes Attended'}
          </label>
          <input
            type="number"
            min="0"
            value={attendedStr}
            onChange={(e) => setAttendedStr(e.target.value)}
            className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-base text-slate-900 tabular-nums focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            {lang === 'hi' ? 'कुल हुई कक्षाएं' : 'Total Classes Held'}
          </label>
          <input
            type="number"
            min="1"
            value={totalStr}
            onChange={(e) => setTotalStr(e.target.value)}
            className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-base text-slate-900 tabular-nums focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            {lang === 'hi' ? 'लक्ष्य उपस्थिति (%)' : 'Required Target (%)'}
          </label>
          <input
            type="number"
            min="1"
            max="99"
            value={targetStr}
            onChange={(e) => setTargetStr(e.target.value)}
            className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-base text-slate-900 tabular-nums focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-500">
          {lang === 'hi' ? 'सामान्य नियम:' : 'Common Requirements:'}
        </span>
        {TARGETS.map((pct) => (
          <button
            key={pct}
            type="button"
            onClick={() => setTargetStr(String(pct))}
            className={`min-h-[38px] rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
              Number(targetStr) === pct
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {pct}%
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/70 via-white to-purple-50/40 p-6">
        {invalid ? (
          <p className="text-sm font-medium text-red-700">{statusText}</p>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  {lang === 'hi' ? 'वर्तमान उपस्थिति' : 'Current Attendance'}
                </p>
                <div className="mt-1 flex items-baseline gap-3">
                  <span
                    className={`font-mono text-4xl font-bold tabular-nums ${
                      currentPct >= target ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {currentPct.toFixed(2)}%
                  </span>
                  <span className="text-sm font-medium text-slate-600">
                    ({currentPct >= target ? (lang === 'hi' ? 'लक्ष्य से ऊपर' : 'Above Target') : (lang === 'hi' ? 'लक्ष्य से कम' : 'Below Target')})
                  </span>
                </div>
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

            {/* Visual progress bar */}
            <div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  style={{ width: `${Math.min(100, currentPct)}%` }}
                  className={`h-full rounded-full transition-all duration-200 ${
                    currentPct >= target ? 'bg-emerald-600' : 'bg-amber-500'
                  }`}
                />
              </div>
              <p className="mt-3 text-sm font-medium text-slate-800">{statusText}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
