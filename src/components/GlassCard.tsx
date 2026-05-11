import React from 'react';
import { cn } from '../lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className, title }) => {
  return (
    <div className={cn("glass-card p-6 flex flex-col gap-4", className)}>
      {title && <h3 className="text-lg font-semibold text-white/90">{title}</h3>}
      {children}
    </div>
  );
};
