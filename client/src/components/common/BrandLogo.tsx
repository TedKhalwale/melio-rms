import { cn } from '../../lib/utils';

/**
 * The brand artwork (set in Roundex): "Melio Bay" for the restaurant's public
 * pages, "Melio" for the management system. `on` is the background it sits
 * on: 'auto' follows the light/dark theme, 'dark' is for bars and sections
 * that are dark in both themes (so "Bay" switches from maroon to cream).
 */
export default function BrandLogo({
  variant,
  on = 'auto',
  className,
}: {
  variant: 'site' | 'system';
  on?: 'auto' | 'light' | 'dark';
  className?: string;
}) {
  if (variant === 'system') {
    return <img src="/brand/melio.png" alt="Melio" width={262} height={134} className={cn('h-7 w-auto select-none', className)} draggable={false} />;
  }
  const img = (file: string, extra = '') => (
    <img src={`/brand/${file}`} alt="Melio Bay" width={477} height={158} className={cn('h-9 w-auto select-none', extra, className)} draggable={false} />
  );
  if (on === 'dark') return img('melio-bay-on-dark.png');
  if (on === 'light') return img('melio-bay-on-light.png');
  return (
    <>
      {img('melio-bay-on-light.png', 'dark:hidden')}
      {img('melio-bay-on-dark.png', 'hidden dark:block')}
    </>
  );
}
