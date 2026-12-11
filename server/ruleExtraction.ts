// Basic heuristic parsing fallback for offline/missing key preview fallback
export function simulateRuleExtraction(text: string) {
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
