import React from 'react';
import { ActiveTab } from '../types';
import { FileText, Cpu, LayoutList, Terminal, Shield, CheckCircle2 } from 'lucide-react';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  guestMode: boolean;
  setGuestMode: (val: boolean) => void;
  taskCount: number;
  pendingExternalCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  guestMode,
  setGuestMode,
  taskCount,
  pendingExternalCount,
}) => {
  return (
    <header className="flex flex-col border-b border-[#141414] bg-[#E4E3E0] shrink-0">
      {/* Top Banner Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#141414] flex-wrap gap-2">
        <div className="flex flex-col">
          <div className="flex items-center gap-3">
            <h1 className="text-xl md:text-2xl font-black tracking-tighter leading-none uppercase italic font-serif text-[#141414]">
              TASKVIBE <span className="font-normal opacity-50 font-sans">/ ARCHITECT VIEW</span>
            </h1>
            <span className="bg-[#141414] text-[#E4E3E0] text-[10px] font-mono px-2 py-0.5 uppercase tracking-wider font-bold">
              v1.0.4-STABLE
            </span>
          </div>
          <p className="text-[10px] font-mono mt-1 opacity-60 tracking-widest uppercase italic text-[#141414]">
            PROJECT ID: 299-AX-24 • SYSTEM STATUS: ONLINE • GEMINI 3.6 FLASH ENGINE
          </p>
        </div>

        <div className="flex items-center gap-4 flex-wrap">
          {/* Guest Mode Indicator */}
          <div className="flex items-center gap-2 bg-[#141414]/5 border border-[#141414]/30 px-3 py-1 text-xs font-mono">
            <span className={`w-2 h-2 rounded-full ${guestMode ? 'bg-amber-600 animate-pulse' : 'bg-emerald-600'}`} />
            <span className="font-bold">{guestMode ? 'MODO VISITANTE (SEM LOGIN)' : 'SESSÃO AUTENTICADA'}</span>
            <button
              onClick={() => setGuestMode(!guestMode)}
              className="ml-1 text-[10px] underline uppercase tracking-wider hover:opacity-75 font-mono cursor-pointer"
            >
              [{guestMode ? 'Simular Login' : 'Usar Visitante'}]
            </button>
          </div>

          <div className="hidden sm:flex space-x-6 text-right">
            <div className="flex flex-col items-end">
              <span className="text-[9px] uppercase tracking-wider opacity-50 font-mono">Autor</span>
              <span className="text-xs font-bold font-mono">Senior AI Architect</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[9px] uppercase tracking-wider opacity-50 font-mono">Tarefas</span>
              <span className="text-xs font-bold font-mono bg-[#141414] text-white px-1.5 py-0.2">
                {taskCount}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="flex items-center justify-between px-2 sm:px-4 bg-[#141414]/5 overflow-x-auto">
        <div className="flex border-r border-[#141414]/20">
          <button
            onClick={() => setActiveTab('board')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-wider font-bold border-r border-[#141414]/20 transition-all cursor-pointer ${
              activeTab === 'board'
                ? 'bg-[#141414] text-[#E4E3E0] shadow-sm'
                : 'text-[#141414] hover:bg-[#141414]/10'
            }`}
          >
            <LayoutList className="w-3.5 h-3.5" />
            <span>Gerenciador de Tarefas</span>
            {pendingExternalCount > 0 && (
              <span className="bg-amber-500 text-black text-[9px] px-1.5 py-0.2 font-mono font-black animate-bounce">
                {pendingExternalCount} REQUER CONFIRMAÇÃO
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('sandbox')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-wider font-bold border-r border-[#141414]/20 transition-all cursor-pointer ${
              activeTab === 'sandbox'
                ? 'bg-[#141414] text-[#E4E3E0] shadow-sm'
                : 'text-[#141414] hover:bg-[#141414]/10'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Sandbox de Processamento IA</span>
          </button>

          <button
            onClick={() => setActiveTab('prd')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-wider font-bold border-r border-[#141414]/20 transition-all cursor-pointer ${
              activeTab === 'prd'
                ? 'bg-[#141414] text-[#E4E3E0] shadow-sm'
                : 'text-[#141414] hover:bg-[#141414]/10'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Documento PRD & Limits</span>
          </button>

          <button
            onClick={() => setActiveTab('system-instruction')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-wider font-bold border-r border-[#141414]/20 transition-all cursor-pointer ${
              activeTab === 'system-instruction'
                ? 'bg-[#141414] text-[#E4E3E0] shadow-sm'
                : 'text-[#141414] hover:bg-[#141414]/10'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>System Instruction Exata</span>
          </button>
        </div>

        <div className="hidden lg:flex items-center gap-2 text-[10px] font-mono text-[#141414]/70 pr-2">
          <Shield className="w-3 h-3 text-emerald-700" />
          <span>Matriz NOT TO DO Protegida</span>
        </div>
      </div>
    </header>
  );
};
