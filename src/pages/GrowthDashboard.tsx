import React, { useEffect, useState } from 'react';
import { 
  TrendingUp, 
  Users, 
  Target, 
  Zap, 
  ArrowUpRight, 
  Activity,
  BarChart3,
  PieChart as PieChartIcon,
  RefreshCw
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { GlassCard } from '../components/GlassCard';
import { StatCard } from '../components/StatCard';
import api from '../services/api';

const data = [
  { name: 'Mon', signups: 12, revenue: 400 },
  { name: 'Tue', signups: 19, revenue: 700 },
  { name: 'Wed', signups: 15, revenue: 600 },
  { name: 'Thu', signups: 22, revenue: 1100 },
  { name: 'Fri', signups: 30, revenue: 1500 },
  { name: 'Sat', signups: 25, revenue: 1200 },
  { name: 'Sun', signups: 35, revenue: 1800 },
];

export const GrowthDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const { data } = await api.get('/analytics/metrics');
        setMetrics(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMetrics();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Founder Intelligence</h1>
          <p className="text-zinc-500">Real-time growth metrics and autonomous system analysis.</p>
        </div>
        <button className="flex items-center gap-2 text-xs font-bold text-zinc-500 bg-white/5 hover:bg-white/10 px-3 py-2 rounded-lg transition-all border border-white/5">
          <RefreshCw className="w-3 h-3" />
          Refreshed just now
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Signups" value={metrics?.totalSignups || 0} icon={Users} trend="+24%" />
        <StatCard label="Activation Rate" value={`${Math.round(metrics?.activationRate || 0)}%`} icon={Zap} trend="+5%" />
        <StatCard label="Retention" value={`${metrics?.retentionRate || 0}%`} icon={Activity} />
        <StatCard label="Revenue Target" value={`$${metrics?.revenueGrowth * 10 || 0}`} icon={TrendingUp} trend="+12%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard title="User Acquisition">
          <div className="h-[300px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSignups" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#fff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="name" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="signups" stroke="#fff" fillOpacity={1} fill="url(#colorSignups)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard title="Revenue Simulation">
          <div className="h-[300px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="name" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} dot={{ r: 4, fill: '#10b981' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <GlassCard title="Autonomous Insights">
            <div className="space-y-4 mt-2">
              <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
                <div className="flex items-center gap-3 text-emerald-400 mb-2">
                  <TrendingUp className="w-5 h-5" />
                  <span className="font-bold text-sm">Growth Opportunity</span>
                </div>
                <p className="text-sm text-zinc-400">Your Twitter threads for "PetSupply Co" are generating 3x more referrals than LinkedIn. Suggesting automated redirect to high-yield platforms.</p>
              </div>
              <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                <div className="flex items-center gap-3 text-white mb-2">
                  <Target className="w-5 h-5" />
                  <span className="font-bold text-sm">Onboarding Optimization</span>
                </div>
                <p className="text-sm text-zinc-400">Users who generate a business plan within 1 hour have an 85% day-7 retention rate. Activating "Nudge Agent" for stale signups.</p>
              </div>
            </div>
          </GlassCard>
        </div>

        <GlassCard title="Conversion Funnel">
          <div className="space-y-6 mt-4">
            {[
              { label: 'Visits', value: 24500, percent: 100 },
              { label: 'Signups', value: 1200, percent: 4.8 },
              { label: 'Activated', value: 850, percent: 70 },
              { label: 'Premium', value: 120, percent: 14 }
            ].map((step, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-zinc-500">
                  <span>{step.label}</span>
                  <span className="text-white">{step.value.toLocaleString()}</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-white transition-all duration-1000" style={{ width: `${step.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
