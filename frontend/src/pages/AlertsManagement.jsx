import React, { useState, useEffect } from 'react';
import { Search, Filter, Download, ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { alertService } from '../services/alertService';
import Loader from '../components/Loader';
import { cn } from '../lib/utils';

const AlertsManagement = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const alertsPerPage = 15;

  useEffect(() => {
    const fetchData = async () => {
      const data = await alertService.getAlerts();
      setAlerts(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  const filteredAlerts = alerts.filter(alert => {

  const searchMatch =
    alert.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    alert.host.toLowerCase().includes(searchTerm.toLowerCase()) ||
    String(alert.id).includes(searchTerm)

  if (severityFilter === "All") {
    return searchMatch
  }

  return searchMatch && alert.severity === severityFilter
})

const indexOfLastAlert = currentPage * alertsPerPage
const indexOfFirstAlert = indexOfLastAlert - alertsPerPage
const currentAlerts = filteredAlerts.slice(indexOfFirstAlert, indexOfLastAlert)

const exportReport = () => {
  const csv = alerts.map(a =>
    `${a.id},${a.type},${a.severity},${a.host},${a.timestamp}`
  ).join("\n")

  const blob = new Blob([csv], { type: "text/csv" })
  const url = URL.createObjectURL(blob)

  const link = document.createElement("a")
  link.href = url
  link.download = "alerts-report.csv"
  link.click()
}

  if (loading) return <Loader />;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Alerts Management</h1>
          <p className="text-muted-foreground">Review and manage all security alerts detected by the system.</p>
        </div>
        <button onClick={exportReport} className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all flex items-center gap-2">
          <Download className="w-4 h-4" /> Export Report
        </button>
      </div>

      <div className="bg-white border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text"
              placeholder="Search by ID, type, or host..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-muted/50 border border-border rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
            />
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <button className="flex items-center gap-2 px-3 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">
              <Filter className="w-4 h-4" /> Filter
            </button>
            <select 
               value={severityFilter}
               onChange={(e) => setSeverityFilter(e.target.value)}
               className="px-3 py-2 border border-border rounded-lg text-sm font-medium bg-white hover:bg-muted transition-colors outline-none">
              <option value="All">All Severities</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
          </div>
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
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-muted-foreground text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {currentAlerts.map((alert) => (
                <tr key={alert.id} className="hover:bg-muted/30 transition-colors group">
                  <td className="px-6 py-4 text-sm font-mono text-muted-foreground">{alert.id}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-foreground">{alert.type}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                         "px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider border",
                          alert.severity === 'HIGH' ? 'severity-high' :
                          alert.severity === 'MEDIUM' ? 'severity-medium' :
                          alert.severity === 'LOW' ? 'severity-low' : 'severity-low'
                         )}>
                          {alert.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{alert.host}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{new Date(alert.timestamp).toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider rounded border border-blue-100">
                      Open
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right relative z-10">
                    <button className="p-1 hover:bg-muted rounded transition-colors cursor-pointer relative z-20"
                      onClick={(e) => {
                      e.stopPropagation();
                      alert("Alert ID: " + alert.id);
                      }}
                    >
                    <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-border flex items-center justify-between">
          <p className="text-sm text-muted-foreground">Showing {indexOfFirstAlert + 1} to {Math.min(indexOfLastAlert, filteredAlerts.length)} of {filteredAlerts.length} alerts</p>
          <div className="flex items-center gap-2">
      <button
    className="p-2 border border-border rounded-lg hover:bg-muted"
    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
  >
    <ChevronLeft className="w-4 h-4" />
  </button>

  <button className="px-3 py-1 bg-primary text-white rounded-lg text-sm font-medium">
    {currentPage}
  </button>

  <button
    className="p-2 border border-border rounded-lg hover:bg-muted"
    onClick={() => setCurrentPage(prev => prev + 1)}
  >
       <ChevronRight className="w-4 h-4" />
        </button>

         </div>
        </div>
      </div>
    </div>
  );
};

export default AlertsManagement;
