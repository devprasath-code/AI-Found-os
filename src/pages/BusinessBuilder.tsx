import React, { useState, useEffect } from 'react';
import { 
  Rocket, 
  Sparkles, 
  Loader2, 
  CheckCircle2, 
  ArrowRight,
  Target,
  DollarSign,
  Megaphone,
  Plus
} from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import api from '../services/api';
import { generateBusinessPlan } from '../services/ai';
import { useAppStore, useAuthStore } from '../store/useStore';

export const BusinessBuilder: React.FC = () => {
  const [idea, setIdea] = useState('');
  const [generating, setGenerating] = useState(false);
  const [plan, setPlan] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  
  const { businesses, setBusinesses } = useAppStore();
  const updateUser = useAuthStore(state => state.updateUser);

  const handleGenerate = async () => {
    if (!idea) return;
    setGenerating(true);
    setError('');
    setPlan(null);

    try {
      // Check usage limits first
      await api.post('/business/generate-request');
      
      // Call AI
      const result = await generateBusinessPlan(idea);
      setPlan(result);
      
      // Update local usage count
      updateUser({ dailyUsage: (useAuthStore.getState().user?.dailyUsage || 0) + 1 });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to generate plan. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!plan) return;
    setSaving(true);
    try {
      const { data } = await api.post('/business/save', { ...plan, idea });
      setBusinesses([...businesses, data]);
      setPlan(null);
      setIdea('');
      alert('Business saved successfully!');
    } catch (err) {
      setError('Failed to save business');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Business Builder</h1>
        <p className="text-zinc-500">Transform your raw ideas into structured business blueprints.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <GlassCard title="Startup Idea">
            <p className="text-sm text-zinc-500 mb-2">Describe your business idea in a few sentences.</p>
            <textarea
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="e.g. A subscription service for eco-friendly pet toys..."
              className="w-full h-40 bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition-all resize-none"
            />
            <button
              onClick={handleGenerate}
              disabled={generating || !idea}
              className="w-full bg-white text-black font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors disabled:opacity-50"
            >
              {generating ? (
                <>
                  <Loader2 className="w-5 h-4 animate-spin" />
                  AI is thinking...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Business Plan
                </>
              )}
            </button>
            {error && <p className="text-red-400 text-xs text-center mt-2">{error}</p>}
          </GlassCard>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white/90">Your Businesses</h3>
            <div className="space-y-3">
              {businesses.length === 0 ? (
                <div className="text-center py-10 bg-white/5 rounded-xl border border-dashed border-white/10 text-zinc-600">
                  No businesses created yet.
                </div>
              ) : (
                businesses.map((biz) => (
                  <div key={biz.id} className="p-4 bg-white/5 rounded-xl border border-white/5 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-white">{biz.name}</h4>
                      <p className="text-xs text-zinc-500">{new Date(biz.createdAt).toLocaleDateString()}</p>
                    </div>
                    <Rocket className="w-5 h-5 text-zinc-700" />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {plan ? (
            <div className="animate-in slide-in-from-right-4 duration-500 space-y-6">
              <GlassCard className="border-emerald-500/20 bg-emerald-500/5">
                <div className="flex items-center gap-3 text-emerald-400 mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                  <h2 className="text-xl font-bold">Plan Generated</h2>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-black text-white mb-1 uppercase tracking-tighter">{plan.name}</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">{plan.description}</p>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                      <div className="flex items-center gap-2 text-white font-bold mb-2">
                        <Target className="w-4 h-4 text-zinc-400" />
                        Target Audience
                      </div>
                      <p className="text-sm text-zinc-400">{plan.targetAudience}</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                      <div className="flex items-center gap-2 text-white font-bold mb-2">
                        <DollarSign className="w-4 h-4 text-zinc-400" />
                        Monetization
                      </div>
                      <p className="text-sm text-zinc-400">{plan.monetizationPlan}</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                      <div className="flex items-center gap-2 text-white font-bold mb-2">
                        <Megaphone className="w-4 h-4 text-zinc-400" />
                        Marketing Strategy
                      </div>
                      <p className="text-sm text-zinc-400">{plan.marketingStrategy}</p>
                    </div>
                  </div>

                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="w-full bg-emerald-500 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-600 transition-colors disabled:opacity-50"
                  >
                    {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                      <>
                        <Plus className="w-5 h-5" />
                        Save to Dashboard
                      </>
                    )}
                  </button>
                </div>
              </GlassCard>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-10 border border-dashed border-white/10 rounded-3xl opacity-50">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 text-zinc-700" />
              </div>
              <h3 className="text-lg font-medium text-zinc-500">AI Output Preview</h3>
              <p className="text-sm text-zinc-600 max-w-xs">Enter your idea and click generate to see the AI magic happen here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
