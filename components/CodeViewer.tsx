import React from 'react';
import { CodeIssue, Severity } from '../types';

interface CodeViewerProps {
  code: string;
  issues: CodeIssue[];
  onIssueSelect: (issue: CodeIssue) => void;
  selectedIssueId: string | null;
}

export const CodeViewer: React.FC<CodeViewerProps> = ({ code, issues, onIssueSelect, selectedIssueId }) => {
  const lines = code.split('\n');

  // Map lines to issues for quick lookup
  const issuesMap = new Map<number, CodeIssue[]>();
  issues.forEach(issue => {
    if (!issuesMap.has(issue.line)) {
      issuesMap.set(issue.line, []);
    }
    issuesMap.get(issue.line)?.push(issue);
  });

  const getLineColor = (lineNum: number) => {
    const lineIssues = issuesMap.get(lineNum);
    if (!lineIssues) return '';
    
    const highestSeverity = lineIssues.reduce((prev, curr) => {
      if (curr.severity === Severity.High) return Severity.High;
      if (curr.severity === Severity.Medium && prev !== Severity.High) return Severity.Medium;
      return prev;
    }, Severity.Low);

    switch (highestSeverity) {
      case Severity.High: return 'bg-red-900/30 border-l-2 border-red-500';
      case Severity.Medium: return 'bg-amber-900/30 border-l-2 border-amber-500';
      case Severity.Low: return 'bg-blue-900/30 border-l-2 border-blue-500';
      default: return '';
    }
  };

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden flex flex-col h-full">
      <div className="bg-slate-950 px-4 py-2 border-b border-slate-800 flex justify-between items-center">
        <span className="text-slate-400 text-sm font-mono">source_code</span>
      </div>
      <div className="overflow-auto flex-1 p-4 font-mono text-sm relative">
        <pre className="relative z-10">
          {lines.map((line, index) => {
            const lineNum = index + 1;
            const lineIssues = issuesMap.get(lineNum);
            const hasIssue = !!lineIssues;
            const isSelected = lineIssues?.some(i => i.id === selectedIssueId);

            return (
              <div 
                key={index} 
                className={`flex group ${getLineColor(lineNum)} ${isSelected ? 'ring-1 ring-inset ring-white/20' : ''} hover:bg-slate-800/50 transition-colors cursor-pointer`}
                onClick={() => hasIssue && onIssueSelect(lineIssues[0])}
              >
                <span className="w-10 text-right mr-4 text-slate-600 select-none flex-shrink-0 pt-0.5">{lineNum}</span>
                <code className="text-slate-300 whitespace-pre flex-1 pt-0.5">{line}</code>
                {hasIssue && (
                   <div className="mr-2 flex items-center">
                      <span className={`h-2 w-2 rounded-full ${
                        lineIssues[0].severity === Severity.High ? 'bg-red-500' :
                        lineIssues[0].severity === Severity.Medium ? 'bg-amber-500' : 'bg-blue-500'
                      }`}></span>
                   </div>
                )}
              </div>
            );
          })}
        </pre>
      </div>
    </div>
  );
};
