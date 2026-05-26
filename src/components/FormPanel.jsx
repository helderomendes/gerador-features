import React from 'react';

const PARA_QUEM_OPTIONS = [
  { value: 'dono_loja', label: 'Dono de loja' },
  { value: 'gestor_marketing', label: 'Gestor de marketing' },
  { value: 'agencia', label: 'Agência' },
];

function Label({ children, required }) {
  return (
    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
      {children}{required && <span className="text-red-400 ml-1">*</span>}
    </label>
  );
}

function Input({ value, onChange, placeholder, error, className = '' }) {
  return (
    <input
      type="text"
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full bg-gray-800 border ${error ? 'border-red-500' : 'border-gray-700'} rounded-md px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-revi-blue transition-colors ${className}`}
    />
  );
}

function Textarea({ value, onChange, placeholder, rows = 3, error }) {
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className={`w-full bg-gray-800 border ${error ? 'border-red-500' : 'border-gray-700'} rounded-md px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-revi-blue transition-colors resize-vertical`}
    />
  );
}

function SectionTitle({ children }) {
  return (
    <h3 className="text-xs font-bold text-revi-green uppercase tracking-widest mt-6 mb-3 flex items-center gap-2">
      <span className="flex-1 h-px bg-gray-800" />
      {children}
      <span className="flex-1 h-px bg-gray-800" />
    </h3>
  );
}

function Toggle({ checked, onChange, label }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <div
        onClick={() => onChange(!checked)}
        className={`relative w-9 h-5 rounded-full transition-colors ${checked ? 'bg-revi-green' : 'bg-gray-700'}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${checked ? 'translate-x-4' : 'translate-x-0'}`} />
      </div>
      <span className="text-sm text-gray-300">{label}</span>
    </label>
  );
}

export default function FormPanel({ state, onChange, errors, onClear }) {
  const set = (key, value) => onChange({ ...state, [key]: value });
  const setSecao = (key, value) => onChange({ ...state, secoes: { ...state.secoes, [key]: value } });
  const setEntregavel = (key, value) => onChange({ ...state, entregaveis: { ...state.entregaveis, [key]: value } });

  const toggleParaQuem = (val) => {
    const current = state.paraQuem || [];
    const next = current.includes(val) ? current.filter(v => v !== val) : [...current, val];
    set('paraQuem', next);
  };

  const updateBullet = (i, val) => {
    const next = [...(state.comofunciona || [])];
    next[i] = val;
    set('comofunciona', next);
  };
  const addBullet = () => {
    if ((state.comofunciona || []).length < 5) set('comofunciona', [...(state.comofunciona || []), '']);
  };
  const removeBullet = (i) => {
    if ((state.comofunciona || []).length > 1) {
      set('comofunciona', state.comofunciona.filter((_, idx) => idx !== i));
    }
  };

  const updateSecundaria = (i, key, val) => {
    const next = [...(state.featuresSecundarias || [])];
    next[i] = { ...next[i], [key]: val };
    set('featuresSecundarias', next);
  };
  const addSecundaria = () => set('featuresSecundarias', [...(state.featuresSecundarias || []), { nome: '', beneficio: '' }]);
  const removeSecundaria = (i) => set('featuresSecundarias', (state.featuresSecundarias || []).filter((_, idx) => idx !== i));

  // Auto-suggest carrossel when bullets >= 4 or tipo = lancamento
  const suggestCarrossel = (state.comofunciona || []).filter(b => b && b.trim()).length >= 4 || state.tipoNovidade === 'lancamento';

  return (
    <div className="h-full overflow-y-auto scrollbar-thin p-5 space-y-1">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-white">Feature</h2>
          <p className="text-xs text-gray-500">Preencha para gerar todos os entregáveis</p>
        </div>
        <button
          onClick={onClear}
          className="text-xs text-gray-500 hover:text-red-400 transition-colors border border-gray-700 hover:border-red-800 px-3 py-1.5 rounded-md"
        >
          Limpar tudo
        </button>
      </div>

      {/* ── IDENTIDADE ──────────────────────────── */}
      <SectionTitle>Identidade</SectionTitle>

      <div className="space-y-3">
        <div>
          <Label required>Nome da feature</Label>
          <Input
            value={state.nome}
            onChange={v => set('nome', v)}
            placeholder="ex: Respostas com IA no WhatsApp"
            error={errors.nome}
          />
          {errors.nome && <p className="text-red-400 text-xs mt-1">{errors.nome}</p>}
        </div>

        <div>
          <Label required>Tipo de novidade</Label>
          <div className="flex gap-2 flex-wrap">
            {[
              { value: 'lancamento', label: 'Lançamento grande' },
              { value: 'melhoria', label: 'Melhoria incremental' },
              { value: 'fix', label: 'Fix relevante' },
            ].map(opt => (
              <button
                key={opt.value}
                onClick={() => {
                  set('tipoNovidade', opt.value);
                  if (opt.value === 'lancamento') set('bannerEspecial', true);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  state.tipoNovidade === opt.value
                    ? 'bg-revi-blue border-revi-blue text-white'
                    : 'bg-transparent border-gray-700 text-gray-400 hover:border-gray-500'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <Label required>Problema que resolve</Label>
          <Textarea
            value={state.problema}
            onChange={v => set('problema', v)}
            placeholder="ex: Lojistas perdiam vendas porque demoravam horas para responder no WhatsApp."
            rows={2}
            error={errors.problema}
          />
          {errors.problema && <p className="text-red-400 text-xs mt-1">{errors.problema}</p>}
        </div>

        <div>
          <Label>Para quem</Label>
          <div className="flex gap-2 flex-wrap">
            {PARA_QUEM_OPTIONS.map(opt => (
              <button
                key={opt.value}
                onClick={() => toggleParaQuem(opt.value)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  (state.paraQuem || []).includes(opt.value)
                    ? 'bg-revi-navy border-revi-blue text-revi-blue'
                    : 'bg-transparent border-gray-700 text-gray-400 hover:border-gray-500'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── CONTEÚDO ──────────────────────────── */}
      <SectionTitle>Conteúdo</SectionTitle>

      <div className="space-y-3">
        <div>
          <Label required>Benefício-chave (1 frase)</Label>
          <Input
            value={state.beneficioChave}
            onChange={v => set('beneficioChave', v)}
            placeholder="ex: Responda clientes no WhatsApp em segundos — sem digitar nada."
            error={errors.beneficioChave}
          />
          {errors.beneficioChave && <p className="text-red-400 text-xs mt-1">{errors.beneficioChave}</p>}
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <Label>Como funciona (3–5 bullets)</Label>
            {(state.comofunciona || []).length < 5 && (
              <button onClick={addBullet} className="text-xs text-revi-blue hover:text-blue-300">+ Adicionar</button>
            )}
          </div>
          <div className="space-y-2">
            {(state.comofunciona || []).map((b, i) => (
              <div key={i} className="flex gap-2 items-start">
                <span className="mt-2 text-xs text-gray-500 w-4 text-right flex-shrink-0">{i + 1}.</span>
                <Input
                  value={b}
                  onChange={v => updateBullet(i, v)}
                  placeholder={`Passo ${i + 1}...`}
                />
                {(state.comofunciona || []).length > 1 && (
                  <button onClick={() => removeBullet(i)} className="mt-2 text-gray-600 hover:text-red-400 text-xs flex-shrink-0">✕</button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <Label>Como ativar / usar</Label>
          <Textarea
            value={state.comoAtivar}
            onChange={v => set('comoAtivar', v)}
            placeholder="Disponível no painel da Revi — fale com seu CSM."
            rows={2}
          />
        </div>

        <div>
          <div className="flex items-center gap-2 mb-1">
            <Label>Métrica de impacto</Label>
            <span className="text-xs bg-yellow-900/40 text-yellow-400 border border-yellow-700/40 px-2 py-0.5 rounded-full">⚠ Não invente número</span>
          </div>
          {state.metricaImpacto && (
            <div className="mb-1 text-xs text-yellow-400 bg-yellow-900/20 border border-yellow-700/30 rounded px-2 py-1">
              Certifique-se de que este dado é real e verificado.
            </div>
          )}
          <Input
            value={state.metricaImpacto}
            onChange={v => set('metricaImpacto', v)}
            placeholder="Deixe vazio se não tiver dado real"
          />
        </div>

        <div>
          <Label>Link da documentação</Label>
          <Input
            value={state.linkDoc}
            onChange={v => set('linkDoc', v)}
            placeholder="https://docs.revi.com.br/..."
          />
        </div>
      </div>

      {/* ── EMAIL ──────────────────────────── */}
      <SectionTitle>Email</SectionTitle>

      <div className="space-y-3">
        <div>
          <Label>Modo</Label>
          <div className="flex gap-2">
            {[
              { value: 'single', label: 'Single-feature' },
              { value: 'roundup', label: 'Newsletter semanal' },
            ].map(opt => (
              <button
                key={opt.value}
                onClick={() => set('modoEmail', opt.value)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  state.modoEmail === opt.value
                    ? 'bg-revi-blue border-revi-blue text-white'
                    : 'bg-transparent border-gray-700 text-gray-400 hover:border-gray-500'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {state.modoEmail === 'roundup' && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Features secundárias</Label>
              <button onClick={addSecundaria} className="text-xs text-revi-blue hover:text-blue-300">+ Adicionar</button>
            </div>
            {(state.featuresSecundarias || []).map((f, i) => (
              <div key={i} className="bg-gray-800/50 rounded-md p-3 mb-2 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Feature #{i + 1}</span>
                  <button onClick={() => removeSecundaria(i)} className="text-xs text-gray-600 hover:text-red-400">✕</button>
                </div>
                <Input value={f.nome || ''} onChange={v => updateSecundaria(i, 'nome', v)} placeholder="Nome da feature" />
                <Input value={f.beneficio || ''} onChange={v => updateSecundaria(i, 'beneficio', v)} placeholder="Benefício em 1 frase" />
              </div>
            ))}
          </div>
        )}

        <div className="space-y-2">
          <Toggle
            checked={state.bannerEspecial}
            onChange={v => set('bannerEspecial', v)}
            label="Banner especial no topo"
          />
          {state.tipoNovidade === 'lancamento' && !state.bannerEspecial && (
            <p className="text-xs text-yellow-400">Sugerido para lançamentos grandes.</p>
          )}
          {state.bannerEspecial && (
            <Input
              value={state.textoBanner}
              onChange={v => set('textoBanner', v)}
              placeholder="🚀 Lançamento da semana"
            />
          )}
        </div>

        <div>
          <Label required>Assunto do email</Label>
          <Input
            value={state.assunto}
            onChange={v => set('assunto', v)}
            placeholder="ex: 🚀 Respostas automáticas no WhatsApp — já disponível"
            error={errors.assunto}
          />
          {errors.assunto && <p className="text-red-400 text-xs mt-1">{errors.assunto}</p>}
        </div>

        <div>
          <Label>Pré-cabeçalho (preheader)</Label>
          <Input
            value={state.preheader}
            onChange={v => set('preheader', v)}
            placeholder="Texto que aparece no preview do inbox..."
          />
        </div>

        <div>
          <Label>Saudação</Label>
          <Input
            value={state.saudacao}
            onChange={v => set('saudacao', v)}
            placeholder="Oi, {{primeiro_nome}}"
          />
        </div>

        {/* Seções opcionais */}
        <div>
          <Label>Seções opcionais</Label>
          <div className="space-y-2 mt-1">
            {[
              { key: 'heroImagem', label: 'Hero com imagem' },
              { key: 'comoFunciona', label: 'Bloco "Como funciona"' },
              { key: 'paraQuemBloco', label: 'Bloco "Para quem"' },
              { key: 'quote', label: 'Quote / depoimento' },
              { key: 'ctaPrincipal', label: 'CTA principal' },
              { key: 'ctaSecundario', label: 'CTA secundário' },
              { key: 'proximasNovidades', label: 'Bloco "Próximas novidades"' },
            ].map(s => (
              <Toggle
                key={s.key}
                checked={state.secoes[s.key]}
                onChange={v => setSecao(s.key, v)}
                label={s.label}
              />
            ))}
          </div>

          {/* Conditional extra fields */}
          {state.secoes.heroImagem && (
            <div className="mt-2">
              <Input
                value={state.secoes.heroImagemUrl}
                onChange={v => setSecao('heroImagemUrl', v)}
                placeholder="https://... (URL absoluta obrigatória)"
              />
              {state.secoes.heroImagemUrl && !/^https?:\/\//i.test(state.secoes.heroImagemUrl) && (
                <p className="text-yellow-400 text-xs mt-1">⚠ URL deve começar com https:// para funcionar em clientes de email.</p>
              )}
            </div>
          )}
          {state.secoes.quote && (
            <div className="mt-2 space-y-2 bg-gray-800/50 rounded-md p-3">
              <Textarea value={state.secoes.quoteTexto} onChange={v => setSecao('quoteTexto', v)} placeholder="Texto do depoimento..." rows={2} />
              <div className="flex gap-2">
                <Input value={state.secoes.quoteAutor} onChange={v => setSecao('quoteAutor', v)} placeholder="Autor" />
                <Input value={state.secoes.quoteCargo} onChange={v => setSecao('quoteCargo', v)} placeholder="Cargo / empresa" />
              </div>
            </div>
          )}
          {state.secoes.ctaPrincipal && (
            <div className="mt-2 space-y-2">
              <div className="flex gap-2">
                <Input value={state.secoes.ctaPrincipalTexto} onChange={v => setSecao('ctaPrincipalTexto', v)} placeholder="Texto do botão" />
                <Input value={state.secoes.ctaPrincipalUrl} onChange={v => setSecao('ctaPrincipalUrl', v)} placeholder="URL" />
              </div>
            </div>
          )}
          {state.secoes.ctaSecundario && (
            <div className="mt-2 space-y-2">
              <div className="flex gap-2">
                <Input value={state.secoes.ctaSecundarioTexto} onChange={v => setSecao('ctaSecundarioTexto', v)} placeholder="Texto do botão" />
                <Input value={state.secoes.ctaSecundarioUrl} onChange={v => setSecao('ctaSecundarioUrl', v)} placeholder="URL" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── ENTREGÁVEIS ──────────────────────────── */}
      <SectionTitle>Entregáveis</SectionTitle>

      <div className="space-y-2">
        {[
          { key: 'whatsapp', label: 'Card de WhatsApp' },
          { key: 'instagram', label: 'Post de Instagram' },
          { key: 'linkedin', label: 'Post de LinkedIn' },
          { key: 'blog', label: 'Briefing de blog' },
          { key: 'cardEstatico', label: 'Briefing de card estático' },
          { key: 'carrossel', label: `Briefing de carrossel${suggestCarrossel ? ' (sugerido ✓)' : ''}` },
        ].map(e => (
          <Toggle
            key={e.key}
            checked={state.entregaveis[e.key]}
            onChange={v => setEntregavel(e.key, v)}
            label={e.label}
          />
        ))}
        {suggestCarrossel && !state.entregaveis.carrossel && (
          <p className="text-xs text-yellow-400">
            Sugerido: feature com {(state.comofunciona || []).filter(b => b).length}+ passos ou lançamento grande.
          </p>
        )}
      </div>

      <div className="h-8" />
    </div>
  );
}
