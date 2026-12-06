import { ExternalLink, SlidersHorizontal } from 'lucide-react';
import { useAdMaster } from '../context/AdMasterContext';
import { SmartlinkButton } from './AdSlot.jsx';

interface SmartlinkOffersSectionProps {
  onConfigureSmartlinks: () => void;
}

export function SmartlinkOffersSection({ onConfigureSmartlinks }: SmartlinkOffersSectionProps) {
  const { config } = useAdMaster();
  const sl = config.smartlinks;

  if (!config.globalEnabled || !sl.enabled) return null;

  return (
    <section className="py-10">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold text-purple-400">
            Advanced Smartlink System · Transparent User-Initiated Offers
          </p>
          <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
            Sponsored Partner Offers & Recommendations
          </h2>
        </div>

        <button
          type="button"
          onClick={onConfigureSmartlinks}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 whitespace-nowrap"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Edit Smartlink URLs
        </button>
      </div>

      {/* Offer Cards */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        {sl.offerCards
          .filter((c) => c.enabled)
          .map((card) => {
            const url = (card.destinationUrl || '').trim();
            const isValid = url.startsWith('https://') || url.startsWith('http://');
            return (
              <div
                key={card.id}
                data-smartlink-id={card.id}
                className="glass-card flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <p className="font-mono text-[11px] text-slate-400">
                    Sponsored · {card.id}
                  </p>
                  <h3 className="mt-1.5 text-base font-bold text-white">{card.title}</h3>
                  <p className="mt-1 text-xs text-slate-400">{card.subtitle}</p>
                </div>

                <div className="mt-4">
                  {isValid ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-blue-500/35 bg-blue-500/15 px-4 py-2 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-500/25"
                    >
                      <span>{card.ctaLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={onConfigureSmartlinks}
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
                    >
                      <span>{card.ctaLabel} (Set URL)</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
      </div>

      {/* Optional Content Recommendation CTA Strip */}
      <div className="mt-4 glass-panel flex flex-col items-start justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-[11px] text-purple-400">
            Optional Content Recommendation CTA · {sl.contentRecommendation.id}
          </p>
          <p className="mt-1 text-sm font-semibold text-white">
            {sl.contentRecommendation.description}
          </p>
        </div>
        <SmartlinkButton
          target="contentRecommendation"
          variant="subtle"
          className="!min-h-[42px] !text-xs shrink-0"
        />
      </div>
    </section>
  );
}
