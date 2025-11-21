export enum Severity {
  High = 'High',
  Medium = 'Medium',
  Low = 'Low',
}

export enum IssueCategory {
  Security = 'Security',
  Logic = 'Logic',
  Performance = 'Performance',
  Maintainability = 'Maintainability',
  Deprecation = 'Deprecation'
}

export interface CodeIssue {
  id: string;
  line: number;
  snippet: string;
  severity: Severity;
  category: IssueCategory;
  description: string;
  suggestedFix: string;
  rationale: string;
}

export interface AnalysisResult {
  summary: string;
  qualityScore: number; // 0-100
  language: string;
  issues: CodeIssue[];
  timestamp: string;
}

export type AnalysisStatus = 'idle' | 'analyzing' | 'complete' | 'error';