import React from 'react';
import { Bell, Shield, Info, AlertTriangle, CheckCircle2, Clock, Settings } from 'lucide-react';
import { cn } from '../lib/utils';

const notifications = [
  { 
    id: 1, 
    title: 'New Critical Alert', 
    desc: 'Potential SQL Injection detected on db-primary.', 
    time: '2 mins ago', 
    type: 'critical',
    read: false 
  },
  { 
    id: 2, 
    title: 'System Update', 
    desc: 'Detection engine updated to version 2.4.1.', 
    time: '1 hour ago', 
    type: 'info',
    read: true 
  },
  { 
    id: 3, 
    title: 'Log Source Warning', 
    desc: 'VPN Gateway has not sent logs in the last 24 hours.', 
    time: '5 hours ago', 
    type: 'warning',
    read: false 
  },
  { 
    id: 4, 
    title: 'Simulation Complete', 
    desc: 'Brute Force Simulation completed successfully.', 
    time: 'Yesterday', 
    type: 'success',
    read: true 
  },
];

const Notifications = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
          <p className="text-muted-foreground">Stay updated with the latest security events and system alerts.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-semibold hover:bg-muted transition-all">
          <Settings className="w-4 h-4" /> Notification Settings
        </button>
      </div>

      <div className="bg-white border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between bg-muted/30">
          <div className="flex items-center gap-4">
            <button className="text-sm font-bold text-primary border-b-2 border-primary pb-1">All</button>
            <button className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors pb-1">Unread</button>
            <button className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors pb-1">Archived</button>
          </div>
          <button className="text-xs font-bold text-primary hover:underline uppercase tracking-wider">Mark all as read</button>
        </div>

        <div className="divide-y divide-border">
          {notifications.map((notif) => (
            <div 
              key={notif.id} 
              className={cn(
                "p-6 flex items-start gap-4 hover:bg-muted/30 transition-colors cursor-pointer relative",
                !notif.read && "bg-primary/[0.02]"
              )}
            >
              {!notif.read && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>}
              
              <div className={cn(
                "p-2.5 rounded-xl border",
                notif.type === 'critical' ? "bg-red-50 text-red-600 border-red-100" :
                notif.type === 'warning' ? "bg-yellow-50 text-yellow-600 border-yellow-100" :
                notif.type === 'success' ? "bg-green-50 text-green-600 border-green-100" :
                "bg-blue-50 text-blue-600 border-blue-100"
              )}>
                {notif.type === 'critical' ? <Shield className="w-5 h-5" /> :
                 notif.type === 'warning' ? <AlertTriangle className="w-5 h-5" /> :
                 notif.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> :
                 <Info className="w-5 h-5" />}
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className={cn("text-sm font-bold", notif.read ? "text-foreground" : "text-primary")}>
                    {notif.title}
                  </h3>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {notif.time}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {notif.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="p-6 text-center border-t border-border">
          <button className="text-sm font-bold text-primary hover:underline">Load older notifications</button>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
