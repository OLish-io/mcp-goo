import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useMockData } from '../../hooks/useMockData';
import { useTheme } from '../../context/ThemeContext';

const ChartCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-surface/50 p-4 rounded-lg border border-surface-border">
    <h3 className="text-lg font-semibold text-main mb-4">{title}</h3>
    <div className="h-60">{children}</div>
  </div>
);

const StatCard: React.FC<{ title: string; value: string; unit: string }> = ({ title, value, unit }) => (
    <div className="bg-surface/50 p-4 rounded-lg border border-surface-border text-center">
        <h4 className="text-sm text-surface-muted uppercase tracking-wider">{title}</h4>
        <p className="text-3xl font-bold text-accent mt-2">{value}</p>
        <p className="text-xs text-surface-muted">{unit}</p>
    </div>
);


export const DashboardView: React.FC = () => {
  const { cpuData, memData, netData } = useMockData();
  const { accentHex, mode } = useTheme();

  // Determine grid color based on mode
  const gridColor = mode === 'dark' ? '#374151' : '#e5e7eb';
  const tickColor = mode === 'dark' ? '#9ca3af' : '#6b7280';
  const tooltipBg = mode === 'dark' ? '#1f2937' : '#ffffff';
  const tooltipBorder = mode === 'dark' ? '#374151' : '#e5e7eb';

  return (
    <div className="p-6 h-full overflow-y-auto">
      <h1 className="text-2xl font-bold text-main mb-6">Live Server Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard title="CPU Usage" value={`${cpuData[cpuData.length - 1].usage.toFixed(1)}`} unit="%" />
        <StatCard title="Memory Usage" value={`${memData[memData.length - 1].usage.toFixed(1)}`} unit="%" />
        <StatCard title="Network Up" value={netData.up.toFixed(2)} unit="Mbps" />
        <StatCard title="Network Down" value={netData.down.toFixed(2)} unit="Mbps" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="CPU Usage (%)">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={cpuData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={accentHex} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={accentHex} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="name" tick={{ fill: tickColor }} />
              <YAxis domain={[0, 100]} tick={{ fill: tickColor }}/>
              <Tooltip contentStyle={{ backgroundColor: tooltipBg, border: `1px solid ${tooltipBorder}`, color: mode === 'dark' ? '#fff' : '#000' }}/>
              <Area type="monotone" dataKey="usage" stroke={accentHex} fillOpacity={1} fill="url(#colorCpu)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Memory Usage (%)">
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={memData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorMem" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#a78bfa" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="name" tick={{ fill: tickColor }} />
              <YAxis domain={[0, 100]} tick={{ fill: tickColor }}/>
              <Tooltip contentStyle={{ backgroundColor: tooltipBg, border: `1px solid ${tooltipBorder}`, color: mode === 'dark' ? '#fff' : '#000' }}/>
              <Area type="monotone" dataKey="usage" stroke="#a78bfa" fillOpacity={1} fill="url(#colorMem)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
};