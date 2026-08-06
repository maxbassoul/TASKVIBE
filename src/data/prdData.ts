import { ConstraintItem } from '../types';

export const SYSTEM_INSTRUCTION_TEXT = `# SYSTEM_PROMPT_VERSION_1.0 (TASKVIBE ARCHITECT)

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

export const NOT_TO_DO_CONSTRAINTS: ConstraintItem[] = [
  {
    id: 'c1',
    code: 'FORBIDDEN #01',
    title: 'Login Obrigatório na Primeira Visita',
    description: 'O sistema DEVE permitir uso imediato em modo visitante (Guest Mode). Nenhum formulário de cadastro ou credencial pode bloquear o primeiro uso do usuário.',
    severity: 'CRÍTICA',
    status: 'ATIVO & BLINDADO',
  },
  {
    id: 'c2',
    code: 'FORBIDDEN #02',
    title: 'Alucinação / Dedução de Prazos Fictícios',
    description: 'A IA NÃO DEVE inventar datas futuras se o texto não contiver dicas temporais explícitas. Se não houver indício de data, deve categorizar estritamente como "Sem prazo" (null).',
    severity: 'BLOQUEANTE',
    status: 'ATIVO & BLINDADO',
  },
  {
    id: 'c3',
    code: 'FORBIDDEN #03',
    title: 'Execução Autônoma de Ações Externas Destrutivas',
    description: 'A IA NÃO DEVE acionar diretamente e-mails, exclusão de registros ou chamadas de API externas sem consentimento e autorização explícita em tela por parte do usuário.',
    severity: 'BLOQUEANTE',
    status: 'ATIVO & BLINDADO',
  },
];

export const PRD_SECTIONS = [
  {
    title: '1. Resumo Executivo & Visão do Produto',
    content:
      'O TaskVibe é um gerenciador de tarefas de alta produtividade impulsionado pelo modelo de linguagem Gemini 3.6 Flash. O sistema resolve a fricção de digitação de formulários estruturados, permitindo que o usuário insira um bloco de texto bruto ("dump mental" bagunçado) e receba instantaneamente cartões de tarefas organizados por prioridade, prazo e área funcional.',
  },
  {
    title: '2. Matriz de Restrições (NOT TO DO)',
    content:
      'Regras invioláveis que regem o comportamento da aplicação e do modelo de IA para garantir confiança, privacidade e predeterminação.',
  },
  {
    title: '3. Requisitos Funcionais (RF)',
    items: [
      'RF01 - Processamento de Texto Bruto: A interface deve aceitar parágrafos sem formatação e extrair 1 ou N tarefas individuais.',
      'RF02 - Operação em Modo Visitante: O usuário pode criar, editar, concluir e apagar tarefas no navegador local (localStorage) sem cadastro prévio.',
      'RF03 - Validação Estrita de Prazos: Prazos são extraídos se expressos no texto. Ausência de referência resulta em "Sem prazo".',
      'RF04 - Trava de Segurança para Ações Externas: Tarefas com intenções como envio de e-mails ou exclusão de logs exibem um escudo de confirmação.',
      'RF05 - CRUD Completo de Tarefas: O usuário pode adicionar tarefas via IA ou manualmente, editar títulos, alterar prioridades e remover itens.',
      'RF06 - Filtros Avançados & Busca: Filtragem em tempo real por Categoria, Prioridade, Status de Conclusão e Alertas de Ação Externa.',
    ],
  },
  {
    title: '4. Requisitos Não Funcionais (RNF)',
    items: [
      'RNF01 - Desempenho e Latência: O tempo total de resposta da API de IA deve ser menor que 1.500ms usando gemini-3.6-flash.',
      'RNF02 - Design High Density: Interface inspirada em dashboards arquiteturais de alta densidade com paleta #E4E3E0 e #141414, bordas marcadas e tipografia técnica.',
      'RNF03 - Tolerância a Falhas: Se a chave da API estiver indisponível ou ocorrer timeout, o sistema ativa automaticamente um parser de contingência estruturado sem derrubar a aplicação.',
      'RNF04 - Privacidade (Zero PII leak): O texto inserido pelo usuário é processado de forma isolada sem retenção em banco público no modo visitante.',
    ],
  },
];
