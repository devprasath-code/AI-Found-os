import React, { useState, useEffect } from 'react';
import { 
  FlaskConical, 
  Plus, 
  Play, 
  BarChart, 
  ChevronRight,
  Lightbulb,
  Beaker,
  TrendingDown
} from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import api from '../services/api';

export const ExperimentsLab: React.FC = () => {
  const [experiments, setExperiments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExperiments = async () => {
      try {
        const { data } = await api.get('/experiments');
        setExperiments(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchExperiments();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">AI Experiments Lab</h1>
          <p className="text-zinc-500">Simulate startup scenarios and test growth hypotheses.</p>
        </div>
        <button className="bg-white text-black px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-zinc-200 transition-colors">
          <Plus className="w-4 h-4" />
          New Experiment
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <GlassCard className="col-span-1 border-emerald-500/20 bg-emerald-500/5">
          <div className="flex items-center gap-2 text-emerald-400 mb-2">
            <Beaker className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">A/B Testing</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Hero Copy</h3>
          <p className="text-xs text-zinc-400 mb-4">Testing "Start your startup today" vs "Autonomous execution platform".</p>
          <div className="flex justify-between items-end">
            <div className="text-2xl font-black text-emerald-400">+12.4%</div>
            <span className="text-[10px] text-emerald-400/50 uppercase font-bold">Winning</span>
          </div>
        </GlassCard>

        <GlassCard className="col-span-1 border-white/10">
          <div className="flex items-center gap-2 text-white/40 mb-2">
            <BarChart className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Cohort Analysis</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Free vs Pro</h3>
          <p className="text-xs text-zinc-400 mb-4">Retention comparison between standard and premium tiers.</p>
          <div className="flex justify-between items-end">
            <div className="text-2xl font-black text-white">Pending</div>
            <span className="text-[10px] text-zinc-600 uppercase font-bold">Data Gathering</span>
          </div>
        </GlassCard>

        <GlassCard className="col-span-1 border-red-500/20 bg-red-500/5">
          <div className="flex items-center gap-2 text-red-400 mb-2">
            <TrendingDown className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Pricing Test</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">$99/mo Tier</h3>
          <p className="text-xs text-zinc-400 mb-4">Testing high-ticket enterprise plan validation.</p>
          <div className="flex justify-between items-end">
            <div className="text-2xl font-black text-red-400">-4.2%</div>
            <span className="text-[10px] text-red-400/50 uppercase font-bold">Failed</span>
          </div>
        </GlassCard>

        <GlassCard className="col-span-1 border-blue-500/20 bg-blue-500/5">
          <div className="flex items-center gap-2 text-blue-400 mb-2">
            <Lightbulb className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Simulation</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Market Pivot</h3>
          <p className="text-xs text-zinc-400 mb-4">Simulating pivot to B2B enterprise automation market.</p>
          <div className="flex justify-between items-end">
            <Play className="w-5 h-5 text-blue-400" />
            <span className="text-[10px] text-blue-400/50 uppercase font-bold">Run Simulation</span>
          </div>
        </GlassCard>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white/90">Experimental Log</h3>
        <div className="space-y-3">
          {experiments.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-white/10 rounded-3xl opacity-50">
              <FlaskConical className="w-12 h-12 mx-auto mb-4 text-zinc-800" />
              <p className="text-sm text-zinc-500 italic">No active experiments. Start testing your growth theories.</p>
            </div>
          ) : (
            experiments.map((exp, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-all cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center">
                    <FlaskConical className="w-5 h-5 text-zinc-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{exp.name}</h4>
                    <p className="text-xs text-zinc-500">{exp.hypothesis}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="text-xs font-black text-white uppercase tracking-widest mb-0.5">Confidence</div>
                    <div className="h-1 w-20 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500" style={{ width: '75%' }} />
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-zinc-700 group-hover:text-white transition-all underline shrink-0" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
