import React from 'react';
import { Database, Plus, CheckCircle2, AlertCircle, Clock, MoreVertical } from 'lucide-react';
import { cn } from '../lib/utils';

const sources = [
  { name: 'AWS CloudWatch', status: 'Active', lastLog: '2 mins ago', type: 'Cloud', health: 100 },
  { name: 'Nginx Access Logs', status: 'Active', lastLog: 'Just now', type: 'Web Server', health: 98 },
  { name: 'PostgreSQL Audit', status: 'Warning', lastLog: '15 mins ago', type: 'Database', health: 75 },
  { name: 'Office 365 Auth', status: 'Active', lastLog: '5 mins ago', type: 'SaaS', health: 100 },
  { name: 'VPN Gateway', status: 'Inactive', lastLog: '2 days ago', type: 'Network', health: 0 },
];

const LogSources = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Log Sources</h1>
          <p className="text-muted-foreground">Manage and monitor the health of your data ingestion pipelines.</p>
        </div>
        <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add New Source
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sources.map((source, i) => (
          <div key={i} className="bg-white border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-muted rounded-xl">
                <Database className="w-6 h-6 text-primary" />
              </div>
              <button className="p-1 hover:bg-muted rounded transition-colors">
                <MoreVertical className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
            
            <h3 className="text-lg font-bold text-foreground mb-1">{source.name}</h3>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-4">{source.type}</p>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                <span className={cn(
                  "flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border",
                  source.status === 'Active' ? "bg-green-50 text-green-600 border-green-100" :
                  source.status === 'Warning' ? "bg-yellow-50 text-yellow-600 border-yellow-100" :
                  "bg-red-50 text-red-600 border-red-100"
                )}>
                  {source.status === 'Active' ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                  {source.status}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Last Log Received</span>
                <span className="text-sm font-medium text-foreground flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                  {source.lastLog}
                </span>
              </div>

              <div className="pt-2">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-muted-foreground">Pipeline Health</span>
                  <span className="text-xs font-bold text-foreground">{source.health}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-1.5">
                  <div 
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      source.health > 80 ? "bg-green-500" : source.health > 50 ? "bg-yellow-500" : "bg-red-500"
                    )} 
                    style={{ width: `${source.health}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogSources;
