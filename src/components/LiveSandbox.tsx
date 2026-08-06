import React, { useState } from 'react';
import { Task, ExtractionMetrics } from '../types';
import { Cpu, Play, Code, CheckCircle, RefreshCw, Terminal, Clock, ShieldCheck } from 'lucide-react';

interface LiveSandboxProps {
  onProcessText: (text: string) => Promise<{ tasks: any[]; rawAnalysisSummary: string; metrics: ExtractionMetrics }>;
}

export const LiveSandbox: React.FC<LiveSandboxProps> = ({ onProcessText }) => {
  const [sandboxText, setSandboxText] = useState(
    'Preciso comprar leite amanhã cedo, marcar reunião com o time de dev em algum momento da semana que vem pra falar do bug do header e não esquecer de apagar os logs antigos do servidor hoje à noite.'
  );
  const [isLoading, setIsLoading] = useState(false);
  const [resultTasks, setResultTasks] = useState<any[] | null>(null);
  const [analysisSummary, setAnalysisSummary] = useState<string>('');
  const [metrics, setMetrics] = useState<ExtractionMetrics | null>(null);
  const [activeView, setActiveView] = useState<'cards' | 'json'>('cards');

  const handleRun = async () => {
    if (!sandboxText.trim() || isLoading) return;
    setIsLoading(true);
    try {
      const result = await onProcessText(sandboxText);
      setResultTasks(result.tasks);
      setAnalysisSummary(result.rawAnalysisSummary);
      setMetrics(result.metrics);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-[#E4E3E0] text-[#141414] space-y-6">
      {/* Header */}
      <div className="border-b-2 border-[#141414] pb-4 flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-[#141414] text-white font-mono text-xs px-2 py-0.5 font-bold uppercase">
              SANDBOX DE PROCESSAMENTO AO VIVO
            </span>
            <span className="text-xs font-mono opacity-60">LLM PIPELINE DEBUGGER</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black italic font-serif uppercase tracking-tight">
            Live AI Processing Sandbox & Pipeline Viewer
          </h1>
          <p className="text-xs text-[#141414]/80 mt-1">
            Insira qualquer texto bagunçado e execute a extração em tempo real com auditoria de métricas e inspeção do JSON gerado.
          </p>
        </div>

        <button
          onClick={handleRun}
          disabled={isLoading || !sandboxText.trim()}
          className="flex items-center gap-2 px-6 py-2.5 bg-[#141414] text-white font-mono text-xs uppercase font-bold hover:bg-black transition-all border-2 border-[#141414] shrink-0 cursor-pointer disabled:opacity-50 shadow-md"
        >
          {isLoading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
              <span>Processando...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 text-emerald-400 fill-emerald-400" />
              <span>Executar Sandbox IA</span>
            </>
          )}
        </button>
      </div>

      {/* Main Grid: Input (Messy Text) vs Output (Extracted Tasks) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Input Box */}
        <div className="flex flex-col border-2 border-[#141414] bg-white p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-[#141414] pb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#141414]/70">
              Input (Messy Natural Text)
            </span>
            <span className="text-[10px] font-mono bg-[#141414]/10 px-2 py-0.5">
              {sandboxText.length} Caracteres
            </span>
          </div>

          <textarea
            value={sandboxText}
            onChange={(e) => setSandboxText(e.target.value)}
            rows={10}
            className="flex-1 w-full border-2 border-[#141414] p-3 text-sm font-sans font-medium bg-[#f9f9f9] focus:bg-white focus:outline-none resize-none"
            placeholder="Digite aqui um parágrafo bagunçado com tarefas misturadas..."
          />

          <div className="text-[11px] font-mono text-[#141414]/70 bg-[#141414]/5 p-2 border border-[#141414]/20">
            <strong>Dica de Teste:</strong> Tente misturar prazos explícitos ("amanhã", "hoje à noite") com frases sem prazos ("em algum momento"). O Gemini deve atribuir "Sem prazo" rigorosamente para os itens sem data.
          </div>
        </div>

        {/* Right: Output Inspection */}
        <div className="flex flex-col border-2 border-[#141414] bg-white p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-[#141414] pb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#141414]/70">
              Output (Extracted Tasks)
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveView('cards')}
                className={`px-2 py-0.5 text-[10px] font-mono uppercase font-bold border ${
                  activeView === 'cards'
                    ? 'bg-[#141414] text-white border-[#141414]'
                    : 'bg-white text-[#141414] border-[#141414]/30'
                }`}
              >
                Cartões
              </button>
              <button
                onClick={() => setActiveView('json')}
                className={`px-2 py-0.5 text-[10px] font-mono uppercase font-bold border ${
                  activeView === 'json'
                    ? 'bg-[#141414] text-white border-[#141414]'
                    : 'bg-white text-[#141414] border-[#141414]/30'
                }`}
              >
                JSON Bruto
              </button>
            </div>
          </div>

          {resultTasks === null ? (
            <div className="flex-1 border-2 border-dashed border-[#141414]/30 p-8 flex flex-col items-center justify-center text-center space-y-2 bg-[#f9f9f9]">
              <Cpu className="w-8 h-8 opacity-40 text-[#141414]" />
              <p className="font-mono text-xs font-bold uppercase">Aguardando Execução</p>
              <p className="text-xs text-[#141414]/60 max-w-xs">
                Clique no botão "Executar Sandbox IA" acima para ver os resultados estruturados.
              </p>
            </div>
          ) : activeView === 'cards' ? (
            <div className="flex-1 space-y-2 overflow-y-auto max-h-[380px] pr-1">
              {resultTasks.map((task, idx) => (
                <div
                  key={idx}
                  className="bg-white p-3 border-2 border-[#141414] flex flex-col space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold italic font-serif">{task.title}</span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 ${
                        task.deadlineText.toLowerCase() === 'sem prazo'
                          ? 'bg-[#141414]/20 text-[#141414]'
                          : 'bg-[#141414] text-white'
                      }`}
                    >
                      {task.deadlineText.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[10px] font-mono">
                    <span className="bg-[#141414]/10 border border-[#141414]/30 px-1.5 py-0.2 font-bold">
                      {task.category}
                    </span>
                    <span className="bg-amber-100 text-amber-900 border border-amber-300 px-1.5 py-0.2 font-bold">
                      PRIORIDADE: {task.priority}
                    </span>
                    {task.hasExternalIntent && (
                      <span className="bg-red-100 text-red-900 border border-red-300 px-1.5 py-0.2 font-bold">
                        AÇÃO EXTERNA
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <pre className="flex-1 bg-[#141414] text-[#7DBEFA] p-3 text-[11px] font-mono overflow-auto max-h-[380px] leading-relaxed">
              {JSON.stringify({ tasks: resultTasks, rawAnalysisSummary: analysisSummary }, null, 2)}
            </pre>
          )}

          {analysisSummary && (
            <div className="p-2.5 bg-[#141414]/5 border border-[#141414]/20 text-xs font-mono space-y-1">
              <span className="font-bold text-[10px] uppercase opacity-60">Resumo da Análise pela IA:</span>
              <p className="text-[11px] text-[#141414]/90">{analysisSummary}</p>
            </div>
          )}
        </div>
      </div>

      {/* System Metrics Footer Box */}
      {metrics && (
        <section className="bg-[#141414] text-[#E4E3E0] p-4 border-2 border-[#141414] font-mono text-xs flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>Latência: <strong className="text-white">{metrics.latencyMs}ms</strong></span>
            </div>

            <div className="flex items-center gap-2">
              <Code className="w-4 h-4 text-[#7DBEFA]" />
              <span>Tokens Processados: <strong className="text-white">{metrics.tokens}</strong></span>
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Nível de Confiança: <strong className="text-white">{(metrics.confidence * 100).toFixed(0)}%</strong></span>
            </div>
          </div>

          <div className="text-[10px] bg-white/10 px-2.5 py-1 text-emerald-300 font-bold border border-white/20">
            {metrics.isSimulated ? 'PARSER DE CONTINGÊNCIA (OFFLINE)' : 'GEMINI 3.6 FLASH (LIVE API)'}
          </div>
        </section>
      )}
    </div>
  );
};
