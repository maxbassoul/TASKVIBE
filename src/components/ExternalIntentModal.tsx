import React from 'react';
import { Task } from '../types';
import { AlertTriangle, ShieldCheck, CheckCircle, XCircle, Lock } from 'lucide-react';

interface ExternalIntentModalProps {
  task: Task | null;
  onClose: () => void;
  onConfirm: (taskId: string) => void;
}

export const ExternalIntentModal: React.FC<ExternalIntentModalProps> = ({
  task,
  onClose,
  onConfirm,
}) => {
  if (!task) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50 backdrop-blur-xs font-sans">
      <div className="bg-[#E4E3E0] border-4 border-[#141414] max-w-lg w-full p-6 shadow-2xl space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between border-b-2 border-[#141414] pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500 text-black border border-[#141414]">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono bg-[#141414] text-white px-2 py-0.5 font-bold uppercase tracking-widest">
                ESCUDO DE PRIVILÉGIO EXPLICITO (NOT TO DO #03)
              </span>
              <h3 className="text-lg font-black uppercase italic font-serif text-[#141414] mt-0.5">
                Solicitação de Autorização de Ação Externa
              </h3>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <p className="text-xs text-[#141414]/90 font-mono leading-relaxed">
            A inteligência artificial identificou que esta tarefa envolve uma intenção de ação no mundo real ou operação de risco. De acordo com as diretrizes de segurança do TaskVibe, <strong>nenhuma ação externa é executada sem a sua autorização explícita</strong>.
          </p>

          <div className="bg-white p-4 border-2 border-[#141414] space-y-2">
            <span className="text-[10px] font-mono text-[#141414]/60 uppercase font-bold">Tarefa Detectada:</span>
            <div className="font-bold text-sm text-[#141414]">{task.title}</div>

            <div className="pt-2 border-t border-[#141414]/20 flex items-start gap-2 text-xs font-mono text-amber-900 bg-amber-50 p-2.5 border border-amber-200">
              <Lock className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
              <div>
                <strong>Ação Externa / Intenção Identificada:</strong>
                <p className="mt-0.5">{task.externalIntentDescription || 'Tentativa de interação com sistema externo ou modificação de dados.'}</p>
              </div>
            </div>
          </div>

          <div className="p-3 bg-[#141414] text-[#E4E3E0] text-xs font-mono space-y-1">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>GARANTIA DE SEGURANÇA</span>
            </div>
            <p className="text-[11px] opacity-80">
              Ao autorizar, você permite que a aplicação simule a execução e marque a instrução como autorizada pelo usuário humano.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t-2 border-[#141414]">
          <button
            onClick={onClose}
            className="flex items-center gap-2 px-4 py-2 border-2 border-[#141414] bg-white text-xs font-mono uppercase font-bold hover:bg-[#141414]/10 cursor-pointer"
          >
            <XCircle className="w-4 h-4 text-red-600" />
            <span>Manter Apenas Lembrete (Bloquear Ação)</span>
          </button>

          <button
            onClick={() => {
              onConfirm(task.id);
              onClose();
            }}
            className="flex items-center gap-2 px-5 py-2 border-2 border-[#141414] bg-[#141414] text-white text-xs font-mono uppercase font-bold hover:bg-black transition-all cursor-pointer shadow-md"
          >
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>Autorizar Execução Explicita</span>
          </button>
        </div>
      </div>
    </div>
  );
};
