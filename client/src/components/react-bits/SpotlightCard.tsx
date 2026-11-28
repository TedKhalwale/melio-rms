import React from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  /** Kept so existing callers compile; the card no longer has a cursor glow. */
  spotlightColor?: string;
}

/** A plain bordered card (simple premium: no blur, gradient or glow). */
export function SpotlightCard({ children, className = '', spotlightColor: _spotlightColor, ...props }: SpotlightCardProps) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-white/10 transition-colors duration-300 w-full min-w-0 ${className}`} {...props}>
      {children}
    </div>
  );
}

export default SpotlightCard;
