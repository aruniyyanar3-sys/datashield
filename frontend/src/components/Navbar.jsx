import React from 'react';
import { Bell, User, LogOut, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="h-16 bg-white border-b border-border fixed top-0 right-0 left-0 z-50 flex items-center justify-between px-6">
      <div className="flex items-center gap-2">
        <Shield className="w-8 h-8 text-primary" />
        <span className="text-xl font-bold tracking-tight text-foreground">DataShield</span>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-muted rounded-full relative transition-colors">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full border-2 border-white"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="flex flex-col items-end">
            <span className="text-sm font-medium text-foreground">{user?.name || 'Analyst'}</span>
            <span className="text-xs text-muted-foreground">Security Analyst</span>
          </div>
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold">
            {user?.name?.charAt(0) || 'A'}
          </div>
          <button 
            onClick={handleLogout}
            className="p-2 hover:bg-destructive/10 hover:text-destructive rounded-full transition-colors"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
