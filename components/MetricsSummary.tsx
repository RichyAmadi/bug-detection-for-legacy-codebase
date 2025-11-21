import React from 'react';
import { AnalysisResult, IssueCategory, Severity } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { AlertTriangle, ShieldAlert, CheckCircle2, Activity } from 'lucide-react';

interface MetricsSummaryProps {
  result: AnalysisResult;
}

const COLORS = {
  High: '#ef4444',   // red-500
  Medium: '#f59e0b', // amber-500
  Low: '#3b82f6',    // blue-500
};

export const MetricsSummary: React.FC<MetricsSummaryProps> = ({ result }) => {
  const severityCounts = result.issues.reduce((acc, issue) => {
    acc[issue.severity] = (acc[issue.severity] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const severityData = [
    { name: 'High', value: severityCounts[Severity.High] || 0 },
    { name: 'Medium', value: severityCounts[Severity.Medium] || 0 },
    { name: 'Low', value: severityCounts[Severity.Low] || 0 },
  ].filter(d => d.value > 0);

  const categoryCounts = result.issues.reduce((acc, issue) => {
    acc[issue.category] = (acc[issue.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const categoryData = Object.keys(categoryCounts).map(key => ({
    name: key,
    value: categoryCounts[key]
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
      {/* Score Card */}
      <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
        <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">Code Health</h3>
        <div className="text-5xl font-bold text-white mb-2">{result.qualityScore}</div>
        <div className="flex items-center space-x-2 text-sm">
          {result.qualityScore > 80 ? (
            <span className="text-green-400 flex items-center"><CheckCircle2 className="w-4 h-4 mr-1"/> Good</span>
          ) : result.qualityScore > 50 ? (
            <span className="text-yellow-400 flex items-center"><Activity className="w-4 h-4 mr-1"/> Moderate</span>
          ) : (
            <span className="text-red-400 flex items-center"><AlertTriangle className="w-4 h-4 mr-1"/> Critical</span>
          )}
        </div>
      </div>

      {/* Critical Issues */}
      <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
        <div>
          <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">High Severity</h3>
          <div className="text-3xl font-bold text-red-400">{severityCounts[Severity.High] || 0}</div>
        </div>
        <ShieldAlert className="self-end w-8 h-8 text-red-500/20" />
      </div>

      {/* Severity Chart */}
      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 lg:col-span-1 h-40">
        <h3 className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-2 text-center">Severity Distribution</h3>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={severityData}
              cx="50%"
              cy="50%"
              innerRadius={25}
              outerRadius={45}
              paddingAngle={5}
              dataKey="value"
            >
              {severityData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
              ))}
            </Pie>
            <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f1f5f9' }}
                itemStyle={{ color: '#f1f5f9' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Category Chart */}
      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 lg:col-span-1 h-40">
        <h3 className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-2 text-center">Issue Categories</h3>
        <ResponsiveContainer width="100%" height="100%">
           <BarChart data={categoryData}>
              <XAxis dataKey="name" hide />
              <YAxis hide />
              <Tooltip 
                 cursor={{fill: 'transparent'}}
                 contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f1f5f9' }}
              />
              <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
           </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
