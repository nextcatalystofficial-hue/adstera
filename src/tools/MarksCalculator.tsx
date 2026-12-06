import { useState } from 'react';
import { Check, Copy, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';

interface SubjectRow {
  id: number;
  name: string;
  obtained: string;
  max: string;
}

const DEFAULT_ROWS: SubjectRow[] = [
  { id: 1, name: 'Mathematics', obtained: '88', max: '100' },
  { id: 2, name: 'Science', obtained: '84', max: '100' },
  { id: 3, name: 'English', obtained: '91', max: '100' },
  { id: 4, name: 'Hindi', obtained: '86', max: '100' },
  { id: 5, name: 'Social Science', obtained: '82', max: '100' },
];

export function MarksCalculator() {
  const { lang, t } = useLanguage();
  const [rows, setRows] = useState<SubjectRow[]>(DEFAULT_ROWS);
  const [copied, setCopied] = useState(false);

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      { id: Date.now(), name: `${lang === 'hi' ? 'विषय' : 'Subject'} ${prev.length + 1}`, obtained: '', max: '100' },
    ]);
  };

  const removeRow = (id: number) => {
    if (rows.length <= 1) return;
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  const updateRow = (id: number, field: keyof Omit<SubjectRow, 'id'>, value: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const totalObtained = rows.reduce((sum, r) => sum + (parseFloat(r.obtained) || 0), 0);
  const totalMax = rows.reduce((sum, r) => sum + (parseFloat(r.max) || 0), 0);
  const percentage = totalMax > 0 ? (totalObtained / totalMax) * 100 : 0;
  const cgpa = Math.min(10, percentage / 9.5);

  const getGradeInfo = (pct: number) => {
    if (pct >= 90) return { grade: 'A+', divEn: 'First Division with Distinction', divHi: 'प्रथम श्रेणी (विशिष्टता सहित)' };
    if (pct >= 75) return { grade: 'A', divEn: 'First Division with Distinction', divHi: 'प्रथम श्रेणी (विशिष्टता सहित)' };
    if (pct >= 60) return { grade: 'B+', divEn: 'First Division', divHi: 'प्रथम श्रेणी' };
    if (pct >= 50) return { grade: 'B', divEn: 'Second Division', divHi: 'द्वितीय श्रेणी' };
    if (pct >= 33) return { grade: 'C', divEn: 'Third Division (Pass)', divHi: 'तृतीय श्रेणी (उत्तीर्ण)' };
    return { grade: 'F', divEn: 'Needs Improvement', divHi: 'सुधार की आवश्यकता' };
  };

  const gradeInfo = getGradeInfo(percentage);

  const handleReset = () => {
    setRows(DEFAULT_ROWS);
    setCopied(false);
  };

  const handleCopy = async () => {
    const summary = `Total Marks: ${totalObtained} / ${totalMax}\nPercentage: ${percentage.toFixed(2)}%\nApprox CBSE CGPA: ${cgpa.toFixed(2)}\nGrade: ${gradeInfo.grade} (${gradeInfo.divEn})`;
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
      <div className="overflow-x-auto">
        <div className="min-w-[460px] space-y-2.5">
          <div className="grid grid-cols-12 gap-2.5 px-1 text-xs font-semibold text-slate-500">
            <div className="col-span-5">{lang === 'hi' ? 'विषय का नाम' : 'Subject Name'}</div>
            <div className="col-span-3">{lang === 'hi' ? 'प्राप्तांक' : 'Marks Obtained'}</div>
            <div className="col-span-3">{lang === 'hi' ? 'अधिकतम अंक' : 'Max Marks'}</div>
            <div className="col-span-1 text-right" />
          </div>

          {rows.map((row) => (
            <div key={row.id} className="grid grid-cols-12 items-center gap-2.5">
              <input
                type="text"
                value={row.name}
                onChange={(e) => updateRow(row.id, 'name', e.target.value)}
                placeholder={lang === 'hi' ? 'विषय' : 'Subject'}
                className="col-span-5 min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              />
              <input
                type="number"
                inputMode="decimal"
                min="0"
                value={row.obtained}
                onChange={(e) => updateRow(row.id, 'obtained', e.target.value)}
                placeholder="0"
                className="col-span-3 min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              />
              <input
                type="number"
                inputMode="decimal"
                min="1"
                value={row.max}
                onChange={(e) => updateRow(row.id, 'max', e.target.value)}
                placeholder="100"
                className="col-span-3 min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              />
              <div className="col-span-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => removeRow(row.id)}
                  disabled={rows.length <= 1}
                  aria-label="Remove subject"
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-30"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <button
          type="button"
          onClick={addRow}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-dashed border-blue-300 bg-blue-50/60 px-4 py-2 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
        >
          <Plus className="h-4 w-4" />
          {lang === 'hi' ? 'नया विषय जोड़ें' : 'Add Subject'}
        </button>
      </div>

      {/* Results Panel */}
      <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/70 via-white to-purple-50/40 p-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div>
            <p className="text-xs text-slate-500">{lang === 'hi' ? 'कुल अंक' : 'Total Marks'}</p>
            <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
              {totalObtained} / {totalMax}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">{lang === 'hi' ? 'कुल प्रतिशत' : 'Percentage'}</p>
            <p className="mt-1 font-mono text-2xl font-bold text-blue-700 tabular-nums">
              {percentage.toFixed(2)}%
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">{lang === 'hi' ? 'अनुमानित CGPA' : 'Approx. CGPA'}</p>
            <p className="mt-1 font-mono text-2xl font-bold text-purple-700 tabular-nums">
              {cgpa.toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">{lang === 'hi' ? 'ग्रेड' : 'Grade'}</p>
            <p className="mt-1 font-mono text-2xl font-bold text-slate-900">{gradeInfo.grade}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4">
          <p className="text-sm font-medium text-slate-700">
            {lang === 'hi' ? gradeInfo.divHi : gradeInfo.divEn}
          </p>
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
