import React, { useEffect, useState } from 'react';
import { Scan, Binary, ShieldCheck, Bug } from 'lucide-react';

const STEPS = [
  { text: "Parsing Abstract Syntax Tree...", icon: Binary },
  { text: "Running Static Analysis...", icon: Scan },
  { text: "Checking for CVE Vulnerabilities...", icon: ShieldCheck },
  { text: "Identifying Logic Flaws...", icon: Bug },
  { text: "Finalizing Report...", icon: Scan },
];

export const LoadingScreen: React.FC = () => {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const CurrentIcon = STEPS[stepIndex].icon;

  return (
    <div className="flex flex-col items-center justify-center h-64 space-y-8 animate-in fade-in duration-700">
      <div className="relative">
        <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 rounded-full"></div>
        <div className="relative bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-2xl">
            <CurrentIcon className="w-12 h-12 text-blue-400 animate-pulse" />
        </div>
      </div>
      
      <div className="text-center space-y-2">
        <h3 className="text-xl font-semibold text-slate-200">Analyzing Codebase</h3>
        <p className="text-slate-400 font-mono text-sm h-6">
          {">"} {STEPS[stepIndex].text}
        </p>
      </div>

      <div className="w-64 h-1 bg-slate-800 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-1000 ease-in-out"
          style={{ width: `${((stepIndex + 1) / STEPS.length) * 100}%` }}
        />
      </div>
    </div>
  );
};
