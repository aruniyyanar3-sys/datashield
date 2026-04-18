import React from 'react';
import { Zap, Play, Info, ShieldCheck, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

const simulations = [
  { 
    name: 'Brute Force Simulation', 
    type: 'Authentication', 
    desc: 'Simulates multiple failed login attempts from a single IP to test account lockout and detection rules.',
    risk: 'Low'
  },
  { 
    name: 'SQL Injection Probe', 
    type: 'Web Application', 
    desc: 'Injects common SQL patterns into form fields to verify WAF and database auditing capabilities.',
    risk: 'Medium'
  },
  { 
    name: 'Data Exfiltration Test', 
    type: 'Network', 
    desc: 'Attempts to transfer large amounts of dummy data to an external endpoint to test DLP rules.',
    risk: 'High'
  },
  { 
    name: 'Port Scanning Activity', 
    type: 'Infrastructure', 
    desc: 'Performs a stealthy port scan across the internal network to verify internal monitoring.',
    risk: 'Low'
  },
];

const AttackSimulation = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Attack Simulation</h1>
          <p className="text-muted-foreground">Test your detection capabilities with controlled security simulations.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-yellow-50 text-yellow-700 border border-yellow-100 rounded-lg text-sm font-medium">
          <AlertCircle className="w-4 h-4" />
          Simulations run in a sandboxed environment
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {simulations.map((sim, i) => (
          <div key={i} className="bg-white border border-border rounded-xl p-6 shadow-sm flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary/5 text-primary rounded-xl">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">{sim.name}</h3>
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{sim.type}</span>
                </div>
              </div>
              <span className={cn(
                "px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider border",
                sim.risk === 'High' ? "bg-red-50 text-red-600 border-red-100" :
                sim.risk === 'Medium' ? "bg-yellow-50 text-yellow-600 border-yellow-100" :
                "bg-green-50 text-green-600 border-green-100"
              )}>
                Risk: {sim.risk}
              </span>
            </div>
            
            <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
              {sim.desc}
            </p>
            
            <div className="flex items-center gap-3 pt-4 border-t border-border">
              <button className="flex-1 bg-primary text-white py-2.5 rounded-lg text-sm font-bold hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                <Play className="w-4 h-4 fill-current" /> Run Simulation
              </button>
              <button className="p-2.5 border border-border rounded-lg hover:bg-muted transition-colors text-muted-foreground" title="View Details">
                <Info className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-foreground mb-4">Recent Simulation Results</h3>
        <div className="space-y-4">
          {[
            { name: 'Brute Force Simulation', date: '2 hours ago', result: 'Detected', status: 'Success' },
            { name: 'Port Scanning Activity', date: '5 hours ago', result: 'Detected', status: 'Success' },
            { name: 'SQL Injection Probe', date: 'Yesterday', result: 'Missed', status: 'Failed' },
          ].map((res, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "p-2 rounded-full",
                  res.status === 'Success' ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                )}>
                  {res.status === 'Success' ? <ShieldCheck className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">{res.name}</p>
                  <p className="text-xs text-muted-foreground">{res.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={cn(
                  "text-sm font-bold",
                  res.result === 'Detected' ? "text-green-600" : "text-red-600"
                )}>{res.result}</p>
                <button className="text-xs font-semibold text-primary hover:underline">View Log</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AttackSimulation;
