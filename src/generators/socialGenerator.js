// Social Media Generator — Revi Feature Launcher
// Follows: revi-feature-launcher/references/copy-frameworks.md
//          revi-social-media/references/copy-frameworks.md
// Voz Revi: direta, sem floreios, verbo ativo, foco no benefício
// Banidos: "revolucionário", "disruptivo", "game-changer", hype vazio

// ── INSTAGRAM ────────────────────────────────────────────────────────────────
// Framework: Gancho (dor/benefício) → Contexto (1-2 frases) → Como funciona
//            → CTA claro → Hashtags (8-12, mix nicho + marca)
export function generateInstagramCopy(state) {
  const { nome, problema, beneficioChave, comofunciona, tipoNovidade, metricaImpacto } = state;

  const icon = tipoNovidade === 'lancamento' ? '🚀' : tipoNovidade === 'melhoria' ? '✨' : '🔧';
  const bullets = (comofunciona || []).filter(b => b && b.trim()).slice(0, 3);

  const gancho = problema
    ? `${problema}`
    : `${beneficioChave || 'Uma nova forma de vender mais.'}`;

  const metricaLine = metricaImpacto && metricaImpacto.trim()
    ? `\n📊 ${metricaImpacto}\n`
    : '';

  const bulletLines = bullets.map(b => `→ ${b}`).join('\n');

  return `${icon} ${gancho}

${beneficioChave || ''}
${metricaLine}
${bulletLines ? `Como funciona:\n${bulletLines}\n` : ''}
Disponível agora no painel Revi. Link na bio.

—
#Revi #MarketingConversacional #Ecommerce #WhatsApp #VendasOnline #AutomacaoDeMarketing #LojaVirtual #MarketingDigital #IAParaNegocios #CRMParaEcommerce`;
}

export function generateInstagramBriefing(state) {
  const { nome, tipoNovidade, beneficioChave, comofunciona } = state;
  const bullets = (comofunciona || []).filter(b => b && b.trim()).slice(0, 3);

  return `📸 BRIEFING VISUAL — POST INSTAGRAM
━━━━━━━━━━━━━━━━━━━━━━━━━━
Feature: ${nome || '—'}
Tipo: ${tipoNovidade === 'lancamento' ? 'Lançamento' : tipoNovidade === 'melhoria' ? 'Melhoria' : 'Correção'}

FORMATO: Post quadrado (1080x1080px)

HEADLINE VISUAL:
"${beneficioChave || nome}"

ELEMENTOS VISUAIS:
• Fundo: Deep Navy (#001149) — autoridade e tech
• Destaque: Electric Green (#5EF750) — ênfase no benefício
• Tipografia: Inter Bold para título, Regular para corpo
• Ícone/ilustração: abstrato tech/conversação (sem foto de pessoa)
• Badge de canto: "NOVO" em fundo Electric Green, texto Navy

HIERARQUIA:
1. Badge "NOVO" (canto superior esquerdo)
2. Headline em branco, 60-70% da área
3. Subtítulo em Alabaster Grey (#E6E6E6), menor
4. Logo Revi no rodapé, centralizado

MOOD: Limpo, direto, confiante. Sem gradientes pesados. Sem stock photo genérico.

COPY NO CARD:
"${beneficioChave || nome}"

${bullets.length ? `BULLETS (se houver espaço — máx 2):\n${bullets.slice(0, 2).map(b => `• ${b}`).join('\n')}` : ''}`;
}

// ── LINKEDIN ─────────────────────────────────────────────────────────────────
// Framework: Gancho forte na primeira linha (antes do "ver mais")
//            → Contexto do problema → Solução → Prova (se houver) → CTA
//            Sem hashtags excessivas (máx 3-5), sem emojis em excesso
export function generateLinkedInCopy(state) {
  const { nome, problema, beneficioChave, comofunciona, metricaImpacto, tipoNovidade, linkDoc } = state;

  const bullets = (comofunciona || []).filter(b => b && b.trim()).slice(0, 4);
  const tag = tipoNovidade === 'lancamento' ? 'Acabamos de lançar' : tipoNovidade === 'melhoria' ? 'Acabamos de melhorar' : 'Resolvemos um problema';

  const metricaLine = metricaImpacto && metricaImpacto.trim()
    ? `\nResultado em beta: ${metricaImpacto}\n`
    : '';

  const linkLine = linkDoc && linkDoc.trim() ? `\nSaiba mais: ${linkDoc}` : '';

  const bulletLines = bullets.map(b => `• ${b}`).join('\n');

  return `${tag}: ${nome || 'nova feature'} na Revi.

${problema || beneficioChave || ''}

${beneficioChave ? beneficioChave + '\n' : ''}${metricaLine}
${bulletLines ? `Como funciona:\n${bulletLines}\n` : ''}
Disponível agora para todos os clientes Revi.${linkLine}

#Revi #Ecommerce #MarketingConversacional #IA`;
}

// ── BLOG BRIEFING ─────────────────────────────────────────────────────────────
export function generateBlogBriefing(state) {
  const { nome, problema, beneficioChave, comofunciona, metricaImpacto, tipoNovidade, paraQuem, linkDoc } = state;

  const publicoMap = { dono_loja: 'Donos de loja', gestor_marketing: 'Gestores de marketing', agencia: 'Agências' };
  const publico = (paraQuem || []).map(k => publicoMap[k] || k).join(', ') || 'Clientes Revi';

  const bullets = (comofunciona || []).filter(b => b && b.trim());

  return `📝 BRIEFING DE BLOG
━━━━━━━━━━━━━━━━━━━━━━━━━━
TEMA: ${nome || '—'}
ÂNGULO: Como ${nome || 'o novo recurso'} resolve ${problema || 'o problema X'} para ${publico}
PÚBLICO-ALVO: ${publico}
TIPO DE CONTEÚDO: ${tipoNovidade === 'lancamento' ? 'Post de lançamento — tom de novidade, evidência de valor' : 'Post de produto — tom educativo, passo a passo'}

TÍTULO SUGERIDO:
"${nome}: ${beneficioChave || 'como funciona e por que importa'}"

PONTOS-CHAVE A COBRIR:
1. Problema que existia antes — ${problema || '(descrever)'}
2. O que a feature faz — ${beneficioChave || '(descrever)'}
${bullets.map((b, i) => `${i + 3}. ${b}`).join('\n')}
${metricaImpacto ? `\n• Dado de impacto: ${metricaImpacto}` : ''}

ESTRUTURA SUGERIDA:
→ Intro: contexto do problema (2-3 parágrafos)
→ O que é ${nome} (1 parágrafo + screenshot se houver)
→ Passo a passo: como ativar e usar
→ Resultado esperado / casos de uso
→ CTA: link para o painel ou CSM

TOM: Direto e prático. Sem jargões. Foco no "o que isso faz por mim".

CTA FINAL: ${linkDoc || 'Link para painel ou documentação'}

META DESCRIPTION SUGERIDA:
"${beneficioChave || nome} — saiba como usar no painel Revi e o que esperar de resultado."`;
}
