import React, { useState, useEffect } from 'react';
import { Activity, ShieldAlert, Filter, Download } from 'lucide-react';
import { alertService } from '../services/alertService';
import AlertCard from '../components/AlertCard';
import Loader from '../components/Loader';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

const LiveThreatMonitor = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const data = await alertService.getAlerts();
      setAlerts(data);
      setLoading(false);
    };
    fetchData();

    // Simulate real-time updates
    let interval;
    if (isLive) {
      interval = setInterval(() => {
        const newAlert = {
          id: `AL-${Math.floor(Math.random() * 9000) + 1000}`,
          type: ['DDoS Attack', 'Credential Stuffing', 'API Abuse', 'Suspicious Login'][Math.floor(Math.random() * 4)],
          severity: ['HIGH', 'MEDIUM', 'LOW'][Math.floor(Math.random() * 3)],
          host: ['web-server-02', 'auth-service', 'gateway-01', 'db-replica'][Math.floor(Math.random() * 4)],
          timestamp: new Date().toISOString()
        };
        setAlerts(prev => [newAlert, ...prev.slice(0, 19)]);
      }, 5000);
    }

    return () => clearInterval(interval);
  }, [isLive]);

  if (loading) return <Loader />;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-3">
            Live Threat Monitor
            {isLive && (
              <span className="flex items-center gap-1.5 px-2 py-0.5 bg-red-50 text-red-600 text-[10px] font-bold uppercase tracking-wider border border-red-100 rounded">
                <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></span>
                Live
              </span>
            )}
          </h1>
          <p className="text-muted-foreground">Real-time stream of security events across your network.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsLive(!isLive)}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-semibold transition-all border",
              isLive ? "bg-red-50 border-red-200 text-red-600" : "bg-white border-border text-foreground hover:bg-muted"
            )}
          >
            {isLive ? 'Pause Stream' : 'Resume Stream'}
          </button>
          <button className="p-2 bg-white border border-border rounded-lg hover:bg-muted transition-colors">
            <Filter className="w-5 h-5 text-muted-foreground" />
          </button>
          <button className="p-2 bg-white border border-border rounded-lg hover:bg-muted transition-colors">
            <Download className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {alerts.slice(0,20).map((alert) => (
            <AlertCard 
              key={alert.id}
              id={alert.id}
              type={alert.type}
              severity={alert.severity}
              host={alert.host}
              timestamp={alert.timestamp}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LiveThreatMonitor;
