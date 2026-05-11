import React, { useState } from 'react';
import { 
  Bot, 
  Play, 
  Loader2, 
  CheckCircle2, 
  AlertCircle,
  Megaphone,
  Search,
  PenTool,
  Terminal as TerminalIcon,
  TrendingUp
} from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { Terminal } from '../components/StatCard';
import api from '../services/api';
import { runAgent } from '../services/ai';
import { useAppStore } from '../store/useStore';

const agentTypes = [
  { id: 'marketing', name: 'Marketing Agent', icon: Megaphone, color: 'text-blue-400', bg: 'bg-blue-400/10' },
  { id: 'content', name: 'Content Agent', icon: PenTool, color: 'text-purple-400', bg: 'bg-purple-400/10' },
  { id: 'research', name: 'Research Agent', icon: Search, color: 'text-amber-400', bg: 'bg-amber-400/10' },
  { id: 'growth', name: 'Growth Agent', icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
];

export const Agents: React.FC = () => {
  const { businesses, tasks, logs, setTasks, addLog } = useAppStore();
  const [selectedBiz, setSelectedBiz] = useState<string>('');
  const [running, setRunning] = useState<string | null>(null);

  const handleRunAgent = async (agentType: string) => {
    if (!selectedBiz) {
      alert('Please select a business first');
      return;
    }

    const business = businesses.find(b => b.id === selectedBiz);
    if (!business) return;

    setRunning(agentType);
    
    try {
      // Offload to distributed queue
      const { data: task } = await api.post('/tasks/tasks', {
        businessId: selectedBiz,
        type: agentType,
        business // Full context for the worker
      });
      
      setTasks([task, ...tasks]);

      // Add initial log
      const logMsg = `Task queued in distributed worker system for ${business.name}...`;
      const { data: log } = await api.post('/tasks/logs', { taskId: task.id, message: logMsg });
      addLog(log);

      // We don't wait here. The socket in api.ts will update the task status in the store.
      // We manually clear 'running' after a delay to allow the user to see the "Offloaded" state
      setTimeout(() => setRunning(null), 1000);

    } catch (err) {
      console.error(err);
      setRunning(null);
      alert('Failed to queue task');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">AI Agents</h1>
          <p className="text-zinc-500">Deploy specialized agents to execute your business strategy.</p>
        </div>
        <div className="w-64">
          <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5 ml-1">Select Business</label>
          <select
            value={selectedBiz}
            onChange={(e) => setSelectedBiz(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition-all"
          >
            <option value="" className="bg-zinc-900">Choose a business...</option>
            {businesses.map(b => (
              <option key={b.id} value={b.id} className="bg-zinc-900">{b.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {agentTypes.map((agent) => (
          <GlassCard key={agent.id} className="group hover:border-white/10 transition-all">
            <div className="flex justify-between items-start mb-6">
              <div className={`p-3 rounded-xl ${agent.bg} ${agent.color}`}>
                <agent.icon className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Online
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-white mb-2">{agent.name}</h3>
            <p className="text-sm text-zinc-500 mb-6 leading-relaxed">
              {agent.id === 'marketing' && 'Develops multi-channel growth strategies and campaign plans.'}
              {agent.id === 'content' && 'Generates high-converting copy and social media content ideas.'}
              {agent.id === 'research' && 'Analyzes market trends, competitors, and industry benchmarks.'}
              {agent.id === 'growth' && 'Engineers viral loops, monetization strategies, and referral plans.'}
            </p>

            <button
              onClick={() => handleRunAgent(agent.id)}
              disabled={!!running || !selectedBiz}
              className="w-full py-3 bg-white/5 hover:bg-white text-zinc-400 hover:text-black rounded-xl font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {running === agent.id ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  Deploy Agent
                </>
              )}
            </button>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white/90 flex items-center gap-2">
            <TerminalIcon className="w-5 h-5 text-zinc-500" />
            Live Execution
          </h3>
          <Terminal logs={logs} />
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white/90 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-zinc-500" />
            Recent Results
          </h3>
          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2">
            {tasks.filter(t => t.status === 'completed').length === 0 ? (
              <div className="text-center py-10 bg-white/5 rounded-xl border border-dashed border-white/10 text-zinc-600">
                No results yet.
              </div>
            ) : (
              tasks.filter(t => t.status === 'completed').map((task) => (
                <div key={task.id} className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                      {task.type} Agent • {new Date(task.createdAt).toLocaleTimeString()}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Success</span>
                  </div>
                  <div className="text-sm text-zinc-300 line-clamp-3 whitespace-pre-wrap">
                    {task.result}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
