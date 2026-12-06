import { useState } from 'react';
import { ArrowLeftRight, Check, Copy, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';

type CategoryKey = 'length' | 'weight' | 'temperature' | 'area' | 'volume' | 'data' | 'speed';

interface UnitDef {
  id: string;
  label: string;
  /** Factor to convert TO base unit (unused for temperature) */
  toBase: number;
}

const CATEGORIES: Record<
  CategoryKey,
  { en: string; hi: string; units: UnitDef[] }
> = {
  length: {
    en: 'Length',
    hi: 'लंबाई',
    units: [
      { id: 'm', label: 'Meter (m)', toBase: 1 },
      { id: 'km', label: 'Kilometer (km)', toBase: 1000 },
      { id: 'cm', label: 'Centimeter (cm)', toBase: 0.01 },
      { id: 'mm', label: 'Millimeter (mm)', toBase: 0.001 },
      { id: 'in', label: 'Inch (in)', toBase: 0.0254 },
      { id: 'ft', label: 'Foot (ft)', toBase: 0.3048 },
      { id: 'yd', label: 'Yard (yd)', toBase: 0.9144 },
      { id: 'mi', label: 'Mile (mi)', toBase: 1609.344 },
    ],
  },
  weight: {
    en: 'Weight',
    hi: 'वजन',
    units: [
      { id: 'kg', label: 'Kilogram (kg)', toBase: 1 },
      { id: 'g', label: 'Gram (g)', toBase: 0.001 },
      { id: 'mg', label: 'Milligram (mg)', toBase: 0.000001 },
      { id: 't', label: 'Metric Tonne (t)', toBase: 1000 },
      { id: 'lb', label: 'Pound (lb)', toBase: 0.45359237 },
      { id: 'oz', label: 'Ounce (oz)', toBase: 0.0283495231 },
    ],
  },
  temperature: {
    en: 'Temperature',
    hi: 'तापमान',
    units: [
      { id: 'c', label: 'Celsius (°C)', toBase: 1 },
      { id: 'f', label: 'Fahrenheit (°F)', toBase: 1 },
      { id: 'k', label: 'Kelvin (K)', toBase: 1 },
    ],
  },
  area: {
    en: 'Area',
    hi: 'क्षेत्रफल',
    units: [
      { id: 'sqm', label: 'Square Meter (m²)', toBase: 1 },
      { id: 'sqft', label: 'Square Foot (ft²)', toBase: 0.09290304 },
      { id: 'sqyd', label: 'Square Yard (Gaj)', toBase: 0.83612736 },
      { id: 'acre', label: 'Acre', toBase: 4046.8564224 },
      { id: 'hectare', label: 'Hectare (ha)', toBase: 10000 },
      { id: 'sqkm', label: 'Square Kilometer (km²)', toBase: 1000000 },
    ],
  },
  volume: {
    en: 'Volume',
    hi: 'आयतन',
    units: [
      { id: 'l', label: 'Liter (L)', toBase: 1 },
      { id: 'ml', label: 'Milliliter (mL)', toBase: 0.001 },
      { id: 'gal', label: 'US Gallon (gal)', toBase: 3.785411784 },
      { id: 'cup', label: 'Cup (240 mL)', toBase: 0.24 },
      { id: 'cum', label: 'Cubic Meter (m³)', toBase: 1000 },
    ],
  },
  data: {
    en: 'Digital Storage',
    hi: 'डेटा स्टोरेज',
    units: [
      { id: 'b', label: 'Byte (B)', toBase: 1 },
      { id: 'kb', label: 'Kilobyte (KB)', toBase: 1024 },
      { id: 'mb', label: 'Megabyte (MB)', toBase: 1024 ** 2 },
      { id: 'gb', label: 'Gigabyte (GB)', toBase: 1024 ** 3 },
      { id: 'tb', label: 'Terabyte (TB)', toBase: 1024 ** 4 },
    ],
  },
  speed: {
    en: 'Speed',
    hi: 'गति',
    units: [
      { id: 'kmh', label: 'Kilometers/hour (km/h)', toBase: 1 / 3.6 },
      { id: 'ms', label: 'Meters/second (m/s)', toBase: 1 },
      { id: 'mph', label: 'Miles/hour (mph)', toBase: 0.44704 },
      { id: 'kn', label: 'Knot (kn)', toBase: 0.514444 },
    ],
  },
};

function convertValue(cat: CategoryKey, value: number, fromId: string, toId: string): number {
  if (cat === 'temperature') {
    let celsius = value;
    if (fromId === 'f') celsius = (value - 32) * (5 / 9);
    else if (fromId === 'k') celsius = value - 273.15;

    if (toId === 'c') return celsius;
    if (toId === 'f') return celsius * (9 / 5) + 32;
    return celsius + 273.15;
  }
  const units = CATEGORIES[cat].units;
  const fromUnit = units.find((u) => u.id === fromId) || units[0];
  const toUnit = units.find((u) => u.id === toId) || units[1];
  const baseValue = value * fromUnit.toBase;
  return baseValue / toUnit.toBase;
}

function formatNum(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (Math.abs(n) !== 0 && (Math.abs(n) < 0.0001 || Math.abs(n) >= 1e12)) {
    return n.toExponential(4);
  }
  return Number(n.toPrecision(8)).toLocaleString('en-US', { maximumFractionDigits: 6 });
}

export function UnitConverter() {
  const { lang, t } = useLanguage();
  const [category, setCategory] = useState<CategoryKey>('length');
  const [inputVal, setInputVal] = useState('1');
  const [fromUnit, setFromUnit] = useState('km');
  const [toUnit, setToUnit] = useState('m');
  const [copied, setCopied] = useState(false);

  const units = CATEGORIES[category].units;
  const numericVal = parseFloat(inputVal);
  const valid = !Number.isNaN(numericVal);
  const converted = valid ? convertValue(category, numericVal, fromUnit, toUnit) : NaN;

  const handleCategoryChange = (nextCat: CategoryKey) => {
    setCategory(nextCat);
    const nextUnits = CATEGORIES[nextCat].units;
    setFromUnit(nextUnits[0].id);
    setToUnit(nextUnits[1]?.id || nextUnits[0].id);
    setInputVal('1');
  };

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const handleCopy = async () => {
    if (!valid) return;
    const fromLabel = units.find((u) => u.id === fromUnit)?.label || fromUnit;
    const toLabel = units.find((u) => u.id === toUnit)?.label || toUnit;
    try {
      await navigator.clipboard.writeText(`${inputVal} ${fromLabel} = ${formatNum(converted)} ${toLabel}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      {/* Category Selector */}
      <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#080B12] p-1.5">
        {(Object.keys(CATEGORIES) as CategoryKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => handleCategoryChange(key)}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
              category === key
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            {lang === 'hi' ? CATEGORIES[key].hi : CATEGORIES[key].en}
          </button>
        ))}
      </div>

      {/* Converter Controls */}
      <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-11">
        <div className="md:col-span-3">
          <label className="mb-1.5 block text-sm font-medium text-slate-300">
            {lang === 'hi' ? 'मान (Value)' : 'Value'}
          </label>
          <input
            type="number"
            inputMode="decimal"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="w-full min-h-[46px] rounded-xl border border-white/10 bg-[#080B12] px-4 py-2.5 font-mono text-base text-white tabular-nums focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="md:col-span-3">
          <label className="mb-1.5 block text-sm font-medium text-slate-300">
            {lang === 'hi' ? 'से (From)' : 'From'}
          </label>
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="w-full min-h-[46px] rounded-xl border border-white/10 bg-[#080B12] px-3 py-2.5 text-sm font-medium text-white focus:border-blue-500 focus:outline-none"
          >
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-center md:col-span-1">
          <button
            type="button"
            onClick={handleSwap}
            aria-label="Swap units"
            className="flex h-[46px] w-[46px] items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-blue-500/40 hover:bg-blue-500/15 hover:text-blue-300"
          >
            <ArrowLeftRight className="h-4 w-4" />
          </button>
        </div>

        <div className="md:col-span-4">
          <label className="mb-1.5 block text-sm font-medium text-slate-300">
            {lang === 'hi' ? 'में (To)' : 'To'}
          </label>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="w-full min-h-[46px] rounded-xl border border-white/10 bg-[#080B12] px-3 py-2.5 text-sm font-medium text-white focus:border-blue-500 focus:outline-none"
          >
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Primary Result */}
      <div className="rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-600/15 via-[#0B1020] to-purple-600/15 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-blue-400">
              {lang === 'hi' ? 'परिवर्तित मान' : 'Converted Output'}
            </p>
            <p className="mt-1 font-mono text-3xl font-bold text-white tabular-nums">
              {valid ? formatNum(converted) : '—'}{' '}
              <span className="text-lg font-medium text-slate-400">
                {units.find((u) => u.id === toUnit)?.label}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!valid}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-purple-500 disabled:opacity-40 whitespace-nowrap"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? t(UI_COPY.common.copied) : t(UI_COPY.common.copyResult)}
            </button>
            <button
              type="button"
              onClick={() => setInputVal('1')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" />
              {t(UI_COPY.common.reset)}
            </button>
          </div>
        </div>
      </div>

      {/* All-Units Quick Reference Table */}
      {valid && (
        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-200">
            {lang === 'hi' ? 'सभी इकाइयों में समतुल्य मान' : 'All Equivalents Quick Reference'}
          </h3>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {units.map((u) => (
              <div
                key={u.id}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#080B12] px-4 py-3 text-sm"
              >
                <span className="text-slate-400">{u.label}</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {formatNum(convertValue(category, numericVal, fromUnit, u.id))}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
