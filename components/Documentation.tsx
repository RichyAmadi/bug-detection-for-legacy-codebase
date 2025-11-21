import React from 'react';
import { Shield, Zap, FileCode, Trash2, Bug, Terminal, Lock, BookOpen } from 'lucide-react';

interface DocumentationProps {
  onBack: () => void;
}

export const Documentation: React.FC<DocumentationProps> = ({ onBack }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-white flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-500" />
            Documentation
          </h2>
          <p className="text-slate-400 text-lg">Comprehensive guide to analyzing and refactoring legacy codebases.</p>
        </div>
        <button 
          onClick={onBack}
          className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-all border border-slate-700 font-medium text-sm shadow-sm"
        >
          Back to Analyzer
        </button>
      </div>

      {/* Quick Start */}
      <section className="space-y-6">
        <h3 className="text-xl font-semibold text-white flex items-center gap-2 border-l-4 border-blue-500 pl-3">
          Quick Start Guide
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors">
            <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mb-4 text-blue-400 font-bold text-xl border border-blue-500/20">1</div>
            <h4 className="text-slate-200 font-bold mb-2">Import Code</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Paste your legacy code directly into the editor or use the 
              <span className="text-slate-300 font-mono mx-1 bg-slate-800 px-1 rounded">Upload File</span> 
              button to load a local file.
            </p>
          </div>
          <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors">
            <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center mb-4 text-purple-400 font-bold text-xl border border-purple-500/20">2</div>
            <h4 className="text-slate-200 font-bold mb-2">Analyze</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Click <span className="text-slate-300 font-mono mx-1 bg-slate-800 px-1 rounded">Start Analysis</span>. 
              The system uses Gemini 3 Pro to perform deep semantic analysis, identifying bugs and vulnerabilities.
            </p>
          </div>
          <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center mb-4 text-emerald-400 font-bold text-xl border border-emerald-500/20">3</div>
            <h4 className="text-slate-200 font-bold mb-2">Refactor</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Review the interactive report. Click on issues to see the specific lines, explanations, and 
              copy-pasteable fix suggestions.
            </p>
          </div>
        </div>
      </section>

      {/* Detection Capabilities */}
      <section className="space-y-6">
        <h3 className="text-xl font-semibold text-white flex items-center gap-2 border-l-4 border-purple-500 pl-3">
          Detection Capabilities
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Security */}
            <div className="flex gap-4 p-5 bg-slate-900 rounded-xl border border-slate-800">
                <div className="p-3 bg-red-500/10 rounded-lg h-fit"><Shield className="w-6 h-6 text-red-400" /></div>
                <div>
                    <h4 className="text-slate-200 font-bold text-lg">Security Vulnerabilities</h4>
                    <p className="text-sm text-slate-400 mt-2">
                        Detects critical flaws including SQL Injection (SQLi), Cross-Site Scripting (XSS), 
                        Path Traversal, weak cryptographic algorithms, and hardcoded credentials.
                    </p>
                </div>
            </div>
            
            {/* Logic */}
            <div className="flex gap-4 p-5 bg-slate-900 rounded-xl border border-slate-800">
                <div className="p-3 bg-amber-500/10 rounded-lg h-fit"><Bug className="w-6 h-6 text-amber-400" /></div>
                <div>
                    <h4 className="text-slate-200 font-bold text-lg">Logic Errors</h4>
                    <p className="text-sm text-slate-400 mt-2">
                        Identifies race conditions, off-by-one errors, infinite loops, unreachable code, 
                        and improper error handling that could lead to runtime crashes.
                    </p>
                </div>
            </div>

            {/* Performance */}
            <div className="flex gap-4 p-5 bg-slate-900 rounded-xl border border-slate-800">
                <div className="p-3 bg-blue-500/10 rounded-lg h-fit"><Zap className="w-6 h-6 text-blue-400" /></div>
                <div>
                    <h4 className="text-slate-200 font-bold text-lg">Performance Issues</h4>
                    <p className="text-sm text-slate-400 mt-2">
                        Highlights N+1 query problems, memory leaks, blocking I/O operations in main threads, 
                        and inefficient algorithm complexity (Big O).
                    </p>
                </div>
            </div>

            {/* Maintainability */}
            <div className="flex gap-4 p-5 bg-slate-900 rounded-xl border border-slate-800">
                <div className="p-3 bg-indigo-500/10 rounded-lg h-fit"><FileCode className="w-6 h-6 text-indigo-400" /></div>
                <div>
                    <h4 className="text-slate-200 font-bold text-lg">Code Quality & Style</h4>
                    <p className="text-sm text-slate-400 mt-2">
                        Flags "God classes", excessive cyclomatic complexity, poor variable naming, 
                        magic numbers, and lack of code comments.
                    </p>
                </div>
            </div>

             {/* Deprecation */}
             <div className="flex gap-4 p-5 bg-slate-900 rounded-xl border border-slate-800 md:col-span-2">
                <div className="p-3 bg-slate-700/30 rounded-lg h-fit"><Trash2 className="w-6 h-6 text-slate-400" /></div>
                <div>
                    <h4 className="text-slate-200 font-bold text-lg">Deprecation</h4>
                    <p className="text-sm text-slate-400 mt-2">
                        Usage of outdated APIs, deprecated libraries, and end-of-life language features.
                    </p>
                </div>
            </div>
        </div>
      </section>

      {/* Technical Details */}
      <section className="space-y-6">
         <h3 className="text-xl font-semibold text-white flex items-center gap-2 border-l-4 border-slate-500 pl-3">
          Technical Specifications
        </h3>
        <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h5 className="text-white font-medium flex items-center gap-2 mb-3">
                        <Terminal className="w-4 h-4 text-slate-400" /> Supported Languages
                    </h5>
                    <ul className="list-disc list-inside text-slate-400 space-y-1 text-sm marker:text-slate-600">
                        <li>JavaScript / TypeScript / Node.js</li>
                        <li>Python (2.x legacy & 3.x)</li>
                        <li>Java (8+)</li>
                        <li>C / C++</li>
                        <li>PHP, Ruby, Go, Rust</li>
                        <li>SQL (Stored Procedures)</li>
                    </ul>
                </div>
                <div>
                    <h5 className="text-white font-medium flex items-center gap-2 mb-3">
                        <Lock className="w-4 h-4 text-slate-400" /> Privacy & Security
                    </h5>
                    <p className="text-sm text-slate-400 leading-relaxed mb-4">
                        Code analysis is performed statelessly via the Google Gemini API. 
                        Your code is not stored, logged, or used to train models by this application.
                    </p>
                    <div className="bg-yellow-900/20 border border-yellow-500/20 p-3 rounded text-xs text-yellow-200/80">
                        <strong>Warning:</strong> While the transmission is encrypted, please sanitize highly sensitive 
                        secrets (API keys, passwords) before analysis.
                    </div>
                </div>
            </div>
        </div>
      </section>

    </div>
  );
};