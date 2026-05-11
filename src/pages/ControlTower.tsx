import React, { useEffect, useState } from 'react';
import { 
  ShieldCheck, 
  Activity, 
  Cpu, 
  Database, 
  Globe, 
  Zap, 
  AlertTriangle,
  Server as ServerIcon,
  BarChart3,
  Network
} from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { StatCard } from '../components/StatCard';
import { cn } from '../lib/utils';
import api from '../services/api';

export const ControlTower: React.FC = () => {
  const [systemState, setSystemState] = useState<any>({
    workers: { activeWorkers: 12, clusterHealth: 'healthy', throughput: 1250, latency: 420 },
    metrics: { eventsPerMinute: 4500, activeSessions: 102000, errorRate: 0.01, costPerMillion: 42.50 }
  });

  // Real-time updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemState((prev: any) => ({
        ...prev,
        workers: { 
          ...prev.workers, 
          throughput: prev.workers.throughput + (Math.random() * 50 - 25),
          latency: prev.workers.latency + (Math.random() * 10 - 5)
        },
        metrics: {
          ...prev.metrics,
          activeSessions: prev.metrics.activeSessions + (Math.random() * 100 - 50)
        }
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Global Mainnet Active</span>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Super Control Tower</h1>
          <p className="text-zinc-500">Hyperscale AI Infrastructure & Distributed Autonomous Clusters.</p>
        </div>
        <div className="flex gap-4">
          <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl">
            <div className="text-[10px] font-bold text-zinc-500 uppercase mb-1">Scale Group</div>
            <div className="text-white font-bold">Auto-Scale ON</div>
          </div>
          <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
            <div className="text-[10px] font-bold text-emerald-500 uppercase mb-1">Region</div>
            <div className="text-emerald-400 font-bold">Global Edge</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Live Agents" value={Number(systemState.metrics.activeSessions).toLocaleString()} icon={Cpu} trend="+12k" />
        <StatCard label="Req/Second" value={Math.floor(systemState.workers.throughput / 6)} icon={Zap} trend="+5%" />
        <StatCard label="Avg Latency" value={`${Math.floor(systemState.workers.latency)}ms`} icon={Activity} />
        <StatCard label="Cluster Health" value="100%" icon={ShieldCheck} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <GlassCard title="Global Infrastructure Map">
            <div className="relative h-[400px] w-full mt-4 bg-zinc-950 rounded-2xl border border-white/5 overflow-hidden">
               {/* Grid background simulation */}
               <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
               
               {/* Node map simulation */}
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-full h-full p-10">
                    <div className="absolute top-1/4 left-1/4 flex flex-col items-center">
                       <ServerIcon className="text-emerald-400 w-8 h-8 mb-1" />
                       <span className="text-[10px] font-bold text-zinc-500">US-EAST-1</span>
                    </div>
                    <div className="absolute top-1/2 left-2/3 flex flex-col items-center">
                       <ServerIcon className="text-blue-400 w-8 h-8 mb-1" />
                       <span className="text-[10px] font-bold text-zinc-500">EU-WEST-2</span>
                    </div>
                    <div className="absolute bottom-1/4 right-1/4 flex flex-col items-center">
                       <ServerIcon className="text-amber-400 w-8 h-8 mb-1" />
                       <span className="text-[10px] font-bold text-zinc-500">ASIA-SOUTH-1</span>
                    </div>
                    
                    {/* Pulsing connections */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-30">
                       <div className="w-1 h-1 bg-white rounded-full animate-ping scale-[50]" />
                    </div>
                  </div>
               </div>
            </div>
          </GlassCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard title="AI Usage Heatmap">
               <div className="h-[200px] flex items-end justify-between gap-1 mt-4">
                  {[40, 70, 45, 90, 65, 30, 85, 40, 50, 75, 45, 95].map((h, i) => (
                    <div key={i} className="flex-1 bg-white/5 hover:bg-white/20 transition-all rounded-t-sm" style={{ height: `${h}%` }}>
                       <div className="h-full w-full bg-white/20" style={{ height: i % 3 === 0 ? '100%' : '20%' }} />
                    </div>
                  ))}
               </div>
               <p className="text-[10px] text-zinc-500 mt-4 uppercase font-bold tracking-widest text-center">Peak load detected in Agent Execution Cluster</p>
            </GlassCard>
            
            <GlassCard title="Event Bus Stream">
               <div className="space-y-3 mt-4">
                  {[
                    { e: 'user.created', t: '2ms ago' },
                    { e: 'agent.started', t: '5ms ago' },
                    { e: 'billing.updated', t: '12ms ago' },
                    { e: 'automation.triggered', t: '24ms ago' }
                  ].map((evt, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                       <span className="font-mono text-[10px] text-emerald-400 font-bold">{evt.e}</span>
                       <span className="text-[10px] text-zinc-500 font-mono">{evt.t}</span>
                    </div>
                  ))}
               </div>
            </GlassCard>
          </div>
        </div>

        <div className="space-y-6">
          <GlassCard title="System Orchestration">
             <div className="space-y-6 mt-4">
                <div className="space-y-2">
                   <div className="flex justify-between items-end mb-2">
                      <h4 className="text-sm font-bold text-white">CPU Cluster Load</h4>
                      <span className="text-[10px] text-zinc-500 font-bold">82% / 100%</span>
                   </div>
                   <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-white transition-all duration-1000" style={{ width: '82%' }} />
                   </div>
                </div>

                <div className="space-y-2">
                   <div className="flex justify-between items-end mb-2">
                      <h4 className="text-sm font-bold text-white">Memory Allocation</h4>
                      <span className="text-[10px] text-zinc-500 font-bold">14.2 GB / 32 GB</span>
                   </div>
                   <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: '45%' }} />
                   </div>
                </div>

                <div className="pt-4 space-y-3">
                   <div className="p-3 bg-white/5 rounded-xl border border-white/5 group hover:bg-white/10 transition-all cursor-pointer">
                      <div className="flex items-center justify-between mb-1">
                         <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Active</span>
                         <BarChart3 className="w-4 h-4 text-zinc-500 group-hover:text-white transition-all" />
                      </div>
                      <h5 className="text-sm font-bold text-white">Auto-Scale Triggers</h5>
                      <p className="text-[10px] text-zinc-500">Cluster scale-up scheduled for next peak (14:00 UTC)</p>
                   </div>
                   
                   <div className="p-3 bg-white/5 rounded-xl border border-white/5 group hover:bg-white/10 transition-all cursor-pointer">
                      <div className="flex items-center justify-between mb-1">
                         <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Monitoring</span>
                         <Network className="w-4 h-4 text-zinc-500 group-hover:text-white transition-all" />
                      </div>
                      <h5 className="text-sm font-bold text-white">Log Aggregator</h5>
                      <p className="text-[10px] text-zinc-500">Processing 42.5 GB structured logs daily</p>
                   </div>
                </div>
             </div>
          </GlassCard>
          
          <GlassCard className="bg-emerald-500/5 border-emerald-500/20">
             <div className="flex items-center gap-3 text-emerald-400 mb-2">
                <ShieldCheck className="w-5 h-5" />
                <span className="font-bold text-sm">Security Hardened</span>
             </div>
             <p className="text-[10px] text-zinc-500 leading-relaxed">System-to-service JWT rotation active. API throttling enforced at Edge Gateway. Audit logs streaming to cold storage.</p>
          </GlassCard>
          
          <div className="bg-zinc-900 border border-white/5 rounded-3xl p-6 text-center">
             <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto mb-2" />
             <h4 className="text-white font-bold text-sm">Cost Alert</h4>
             <p className="text-[10px] text-zinc-500 mb-4">Total AI spend projected to exceed $5k by end of cycle.</p>
             <button className="w-full py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-[10px] font-bold transition-all uppercase tracking-widest">Optimize Token Budget</button>
          </div>
        </div>
      </div>
    </div>
  );
};
