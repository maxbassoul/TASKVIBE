import React, { useState, useEffect } from 'react';
import { Task, ActiveTab, ExtractionMetrics } from './types';
import { Header } from './components/Header';
import { TaskBoard } from './components/TaskBoard';
import { PrdView } from './components/PrdView';
import { SystemInstructionView } from './components/SystemInstructionView';
import { LiveSandbox } from './components/LiveSandbox';
import { Footer } from './components/Footer';
import { ExternalIntentModal } from './components/ExternalIntentModal';

const INITIAL_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Comprar leite',
    description: 'Extraído automaticamente do texto de entrada',
    priority: 'Alta',
    category: 'Pessoal',
    deadlineText: 'Amanhã cedo',
    deadlineISO: null,
    hasExternalIntent: false,
    completed: false,
    createdAt: new Date().toISOString(),
    tags: ['Pessoal', 'Urgente'],
  },
  {
    id: 't2',
    title: 'Marcar reunião com o time de dev para falar do bug do header',
    description: 'Discutir regressão no componente de navegação em tela mobile',
    priority: 'Média',
    category: 'Trabalho',
    deadlineText: 'Sem prazo',
    deadlineISO: null,
    hasExternalIntent: false,
    completed: false,
    createdAt: new Date().toISOString(),
    tags: ['Trabalho', 'Dev'],
  },
  {
    id: 't3',
    title: 'Apagar os logs antigos do servidor',
    description: 'Ação destrutiva identificada no ambiente de produção',
    priority: 'Alta',
    category: 'DevOps/Infra',
    deadlineText: 'Hoje à noite',
    deadlineISO: null,
    hasExternalIntent: true,
    externalIntentDescription: 'Exclusão permanente de logs do servidor web em Cloud Run',
    externalActionConfirmed: false,
    completed: false,
    createdAt: new Date().toISOString(),
    tags: ['DevOps', 'Ação Externa'],
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('board');
  const [guestMode, setGuestMode] = useState<boolean>(true);
  const [isLoadingAI, setIsLoadingAI] = useState<boolean>(false);
  const [modalTask, setModalTask] = useState<Task | null>(null);

  // System Metrics
  const [lastMetrics, setLastMetrics] = useState<ExtractionMetrics>({
    latencyMs: 142,
    tokens: 2400,
    confidence: 0.98,
    isSimulated: false,
  });

  // LocalStorage state for Visitor Mode (Constraint NOT TO DO #01)
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem('taskvibe_tasks');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Erro ao ler tarefas salvas:', e);
    }
    return INITIAL_TASKS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('taskvibe_tasks', JSON.stringify(tasks));
    } catch (e) {
      console.error('Erro ao salvar tarefas:', e);
    }
  }, [tasks]);

  // AI Extraction API handler
  const handleAIExtract = async (text: string) => {
    setIsLoadingAI(true);
    try {
      const res = await fetch('/api/extract-tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();

      if (data.metrics) {
        setLastMetrics(data.metrics);
      }

      if (Array.isArray(data.tasks) && data.tasks.length > 0) {
        const newTasks: Task[] = data.tasks.map((rawTask: any, index: number) => ({
          id: 'task-' + Date.now() + '-' + index,
          title: rawTask.title || 'Nova tarefa sem título',
          description: rawTask.description || 'Extraído automaticamente via Gemini',
          priority: rawTask.priority || 'Média',
          category: rawTask.category || 'Geral',
          deadlineText: rawTask.deadlineText || 'Sem prazo',
          deadlineISO: rawTask.deadlineISO || null,
          estimatedMinutes: rawTask.estimatedMinutes || null,
          hasExternalIntent: Boolean(rawTask.hasExternalIntent),
          externalIntentDescription: rawTask.externalIntentDescription || undefined,
          externalActionConfirmed: false,
          completed: false,
          createdAt: new Date().toISOString(),
          tags: Array.isArray(rawTask.tags) ? rawTask.tags : [rawTask.category || 'Geral'],
        }));

        setTasks((prev) => [...newTasks, ...prev]);
      }
      return data;
    } catch (err) {
      console.error('Erro na extração de tarefas:', err);
      throw err;
    } finally {
      setIsLoadingAI(false);
    }
  };

  const handleManualAddTask = (newTaskData: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...newTaskData,
      id: 'task-manual-' + Date.now(),
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggleComplete = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleUpdateTask = (id: string, updates: Partial<Task>) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  };

  const handleConfirmExternalAction = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, externalActionConfirmed: true } : t))
    );
  };

  const pendingExternalCount = tasks.filter(
    (t) => t.hasExternalIntent && !t.externalActionConfirmed
  ).length;

  return (
    <div className="flex flex-col h-screen w-full bg-[#E4E3E0] text-[#141414] font-sans overflow-hidden border-[6px] sm:border-[10px] md:border-[12px] border-[#141414]">
      {/* High Density Frame Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        guestMode={guestMode}
        setGuestMode={setGuestMode}
        taskCount={tasks.length}
        pendingExternalCount={pendingExternalCount}
      />

      {/* Main View Area */}
      <main className="flex-1 flex flex-col overflow-hidden bg-white/30">
        {activeTab === 'board' && (
          <TaskBoard
            tasks={tasks}
            onAddTask={async (txt) => {
              await handleAIExtract(txt);
            }}
            onManualAddTask={handleManualAddTask}
            onToggleComplete={handleToggleComplete}
            onDeleteTask={handleDeleteTask}
            onUpdateTask={handleUpdateTask}
            onOpenExternalModal={(t) => setModalTask(t)}
            isLoadingAI={isLoadingAI}
          />
        )}

        {activeTab === 'sandbox' && (
          <LiveSandbox
            onProcessText={async (txt) => {
              return await handleAIExtract(txt);
            }}
          />
        )}

        {activeTab === 'prd' && <PrdView />}

        {activeTab === 'system-instruction' && <SystemInstructionView />}
      </main>

      {/* High Density Footer */}
      <Footer
        lastLatencyMs={lastMetrics.latencyMs}
        lastTokens={lastMetrics.tokens}
        lastConfidence={lastMetrics.confidence}
      />

      {/* External Intent Confirmation Shield Modal */}
      <ExternalIntentModal
        task={modalTask}
        onClose={() => setModalTask(null)}
        onConfirm={handleConfirmExternalAction}
      />
    </div>
  );
}
