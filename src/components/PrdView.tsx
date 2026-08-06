import React from 'react';
import { NOT_TO_DO_CONSTRAINTS, PRD_SECTIONS } from '../data/prdData';
import { ShieldAlert, CheckCircle2, FileCode, Lock, Zap, Server } from 'lucide-react';

export const PrdView: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#E4E3E0] text-[#141414] space-y-8 font-sans">
      {/* Title & Badge Header */}
      <div className="border-b-2 border-[#141414] pb-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="bg-[#141414] text-white font-mono text-xs px-2.5 py-1 font-bold uppercase tracking-widest">
            PRD / ARCHITECTURAL SPECIFICATION
          </span>
          <span className="text-xs font-mono opacity-60">DOC ID: PRD-TASKVIBE-2026-V1</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black italic font-serif uppercase tracking-tight">
          Documento de Requisitos do Projeto (PRD) — TaskVibe
        </h1>
        <p className="mt-2 text-sm md:text-base max-w-4xl text-[#141414]/80 leading-relaxed">
          Especificação formal para a aplicação web de gerenciamento inteligente de tarefas com extração automática em linguagem natural via Gemini 3.6 Flash, incluindo limites operacionais, salvaguardas de IA e arquitetura sem fricção.
        </p>
      </div>

      {/* Constraints Matrix (NOT TO DO) */}
      <section className="bg-white/60 border-2 border-[#141414] p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[#141414] pb-3 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-600" />
            <h2 className="text-base font-mono uppercase tracking-[0.15em] font-black border-l-4 border-[#141414] pl-2">
              Matriz de Restrições (NOT TO DO) — Limites Invioláveis
            </h2>
          </div>
          <span className="text-xs font-mono bg-red-100 text-red-800 border border-red-800/30 px-2 py-0.5 font-bold">
            3 REGRAS DE BLOQUEIO ATIVAS
          </span>
        </div>

        <p className="text-xs font-mono text-[#141414]/70">
          Estes 3 pontos formam o perímetro de segurança da aplicação. Qualquer desvio destas regras invalida o comportamento do modelo.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {NOT_TO_DO_CONSTRAINTS.map((item) => (
            <div
              key={item.id}
              className="p-4 border-2 border-[#141414] bg-[#141414]/5 flex flex-col justify-between space-y-3 relative overflow-hidden"
            >
              <div className="flex justify-between items-start">
                <span className="text-[11px] font-mono font-bold bg-[#141414] text-white px-2 py-0.5 tracking-wider">
                  {item.code}
                </span>
                <span className="text-[10px] font-mono font-bold text-red-700 bg-red-100 px-1.5 py-0.5 border border-red-300">
                  {item.severity}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-tight text-[#141414] mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[#141414]/80 leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>

              <div className="pt-2 border-t border-[#141414]/20 flex items-center justify-between text-[10px] font-mono">
                <span className="text-emerald-700 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> {item.status}
                </span>
                <span className="opacity-50">ISOLAMENTO GARANTIDO</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main PRD Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Functional Requirements */}
        <section className="bg-white p-6 border-2 border-[#141414] space-y-4">
          <h2 className="text-sm font-mono uppercase tracking-[0.15em] font-bold border-l-4 border-[#141414] pl-2 text-[#141414]">
            Requisitos Funcionais (RF) & Casos de Uso
          </h2>
          <div className="space-y-3">
            {PRD_SECTIONS[2].items?.map((rf, idx) => (
              <div key={idx} className="p-3 border border-[#141414]/30 bg-[#E4E3E0]/30 flex items-start gap-3">
                <span className="font-mono text-xs font-bold bg-[#141414] text-white px-1.5 py-0.5 shrink-0">
                  RF0{idx + 1}
                </span>
                <p className="text-xs leading-relaxed text-[#141414]">
                  {rf.substring(rf.indexOf('-') + 2)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Non-Functional Requirements & Architecture */}
        <section className="bg-white p-6 border-2 border-[#141414] space-y-4 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-mono uppercase tracking-[0.15em] font-bold border-l-4 border-[#141414] pl-2 text-[#141414] mb-4">
              Requisitos Não Funcionais (RNF) & Tolerância a Falhas
            </h2>
            <div className="space-y-3">
              {PRD_SECTIONS[3].items?.map((rnf, idx) => (
                <div key={idx} className="p-3 border border-[#141414]/30 bg-[#141414]/5 flex items-start gap-3">
                  <Zap className="w-4 h-4 text-[#141414] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono text-xs font-bold text-[#141414]">
                      RNF0{idx + 1}:
                    </span>
                    <p className="text-xs leading-relaxed text-[#141414]/80 mt-0.5">
                      {rnf.substring(rnf.indexOf(':') + 2 || rnf.indexOf('-') + 2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t-2 border-[#141414] bg-[#141414] text-[#E4E3E0] p-4 text-xs font-mono space-y-2">
            <div className="flex items-center justify-between text-amber-400 font-bold">
              <span className="flex items-center gap-1.5">
                <Server className="w-4 h-4" /> FLUXO DE EXECUÇÃO SERVIDOR (FULL-STACK PROXY)
              </span>
              <span>PORTA 3000</span>
            </div>
            <p className="text-[11px] opacity-80 leading-relaxed">
              O cliente envia o texto bruto para a rota segura <code className="bg-white/20 px-1 font-bold">/api/extract-tasks</code>. O servidor Express valida o payload, injeta a System Instruction com restrições e invoca o Gemini 3.6 Flash via SDK oficial <code className="bg-white/20 px-1 font-bold">@google/genai</code>.
            </p>
          </div>
        </section>
      </div>

      {/* Structured JSON Schema Definition */}
      <section className="bg-[#141414] text-[#E4E3E0] p-6 rounded-none border-2 border-[#141414] space-y-3">
        <div className="flex items-center justify-between border-b border-[#E4E3E0]/20 pb-3">
          <div className="flex items-center gap-2 font-mono text-xs font-bold">
            <FileCode className="w-4 h-4 text-[#7DBEFA]" />
            <span>SCHEMA JSON EXIGIDO NA RESPOSTA DA IA</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 border border-emerald-500/30 px-2 py-0.5">
            TYPE-SAFE & VALIDATED
          </span>
        </div>

        <pre className="text-xs font-mono bg-black/50 p-4 border border-[#E4E3E0]/20 overflow-x-auto text-[#7DBEFA] leading-relaxed">
{`{
  "tasks": [
    {
      "title": "string (ex: Comprar leite)",
      "description": "string | null",
      "priority": "Alta | Média | Baixa",
      "category": "Trabalho | Pessoal | DevOps/Infra | Casa | Saúde | Geral",
      "deadlineText": "string (ex: 'Amanhã', 'Hoje à noite', ou estrictamente 'Sem prazo')",
      "deadlineISO": "string (YYYY-MM-DD) | null",
      "hasExternalIntent": "boolean (true se envolver e-mail, deletar logs ou APIs)",
      "externalIntentDescription": "string (descrição da ação para o escudo de permissão)",
      "tags": ["array de strings"]
    }
  ],
  "rawAnalysisSummary": "string (resumo do raciocínio)"
}`}
        </pre>
      </section>
    </div>
  );
};
