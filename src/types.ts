export type PriorityLevel = 'Alta' | 'Média' | 'Baixa';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: PriorityLevel;
  category: string;
  deadlineText: string;
  deadlineISO?: string | null;
  estimatedMinutes?: number | null;
  hasExternalIntent: boolean;
  externalIntentDescription?: string;
  externalActionConfirmed?: boolean;
  completed: boolean;
  createdAt: string;
  tags: string[];
}

export interface ExtractionMetrics {
  latencyMs: number;
  tokens: number;
  confidence: number;
  isSimulated: boolean;
  error?: string;
}

export interface ExtractionResult {
  tasks: Omit<Task, 'id' | 'completed' | 'createdAt'>[];
  rawAnalysisSummary: string;
  metrics: ExtractionMetrics;
}

export interface ConstraintItem {
  id: string;
  code: string;
  title: string;
  description: string;
  severity: 'CRÍTICA' | 'BLOQUEANTE';
  status: 'ATIVO & BLINDADO';
}

export type ActiveTab = 'board' | 'prd' | 'system-instruction' | 'sandbox';
