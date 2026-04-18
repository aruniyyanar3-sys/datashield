import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  ShieldAlert, 
  Activity, 
  Server, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight 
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
import { alertService } from '../services/alertService';
import ChartWidget from '../components/ChartWidget';
import Loader from '../components/Loader';
import { cn } from '../lib/utils';

const Dashboard = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const totalAlerts = alerts.length;

  const chartData = alerts.slice(0,10).map((alert,index)=>({
  time: new Date(alert.timestamp).getHours()+":00",
  threats: index + 1,
  logs: (index + 1) * 100
  }));

  const criticalAlerts = alerts.filter(a => a.severity === "HIGH").length;
  const highAlerts = alerts.filter(a => a.severity === "MEDIUM").length;
  const lowAlerts = alerts.filter(a => a.severity === "LOW").length;

  useEffect(() => {
    const fetchData = async () => {
      const alertsData = await alertService.getAlerts();
      setAlerts(alertsData);
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Security Overview</h1>
        <p className="text-muted-foreground">Real-time insights into your infrastructure security.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Alerts', value: totalAlerts, icon: AlertTriangle, color:"text-blue-600", bg:"bg-blue-50" },
          { label: 'Critical Alerts', value: criticalAlerts, icon: ShieldAlert, color:"text-red-600", bg:"bg-red-50" },
          { label: 'Active Threats', value: highAlerts, icon: Activity, color:"text-orange-600", bg:"bg-orange-50" },
          { label: 'Monitored Hosts', value: lowAlerts, icon: Server, color:"text-green-600", bg:"bg-green-50" },
         ].map((stat, i) => (
          <div key={i} className="bg-white border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-2.5 rounded-lg", stat.bg, stat.color)}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
            <h3 className="text-sm font-medium text-muted-foreground">{stat.label}</h3>
            <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWidget title="Threat Activity" subtitle="Detected threats over the last 24 hours">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Area type="monotone" dataKey="threats" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#colorThreats)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartWidget>

        <ChartWidget title="Log Volume" subtitle="Total logs processed per hour">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Line type="monotone" dataKey="logs" stroke="#6366f1" strokeWidth={2} dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartWidget>
      </div>

      {/* Recent Alerts Table */}
      <div className="bg-white border border-border rounded-xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Recent Security Alerts</h3>
          <button className="text-sm font-semibold text-primary hover:underline">View all alerts</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-muted/50">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Alert ID</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Threat Type</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Severity</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Host System</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {alerts.slice(0,5).map((alert) =>(
                <tr key={alert.id} className="hover:bg-muted/30 transition-colors cursor-pointer group">
                  <td className="px-6 py-4 text-sm font-mono text-muted-foreground">{alert.id}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-foreground">{alert.type}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider border",
                      alert.severity === 'Critical' ? 'severity-critical' :
                      alert.severity === 'High' ? 'severity-high' :
                      alert.severity === 'Medium' ? 'severity-medium' : 'severity-low'
                    )}>
                      {alert.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{alert.host}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{new Date(alert.timestamp).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
