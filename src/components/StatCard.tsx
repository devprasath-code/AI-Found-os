import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '../lib/utils';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, icon: Icon, trend, className }) => {
  return (
    <div className={cn("glass-card p-5", className)}>
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-white/5 rounded-lg border border-white/5">
          <Icon className="w-5 h-5 text-white" />
        </div>
        {trend && (
          <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">
            {trend}
          </span>
        )}
      </div>
      <div className="flex flex-col">
        <span className="text-sm text-zinc-500 font-medium mb-1">{label}</span>
        <span className="text-2xl font-bold text-white tracking-tight">{value}</span>
      </div>
    </div>
  );
};

interface TerminalProps {
  logs: any[];
  className?: string;
}

export const Terminal: React.FC<TerminalProps> = ({ logs, className }) => {
  return (
    <div className={cn("bg-black/80 rounded-xl border border-white/10 overflow-hidden terminal-glow", className)}>
      <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border-bottom border-white/5">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
        </div>
        <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold ml-2">Agent Terminal</span>
      </div>
      <div className="p-4 h-[300px] overflow-y-auto font-mono text-xs space-y-2">
        {logs.length === 0 ? (
          <div className="text-zinc-600 italic">Waiting for agent activity...</div>
        ) : (
          logs.map((log, i) => (
            <div key={i} className="flex gap-3 animate-in fade-in slide-in-from-left-2 duration-300">
              <span className="text-zinc-600 shrink-0">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
              <span className={cn(
                "break-all",
                log.level === 'error' ? 'text-red-400' : 
                log.level === 'warning' ? 'text-amber-400' : 
                'text-zinc-300'
              )}>
                <span className="text-emerald-500 mr-2">➜</span>
                {log.message}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
