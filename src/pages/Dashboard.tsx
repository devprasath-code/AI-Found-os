import React, { useEffect, useState } from 'react';
import { 
  Rocket, 
  Bot, 
  Zap, 
  Activity, 
  Plus,
  ArrowUpRight,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { StatCard, Terminal } from '../components/StatCard';
import { GlassCard } from '../components/GlassCard';
import api from '../services/api';
import { useAppStore } from '../store/useStore';
import { formatDate, cn } from '../lib/utils';

export const Dashboard: React.FC = () => {
  const { businesses, tasks, logs, setBusinesses, setTasks, setLogs } = useAppStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bizRes, taskRes, logRes] = await Promise.all([
          api.get('/business'),
          api.get('/tasks/tasks'),
          api.get('/tasks/logs')
        ]);
        setBusinesses(bizRes.data);
        setTasks(taskRes.data);
        setLogs(logRes.data);
      } catch (err) {
        console.error('Failed to fetch dashboard data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const activeAgents = tasks.filter(t => t.status === 'pending').length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">System Overview</h1>
          <p className="text-zinc-500">Welcome back. Your AI agents are standing by.</p>
        </div>
        <Link 
          to="/businesses" 
          className="bg-white text-black px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-zinc-200 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Business
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active Businesses" value={businesses.length} icon={Rocket} trend="+12%" />
        <StatCard label="Active Agents" value={activeAgents} icon={Bot} />
        <StatCard label="Tasks Executed" value={completedTasks} icon={Zap} trend="+48%" />
        <StatCard label="Cluster Nodes" value="12" icon={Activity} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <GlassCard title="Cluster Distribution" className="lg:col-span-1">
          <div className="space-y-4 mt-2">
            {[
              { label: 'Worker-US-East', load: 45, status: 'Active' },
              { label: 'Worker-EU-West', load: 82, status: 'Peak' },
              { label: 'Worker-ASIA-South', load: 12, status: 'Idle' },
            ].map((node, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                  <span>{node.label}</span>
                  <span className={node.load > 80 ? 'text-amber-400' : 'text-zinc-400'}>{node.load}%</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={cn("h-full transition-all duration-1000", node.load > 80 ? 'bg-amber-400' : 'bg-white')} 
                    style={{ width: `${node.load}%` }} 
                  />
                </div>
              </div>
            ))}
            <div className="pt-4 flex items-center justify-between">
               <span className="text-[10px] font-bold text-zinc-500 uppercase">Queue Depth</span>
               <span className="text-sm font-black text-white">{tasks.filter(t => t.status === 'queued').length}</span>
            </div>
          </div>
        </GlassCard>

        <div className="lg:col-span-3 space-y-6">
          <GlassCard title="Recent Activity">
            <div className="space-y-4">
              {tasks.length === 0 ? (
                <div className="text-center py-10 text-zinc-600">No tasks executed yet.</div>
              ) : (
                tasks.slice(0, 5).map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center">
                        <Zap className="w-5 h-5 text-zinc-400" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white capitalize">{task.type} Agent Task</h4>
                        <p className="text-xs text-zinc-500">{formatDate(task.createdAt)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded ${
                        task.status === 'completed' ? 'text-emerald-400 bg-emerald-400/10' :
                        task.status === 'pending' ? 'text-amber-400 bg-amber-400/10' :
                        'text-red-400 bg-red-400/10'
                      }`}>
                        {task.status}
                      </span>
                      <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                ))
              )}
            </div>
            <Link to="/agents" className="text-sm text-zinc-500 hover:text-white flex items-center gap-1 transition-colors mt-2">
              View all tasks <ArrowUpRight className="w-3 h-3" />
            </Link>
          </GlassCard>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white/90">Live Agent Logs</h3>
            <Terminal logs={logs} />
          </div>
        </div>

        <div className="space-y-6">
          <GlassCard title="Active Businesses">
            <div className="space-y-3">
              {businesses.length === 0 ? (
                <div className="text-center py-6 text-zinc-600 text-sm">No businesses found.</div>
              ) : (
                businesses.map((biz) => (
                  <div key={biz.id} className="p-4 bg-white/5 rounded-xl border border-white/5">
                    <h4 className="font-bold text-white mb-1">{biz.name}</h4>
                    <p className="text-xs text-zinc-500 line-clamp-2 mb-3">{biz.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-zinc-400 font-mono uppercase">ID: {biz.id}</span>
                      <Link to={`/businesses`} className="text-[10px] font-bold text-white uppercase tracking-wider hover:underline">Manage</Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </GlassCard>

          <GlassCard className="bg-gradient-to-br from-zinc-900 to-black border-white/10">
            <div className="flex flex-col items-center text-center py-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-xl shadow-white/5">
                <Zap className="w-6 h-6 text-black fill-black" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Scale with Premium</h3>
              <p className="text-sm text-zinc-500 mb-6">Unlock unlimited agents, advanced automation, and priority AI processing.</p>
              <Link to="/billing" className="w-full py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm font-bold transition-all">
                Upgrade Now
              </Link>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
