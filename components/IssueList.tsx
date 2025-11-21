import React from 'react';
import { CodeIssue, Severity, IssueCategory } from '../types';
import { AlertOctagon, AlertTriangle, Info, Shield, Zap, FileCode, Trash2, Bug } from 'lucide-react';

interface IssueListProps {
  issues: CodeIssue[];
  onSelect: (issue: CodeIssue) => void;
  selectedId: string | null;
}

const SeverityIcon = ({ severity }: { severity: Severity }) => {
  switch (severity) {
    case Severity.High: return <AlertOctagon className="w-4 h-4 text-red-500" />;
    case Severity.Medium: return <AlertTriangle className="w-4 h-4 text-amber-500" />;
    case Severity.Low: return <Info className="w-4 h-4 text-blue-500" />;
  }
};

const CategoryIcon = ({ category }: { category: IssueCategory }) => {
    switch (category) {
        case IssueCategory.Security: return <Shield className="w-3 h-3" />;
        case IssueCategory.Performance: return <Zap className="w-3 h-3" />;
        case IssueCategory.Maintainability: return <FileCode className="w-3 h-3" />;
        case IssueCategory.Deprecation: return <Trash2 className="w-3 h-3" />;
        default: return <Bug className="w-3 h-3" />;
    }
};

export const IssueList: React.FC<IssueListProps> = ({ issues, onSelect, selectedId }) => {
  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 flex flex-col h-full">
      <div className="p-4 border-b border-slate-800">
        <h2 className="font-semibold text-slate-200 flex items-center gap-2">
            <Bug className="w-5 h-5 text-purple-500"/>
            Detected Issues 
            <span className="bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded-full">{issues.length}</span>
        </h2>
      </div>
      
      <div className="overflow-y-auto flex-1 p-2 space-y-2">
        {issues.map((issue) => (
          <button
            key={issue.id || Math.random().toString()} // Fallback key
            onClick={() => onSelect(issue)}
            className={`w-full text-left p-3 rounded-lg border transition-all ${
              selectedId === issue.id
                ? 'bg-slate-800 border-blue-500/50 shadow-lg shadow-blue-500/10'
                : 'bg-slate-900/50 border-transparent hover:bg-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                 <SeverityIcon severity={issue.severity} />
                 <span className={`text-xs font-medium px-1.5 py-0.5 rounded ${
                     issue.severity === Severity.High ? 'bg-red-500/10 text-red-400' :
                     issue.severity === Severity.Medium ? 'bg-amber-500/10 text-amber-400' :
                     'bg-blue-500/10 text-blue-400'
                 }`}>
                    {issue.severity}
                 </span>
              </div>
              <span className="text-slate-500 text-xs font-mono">Ln {issue.line}</span>
            </div>
            
            <p className="text-sm text-slate-300 line-clamp-2 mb-2">{issue.description}</p>
            
            <div className="flex items-center gap-2 mt-1">
                <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-slate-500 bg-slate-950 px-1.5 py-0.5 rounded">
                    <CategoryIcon category={issue.category} />
                    {issue.category}
                </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
