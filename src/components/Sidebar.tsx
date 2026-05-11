import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Rocket, 
  Users, 
  Zap, 
  FileText, 
  CreditCard, 
  LogOut,
  Bot,
  TrendingUp,
  FlaskConical,
  Share2,
  Network
} from 'lucide-react';
import { useAuthStore } from '../store/useStore';
import { cn } from '../lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Network, label: 'Control Tower', path: '/founder/control-tower' },
  { icon: TrendingUp, label: 'Growth', path: '/founder/growth' },
  { icon: Rocket, label: 'Businesses', path: '/businesses' },
  { icon: Bot, label: 'Agents', path: '/agents' },
  { icon: Zap, label: 'Automation', path: '/automation' },
  { icon: FlaskConical, label: 'Experiments', path: '/founder/experiments' },
  { icon: FileText, label: 'Content', path: '/content' },
  { icon: Share2, label: 'Referrals', path: '/referrals' },
  { icon: CreditCard, label: 'Billing', path: '/billing' },
];

export const Sidebar: React.FC = () => {
  const logout = useAuthStore(state => state.logout);
  const user = useAuthStore(state => state.user);

  return (
    <div className="w-64 h-screen bg-black/40 border-r border-white/5 flex flex-col p-4 glass">
      <div className="flex items-center gap-3 px-2 mb-10">
        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
          <Zap className="w-5 h-5 text-black fill-black" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">Founder OS</span>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group",
              isActive 
                ? "bg-white/10 text-white" 
                : "text-zinc-500 hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-white/5">
        <div className="px-3 py-4 mb-4 bg-white/5 rounded-xl">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-900 border border-white/10" />
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-medium text-white truncate">{user?.email}</span>
              <span className="text-xs text-zinc-500">{user?.isPremium ? 'Premium Plan' : 'Free Plan'}</span>
            </div>
          </div>
          {!user?.isPremium && (
            <div className="mt-3">
              <div className="flex justify-between text-[10px] text-zinc-400 mb-1">
                <span>Daily Usage</span>
                <span>{user?.dailyUsage || 0}/5</span>
              </div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white transition-all duration-500" 
                  style={{ width: `${((user?.dailyUsage || 0) / 5) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>
        <button 
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2 w-full text-zinc-500 hover:text-red-400 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};
