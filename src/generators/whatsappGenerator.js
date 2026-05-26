// WhatsApp Generator — Revi Feature Launcher
// Follows: revi-feature-launcher/references/templates-whatsapp.md
// Voz: direta, sem floreios, frases curtas, verbo ativo no presente
// Banidos: "revolucionário", "disruptivo", "game-changer"

const COLORS = {
  navy: '#001149',
  blue: '#1C7AFD',
  green: '#5EF750',
  white: '#FFFFFF',
  grey: '#E6E6E6',
};

const FONT = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif";

// WhatsApp renders a subset of markdown: *bold*, _italic_, ~strike~, ```code```
// Template structure: emoji gancho → benefício → como funciona → CTA
export function generateWhatsAppText(state) {
  const { nome, beneficioChave, comofunciona, comoAtivar, metricaImpacto, linkDoc, tipoNovidade } = state;

  const icon = tipoNovidade === 'lancamento' ? '🚀' : tipoNovidade === 'melhoria' ? '✨' : '🔧';
  const tag = tipoNovidade === 'lancamento' ? 'Novo recurso' : tipoNovidade === 'melhoria' ? 'Melhoria' : 'Correção';

  const bullets = (comofunciona || []).filter(b => b && b.trim()).slice(0, 4);
  const bulletLines = bullets.map((b, i) => `${i + 1}. ${b}`).join('\n');

  const metricaLine = metricaImpacto && metricaImpacto.trim()
    ? `\n📊 *Resultado:* ${metricaImpacto}\n`
    : '';

  const ctaLine = linkDoc && linkDoc.trim()
    ? `\n🔗 ${linkDoc}`
    : '';

  return `${icon} *${tag}: ${nome || 'Nova feature'}*

${beneficioChave || 'Benefício principal da feature.'}
${metricaLine}
*Como funciona:*
${bulletLines}

${comoAtivar || 'Disponível no painel da Revi — fale com seu CSM.'}
${ctaLine}

_Equipe Revi_`;
}

// WhatsApp card: HTML preview styled as a phone mockup message bubble
export function generateWhatsAppHTML(state) {
  const text = generateWhatsAppText(state);

  // Convert basic markdown to HTML for preview
  const htmlText = text
    .replace(/\*(.*?)\*/g, '<strong>$1</strong>')
    .replace(/_(.*?)_/g, '<em>$1</em>')
    .replace(/\n/g, '<br />');

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  body { margin: 0; padding: 0; background: #ECE5DD; font-family: ${FONT}; display: flex; justify-content: center; align-items: flex-start; padding: 20px; min-height: 100vh; }
  .bubble { background: ${COLORS.white}; border-radius: 8px 8px 8px 0; padding: 10px 14px 6px; max-width: 340px; box-shadow: 0 1px 2px rgba(0,0,0,0.15); position: relative; }
  .bubble p { margin: 0; font-size: 14.2px; line-height: 1.55; color: #303030; word-wrap: break-word; }
  .meta { font-size: 11px; color: #667781; text-align: right; margin-top: 4px; }
</style>
</head>
<body>
  <div class="bubble">
    <p>${htmlText}</p>
    <div class="meta">12:00 ✓✓</div>
  </div>
</body>
</html>`;
}
