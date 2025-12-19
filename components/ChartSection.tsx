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
    // Ensure the component is mounted and layout is calculated before rendering the chart
    setMounted(true);
  }, []);

  return (
    <div className="bg-white dark:bg-slate-900/40 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-xl p-6 h-[400px] transition-colors duration-300 flex flex-col shadow-sm">
      <div className="flex justify-between items-center mb-6 shrink-0">
        <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Weekly Engagement</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Visits vs Projects performance</p>
        </div>
        <select className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-600 dark:text-slate-400 rounded-lg px-3 py-1.5 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>This Year</option>
        </select>
      </div>
      <div className="flex-1 w-full min-h-0 min-w-0 relative">
        {mounted && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{
                top: 10,
                right: 10,
                left: 0,
                bottom: 0,
              }}
            >
              <defs>
                <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#1e293b" : "#e2e8f0"} vertical={false} />
              <XAxis 
                  dataKey="name" 
                  stroke={isDark ? "#475569" : "#94a3b8"}
                  tick={{ fill: isDark ? '#64748b' : '#64748b', fontSize: 12 }} 
                  axisLine={false}
                  tickLine={false}
                  dy={10}
              />
              <YAxis 
                  stroke={isDark ? "#475569" : "#94a3b8"}
                  tick={{ fill: isDark ? '#64748b' : '#64748b', fontSize: 12 }} 
                  axisLine={false}
                  tickLine={false}
                  dx={-10}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? 'rgba(2, 6, 23, 0.9)' : 'rgba(255, 255, 255, 0.95)',
                  borderColor: isDark ? '#334155' : '#e2e8f0',
                  borderRadius: '8px',
                  color: isDark ? '#fff' : '#0f172a',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  border: '1px solid',
                  backdropFilter: 'blur(4px)'
                }}
                itemStyle={{ color: isDark ? '#cbd5e1' : '#475569', fontSize: '12px', fontWeight: 500 }}
              />
              <Area
                type="monotone"
                dataKey="visits"
                stroke="#6366f1" // Indigo-500
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorVisits)"
                activeDot={{ r: 6, strokeWidth: 0, fill: '#818cf8' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default ChartSection;