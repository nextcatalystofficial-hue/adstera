import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BilingualText } from '../types';

interface FaqItem {
  question: BilingualText;
  answer: BilingualText;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const { t } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={idx}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50/70"
            >
              <span className="text-sm font-semibold text-slate-900 sm:text-base">
                {t(item.question)}
              </span>
              <ChevronDown
                className={`h-4.5 w-4.5 shrink-0 text-slate-400 transition-transform duration-150 ${
                  isOpen ? 'rotate-180 text-blue-600' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 text-sm leading-relaxed text-slate-600">
                {t(item.answer)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
