import React from 'react';
import { AlertCircle, Clock, Server } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

const AlertCard = ({ id, type, severity, host, timestamp }) => {
  const severityClass = severity.toLowerCase() === 'critical' ? 'severity-critical' :
                        severity.toLowerCase() === 'high' ? 'severity-high' :
                        severity.toLowerCase() === 'medium' ? 'severity-medium' : 'severity-low';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-border rounded-xl p-4 hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={cn("p-2 rounded-lg border", severityClass)}>
            <AlertCircle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-semibold text-foreground">{type}</h4>
            <p className="text-xs text-muted-foreground font-mono">{id}</p>
          </div>
        </div>
        <span className={cn("px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider border", severityClass)}>
          {severity}
        </span>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Server className="w-3.5 h-3.5" />
          <span>{host}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground justify-end">
          <Clock className="w-3.5 h-3.5" />
          <span>{new Date(timestamp).toLocaleTimeString()}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default AlertCard;
