import React, { useState } from 'react';
import { 
  Zap, 
  Clock, 
  Play, 
  Pause, 
  Settings,
  RefreshCw,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { useAuthStore } from '../store/useStore';
import { cn } from '../lib/utils';
import api from '../services/api';

export const Automation: React.FC = () => {
  const { user, updateUser } = useAuthStore();
  const [loading, setLoading] = useState(false);

  const toggleAutopilot = async () => {
    if (!user?.isPremium) return;
    
    setLoading(true);
    try {
      const newStatus = !user.autopilotEnabled;
      const { data } = await api.patch('/auth/profile', { autopilotEnabled: newStatus });
      updateUser({ autopilotEnabled: data.autopilotEnabled });
    } catch (err) {
      console.error(err);
      alert('Failed to update autopilot status');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Automation Engine</h1>
          <p className="text-zinc-500">Configure autonomous workflows that run while you sleep.</p>
        </div>
        <button
          onClick={toggleAutopilot}
          disabled={!user?.isPremium || loading}
          className={`px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-all ${
            !user?.isPremium ? 'bg-white/5 text-zinc-600 cursor-not-allowed' :
            user.autopilotEnabled ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
            'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
          }`}
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 
           (user?.autopilotEnabled ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />)}
          {user?.autopilotEnabled ? 'Stop Autopilot' : 'Start Autopilot'}
        </button>
      </div>

      {!user?.isPremium && (
        <div className="bg-amber-500/10 border border-amber-500/20 p-6 rounded-2xl flex items-center gap-6">
          <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center shrink-0">
            <Zap className="w-6 h-6 text-amber-500" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-white mb-1">Premium Feature</h3>
            <p className="text-sm text-zinc-400">Autonomous automation requires a Premium subscription. Free users can only trigger agents manually.</p>
          </div>
          <button className="bg-white text-black px-4 py-2 rounded-lg font-bold text-sm">Upgrade</button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard title="Content Autopilot" className={!user?.isPremium ? 'opacity-50' : ''}>
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs text-zinc-500">Frequency: Every 6 hours</span>
            <Settings className="w-4 h-4 text-zinc-700 cursor-pointer" />
          </div>
          <p className="text-sm text-zinc-400 mb-6">Automatically generates and publishes social media content for all active businesses.</p>
          <div className="flex items-center gap-2 text-xs text-emerald-500 font-medium">
            <CheckCircle2 className="w-4 h-4" />
            Optimized for maximum engagement
          </div>
        </GlassCard>

        <GlassCard title="Market Watch" className={!user?.isPremium ? 'opacity-50' : ''}>
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs text-zinc-500">Frequency: Daily</span>
            <Settings className="w-4 h-4 text-zinc-700 cursor-pointer" />
          </div>
          <p className="text-sm text-zinc-400 mb-6">Monitors competitor activity and industry trends, delivering a daily summary report.</p>
          <div className="flex items-center gap-2 text-xs text-emerald-500 font-medium">
            <CheckCircle2 className="w-4 h-4" />
            Real-time trend analysis
          </div>
        </GlassCard>

        <GlassCard title="Lead Generation" className={!user?.isPremium ? 'opacity-50' : ''}>
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs text-zinc-500">Frequency: Weekly</span>
            <Settings className="w-4 h-4 text-zinc-700 cursor-pointer" />
          </div>
          <p className="text-sm text-zinc-400 mb-6">Identifies potential partnership opportunities and high-value target customers.</p>
          <div className="flex items-center gap-2 text-xs text-emerald-500 font-medium">
            <CheckCircle2 className="w-4 h-4" />
            AI-driven lead scoring
          </div>
        </GlassCard>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white/90">Automation History</h3>
        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-zinc-500 font-bold uppercase tracking-widest text-[10px]">
              <tr>
                <th className="px-6 py-4">Workflow</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Last Run</th>
                <th className="px-6 py-4">Next Run</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <tr className="text-zinc-400">
                <td className="px-6 py-4 font-medium text-white">Content Autopilot</td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "flex items-center gap-1.5",
                    user?.autopilotEnabled ? "text-emerald-400" : "text-zinc-500"
                  )}>
                    {user?.autopilotEnabled ? (
                      <>
                        <RefreshCw className="w-3 h-3 animate-spin-slow" />
                        Active
                      </>
                    ) : (
                      <>
                        <Pause className="w-3 h-3" />
                        Paused
                      </>
                    )}
                  </span>
                </td>
                <td className="px-6 py-4">{user?.autopilotEnabled ? '2 hours ago' : 'N/A'}</td>
                <td className="px-6 py-4">{user?.autopilotEnabled ? 'in 4 hours' : 'Disabled'}</td>
              </tr>
              <tr className="text-zinc-400">
                <td className="px-6 py-4 font-medium text-white">Market Watch</td>
                <td className="px-6 py-4">
                  <span className="flex items-center gap-1.5 text-zinc-500">
                    <Clock className="w-3 h-3" />
                    Scheduled
                  </span>
                </td>
                <td className="px-6 py-4">Yesterday</td>
                <td className="px-6 py-4">in 12 hours</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
