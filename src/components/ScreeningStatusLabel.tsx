import { AlertCircle, CheckCircle2, HelpCircle, SearchCheck } from 'lucide-react';
import type { ScreeningStatus } from '../../shared/types.ts';
import type { TranslationDictionary } from '../translations/index.ts';

interface ScreeningStatusLabelProps {
  status: ScreeningStatus;
  t: TranslationDictionary;
}

export function ScreeningStatusLabel({ status, t }: ScreeningStatusLabelProps) {
  const config: Record<
    ScreeningStatus,
    { icon: typeof CheckCircle2; tone: string }
  > = {
    'No obvious issue detected': {
      icon: CheckCircle2,
      tone: 'text-[#2D6A4F] dark:text-[#74C69D]',
    },
    'Possible disease indicators': {
      icon: AlertCircle,
      tone: 'text-[#9A6316] dark:text-[#E2B25E]',
    },
    'Needs further verification': {
      icon: SearchCheck,
      tone: 'text-[#5C5346] dark:text-[#C4BAAB]',
    },
    'Unable to determine': {
      icon: HelpCircle,
      tone: 'text-[#6B726E] dark:text-[#9AA8A0]',
    },
  };

  const { icon: Icon, tone } = config[status] ?? config['Needs further verification'];

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${tone}`}>
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{t.statuses[status] ?? status}</span>
    </span>
  );
}
