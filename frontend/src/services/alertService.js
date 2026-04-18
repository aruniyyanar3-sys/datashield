import api from './api';

export const alertService = {
  getAlerts: async () => {
  try {
    const response = await api.get('/alerts')

    const alerts = response.data.map(alert => ({
      id: alert.id,
      type: alert.threat_type,
      severity: alert.severity,
      host: alert.host,
      timestamp: alert.timestamp
    }))

    return alerts

  } catch (error) {
    console.warn('Backend not available, using mock alerts')

    return [
      { id: 'AL-1001', type: 'Brute Force Attempt', severity: 'High', host: 'web-server-01', timestamp: new Date().toISOString() },
      { id: 'AL-1002', type: 'SQL Injection', severity: 'Critical', host: 'db-primary', timestamp: new Date(Date.now() - 3600000).toISOString() },
      { id: 'AL-1003', type: 'Unauthorized Access', severity: 'Medium', host: 'office-vpn', timestamp: new Date(Date.now() - 7200000).toISOString() },
      { id: 'AL-1004', type: 'Malware Detected', severity: 'Critical', host: 'workstation-12', timestamp: new Date(Date.now() - 10800000).toISOString() },
      { id: 'AL-1005', type: 'Port Scan', severity: 'Low', host: 'edge-router', timestamp: new Date(Date.now() - 14400000).toISOString() },
    ]
  }
},
  getStats: async () => {
    try {
      const response = await api.get('/stats/severity');
      return response.data;
    } catch (error) {
      return [
        { name: 'Critical', value: 12, color: '#dc2626' },
        { name: 'High', value: 25, color: '#f97316' },
        { name: 'Medium', value: 45, color: '#eab308' },
        { name: 'Low', value: 80, color: '#22c55e' },
      ];
    }
  }
};
