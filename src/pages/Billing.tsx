import React, { useState } from 'react';
import { 
  Check, 
  Zap, 
  Shield, 
  Clock, 
  Infinity,
  Loader2,
  CheckCircle2,
  TrendingUp
} from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { useAuthStore } from '../store/useStore';
import api from '../services/api';

export const Billing: React.FC = () => {
  const { user, updateUser } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleUpgrade = async () => {
    setLoading(true);
    try {
      const { data } = await api.post('/billing/upgrade');
      updateUser({ isPremium: true });
      setSuccess(true);
    } catch (err) {
      console.error(err);
      alert('Upgrade failed');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    try {
      await api.post('/billing/reset-usage');
      updateUser({ dailyUsage: 0 });
      alert('Usage reset for demo purposes');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Billing & Plans</h1>
        <p className="text-zinc-500">Choose the plan that fits your startup's growth trajectory.</p>
      </div>

      {success && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl flex items-center gap-3 text-emerald-400 animate-in zoom-in-95 duration-300">
          <CheckCircle2 className="w-5 h-5" />
          <p className="font-medium">Successfully upgraded to Premium! You now have unlimited access.</p>
        </div>
      )}

      {/* Proactive Monetization Insight */}
      <div className="max-w-4xl mx-auto mb-8 animate-in slide-in-from-top-4 duration-1000">
        <GlassCard className="bg-emerald-500/5 border-emerald-500/20">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-0.5">ROI Optimization Insight</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">Your current automation usage suggests you would save <span className="text-emerald-400 font-bold">12 hours per week</span> with Premium autopilot. Estimated scale ROI: <span className="text-emerald-400 font-bold">4.2x faster growth</span>.</p>
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Free Plan */}
        <GlassCard className={user?.isPremium ? 'opacity-50' : 'border-white/10'}>
          <div className="mb-8">
            <h3 className="text-xl font-bold text-white mb-2">Free Plan</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black text-white">$0</span>
              <span className="text-zinc-500 text-sm">/month</span>
            </div>
          </div>

          <ul className="space-y-4 mb-10">
            <li className="flex items-center gap-3 text-sm text-zinc-400">
              <Check className="w-4 h-4 text-zinc-600" />
              5 AI Tasks per day
            </li>
            <li className="flex items-center gap-3 text-sm text-zinc-400">
              <Check className="w-4 h-4 text-zinc-600" />
              Standard AI processing
            </li>
            <li className="flex items-center gap-3 text-sm text-zinc-400">
              <Check className="w-4 h-4 text-zinc-600" />
              Manual agent deployment
            </li>
            <li className="flex items-center gap-3 text-sm text-zinc-400">
              <Check className="w-4 h-4 text-zinc-600" />
              Basic business blueprints
            </li>
          </ul>

          <button
            disabled={!user?.isPremium}
            className="w-full py-3 rounded-xl font-bold text-sm transition-all bg-white/5 text-zinc-500 cursor-default"
          >
            {user?.isPremium ? 'Current Plan' : 'Active'}
          </button>
        </GlassCard>

        {/* Premium Plan */}
        <div className="relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full z-10 shadow-xl shadow-white/20">
            Recommended
          </div>
          <GlassCard className={user?.isPremium ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-white/20 bg-white/[0.03]'}>
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-2">Premium Plan</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-white">$49</span>
                <span className="text-zinc-500 text-sm">/month</span>
              </div>
            </div>

            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-3 text-sm text-white">
                <Infinity className="w-4 h-4 text-emerald-400" />
                Unlimited AI Tasks
              </li>
              <li className="flex items-center gap-3 text-sm text-white">
                <Zap className="w-4 h-4 text-emerald-400" />
                Priority AI processing
              </li>
              <li className="flex items-center gap-3 text-sm text-white">
                <Clock className="w-4 h-4 text-emerald-400" />
                Autonomous automation
              </li>
              <li className="flex items-center gap-3 text-sm text-white">
                <Shield className="w-4 h-4 text-emerald-400" />
                Advanced agent capabilities
              </li>
            </ul>

            <button
              onClick={handleUpgrade}
              disabled={loading || user?.isPremium}
              className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${
                user?.isPremium 
                  ? 'bg-emerald-500/20 text-emerald-400 cursor-default' 
                  : 'bg-white text-black hover:bg-zinc-200'
              }`}
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 
               user?.isPremium ? 'Current Plan' : 'Upgrade to Premium'}
            </button>
          </GlassCard>
        </div>
      </div>

      <div className="max-w-4xl mx-auto pt-10 border-t border-white/5">
        <div className="flex justify-between items-center">
          <div>
            <h4 className="text-white font-bold">Developer Controls</h4>
            <p className="text-xs text-zinc-500">Reset usage for testing purposes.</p>
          </div>
          <button 
            onClick={handleReset}
            className="px-4 py-2 bg-white/5 hover:bg-white/10 text-zinc-400 text-xs font-bold rounded-lg transition-all"
          >
            Reset Daily Usage
          </button>
        </div>
      </div>
    </div>
  );
};
