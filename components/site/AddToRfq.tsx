'use client';

import { Check, Plus } from 'lucide-react';
import { useRfq } from './RfqProvider';
import { getDict, type Locale } from '@/lib/i18n';

type Props = {
  locale: Locale;
  slug: string;
  name: string;
  image: string;
  divisionSlug: string;
  divisionName: string;
  className?: string;
  compact?: boolean;
};

export function AddToRfq({ locale, slug, name, image, divisionSlug, divisionName, className = 'btn btn-gold btn-sm', compact = false }: Props) {
  const { add, has } = useRfq();
  const dict = getDict(locale);
  const added = has(slug);
  return (
    <button
      type="button"
      className={`${className}${added ? ' added' : ''}`}
      aria-label={added ? `${name} — ${dict.actions.inRfq}` : `${dict.actions.addToRfq}: ${name}`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!added) add({ slug, name, image, divisionSlug, divisionName });
      }}
      disabled={added}
    >
      {added ? <Check size={14} /> : <Plus size={14} />}
      <span>{added ? dict.actions.inRfq : compact ? dict.actions.addToRfq : dict.actions.addToRfq}</span>
    </button>
  );
}
