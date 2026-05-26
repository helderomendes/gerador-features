// Design Briefings Generator — Revi Feature Launcher
// Follows: revi-graphic-designer/SKILL.md
//          revi-graphic-designer/references/design-tokens.md
// Paleta oficial: Deep Navy #001149, Crayola Blue #1C7AFD,
//                 Electric Green #5EF750, White #FFFFFF, Alabaster Grey #E6E6E6
// Tipografia: Inter (Bold para títulos, Regular para corpo)

// ── CARD ESTÁTICO ─────────────────────────────────────────────────────────────
export function generateCardEstaticoBriefing(state) {
  const { nome, beneficioChave, tipoNovidade, comofunciona, paraQuem } = state;
  const publicoMap = { dono_loja: 'Donos de loja', gestor_marketing: 'Gestores de marketing', agencia: 'Agências' };
  const publico = (paraQuem || []).map(k => publicoMap[k] || k).join(', ') || 'Clientes Revi';
  const bullets = (comofunciona || []).filter(b => b && b.trim()).slice(0, 2);

  return `🎨 BRIEFING — CARD ESTÁTICO
━━━━━━━━━━━━━━━━━━━━━━━━━━
FEATURE: ${nome || '—'}
TIPO: ${tipoNovidade === 'lancamento' ? 'Lançamento' : tipoNovidade === 'melhoria' ? 'Melhoria' : 'Correção'}

FORMATOS A ENTREGAR:
• Feed Instagram: 1080×1080px
• Story/Reels cover: 1080×1920px
• LinkedIn: 1200×627px

PALETA:
• Fundo principal: Deep Navy #001149
• Destaque / acento: Electric Green #5EF750
• Texto primário: White #FFFFFF
• Texto secundário: Alabaster Grey #E6E6E6
• NÃO usar azul (#1C7AFD) como fundo de card — reservado para CTAs/links

TIPOGRAFIA:
• Título: Inter Bold, 48-60px (no quadrado 1080), branco
• Subtítulo/benefício: Inter Regular, 24-28px, Alabaster Grey
• Badge: Inter Bold, 12px, uppercase, letter-spacing 2px

COMPOSIÇÃO:
1. Badge "NOVO" ou "MELHORIA" — canto superior esquerdo
   Fundo: Electric Green #5EF750 | Texto: Navy #001149
2. Headline principal (título da feature): ocupar 50-60% da área
3. Benefício-chave: abaixo do título, menor, menos contraste
4. ${bullets.length ? `Bullet(s) visual(is) — máx 2:\n   • ${bullets.join('\n   • ')}` : 'Elemento visual de produto (screenshot, ícone abstrato)'}
5. Rodapé: logo Revi (versão branca) + tagline
   "Marketing conversacional com IA"

HEADLINE FINAL DO CARD:
"${beneficioChave || nome}"

MOOD: Limpo, tech, confiante. Sem ruído visual.
Sem gradientes pesados. Sem stock photos de pessoa.
Referência visual: Stripe product announcements / Linear changelog.

PÚBLICO: ${publico}`;
}

// ── CARROSSEL ────────────────────────────────────────────────────────────────
// Estrutura slide a slide — 5-8 slides
// Ativado automaticamente quando comofunciona.length >= 4 ou tipo=lancamento
// Segue framework de carrossel da revi-social-media

export function generateCarrosselBriefing(state) {
  const { nome, problema, beneficioChave, comofunciona, metricaImpacto,
    tipoNovidade, comoAtivar, linkDoc } = state;

  const bullets = (comofunciona || []).filter(b => b && b.trim());

  // Build slides dynamically from content
  const slides = [];

  // Slide 1: Capa — gancho visual forte
  slides.push({
    numero: 1,
    tipo: 'CAPA',
    headline: `${tipoNovidade === 'lancamento' ? '🚀 ' : '✨ '}${nome || 'Nova feature'}`,
    copy: beneficioChave || problema || '',
    visual: `Fundo Deep Navy. Badge "${tipoNovidade === 'lancamento' ? 'NOVO' : 'MELHORIA'}" em Electric Green. Headline em branco, Bold. Subtítulo em Alabaster Grey.`,
  });

  // Slide 2: Problema
  if (problema) {
    slides.push({
      numero: 2,
      tipo: 'PROBLEMA',
      headline: 'O problema',
      copy: problema,
      visual: 'Fundo branco. Ícone de alerta ou X. Texto em Navy. Tom sério mas não alarmista.',
    });
  }

  // Slides intermediários: como funciona (1 bullet por slide)
  bullets.slice(0, 4).forEach((b, i) => {
    slides.push({
      numero: slides.length + 1,
      tipo: `PASSO ${i + 1}`,
      headline: `Passo ${i + 1}`,
      copy: b,
      visual: `Fundo Navy. Número do passo em Electric Green (grande, fundo círculo). Texto da etapa em branco. Screenshot ou ilustração do passo se disponível.`,
    });
  });

  // Métrica slide (só se tiver dado real)
  if (metricaImpacto && metricaImpacto.trim()) {
    slides.push({
      numero: slides.length + 1,
      tipo: 'RESULTADO',
      headline: 'Resultado',
      copy: metricaImpacto,
      visual: 'Fundo Navy. Dado em destaque (grande, Electric Green). Contexto em branco, menor.',
    });
  }

  // Como ativar
  slides.push({
    numero: slides.length + 1,
    tipo: 'COMO ATIVAR',
    headline: 'Como ativar',
    copy: comoAtivar || 'Disponível no painel da Revi — fale com seu CSM.',
    visual: 'Fundo branco. Ícone de configuração ou painel. Texto em Navy. Simples e direto.',
  });

  // CTA final
  slides.push({
    numero: slides.length + 1,
    tipo: 'CTA',
    headline: 'Acesse agora',
    copy: `${linkDoc || 'app.revi.com.br'}\nSalve para usar depois.`,
    visual: 'Fundo Deep Navy. Logo Revi centralizado. Electric Green no CTA. Texto branco.',
  });

  const slidesText = slides.map(s => `
SLIDE ${s.numero} — ${s.tipo}
Headline: "${s.headline}"
Copy: "${s.copy}"
Visual: ${s.visual}`).join('\n');

  const slidesJSON = JSON.stringify({ feature: nome, slides }, null, 2);

  return { text: `🎠 BRIEFING — CARROSSEL (${slides.length} slides)
━━━━━━━━━━━━━━━━━━━━━━━━━━
FEATURE: ${nome || '—'}
TOTAL DE SLIDES: ${slides.length}

FORMATO: 1080×1080px (feed) + versão 1080×1350px (se couber)
PALETA: Deep Navy / Electric Green / White / Alabaster Grey
TIPOGRAFIA: Inter Bold (títulos) / Inter Regular (corpo)

REGRAS DO CARROSSEL:
• Capa precisa parar o scroll — headline forte, badge de novidade
• Cada slide = 1 ideia. Sem parede de texto.
• Seta/indicador de continuação nos slides 1-${slides.length - 1}
• CTA no último slide com link na bio
${slidesText}`, json: slidesJSON };
}
