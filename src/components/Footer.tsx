import React from 'react';

interface FooterProps {
  lastLatencyMs?: number;
  lastTokens?: number;
  lastConfidence?: number;
}

export const Footer: React.FC<FooterProps> = ({
  lastLatencyMs = 142,
  lastTokens = 2400,
  lastConfidence = 0.98,
}) => {
  return (
    <footer className="h-10 border-t-2 border-[#141414] px-4 md:px-6 flex items-center justify-between text-[10px] font-mono uppercase font-bold bg-[#E4E3E0] text-[#141414] shrink-0 overflow-x-auto gap-4">
      <div className="flex items-center gap-4 shrink-0">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
          SYSTEM METRICS: LATENCY {lastLatencyMs}MS | TOKENS {(lastTokens / 1000).toFixed(1)}K | CONFIDENCE {lastConfidence.toFixed(2)}
        </span>
      </div>

      <div className="flex items-center gap-4 shrink-0 opacity-80">
        <span>© 2026 TASKVIBE LABS</span>
        <span className="hidden sm:inline">• INTELLECTUAL PROPERTY OF ARCHITECT</span>
      </div>
    </footer>
  );
};
