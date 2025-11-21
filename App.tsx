import React, { useState, useRef } from 'react';
import { analyzeLegacyCode } from './services/geminiService';
import { AnalysisResult, CodeIssue, AnalysisStatus } from './types';
import { LoadingScreen } from './components/LoadingScreen';
import { MetricsSummary } from './components/MetricsSummary';
import { CodeViewer } from './components/CodeViewer';
import { IssueList } from './components/IssueList';
import { Documentation } from './components/Documentation';
import { Upload, Code2, Play, ChevronRight, Wand2, Copy, Check } from 'lucide-react';

const SAMPLE_CODE = `function processUserData(users) {
  for (var i = 0; i < users.length; i++) {
    var user = users[i];
    // TODO: Fix this later
    var sql = "SELECT * FROM orders WHERE user_id = " + user.id;
    execute(sql); 
    
    if (user.role == 'admin') {
        grantAccess(user);
    }
  }
  return true;
}`;

export default function App() {
  const [code, setCode] = useState<string>(SAMPLE_CODE);
  const [status, setStatus] = useState<AnalysisStatus>('idle');
  const [view, setView] = useState<'analyzer' | 'docs'>('analyzer');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [selectedIssue, setSelectedIssue] = useState<CodeIssue | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAnalyze = async () => {
    if (!code.trim()) return;
    
    setStatus('analyzing');
    setError(null);
    setResult(null);
    setSelectedIssue(null);
    setView('analyzer'); // Ensure we are in the analyzer view

    try {
      const analysis = await analyzeLegacyCode(code);
      // Assign IDs if missing (fallback)
      analysis.issues = analysis.issues.map((issue, idx) => ({
          ...issue,
          id: issue.id || `issue-${idx}`
      }));
      setResult(analysis);
      setStatus('complete');
      if(analysis.issues.length > 0) {
          setSelectedIssue(analysis.issues[0]);
      }
    } catch (e) {
      console.error(e);
      setError("Failed to analyze code. Please check your API key and try again.");
      setStatus('error');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setCode(text);
    };
    reader.readAsText(file);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => setView('analyzer')}
          >
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg group-hover:shadow-lg group-hover:shadow-blue-500/20 transition-all">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                LegacyLens AI
              </h1>
              <p className="text-xs text-slate-500">Automated Technical Debt Analysis</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
             <button 
                onClick={() => setView('docs')}
                className={`text-sm transition-colors ${view === 'docs' ? 'text-white font-medium' : 'text-slate-400 hover:text-white'}`}
             >
                Documentation
             </button>
             <div className="h-4 w-px bg-slate-800"></div>
             <div className="flex items-center space-x-2 px-3 py-1.5 bg-slate-800 rounded-md text-sm border border-slate-700 cursor-default">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span>System Online</span>
             </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-6 lg:p-8 flex flex-col">
        
        {view === 'docs' ? (
            <Documentation onBack={() => setView('analyzer')} />
        ) : (
          <>
            {status === 'idle' && (
                 <div className="flex-1 flex flex-col space-y-6 animate-in fade-in duration-500">
                    <div className="bg-slate-900 rounded-xl border border-slate-800 p-6 shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-semibold text-white">Source Code Input</h2>
                            <div className="flex space-x-2">
                                <input 
                                    type="file" 
                                    ref={fileInputRef}
                                    className="hidden"
                                    onChange={handleFileUpload}
                                />
                                <button 
                                    onClick={() => fileInputRef.current?.click()}
                                    className="flex items-center space-x-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-all text-sm border border-slate-700"
                                >
                                    <Upload className="w-4 h-4" />
                                    <span>Upload File</span>
                                </button>
                                <button 
                                    onClick={handleAnalyze}
                                    className="flex items-center space-x-2 px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-all text-sm font-medium shadow-lg shadow-blue-600/20"
                                >
                                    <Play className="w-4 h-4 fill-current" />
                                    <span>Start Analysis</span>
                                </button>
                            </div>
                        </div>
                        <div className="relative">
                            <textarea
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                                className="w-full h-96 bg-slate-950 text-slate-300 font-mono text-sm p-4 rounded-lg border border-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                                placeholder="// Paste your legacy code here..."
                                spellCheck={false}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                       <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800/50">
                          <div className="w-10 h-10 bg-red-500/10 rounded-lg flex items-center justify-center mb-4">
                             <Wand2 className="w-5 h-5 text-red-400" />
                          </div>
                          <h3 className="font-medium text-slate-200 mb-2">Bug Detection</h3>
                          <p className="text-sm text-slate-400">Identifies logic errors, race conditions, and potential runtime crashes automatically.</p>
                       </div>
                       <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800/50">
                          <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center mb-4">
                             <Wand2 className="w-5 h-5 text-amber-400" />
                          </div>
                          <h3 className="font-medium text-slate-200 mb-2">Security Audit</h3>
                          <p className="text-sm text-slate-400">Scans for SQL injection, XSS, and other common vulnerability patterns (CVE checks).</p>
                       </div>
                       <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800/50">
                          <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4">
                             <Wand2 className="w-5 h-5 text-blue-400" />
                          </div>
                          <h3 className="font-medium text-slate-200 mb-2">Modernization</h3>
                          <p className="text-sm text-slate-400">Provides concrete refactoring steps to modernize legacy syntax and patterns.</p>
                       </div>
                    </div>
                 </div>
            )}

            {status === 'analyzing' && <LoadingScreen />}

            {status === 'error' && (
               <div className="flex-1 flex items-center justify-center">
                  <div className="bg-red-500/10 border border-red-500/50 p-6 rounded-xl text-center max-w-md">
                     <h3 className="text-red-400 font-bold text-lg mb-2">Analysis Failed</h3>
                     <p className="text-red-300/80 mb-4">{error}</p>
                     <button onClick={() => setStatus('idle')} className="px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">Try Again</button>
                  </div>
               </div>
            )}

            {status === 'complete' && result && (
              <div className="flex flex-col space-y-6 h-full animate-in fade-in duration-500">
                <div className="flex items-center justify-between">
                    <div>
                       <h2 className="text-2xl font-bold text-white flex items-center">
                          Analysis Report 
                          <span className="ml-3 text-sm font-normal px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                            {result.language}
                          </span>
                       </h2>
                       <p className="text-slate-400 text-sm mt-1 max-w-3xl">{result.summary}</p>
                    </div>
                    <button 
                        onClick={() => setStatus('idle')}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-all text-sm border border-slate-700"
                    >
                        New Scan
                    </button>
                </div>

                <MetricsSummary result={result} />

                <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-[600px]">
                   {/* Left: Code Viewer */}
                   <div className="lg:col-span-2 h-[600px] lg:h-auto">
                      <CodeViewer 
                        code={code} 
                        issues={result.issues} 
                        onIssueSelect={setSelectedIssue}
                        selectedIssueId={selectedIssue?.id || null}
                      />
                   </div>

                   {/* Right: Issue List & Details */}
                   <div className="flex flex-col space-y-4 h-[600px] lg:h-auto">
                     <div className="flex-1 overflow-hidden">
                        <IssueList 
                            issues={result.issues} 
                            onSelect={setSelectedIssue}
                            selectedId={selectedIssue?.id || null}
                        />
                     </div>
                     
                     {/* Detail Panel */}
                     <div className="h-2/5 bg-slate-900 rounded-xl border border-slate-800 p-4 flex flex-col overflow-y-auto">
                        {selectedIssue ? (
                            <div className="space-y-3 animate-in fade-in slide-in-from-right-2 duration-300">
                               <div className="flex items-center justify-between">
                                  <h4 className="font-semibold text-slate-200">Fix Suggestion</h4>
                                  <button 
                                    onClick={() => copyToClipboard(selectedIssue.suggestedFix)}
                                    className="p-1.5 hover:bg-slate-800 rounded-md text-slate-400 transition-colors"
                                  >
                                    {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                                  </button>
                               </div>
                               <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono text-xs text-green-400 whitespace-pre-wrap">
                                  {selectedIssue.suggestedFix}
                               </div>
                               <div>
                                   <h5 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Rationale</h5>
                                   <p className="text-sm text-slate-400">{selectedIssue.rationale}</p>
                               </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-slate-500">
                                <ChevronRight className="w-8 h-8 mb-2 opacity-50" />
                                <p className="text-sm">Select an issue to view details</p>
                            </div>
                        )}
                     </div>
                   </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}