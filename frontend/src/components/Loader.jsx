import React from 'react';
import { Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] w-full">
      <motion.div
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="text-primary mb-4"
      >
        <Shield className="w-12 h-12" />
      </motion.div>
      <p className="text-sm font-medium text-muted-foreground animate-pulse">
        Analyzing security data...
      </p>
    </div>
  );
};

export default Loader;
