import { ArrowRight } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORY_META } from '../data/toolsData';
import { ToolDefinition } from '../types';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: ToolDefinition;
}

export function ToolCard({ tool }: ToolCardProps) {
  const { t } = useLanguage();
  const categoryLabel = t(CATEGORY_META[tool.category].label);

  const iconBg =
    tool.category === 'image' || tool.category === 'pdf'
      ? 'bg-purple-500/15 text-purple-300 border border-purple-500/25 group-hover:bg-purple-600 group-hover:text-white'
      : 'bg-blue-500/15 text-blue-300 border border-blue-500/25 group-hover:bg-blue-600 group-hover:text-white';

  return (
    <Link
      to={`/tools/${tool.slug}`}
      className="group glass-card flex flex-col justify-between rounded-2xl p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-500/45"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-150 ${iconBg}`}
          >
            <ToolIcon name={tool.iconName} className="h-5 w-5" />
          </span>
          <span className="text-xs font-medium text-slate-400">{categoryLabel}</span>
        </div>

        <h3 className="mt-4 text-base font-bold text-white transition-colors group-hover:text-blue-300">
          {t(tool.name)}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-400 line-clamp-2">
          {t(tool.shortDesc)}
        </p>
      </div>

      <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-blue-400">
        <span>{tool.isBrowserPrivate ? 'Private Browser Tool' : 'Open Free Tool'}</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
