import { ICONS } from './icons-data';

export type IconName = keyof typeof ICONS;
export function Icon({ name, size = 20, className = '' }: { name: IconName; size?: number; className?: string }) {
  const i = ICONS[name];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" className={`shrink-0 ${i.m ? 'rtl:-scale-x-100' : ''} ${className}`}>
      <path d={i.d} />
    </svg>
  );
}
