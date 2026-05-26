// Email HTML Generator — Revi Feature Launcher
// Follows email HTML best practices for Gmail, Outlook, Apple Mail, Yahoo:
// - Table-based layout (no flex/grid — Outlook ignores them)
// - Inline styles on every element (CSS block in <head> only for resets + @media)
// - Bulletproof VML buttons for Outlook
// - mso- properties for Outlook-specific rendering
// - Preheader hidden via max-height:0/overflow:hidden
// - Font: Inter via Google Fonts link with system-font fallback
// - All images need explicit width/height attributes
// - No <script>, <form>, <iframe> (spam filters block them)
// Based on: revi-feature-launcher/references/templates-email.md

const COLORS = {
  navy: '#001149',
  blue: '#1C7AFD',
  green: '#5EF750',
  white: '#FFFFFF',
  grey: '#E6E6E6',
  greyDark: '#666666',
  greyLight: '#F5F5F5',
  bodyBg: '#F0F0F0',
};

const FONT = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif";

function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Bulletproof button — VML fallback ensures Outlook renders it with bg color
// Source: https://buttons.cm / Campaign Monitor bulletproof button technique
function bulletproofButton(text, url, bgColor = COLORS.blue, textColor = COLORS.white) {
  const safeUrl = esc(url || '#');
  const safeText = esc(text || 'Ver mais');
  return `
<!--[if mso]>
<v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word"
  href="${safeUrl}" style="height:48px;v-text-anchor:middle;width:200px;" arcsize="8%"
  stroke="f" fillcolor="${bgColor}">
  <w:anchorlock/>
  <center style="color:${textColor};font-family:${FONT};font-size:16px;font-weight:700;">${safeText}</center>
</v:roundrect>
<![endif]-->
<!--[if !mso]><!-->
<table role="presentation" border="0" cellpadding="0" cellspacing="0">
  <tr>
    <td align="center" style="border-radius:6px;background-color:${bgColor};">
      <a href="${safeUrl}" target="_blank"
         style="display:inline-block;padding:14px 28px;font-family:${FONT};font-size:16px;font-weight:700;color:${textColor};text-decoration:none;border-radius:6px;background-color:${bgColor};mso-padding-alt:0;mso-text-raise:0;">${safeText}</a>
    </td>
  </tr>
</table>
<!--<![endif]-->`;
}

function sectionDivider() {
  return `
<tr>
  <td style="padding:0 40px;">
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
      <tr><td style="border-top:1px solid ${COLORS.grey};font-size:0;line-height:0;">&nbsp;</td></tr>
    </table>
  </td>
</tr>
<tr><td style="height:24px;font-size:24px;line-height:24px;">&nbsp;</td></tr>`;
}

function buildBanner(texto) {
  // Special launch banner — Electric Green bg, Deep Navy bold text
  // Full-width strip above hero, uppercase, letter-spacing 1px
  // Activates when tipo=lancamento OR manually toggled
  return `
<tr>
  <td style="background-color:${COLORS.green};padding:12px 40px;text-align:center;">
    <p style="margin:0;font-family:${FONT};font-size:14px;font-weight:700;color:${COLORS.navy};letter-spacing:1px;text-transform:uppercase;">${esc(texto || '🚀 Lançamento da semana')}</p>
  </td>
</tr>`;
}

function buildHero(state) {
  const { nome, beneficioChave, secoes, tipoNovidade } = state;
  let heroImgBlock = '';
  if (secoes.heroImagem && secoes.heroImagemUrl) {
    const isAbsolute = /^https?:\/\//i.test(secoes.heroImagemUrl);
    heroImgBlock = `
<tr>
  <td style="padding:0;">
    ${!isAbsolute ? '<!-- AVISO: URL da imagem deve ser absoluta (https://) para renderizar em clientes de email -->' : ''}
    <img src="${esc(secoes.heroImagemUrl)}" alt="${esc(nome)}" width="600" style="display:block;width:100%;max-width:600px;height:auto;border:0;" />
  </td>
</tr>`;
  }

  const tagColor = tipoNovidade === 'lancamento' ? COLORS.green : tipoNovidade === 'melhoria' ? COLORS.blue : COLORS.grey;
  const tagTextColor = tipoNovidade === 'lancamento' ? COLORS.navy : COLORS.white;
  const tagLabel = tipoNovidade === 'lancamento' ? 'Novo recurso' : tipoNovidade === 'melhoria' ? 'Melhoria' : 'Correção';

  return `
${heroImgBlock}
<tr>
  <td style="background-color:${COLORS.navy};padding:40px 40px 32px;">
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
      <tr>
        <td style="padding-bottom:16px;">
          <span style="display:inline-block;background-color:${tagColor};color:${tagTextColor};font-family:${FONT};font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:4px 12px;border-radius:4px;">${tagLabel}</span>
        </td>
      </tr>
      <tr>
        <td>
          <h1 style="margin:0 0 12px;font-family:${FONT};font-size:28px;font-weight:700;color:${COLORS.white};line-height:1.3;">${esc(nome || 'Nome da feature')}</h1>
          <p style="margin:0;font-family:${FONT};font-size:18px;font-weight:400;color:${COLORS.grey};line-height:1.5;">${esc(beneficioChave || 'Benefício principal da feature.')}</p>
        </td>
      </tr>
    </table>
  </td>
</tr>`;
}

function buildComoFunciona(bullets) {
  const validBullets = (bullets || []).filter(b => b && b.trim());
  if (!validBullets.length) return '';
  const items = validBullets.map((b, i) => `
<tr>
  <td style="padding:8px 0;">
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
      <tr>
        <td width="32" valign="top" style="padding-top:2px;">
          <div style="width:24px;height:24px;background-color:${COLORS.green};border-radius:50%;text-align:center;">
            <span style="font-family:${FONT};font-size:13px;font-weight:700;color:${COLORS.navy};line-height:24px;display:block;">${i + 1}</span>
          </div>
        </td>
        <td style="padding-left:12px;">
          <p style="margin:0;font-family:${FONT};font-size:15px;color:${COLORS.navy};line-height:1.5;">${esc(b)}</p>
        </td>
      </tr>
    </table>
  </td>
</tr>`).join('');

  return `
<tr>
  <td style="background-color:${COLORS.white};padding:32px 40px;">
    <h2 style="margin:0 0 20px;font-family:${FONT};font-size:18px;font-weight:700;color:${COLORS.navy};">Como funciona</h2>
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
      ${items}
    </table>
  </td>
</tr>`;
}

function buildParaQuem(paraQuem) {
  const map = {
    dono_loja: 'Donos de loja',
    gestor_marketing: 'Gestores de marketing',
    agencia: 'Agências',
  };
  const labels = (paraQuem || []).map(k => map[k] || k).filter(Boolean);
  if (!labels.length) return '';
  return `
<tr>
  <td style="background-color:${COLORS.greyLight};padding:24px 40px;">
    <p style="margin:0 0 8px;font-family:${FONT};font-size:13px;font-weight:700;color:${COLORS.greyDark};letter-spacing:1px;text-transform:uppercase;">Para quem</p>
    <p style="margin:0;font-family:${FONT};font-size:15px;color:${COLORS.navy};line-height:1.5;">${labels.join(' &bull; ')}</p>
  </td>
</tr>`;
}

function buildMetrica(metrica) {
  if (!metrica || !metrica.trim()) return '';
  return `
<tr>
  <td style="background-color:${COLORS.navy};padding:28px 40px;text-align:center;border-radius:0;">
    <p style="margin:0 0 4px;font-family:${FONT};font-size:13px;font-weight:700;color:${COLORS.green};letter-spacing:1px;text-transform:uppercase;">Resultado</p>
    <p style="margin:0;font-family:${FONT};font-size:16px;color:${COLORS.white};line-height:1.6;">"${esc(metrica)}"</p>
  </td>
</tr>`;
}

function buildQuote(state) {
  const { secoes } = state;
  if (!secoes.quote || !secoes.quoteTexto) return '';
  return `
<tr>
  <td style="background-color:${COLORS.greyLight};padding:32px 40px;">
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
      <tr>
        <td width="4" style="background-color:${COLORS.blue};border-radius:2px;">&nbsp;</td>
        <td style="padding-left:20px;">
          <p style="margin:0 0 10px;font-family:${FONT};font-size:16px;font-style:italic;color:${COLORS.navy};line-height:1.6;">"${esc(secoes.quoteTexto)}"</p>
          <p style="margin:0;font-family:${FONT};font-size:13px;font-weight:700;color:${COLORS.greyDark};">${esc(secoes.quoteAutor)}${secoes.quoteCargo ? `, <span style="font-weight:400;">${esc(secoes.quoteCargo)}</span>` : ''}</p>
        </td>
      </tr>
    </table>
  </td>
</tr>`;
}

function buildComoAtivar(texto, linkDoc, ctaTexto, ctaUrl) {
  const hasLink = linkDoc && linkDoc.trim();
  return `
<tr>
  <td style="background-color:${COLORS.white};padding:32px 40px;">
    <h2 style="margin:0 0 12px;font-family:${FONT};font-size:18px;font-weight:700;color:${COLORS.navy};">Como ativar</h2>
    <p style="margin:0 0 24px;font-family:${FONT};font-size:15px;color:${COLORS.navy};line-height:1.6;">${esc(texto || 'Disponível no painel da Revi — fale com seu CSM.')}</p>
    <table role="presentation" border="0" cellpadding="0" cellspacing="0">
      <tr>
        <td>
          ${bulletproofButton(ctaTexto || 'Ver no painel', ctaUrl || 'https://app.revi.com.br', COLORS.blue, COLORS.white)}
        </td>
        ${hasLink ? `<td width="16">&nbsp;</td>
        <td>
          ${bulletproofButton('Ver documentação', linkDoc, COLORS.navy, COLORS.white)}
        </td>` : ''}
      </tr>
    </table>
  </td>
</tr>`;
}

function buildCTAs(state) {
  const { secoes, linkDoc } = state;
  const parts = [];
  if (secoes.ctaPrincipal && secoes.ctaPrincipalUrl) {
    parts.push(bulletproofButton(secoes.ctaPrincipalTexto || 'Ver no painel', secoes.ctaPrincipalUrl, COLORS.blue, COLORS.white));
  }
  if (secoes.ctaSecundario && secoes.ctaSecundarioUrl) {
    parts.push(bulletproofButton(secoes.ctaSecundarioTexto || 'Ler documentação', secoes.ctaSecundarioUrl, COLORS.navy, COLORS.white));
  }
  if (!parts.length) return '';
  return `
<tr>
  <td style="background-color:${COLORS.white};padding:8px 40px 32px;">
    <table role="presentation" border="0" cellpadding="0" cellspacing="0">
      <tr>
        ${parts.map((p, i) => `<td>${p}</td>${i < parts.length - 1 ? '<td width="16">&nbsp;</td>' : ''}`).join('')}
      </tr>
    </table>
  </td>
</tr>`;
}

function buildProximasNovidades() {
  return `
<tr>
  <td style="background-color:${COLORS.greyLight};padding:28px 40px;">
    <p style="margin:0 0 6px;font-family:${FONT};font-size:13px;font-weight:700;color:${COLORS.greyDark};letter-spacing:1px;text-transform:uppercase;">Em breve</p>
    <p style="margin:0;font-family:${FONT};font-size:15px;color:${COLORS.navy};line-height:1.5;">Mais novidades chegando. Fique de olho nas próximas semanas.</p>
  </td>
</tr>`;
}

function buildRoundupSecondary(features) {
  if (!features || !features.length) return '';
  const items = features.filter(f => f.nome || f.beneficio).map(f => `
<tr>
  <td style="padding:16px 0;border-bottom:1px solid ${COLORS.grey};">
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
      <tr>
        <td width="6" style="background-color:${COLORS.green};border-radius:3px;">&nbsp;</td>
        <td style="padding-left:16px;">
          <p style="margin:0 0 4px;font-family:${FONT};font-size:15px;font-weight:700;color:${COLORS.navy};">${esc(f.nome)}</p>
          <p style="margin:0;font-family:${FONT};font-size:14px;color:${COLORS.greyDark};line-height:1.5;">${esc(f.beneficio)}</p>
        </td>
      </tr>
    </table>
  </td>
</tr>`).join('');

  return `
<tr>
  <td style="background-color:${COLORS.white};padding:32px 40px;">
    <h2 style="margin:0 0 4px;font-family:${FONT};font-size:18px;font-weight:700;color:${COLORS.navy};">Mais desta semana</h2>
    <p style="margin:0 0 20px;font-family:${FONT};font-size:14px;color:${COLORS.greyDark};">Outras melhorias que chegaram junto.</p>
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
      ${items}
    </table>
  </td>
</tr>`;
}

function buildFooter() {
  return `
<tr>
  <td style="background-color:${COLORS.navy};padding:32px 40px;">
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
      <tr>
        <td style="text-align:center;padding-bottom:16px;">
          <p style="margin:0;font-family:${FONT};font-size:20px;font-weight:700;color:${COLORS.white};">Revi</p>
          <p style="margin:4px 0 0;font-family:${FONT};font-size:12px;color:${COLORS.grey};">Marketing conversacional com IA para e-commerces</p>
        </td>
      </tr>
      <tr>
        <td style="border-top:1px solid #1a2a5e;padding-top:20px;text-align:center;">
          <p style="margin:0 0 8px;font-family:${FONT};font-size:12px;color:${COLORS.greyDark};line-height:1.6;">
            Você está recebendo este email porque é cliente ou parceiro Revi.<br />
            <a href="{{link_cancelamento}}" style="color:${COLORS.blue};text-decoration:underline;">Cancelar inscrição</a> &bull;
            <a href="{{link_preferencias}}" style="color:${COLORS.blue};text-decoration:underline;">Gerenciar preferências</a>
          </p>
          <p style="margin:0;font-family:${FONT};font-size:11px;color:#555e7a;">
            Revi Tecnologia Ltda. &bull; Av. Paulista, 1000 &bull; São Paulo, SP &bull; CEP 01310-100
          </p>
        </td>
      </tr>
    </table>
  </td>
</tr>`;
}

export function generateEmailHTML(state) {
  const { nome, beneficioChave, comofunciona, comoAtivar, metricaImpacto,
    linkDoc, bannerEspecial, textoBanner, secoes, assunto, preheader,
    saudacao, modoEmail, featuresSecundarias, tipoNovidade, paraQuem } = state;

  const body = [
    bannerEspecial ? buildBanner(textoBanner) : '',
    buildHero(state),
    // Main content section
    `<tr><td style="background-color:${COLORS.white};padding:32px 40px 0;">
      <p style="margin:0;font-family:${FONT};font-size:16px;color:${COLORS.navy};line-height:1.6;">${esc(saudacao || 'Oi, {{primeiro_nome}}')}</p>
    </td></tr>`,
    `<tr><td style="background-color:${COLORS.white};padding:12px 40px 0;">
      <p style="margin:0;font-family:${FONT};font-size:15px;color:${COLORS.navy};line-height:1.7;">${esc(beneficioChave || '')}</p>
    </td></tr>`,
    secoes.comoFunciona ? buildComoFunciona(comofunciona) : '',
    secoes.paraQuemBloco ? buildParaQuem(paraQuem) : '',
    metricaImpacto ? buildMetrica(metricaImpacto) : '',
    secoes.quote ? buildQuote(state) : '',
    buildComoAtivar(comoAtivar, linkDoc, secoes.ctaPrincipalTexto, secoes.ctaPrincipalUrl),
    modoEmail === 'roundup' ? buildRoundupSecondary(featuresSecundarias) : '',
    secoes.proximasNovidades ? buildProximasNovidades() : '',
    buildFooter(),
  ].filter(Boolean).join('\n');

  // Preheader: hidden text that shows in inbox preview before email is opened.
  // Uses max-height:0 + overflow:hidden trick — works across all major clients.
  const preheaderHtml = preheader ? `
  <!-- Preheader: hidden text shown in inbox preview — do not remove -->
  <div style="display:none;font-size:1px;color:#fefefe;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;">
    ${esc(preheader)}
    <!-- Spacer to prevent inbox from pulling content after preheader -->
    &zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;
  </div>` : '';

  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="pt-BR">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>${esc(assunto || nome || 'Novidade Revi')}</title>
  <!-- Web font: Inter. Most clients block web fonts — system fallback is solid. -->
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" type="text/css" />
  <!--[if mso]>
  <style type="text/css">
    body, table, td, a { font-family: Arial, Helvetica, sans-serif !important; }
  </style>
  <![endif]-->
  <style type="text/css">
    /* CSS reset for email clients */
    body, #bodyTable { margin: 0 !important; padding: 0 !important; width: 100% !important; }
    img { border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    table { border-collapse: collapse !important; }
    body { background-color: ${COLORS.bodyBg}; }
    /* Gmail app fix: prevent blue links on iOS */
    a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; font-size: inherit !important; }
    /* Yahoo Mail fix */
    .yshortcuts a { border-bottom: none !important; }
    /* Responsive: stack on mobile (max-width: 600px) */
    @media only screen and (max-width: 600px) {
      .email-container { width: 100% !important; max-width: 100% !important; }
      .stack-on-mobile { display: block !important; width: 100% !important; }
      h1 { font-size: 22px !important; line-height: 1.3 !important; }
      .padding-mobile { padding: 24px 20px !important; }
      /* Minimum touch target 44x44px for mobile */
      a[style*="display:inline-block"] { min-height: 44px !important; min-width: 44px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:${COLORS.bodyBg};">
  <!-- View in browser link (CAN-SPAM / LGPD good practice) -->
  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:${COLORS.bodyBg};">
    <tr>
      <td style="padding:8px;text-align:center;">
        <p style="margin:0;font-family:${FONT};font-size:11px;color:${COLORS.greyDark};">
          Problemas para visualizar? <a href="{{link_versao_web}}" style="color:${COLORS.blue};text-decoration:underline;">Veja no navegador</a>.
        </p>
      </td>
    </tr>
  </table>
  ${preheaderHtml}
  <!-- Main container: 600px max, centered -->
  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:${COLORS.bodyBg};" id="bodyTable">
    <tr>
      <td align="center" style="padding:20px 0 40px;">
        <!-- Email container: 600px max-width — Outlook ignores CSS max-width, uses width attribute -->
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="600" class="email-container"
               style="max-width:600px;width:100%;background-color:${COLORS.white};border-radius:8px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08);">
          ${body}
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
