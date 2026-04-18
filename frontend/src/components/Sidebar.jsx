import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Activity, 
  AlertTriangle, 
  Search, 
  BarChart3, 
  Database, 
  Zap, 
  Bell 
} from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Activity, label: 'Live Threat Monitor', path: '/live-monitor' },
  { icon: AlertTriangle, label: 'Alerts Management', path: '/alerts' },
  { icon: Search, label: 'Investigation', path: '/investigation' },
  { icon: BarChart3, label: 'Threat Analytics', path: '/analytics' },
  { icon: Database, label: 'Log Sources', path: '/log-sources' },
  { icon: Zap, label: 'Attack Simulation', path: '/simulation' },
  { icon: Bell, label: 'Notifications', path: '/notifications' },
];

const Sidebar = () => {
  return (
    <aside className="w-60 bg-white border-r border-border fixed top-16 bottom-0 left-0 z-40 overflow-y-auto">
      <div className="py-6 flex flex-col gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              cn(
                "flex items-center gap-3 px-6 py-3 text-sm font-medium transition-all hover:bg-muted group",
                isActive ? "sidebar-active" : "text-muted-foreground"
              )
            }
          >
            <item.icon className={cn("w-5 h-5", "group-hover:text-primary transition-colors")} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-border">
        <div className="bg-muted rounded-lg p-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">System Status</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-medium text-foreground">Engine Online</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
