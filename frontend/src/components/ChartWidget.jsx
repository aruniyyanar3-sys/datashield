import React from 'react';

const ChartWidget = ({ title, subtitle, children }) => {
  return (
    <div className="bg-white border border-border rounded-xl p-6 h-full flex flex-col">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      <div className="flex-1 min-h-[240px]">
        {children}
      </div>
    </div>
  );
};

export default ChartWidget;
