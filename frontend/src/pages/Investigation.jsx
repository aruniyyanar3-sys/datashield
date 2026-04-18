import React from 'react';
import { Search, Shield, Clock, FileText, User, MessageSquare, ExternalLink, Lock } from 'lucide-react';
import { cn } from '../lib/utils';
import { useEffect, useState } from "react";
import { alertService } from "../services/alertService";

const Investigation = () => {
  const [alert, setAlert] = useState(null);

  useEffect(() => {

  const loadAlert = async () => {
    const data = await alertService.getAlerts()

    if(data && data.length > 0){
      setAlert(data[0])   // first alert
    }
  }

  loadAlert()

  },[])

  if(!alert){
  return <div className="p-6">Loading investigation...</div>
  }
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Incident Investigation</h1>
        <p className="text-muted-foreground">Deep analysis and forensics for security incidents.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Alert Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-red-50 text-red-600 rounded-xl border border-red-100">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">{alert.threat_type}</h2>
                  <p className="text-sm text-muted-foreground font-mono">CASE-ID: #{alert.id}</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-red-50 text-red-600 text-xs font-bold uppercase tracking-wider border border-red-100 rounded-full">
                {alert.severity}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-y border-border">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Target Host</p>
                <p className="text-sm font-medium text-foreground">{alert.host}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Source IP</p>
                <p className="text-sm font-medium text-foreground">{alert.process || "Unknown"}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">First Seen</p>
                <p className="text-sm font-medium text-foreground">{new Date(alert.timestamp).toLocaleString()}</p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-semibold text-foreground mb-3">Investigation Timeline</h3>
              <div className="space-y-6 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-border">
                {[
                  { time: '14:22:10', event: 'Initial alert triggered by detection engine.', icon: Shield, color: 'text-red-600', bg: 'bg-red-50' },
                  { time: '14:25:05', event: 'System automatically blocked source IP address.', icon: Lock, color: 'text-blue-600', bg: 'bg-blue-50' },
                  { time: '14:30:12', event: 'Analyst assigned to investigation.', icon: User, color: 'text-green-600', bg: 'bg-green-50' },
                  { time: '14:45:00', event: 'Forensic log collection completed.', icon: FileText, color: 'text-purple-600', bg: 'bg-purple-50' },
                ].map((item, i) => (
                  <div key={i} className="relative pl-8">
                    <div className={cn("absolute left-0 top-0 w-4 h-4 rounded-full border-2 border-white shadow-sm", item.bg)}></div>
                    <p className="text-xs font-mono text-muted-foreground mb-1">{item.time}</p>
                    <p className="text-sm text-foreground">{item.event}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white border border-border rounded-xl p-6 shadow-sm">
            <h3 className="text-sm font-semibold text-foreground mb-4">Raw Log Evidence</h3>
            <div className="bg-slate-900 rounded-lg p-4 font-mono text-xs text-slate-300 overflow-x-auto">
              <p className="mb-1 opacity-50"># Log Evidence</p>
              <p className="mb-1">{alert.description}</p>
            </div>
          </div>
        </div>

        {/* Right Column: Actions & Notes */}
        <div className="space-y-6">
          <div className="bg-white border border-border rounded-xl p-6 shadow-sm">
            <h3 className="text-sm font-semibold text-foreground mb-4">Investigation Actions</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted transition-all group">
                <span className="text-sm font-medium">Isolate Host</span>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
              </button>
              <button className="w-full flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted transition-all group">
                <span className="text-sm font-medium">Block Source IP</span>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
              </button>
              <button className="w-full flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted transition-all group">
                <span className="text-sm font-medium">Reset User Credentials</span>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
              </button>
            </div>
          </div>

          <div className="bg-white border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-foreground">Investigation Notes</h3>
              <MessageSquare className="w-4 h-4 text-muted-foreground" />
            </div>
            <textarea 
              className="w-full h-32 p-3 bg-muted/50 border border-border rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none mb-4"
              placeholder="Add your findings here..."
            ></textarea>
            <button className="w-full bg-primary text-white py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all">
              Save Notes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Investigation;
