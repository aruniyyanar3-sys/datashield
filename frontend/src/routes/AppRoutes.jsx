import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

// Pages
import LandingPage from '../pages/LandingPage';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import LiveThreatMonitor from '../pages/LiveThreatMonitor';
import AlertsManagement from '../pages/AlertsManagement';
import Investigation from '../pages/Investigation';
import ThreatAnalytics from '../pages/ThreatAnalytics';
import LogSources from '../pages/LogSources';
import AttackSimulation from '../pages/AttackSimulation';
import Notifications from '../pages/Notifications';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Sidebar />
      <main className="pt-24 pl-64 pr-8 pb-12 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <DashboardLayout><Dashboard /></DashboardLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/live-monitor" element={
        <ProtectedRoute>
          <DashboardLayout><LiveThreatMonitor /></DashboardLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/alerts" element={
        <ProtectedRoute>
          <DashboardLayout><AlertsManagement /></DashboardLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/investigation" element={
        <ProtectedRoute>
          <DashboardLayout><Investigation /></DashboardLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/analytics" element={
        <ProtectedRoute>
          <DashboardLayout><ThreatAnalytics /></DashboardLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/log-sources" element={
        <ProtectedRoute>
          <DashboardLayout><LogSources /></DashboardLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/simulation" element={
        <ProtectedRoute>
          <DashboardLayout><AttackSimulation /></DashboardLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/notifications" element={
        <ProtectedRoute>
          <DashboardLayout><Notifications /></DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
