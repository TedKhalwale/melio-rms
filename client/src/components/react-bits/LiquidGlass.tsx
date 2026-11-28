import React from 'react';
import { cn } from '../../lib/utils';

interface LiquidGlassProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  // The props below are kept so existing callers compile; the card is now a
  // plain solid panel (simple premium: no blur, glow or cursor effects).
  glowColor?: 'orange' | 'amber' | 'emerald' | 'sapphire' | 'violet' | 'neutral';
  blur?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  intensity?: 'subtle' | 'medium' | 'strong';
  interactive?: boolean;
}

/** A solid card using the shared panel surface (index.css). */
export default function LiquidGlass({
  children,
  className,
  glowColor: _glowColor,
  blur: _blur,
  intensity: _intensity,
  interactive: _interactive,
  ...props
}: LiquidGlassProps) {
  return (
    <div
      className={cn('glass-panel relative overflow-hidden rounded-2xl text-gray-900 dark:text-gray-100', className)}
      {...props}
    >
      {children}
    </div>
  );
}
