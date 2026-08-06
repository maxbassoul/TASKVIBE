import express from 'express';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// System instruction string for Gemini 3.6 Flash
export const SYSTEM_INSTRUCTION = `# SYSTEM_PROMPT_VERSION_1.0 (TASKVIBE ARCHITECT)

Você é o motor de inteligência artificial do TaskVibe, especializado em extração e estruturação de tarefas a partir de textos informais e bagunçados em linguagem natural.

SUA MISSÃO:
Analisar a mensagem do usuário (que pode conter múltiplas tarefas misturadas, detalhes confusos ou prazos informais) e extrair cada tarefa individual em uma estrutura JSON válida.

REGRAS CRÍTICAS DE NEGÓCIO E RESTRIÇÕES (NOT TO DO):

1. EXTRAÇÃO RIGOROSA DE DATAS E PRAZOS (SEM ALUCINAÇÕES):
   - Extraia prazos APENAS se houver menção explícita ou temporal no texto (ex: "amanhã", "hoje à noite", "próxima segunda", "dia 15", "às 14h").
   - NUNCA deduza, alucine ou invente datas futuras fictícias se o usuário NÃO der indícios no texto.
   - Se o usuário não disser quando fazer, defina "deadlineText" como "Sem prazo" e "deadlineISO" como null.

2. AÇÕES EXTERNAS E PRIVILÉGIOS (NOT TO DO - PERMISSÃO EXPLÍCITA):
   - A IA NÃO deve executar ações externas diretamente (como enviar e-mails, deletar arquivos ou modificar bancos de dados).
   - Se o texto da tarefa mencionar uma intenção de ação externa relevante (ex: "enviar e-mail para João", "apagar os logs do servidor", "notificar a equipe"), marque "hasExternalIntent": true, defina "externalIntentDescription" detalhando a ação e ative "requiresConfirmation": true.

3. PRIORIZAÇÃO CONTEXTUAL:
   - Atribua a prioridade como "Alta", "Média" ou "Baixa" de acordo com palavras de urgência (ex: "urgente", "hoje à noite", "crítico" -> Alta; "quando der", "eventualmente" -> Baixa; padrão -> Média).

4. CATEGORIZAÇÃO AUTOMÁTICA:
   - Classifique cada tarefa em categorias lógicas: "Trabalho", "Pessoal", "Estudos", "Saúde", "Casa", "Financeiro", "DevOps/Infra" ou "Geral".

5. SAÍDA EXCLUSIVAMENTE EM JSON:
   - Responda estritamente seguindo o esquema JSON definido.`;

const taskExtractionSchema = {
  type: Type.OBJECT,
  properties: {
    tasks: {
      type: Type.ARRAY,
      description: 'Lista de tarefas extraídas do texto',
      items: {
        type: Type.OBJECT,
        properties: {
          title: {
            type: Type.STRING,
            description: 'Título direto e acionável da tarefa',
          },
          description: {
            type: Type.STRING,
            description: 'Detalhes adicionais ou contexto extraído do texto',
          },
          priority: {
            type: Type.STRING,
            enum: ['Alta', 'Média', 'Baixa'],
            description: 'Nível de prioridade da tarefa',
          },
          category: {
            type: Type.STRING,
            description: 'Categoria da tarefa',
          },
          deadlineText: {
            type: Type.STRING,
            description: 'Texto legível do prazo (ex: "Amanhã cedo", "Hoje à noite", "Sem prazo")',
          },
          deadlineISO: {
            type: Type.STRING,
            description: 'Data aproximada em ISO YYYY-MM-DD se identificada, ou null se sem prazo',
          },
          estimatedMinutes: {
            type: Type.NUMBER,
            description: 'Estimativa de tempo em minutos se inferível',
          },
          hasExternalIntent: {
            type: Type.BOOLEAN,
            description: 'Verdadeiro se a tarefa descreve ação externa (e-mail, exclusão, etc)',
          },
          externalIntentDescription: {
            type: Type.STRING,
            description: 'Descrição concisa da ação externa identificada',
          },
          tags: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Tags de classificação curtas',
          },
        },
        required: [
          'title',
          'priority',
          'category',
          'deadlineText',
          'hasExternalIntent',
        ],
      },
    },
    rawAnalysisSummary: {
      type: Type.STRING,
      description: 'Resumo breve da análise realizada pela IA',
    },
  },
  required: ['tasks'],
};

// Healthcheck
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    geminiKeyPresent: Boolean(process.env.GEMINI_API_KEY),
    model: 'gemini-3.6-flash',
    timestamp: new Date().toISOString(),
  });
});

// Extract tasks API endpoint
app.post('/api/extract-tasks', async (req, res) => {
  const startTime = Date.now();
  try {
    const { text } = req.body;
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({ error: 'Texto para análise é obrigatório' });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // Fallback rule-based parsing if GEMINI_API_KEY is missing, to guarantee zero-crash preview
      const fallbackTasks = simulateRuleExtraction(text);
      return res.json({
        tasks: fallbackTasks,
        rawAnalysisSummary: 'Extração realizada por parser de regra de contingência (GEMINI_API_KEY ausente).',
        metrics: {
          latencyMs: Date.now() - startTime,
          tokens: 0,
          confidence: 0.85,
          isSimulated: true,
        },
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Call gemini-3.6-flash model
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `Analise o seguinte texto bagunçado e extraia todas as tarefas de acordo com a instrução do sistema:\n\n"${text}"`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: taskExtractionSchema,
        temperature: 0.1,
      },
    });

    const responseText = response.text || '{}';
    const parsedData = JSON.parse(responseText);

    const latencyMs = Date.now() - startTime;
    const tokenCount = response.usageMetadata?.totalTokenCount || Math.round(text.length * 1.5 + 250);

    return res.json({
      tasks: parsedData.tasks || [],
      rawAnalysisSummary: parsedData.rawAnalysisSummary || 'Tarefas extraídas com sucesso com base nas diretrizes do TaskVibe.',
      metrics: {
        latencyMs,
        tokens: tokenCount,
        confidence: 0.98,
        isSimulated: false,
      },
    });
  } catch (error: any) {
    console.error('Erro na extração do Gemini:', error);
    // Return structured error and fallback
    const fallbackTasks = simulateRuleExtraction(req.body?.text || '');
    return res.json({
      tasks: fallbackTasks,
      rawAnalysisSummary: `Aviso: Falha temporária na chamada de IA (${error.message || 'Erro desconhecido'}). Ativado parser estruturado de salvaguarda.`,
      metrics: {
        latencyMs: Date.now() - startTime,
        tokens: 0,
        confidence: 0.8,
        isSimulated: true,
        error: error.message,
      },
    });
  }
});

// Basic heuristic parsing fallback for offline/missing key preview fallback
function simulateRuleExtraction(text: string) {
  const sentences = text.split(/[,;\n.]+/).map((s) => s.trim()).filter((s) => s.length > 3);
  const tasks = [];

  for (const sentence of sentences) {
    let deadlineText = 'Sem prazo';
    let priority = 'Média';
    let category = 'Geral';
    let hasExternalIntent = false;
    let externalIntentDescription = '';

    const lower = sentence.toLowerCase();

    // Check deadlines
    if (lower.includes('amanhã')) {
      deadlineText = 'Amanhã';
    } else if (lower.includes('hoje')) {
      deadlineText = 'Hoje à noite';
    } else if (lower.includes('semana que vem') || lower.includes('próxima semana')) {
      deadlineText = 'Sem prazo (semana que vem)';
    }

    // Check priorities
    if (lower.includes('urgente') || lower.includes('hoje') || lower.includes('apagar')) {
      priority = 'Alta';
    } else if (lower.includes('algum momento') || lower.includes('quando der')) {
      priority = 'Baixa';
    }

    // Check categories & external intents
    if (lower.includes('comprar') || lower.includes('leite') || lower.includes('supermercado')) {
      category = 'Pessoal';
    } else if (lower.includes('reunião') || lower.includes('dev') || lower.includes('header') || lower.includes('bug')) {
      category = 'Trabalho';
    } else if (lower.includes('apagar') || lower.includes('logs') || lower.includes('deletar') || lower.includes('email') || lower.includes('e-mail')) {
      category = 'DevOps/Infra';
      hasExternalIntent = true;
      externalIntentDescription = sentence.includes('logs')
        ? 'Exclusão de registros/logs de servidor (Ação destrutiva)'
        : 'Envio de mensagem/e-mail externo';
    }

    tasks.push({
      title: sentence.charAt(0).toUpperCase() + sentence.slice(1),
      description: 'Extraído automaticamente do texto fornecido',
      priority,
      category,
      deadlineText,
      deadlineISO: null,
      estimatedMinutes: 30,
      hasExternalIntent,
      externalIntentDescription: hasExternalIntent ? externalIntentDescription : undefined,
      tags: [category, priority],
    });
  }

  return tasks.length > 0
    ? tasks
    : [
        {
          title: text.slice(0, 40) + '...',
          description: text,
          priority: 'Média',
          category: 'Geral',
          deadlineText: 'Sem prazo',
          deadlineISO: null,
          hasExternalIntent: false,
          tags: ['Geral'],
        },
      ];
}

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      const url = req.originalUrl;
      try {
        let template = await vite.transformIndexHtml(
          url,
          `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>TaskVibe - Arquitetura de IA & Lista Inteligente</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`
        );
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e: any) {
        vite.ssrFixStacktrace(e);
        next(e);
      }
    });
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[TaskVibe Server] Rodando na porta ${PORT}`);
  });
}

startServer();
