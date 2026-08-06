import React, { useState } from 'react';
import { SYSTEM_INSTRUCTION_TEXT } from '../data/prdData';
import { Terminal, Copy, Check, ShieldCheck, AlertTriangle } from 'lucide-react';

export const SystemInstructionView: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(SYSTEM_INSTRUCTION_TEXT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#E4E3E0] text-[#141414] space-y-6">
      {/* Header */}
      <div className="border-b-2 border-[#141414] pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-[#141414] text-white font-mono text-xs px-2 py-0.5 font-bold uppercase">
              MODEL PROMPT SPECIFICATION
            </span>
            <span className="text-xs font-mono opacity-60">TARGET: GEMINI 3.6 FLASH</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black italic font-serif uppercase tracking-tight">
            System Instruction Exata (Instrução do Sistema)
          </h1>
          <p className="text-xs text-[#141414]/80 mt-1 max-w-3xl">
            Prompt do sistema configurado no SDK do Gemini para garantir estrita fidelidade à extração de dados, proibição de alucinação de datas e escudo de permissão explícita para ações externas.
          </p>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-2 bg-[#141414] text-[#E4E3E0] px-4 py-2 text-xs font-mono uppercase font-bold hover:bg-[#141414]/90 transition-all border border-[#141414] shrink-0 cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copiado para o Transferidor!' : 'Copiar Prompt do Sistema'}</span>
        </button>
      </div>

      {/* Highlights Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white border-2 border-[#141414] space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-800">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>01. DATAS & PRAZOS</span>
          </div>
          <p className="text-xs text-[#141414]/80 font-sans">
            Instrução explícita: <strong className="font-mono bg-[#141414]/10 px-1">"deadlineText": "Sem prazo"</strong> se o usuário não indicar data.
          </p>
        </div>

        <div className="p-4 bg-white border-2 border-[#141414] space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-800">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <span>02. INTENÇÕES EXTERNAS</span>
          </div>
          <p className="text-xs text-[#141414]/80 font-sans">
            Flag de alerta <strong className="font-mono bg-[#141414]/10 px-1">"hasExternalIntent": true</strong> aciona escudo de confirmação em tela.
          </p>
        </div>

        <div className="p-4 bg-white border-2 border-[#141414] space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-blue-800">
            <Terminal className="w-4 h-4 text-blue-600" />
            <span>03. FORMATO ESTRUTURADO</span>
          </div>
          <p className="text-xs text-[#141414]/80 font-sans">
            Garantia de saída JSON type-safe via <strong className="font-mono bg-[#141414]/10 px-1">responseSchema</strong> do Gemini SDK.
          </p>
        </div>
      </div>

      {/* Terminal Display */}
      <div className="bg-[#141414] text-[#E4E3E0] p-6 rounded-none border-4 border-[#141414] shadow-2xl font-mono text-xs leading-relaxed overflow-x-auto space-y-4">
        <div className="flex items-center justify-between border-b border-[#E4E3E0]/20 pb-3 text-[11px] font-bold">
          <div className="flex items-center gap-2 text-[#7DBEFA]">
            <Terminal className="w-4 h-4" />
            <span>SYSTEM_PROMPT_VERSION_1.0 — TASKVIBE ARCHITECT ENGINE</span>
          </div>
          <span className="text-[#00FF00]">STATUS: ACTIVE & ENFORCED</span>
        </div>

        <div className="space-y-4 pt-2">
          <div>
            <span className="text-[#7DBEFA] font-bold"># SYSTEM_INSTRUCTION_DECLARATION</span>
            <p className="mt-1 text-[#E4E3E0]/90">
              Você é o motor de inteligência artificial do TaskVibe, especializado em extração e estruturação de tarefas a partir de textos informais e bagunçados em linguagem natural.
            </p>
          </div>

          <div>
            <span className="text-[#F27D26] font-bold">SUA MISSÃO:</span>
            <p className="mt-1 text-[#E4E3E0]/90">
              Analisar a mensagem do usuário (que pode conter múltiplas tarefas misturadas, detalhes confusos ou prazos informais) e extrair cada tarefa individual em uma estrutura JSON válida.
            </p>
          </div>

          <div className="border border-[#F27D26]/40 p-4 bg-[#F27D26]/10 space-y-3">
            <span className="text-[#F27D26] font-bold block uppercase tracking-wider">
              REGRAS CRÍTICAS DE NEGÓCIO E RESTRIÇÕES (NOT TO DO):
            </span>

            <div className="space-y-2">
              <p className="text-white">
                <span className="text-[#00FF00] font-bold">1. EXTRAÇÃO RIGOROSA DE DATAS E PRAZOS (SEM ALUCINAÇÕES):</span>
                <br />
                - Extraia prazos APENAS se houver menção explícita ou temporal no texto (ex: "amanhã", "hoje à noite", "próxima segunda", "dia 15", "às 14h").
                <br />
                - <span className="text-[#F27D26] font-bold uppercase underline">NUNCA deduza, alucine ou invente datas futuras fictícias</span> se o usuário NÃO der indícios no texto.
                <br />
                - Se o usuário não disser quando fazer, defina <span className="text-[#00FF00] font-bold">"deadlineText": "Sem prazo"</span> e <span className="text-[#00FF00] font-bold">"deadlineISO": null</span>.
              </p>

              <p className="text-white pt-2 border-t border-[#E4E3E0]/10">
                <span className="text-[#00FF00] font-bold">2. AÇÕES EXTERNAS E PRIVILÉGIOS (NOT TO DO - PERMISSÃO EXPLÍCITA):</span>
                <br />
                - A IA NÃO deve executar ações externas diretamente (como enviar e-mails, deletar arquivos ou modificar bancos de dados).
                <br />
                - Se o texto da tarefa mencionar uma intenção de ação externa relevante (ex: "enviar e-mail para João", "apagar os logs do servidor", "notificar a equipe"), marque <span className="text-[#00FF00] font-bold">"hasExternalIntent": true</span>, defina <span className="text-[#00FF00] font-bold">"externalIntentDescription"</span> detalhando a ação e ative <span className="text-[#00FF00] font-bold">"requiresConfirmation": true</span>.
              </p>

              <p className="text-white pt-2 border-t border-[#E4E3E0]/10">
                <span className="text-[#00FF00] font-bold">3. PRIORIZAÇÃO CONTEXTUAL:</span>
                <br />
                - Atribua a prioridade como "Alta", "Média" ou "Baixa" de acordo com palavras de urgência (ex: "urgente", "hoje à noite", "crítico" &rarr; Alta; "quando der", "eventualmente" &rarr; Baixa; padrão &rarr; Média).
              </p>

              <p className="text-white pt-2 border-t border-[#E4E3E0]/10">
                <span className="text-[#00FF00] font-bold">4. CATEGORIZAÇÃO AUTOMÁTICA:</span>
                <br />
                - Classifique cada tarefa em categorias lógicas: "Trabalho", "Pessoal", "Estudos", "Saúde", "Casa", "Financeiro", "DevOps/Infra" ou "Geral".
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
