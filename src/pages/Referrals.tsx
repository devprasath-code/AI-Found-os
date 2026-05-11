import React, { useState, useEffect } from 'react';
import { 
  Share2, 
  Copy, 
  Users, 
  Gift, 
  ArrowUpRight,
  Zap,
  Globe,
  Plus
} from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { StatCard } from '../components/StatCard';
import { cn } from '../lib/utils';
import api from '../services/api';

export const Referrals: React.FC = () => {
  const [referrals, setReferrals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReferrals = async () => {
      try {
        const { data } = await api.get('/referrals');
        setReferrals(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchReferrals();
  }, []);

  const handleCreate = async () => {
    try {
      const { data } = await api.post('/referrals/create');
      setReferrals([...referrals, data]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Viral Loop Engine</h1>
          <p className="text-zinc-500">Manage referral links and track autonomous growth channels.</p>
        </div>
        <button 
          onClick={handleCreate}
          className="bg-white text-black px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-zinc-200 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create Link
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard label="Total Referrals" value={referrals.reduce((acc, curr) => acc + curr.usageCount, 0)} icon={Users} trend="+18%" />
        <StatCard label="Viral Coefficient" value="1.2" icon={Zap} trend="+0.2" />
        <StatCard label="Acquisition Cost" value="$0.00" icon={Globe} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <GlassCard title="Active Referral Links">
            <div className="space-y-4 py-2">
              {referrals.length === 0 ? (
                <div className="text-center py-10 opacity-50">
                  <Share2 className="w-10 h-10 mx-auto mb-4 text-zinc-800" />
                  <p className="text-sm text-zinc-500 italic">No referral links created.</p>
                </div>
              ) : (
                referrals.map((link, i) => (
                  <div key={i} className="p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-between group hover:bg-white/10 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center font-mono text-xs font-bold text-white uppercase">
                        {link.code.substring(0, 2)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm text-white font-bold">{link.code}</span>
                          <span className="text-[10px] text-emerald-400 font-bold uppercase py-0.5 px-1.5 bg-emerald-400/10 rounded">Active</span>
                        </div>
                        <p className="text-xs text-zinc-500 mt-1">Created on {new Date(link.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right mr-4">
                        <div className="text-xs text-zinc-500 uppercase font-bold tracking-tighter">Usage</div>
                        <div className="text-lg font-black text-white">{link.usageCount}</div>
                      </div>
                      <button className="p-2.5 bg-white/5 rounded-xl hover:bg-white hover:text-black transition-all">
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </GlassCard>

          <GlassCard title="Growth Strategy" className="bg-gradient-to-br from-indigo-500/5 to-transparent border-indigo-500/20">
            <div className="flex items-start gap-4 p-2">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center shrink-0">
                <Gift className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-1">Double-Sided Incentives</h4>
                <p className="text-sm text-zinc-400 leading-relaxed mb-4">You've enabled "Viral Attribution Footers" on all outputs. Users who join through your shared content grant you 50 bonus AI task credits.</p>
                <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 hover:text-white cursor-pointer transition-colors">
                  Learn more about viral loops <ArrowUpRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="space-y-6">
          <GlassCard title="Acquisition Sources">
            <div className="space-y-6 mt-2">
              {[
                { label: 'Generated Content', value: 65, color: 'bg-white' },
                { label: 'Direct Shares', value: 25, color: 'bg-emerald-400' },
                { label: 'Product Hunt', value: 10, color: 'bg-indigo-400' }
              ].map((source, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                    <span>{source.label}</span>
                    <span className="text-white">{source.value}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className={cn("h-full transition-all duration-1000", source.color)} style={{ width: `${source.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard title="Founder Tip">
            <p className="text-sm text-zinc-400 italic italic leading-relaxed">
              "Viral growth is not an accident; it's engineered. The best startups build growth directly into their product loops."
            </p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
