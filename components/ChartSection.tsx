
import React, { useState, useEffect } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { name: 'Mon', visits: 4000, projects: 2400 },
  { name: 'Tue', visits: 3000, projects: 1398 },
  { name: 'Wed', visits: 2000, projects: 9800 },
  { name: 'Thu', visits: 2780, projects: 3908 },
  { name: 'Fri', visits: 1890, projects: 4800 },
  { name: 'Sat', visits: 2390, projects: 3800 },
  { name: 'Sun', visits: 3490, projects: 4300 },
];

interface ChartSectionProps {
  isDark: boolean;
}

const ChartSection: React.FC<ChartSectionProps> = ({ isDark }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Ensuring the DOM is fully settled before rendering Recharts
    const timer = setTimeout(() => setMounted(true), 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-white dark:bg-slate-900 border border-brand-border dark:border-slate-800 rounded-3xl p-8 h-[450px] transition-all duration-500 flex flex-col shadow-sm">
      <div className="flex justify-between items-center mb-10 shrink-0">
        <div>
            <h3 className="text-sm font-black uppercase tracking-widest text-black dark:text-white">Performance Pulse</h3>
            <p className="text-[10px] text-brand-secondary font-bold uppercase tracking-widest mt-1">Global Interaction Index</p>
        </div>
        <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-black dark:bg-white animate-pulse"></span>
            <span className="text-[10px] font-black uppercase tracking-widest">Live Data</span>
        </div>
      </div>
      
      {/* 
        Container for Recharts. 
        Adding a fixed minimum height and overflow hidden to prevent measurement flashes.
      */}
      <div className="flex-1 w-full relative min-h-0 overflow-hidden">
        {mounted && (
          <ResponsiveContainer width="99%" height="99%" debounce={50}>
            <AreaChart
              data={data}
              margin={{ top: 0, right: 0, left: -25, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={isDark ? "#ffffff" : "#000000"} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={isDark ? "#ffffff" : "#000000"} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid 
                strokeDasharray="0" 
                stroke={isDark ? "#1a1a1a" : "#f1f1f1"} 
                vertical={false} 
              />
              <XAxis 
                  dataKey="name" 
                  stroke={isDark ? "#333" : "#e5e5e5"}
                  tick={{ fill: isDark ? '#555' : '#757575', fontSize: 10, fontWeight: 900 }} 
                  axisLine={false}
                  tickLine={false}
                  dy={15}
              />
              <YAxis 
                  stroke={isDark ? "#333" : "#e5e5e5"}
                  tick={{ fill: isDark ? '#555' : '#757575', fontSize: 10, fontWeight: 900 }} 
                  axisLine={false}
                  tickLine={false}
              />
              <Tooltip
                cursor={{ stroke: isDark ? '#ffffff' : '#000000', strokeWidth: 1 }}
                contentStyle={{
                  backgroundColor: isDark ? '#000000' : '#ffffff',
                  border: `1px solid ${isDark ? '#333333' : '#e5e5e5'}`,
                  borderRadius: '0px', // Nike sharp corners
                  padding: '16px',
                  boxShadow: 'none',
                }}
                labelStyle={{ 
                  color: isDark ? '#ffffff' : '#000000', 
                  fontSize: '10px', 
                  fontWeight: 900, 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.2em',
                  marginBottom: '8px'
                }}
                itemStyle={{ 
                  color: isDark ? '#757575' : '#000000', 
                  fontSize: '12px', 
                  fontWeight: 700,
                  textTransform: 'uppercase'
                }}
              />
              <Area
                type="monotone"
                dataKey="visits"
                stroke={isDark ? "#ffffff" : "#000000"}
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorVisits)"
                activeDot={{ r: 5, strokeWidth: 0, fill: isDark ? '#ffffff' : '#000000' }}
                animationDuration={1500}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default ChartSection;
