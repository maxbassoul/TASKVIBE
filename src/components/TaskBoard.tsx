import React, { useState } from 'react';
import { Task, PriorityLevel } from '../types';
import {
  Sparkles,
  Plus,
  Trash2,
  CheckSquare,
  Square,
  AlertTriangle,
  Clock,
  Filter,
  Search,
  Lock,
  Tag,
  Calendar,
  Layers,
  ArrowRight,
  ShieldCheck,
  Edit2,
  X,
  Check,
} from 'lucide-react';

interface TaskBoardProps {
  tasks: Task[];
  onAddTask: (text: string) => Promise<void>;
  onManualAddTask: (newTask: Omit<Task, 'id' | 'createdAt'>) => void;
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
  onOpenExternalModal: (task: Task) => void;
  isLoadingAI: boolean;
}

const PRESET_MESSY_TEXTS = [
  {
    label: 'Exemplo do PRD (Três Tarefas + Data + Sem Prazo + Ação Externa)',
    text: 'Preciso comprar leite amanhã cedo, marcar reunião com o time de dev em algum momento da semana que vem pra falar do bug do header e não esquecer de apagar os logs antigos do servidor hoje à noite.',
  },
  {
    label: 'Exemplo Sem Prazos (Testando Constraint #02 Sem Alucinação)',
    text: 'Revisar relatório de faturamento do mês, mandar sugestões de melhoria no layout e organizar os arquivos da pasta de documentos.',
  },
  {
    label: 'Exemplo com E-mail Externo (Testando Escudo #03)',
    text: 'Enviar e-mail urgente para a equipe financeira solicitando comprovante Pix e agendar consulta no dentista para quinta-feira que vem.',
  },
];

export const TaskBoard: React.FC<TaskBoardProps> = ({
  tasks,
  onAddTask,
  onManualAddTask,
  onToggleComplete,
  onDeleteTask,
  onUpdateTask,
  onOpenExternalModal,
  isLoadingAI,
}) => {
  const [inputText, setInputText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('TODAS');
  const [selectedPriority, setSelectedPriority] = useState<string>('TODAS');
  const [selectedStatus, setSelectedStatus] = useState<string>('TODAS');
  const [showManualForm, setShowManualForm] = useState(false);

  // Manual Form State
  const [manualTitle, setManualTitle] = useState('');
  const [manualCategory, setManualCategory] = useState('Trabalho');
  const [manualPriority, setManualPriority] = useState<PriorityLevel>('Média');
  const [manualDeadlineText, setManualDeadlineText] = useState('Sem prazo');
  const [manualHasExternal, setManualHasExternal] = useState(false);
  const [manualExternalDesc, setManualExternalDesc] = useState('');

  // Editing State
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const handleAISubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoadingAI) return;
    await onAddTask(inputText);
    setInputText('');
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualTitle.trim()) return;

    onManualAddTask({
      title: manualTitle.trim(),
      description: 'Criado manualmente pelo usuário',
      category: manualCategory,
      priority: manualPriority,
      deadlineText: manualDeadlineText.trim() || 'Sem prazo',
      deadlineISO: null,
      hasExternalIntent: manualHasExternal,
      externalIntentDescription: manualHasExternal ? manualExternalDesc : undefined,
      externalActionConfirmed: false,
      completed: false,
      tags: [manualCategory, manualPriority],
    });

    setManualTitle('');
    setManualExternalDesc('');
    setManualHasExternal(false);
    setShowManualForm(false);
  };

  const startEditing = (task: Task) => {
    setEditingTaskId(task.id);
    setEditTitle(task.title);
  };

  const saveEditing = (id: string) => {
    if (editTitle.trim()) {
      onUpdateTask(id, { title: editTitle.trim() });
    }
    setEditingTaskId(null);
  };

  // Filter Logic
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (task.externalIntentDescription || '').toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'TODAS' || task.category.toUpperCase() === selectedCategory.toUpperCase();

    const matchesPriority =
      selectedPriority === 'TODAS' || task.priority.toUpperCase() === selectedPriority.toUpperCase();

    const matchesStatus =
      selectedStatus === 'TODAS'
        ? true
        : selectedStatus === 'PENDENTES'
        ? !task.completed
        : selectedStatus === 'CONCLUÍDAS'
        ? task.completed
        : selectedStatus === 'REQUER_AUTORIZAÇÃO'
        ? task.hasExternalIntent && !task.externalActionConfirmed
        : true;

    return matchesSearch && matchesCategory && matchesPriority && matchesStatus;
  });

  const categories = Array.from(new Set(['TODAS', ...tasks.map((t) => t.category.toUpperCase())]));

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-[#E4E3E0] text-[#141414] space-y-6">
      {/* Top AI Messy Text Box */}
      <section className="bg-white border-4 border-[#141414] p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between border-b-2 border-[#141414] pb-3 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-[#141414] text-white">
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h2 className="text-base font-black italic font-serif uppercase text-[#141414] leading-tight">
                Entrada em Linguagem Natural (Dump Mental Bagunçado)
              </h2>
              <p className="text-[11px] font-mono opacity-75">
                Digite frases soltas ou cole anotações. A IA (Gemini 3.6 Flash) extrai, categoriza e detecta intenções.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowManualForm(!showManualForm)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#141414]/10 hover:bg-[#141414]/20 text-[#141414] border border-[#141414] font-mono text-xs uppercase font-bold transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{showManualForm ? 'Fechar Form Manual' : 'Adicionar Manualmente'}</span>
            </button>
          </div>
        </div>

        {/* AI Input Form */}
        <form onSubmit={handleAISubmit} className="space-y-3">
          <div className="relative">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ex: Preciso comprar leite amanhã cedo, marcar reunião com dev na semana que vem e apagar os logs do servidor hoje à noite..."
              rows={3}
              className="w-full border-2 border-[#141414] p-3 text-sm font-sans font-medium bg-[#f9f9f9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#141414] resize-y"
            />

            {isLoadingAI && (
              <div className="absolute inset-0 bg-white/80 border-2 border-[#141414] flex items-center justify-center gap-3 font-mono text-xs font-bold text-[#141414] backdrop-blur-xs">
                <div className="w-5 h-5 border-2 border-[#141414] border-t-amber-500 rounded-full animate-spin" />
                <span>GEMINI 3.6 FLASH ANALISANDO E EXTRAINDO TAREFAS...</span>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
              <span className="text-[10px] font-mono uppercase font-bold opacity-60 shrink-0">Exemplos Rápidos:</span>
              {PRESET_MESSY_TEXTS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setInputText(preset.text)}
                  className="px-2 py-1 bg-[#141414]/5 hover:bg-[#141414]/15 border border-[#141414]/30 text-[10px] font-mono uppercase whitespace-nowrap transition-all cursor-pointer shrink-0"
                  title={preset.text}
                >
                  Exemplo #{idx + 1}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={!inputText.trim() || isLoadingAI}
              className="px-6 py-2.5 bg-[#141414] hover:bg-black text-[#E4E3E0] disabled:opacity-50 font-mono text-xs font-black uppercase tracking-wider border-2 border-[#141414] transition-all cursor-pointer flex items-center justify-center gap-2 shrink-0 shadow-md"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Processar com IA</span>
            </button>
          </div>
        </form>

        {/* Manual Form Collapsible */}
        {showManualForm && (
          <form onSubmit={handleManualSubmit} className="mt-4 p-4 border-2 border-[#141414] bg-[#E4E3E0]/40 space-y-4">
            <h3 className="text-xs font-mono uppercase font-black border-l-4 border-[#141414] pl-2">
              Adicionar Tarefa Manualmente (Modo Visitante Sem Fricção)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="md:col-span-2 space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase">Título da Tarefa</label>
                <input
                  type="text"
                  value={manualTitle}
                  onChange={(e) => setManualTitle(e.target.value)}
                  placeholder="Ex: Fazer backup das configurações"
                  className="w-full border border-[#141414] p-2 text-xs bg-white focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase">Categoria</label>
                <select
                  value={manualCategory}
                  onChange={(e) => setManualCategory(e.target.value)}
                  className="w-full border border-[#141414] p-2 text-xs bg-white focus:outline-none"
                >
                  <option value="Trabalho">Trabalho</option>
                  <option value="Pessoal">Pessoal</option>
                  <option value="Estudos">Estudos</option>
                  <option value="DevOps/Infra">DevOps/Infra</option>
                  <option value="Casa">Casa</option>
                  <option value="Geral">Geral</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase">Prioridade</label>
                <select
                  value={manualPriority}
                  onChange={(e) => setManualPriority(e.target.value as PriorityLevel)}
                  className="w-full border border-[#141414] p-2 text-xs bg-white focus:outline-none"
                >
                  <option value="Alta">Alta</option>
                  <option value="Média">Média</option>
                  <option value="Baixa">Baixa</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase">Prazo / Texto de Data</label>
                <input
                  type="text"
                  value={manualDeadlineText}
                  onChange={(e) => setManualDeadlineText(e.target.value)}
                  placeholder="Sem prazo, Amanhã, 15/10..."
                  className="w-full border border-[#141414] p-2 text-xs bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1 flex flex-col justify-end">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-mono font-bold">
                  <input
                    type="checkbox"
                    checked={manualHasExternal}
                    onChange={(e) => setManualHasExternal(e.target.checked)}
                    className="accent-[#141414]"
                  />
                  <span>Ação Externa / Deletar / E-mail</span>
                </label>
              </div>
            </div>

            {manualHasExternal && (
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase text-amber-900">
                  Descrição da Ação Externa para Confirmação
                </label>
                <input
                  type="text"
                  value={manualExternalDesc}
                  onChange={(e) => setManualExternalDesc(e.target.value)}
                  placeholder="Ex: Exclusão permanente de dados no banco"
                  className="w-full border border-[#141414] p-2 text-xs bg-white focus:outline-none"
                />
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowManualForm(false)}
                className="px-3 py-1.5 border border-[#141414] bg-white text-xs font-mono uppercase font-bold"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 border border-[#141414] bg-[#141414] text-white text-xs font-mono uppercase font-bold"
              >
                Salvar Tarefa
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Filter and Search Bar */}
      <section className="bg-white border-2 border-[#141414] p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#141414]/50" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar tarefas por título, categoria ou ação..."
            className="w-full pl-9 pr-3 py-1.5 border border-[#141414] text-xs font-sans bg-[#f9f9f9] focus:bg-white focus:outline-none"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs font-mono">
            <Filter className="w-3.5 h-3.5 text-[#141414]" />
            <span className="font-bold uppercase text-[10px]">Status:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="border border-[#141414] px-2 py-1 text-xs font-mono bg-white focus:outline-none"
            >
              <option value="TODAS">TODAS ({tasks.length})</option>
              <option value="PENDENTES">PENDENTES ({tasks.filter((t) => !t.completed).length})</option>
              <option value="CONCLUÍDAS">CONCLUÍDAS ({tasks.filter((t) => t.completed).length})</option>
              <option value="REQUER_AUTORIZAÇÃO">
                REQUER AUTORIZAÇÃO ({tasks.filter((t) => t.hasExternalIntent && !t.externalActionConfirmed).length})
              </option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-mono">
            <span className="font-bold uppercase text-[10px]">Prioridade:</span>
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="border border-[#141414] px-2 py-1 text-xs font-mono bg-white focus:outline-none"
            >
              <option value="TODAS">TODAS</option>
              <option value="ALTA">ALTA</option>
              <option value="MÉDIA">MÉDIA</option>
              <option value="BAIXA">BAIXA</option>
            </select>
          </div>
        </div>
      </section>

      {/* Task List / Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono font-bold uppercase tracking-wider text-[#141414]">
          <span>Lista de Tarefas Estruturadas ({filteredTasks.length})</span>
          <span className="opacity-60">High Density Display Mode</span>
        </div>

        {filteredTasks.length === 0 ? (
          <div className="bg-white/60 border-2 border-dashed border-[#141414]/40 p-8 text-center space-y-2">
            <Layers className="w-8 h-8 mx-auto opacity-40 text-[#141414]" />
            <p className="font-mono text-xs font-bold uppercase">Nenhuma tarefa encontrada no momento</p>
            <p className="text-xs text-[#141414]/70 max-w-md mx-auto">
              Use a caixa de entrada acima com o Gemini 3.6 Flash para extrair tarefas de qualquer texto bagunçado ou clique em um exemplo rápido.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`border-2 border-[#141414] p-4 flex flex-col justify-between space-y-3 transition-all relative ${
                  task.completed
                    ? 'bg-[#141414]/5 opacity-70 border-gray-400'
                    : task.hasExternalIntent && !task.externalActionConfirmed
                    ? 'bg-amber-50 border-amber-800'
                    : 'bg-white'
                }`}
              >
                {/* Header info */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {/* Category Tag */}
                    <span className="text-[10px] font-mono font-bold bg-[#141414] text-white px-2 py-0.5 uppercase tracking-wider">
                      {task.category}
                    </span>

                    {/* Priority Badge */}
                    <span
                      className={`text-[10px] font-mono font-bold px-1.5 py-0.5 border ${
                        task.priority === 'Alta'
                          ? 'bg-red-100 text-red-800 border-red-300'
                          : task.priority === 'Média'
                          ? 'bg-amber-100 text-amber-800 border-amber-300'
                          : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      }`}
                    >
                      {task.priority.toUpperCase()}
                    </span>
                  </div>

                  {/* Complete checkbox button */}
                  <button
                    onClick={() => onToggleComplete(task.id)}
                    className="text-[#141414] hover:opacity-75 transition-all cursor-pointer p-0.5 shrink-0"
                    title={task.completed ? 'Marcar como não concluída' : 'Marcar como concluída'}
                  >
                    {task.completed ? (
                      <CheckSquare className="w-5 h-5 text-emerald-700" />
                    ) : (
                      <Square className="w-5 h-5 opacity-40 hover:opacity-100" />
                    )}
                  </button>
                </div>

                {/* Task Title (or inline edit) */}
                <div>
                  {editingTaskId === task.id ? (
                    <div className="flex items-center gap-1">
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full border border-[#141414] p-1 text-xs font-bold bg-white"
                        autoFocus
                      />
                      <button
                        onClick={() => saveEditing(task.id)}
                        className="p-1 bg-[#141414] text-white cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="group flex items-start justify-between gap-2">
                      <h3
                        className={`text-sm font-bold leading-snug font-serif italic text-[#141414] ${
                          task.completed ? 'line-through opacity-60' : ''
                        }`}
                      >
                        {task.title}
                      </h3>
                      <button
                        onClick={() => startEditing(task)}
                        className="opacity-0 group-hover:opacity-100 text-[#141414]/60 hover:text-[#141414] p-0.5 cursor-pointer"
                        title="Editar título"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {task.description && (
                    <p className="text-xs text-[#141414]/70 mt-1 font-sans line-clamp-2">
                      {task.description}
                    </p>
                  )}
                </div>

                {/* Constraint NOT TO DO #02 Badge: Deadline Extraction */}
                <div className="flex items-center gap-1.5 text-xs font-mono pt-2 border-t border-[#141414]/20">
                  <Clock className="w-3.5 h-3.5 text-[#141414]/70" />
                  <span className="font-bold text-[11px] uppercase">
                    Prazo:{' '}
                    <span
                      className={`px-1.5 py-0.5 font-mono text-[10px] ${
                        task.deadlineText.toLowerCase() === 'sem prazo'
                          ? 'bg-[#141414]/10 text-[#141414]'
                          : 'bg-[#141414] text-white'
                      }`}
                    >
                      {task.deadlineText.toUpperCase()}
                    </span>
                  </span>
                </div>

                {/* Constraint NOT TO DO #03 Shield: External Intent */}
                {task.hasExternalIntent && (
                  <div
                    className={`p-2.5 border text-xs font-mono space-y-1 ${
                      task.externalActionConfirmed
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : 'bg-amber-100 border-amber-400 text-amber-950'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-[11px]">
                      <span className="flex items-center gap-1">
                        {task.externalActionConfirmed ? (
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                        ) : (
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-700 animate-pulse" />
                        )}
                        <span>
                          {task.externalActionConfirmed
                            ? 'AÇÃO EXTERNA AUTORIZADA'
                            : 'REQUER AUTORIZAÇÃO EXPLÍCITA'}
                        </span>
                      </span>
                    </div>

                    <p className="text-[10px] leading-tight opacity-90">
                      {task.externalIntentDescription || 'Intenção de ação externa identificada.'}
                    </p>

                    {!task.externalActionConfirmed && (
                      <button
                        onClick={() => onOpenExternalModal(task)}
                        className="w-full mt-1.5 py-1 bg-[#141414] hover:bg-black text-white text-[10px] font-mono uppercase font-bold transition-all cursor-pointer flex items-center justify-center gap-1"
                      >
                        <Lock className="w-3 h-3 text-amber-400" />
                        <span>Revisar & Autorizar</span>
                      </button>
                    )}
                  </div>
                )}

                {/* Footer Controls */}
                <div className="flex items-center justify-between text-[10px] font-mono text-[#141414]/60 pt-2 border-t border-[#141414]/10">
                  <span>Criado: {new Date(task.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>

                  <button
                    onClick={() => onDeleteTask(task.id)}
                    className="flex items-center gap-1 text-red-700 hover:text-red-900 font-bold hover:underline cursor-pointer"
                    title="Excluir tarefa"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Excluir</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
