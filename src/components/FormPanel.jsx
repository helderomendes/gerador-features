import React from 'react';

const PARA_QUEM_OPTIONS = [
  { value: 'dono_loja', label: 'Dono de loja' },
  { value: 'gestor_marketing', label: 'Gestor de marketing' },
  { value: 'agencia', label: 'Agência' },
];

function Label({ children, required, hint }) {
  return (
    <div className="flex items-baseline justify-between mb-1.5">
      <label className="text-xs font-medium text-ink-1">
        {children}
        {required && <span className="text-revi-blue ml-1">*</span>}
      </label>
      {hint && <span className="text-2xs text-ink-3">{hint}</span>}
    </div>
  );
}

function Input({ value, onChange, placeholder, error }) {
  return (
    <input
      type="text"
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className={`input-base ${error ? 'input-error' : ''}`}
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
      className={`input-base resize-y leading-relaxed ${error ? 'input-error' : ''}`}
    />
  );
}

function SectionHeader({ icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-2.5 mt-7 mb-4 first:mt-0">
      <div className="w-6 h-6 rounded-md bg-surface-2 border border-border-subtle flex items-center justify-center text-revi-green text-xs">
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="text-[13px] font-semibold text-ink-0">{title}</h3>
        {subtitle && <p className="text-2xs text-ink-3 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}

function Toggle({ checked, onChange, label, description }) {
  return (
    <label className="flex items-start gap-3 cursor-pointer group py-1">
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative flex-shrink-0 mt-0.5 w-8 h-[18px] rounded-full transition-colors duration-200 ${
          checked ? 'bg-revi-blue' : 'bg-surface-3 group-hover:bg-border'
        }`}
      >
        <span className={`absolute top-[2px] w-[14px] h-[14px] bg-white rounded-full shadow-sm transition-transform duration-200 ${
          checked ? 'translate-x-[16px]' : 'translate-x-[2px]'
        }`} />
      </button>
      <div className="flex-1 min-w-0">
        <span className="text-sm text-ink-0 leading-tight">{label}</span>
        {description && <p className="text-2xs text-ink-3 mt-0.5">{description}</p>}
      </div>
    </label>
  );
}

function Chip({ active, onClick, children, variant = 'default' }) {
  const styles = active
    ? variant === 'green'
      ? 'bg-revi-green/10 border-revi-green/40 text-revi-green'
      : 'bg-revi-blue/10 border-revi-blue/50 text-revi-blue shadow-glow-blue'
    : 'bg-surface-2 border-border-subtle text-ink-1 hover:border-border hover:text-ink-0';
  return (
    <button
      type="button"
      onClick={onClick}
      className={`chip-selectable ${styles}`}
    >
      {children}
    </button>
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

  const suggestCarrossel = (state.comofunciona || []).filter(b => b && b.trim()).length >= 4 || state.tipoNovidade === 'lancamento';

  return (
    <div className="h-full overflow-y-auto scrollbar-thin">
      {/* Sticky sub-header */}
      <div className="sticky top-0 z-10 px-5 py-3.5 bg-surface-1/95 backdrop-blur-lg border-b border-border-subtle flex items-center justify-between">
        <div>
          <h2 className="text-[13px] font-semibold text-ink-0">Configurar feature</h2>
          <p className="text-2xs text-ink-3 mt-0.5">Preencha para gerar os entregáveis</p>
        </div>
        <button onClick={onClear} className="btn-ghost text-red-400/80 hover:text-red-400 hover:border-red-500/30 hover:bg-red-500/5">
          Limpar
        </button>
      </div>

      <div className="px-5 pb-10 pt-2">
        {/* IDENTIDADE */}
        <SectionHeader icon="◆" title="Identidade" subtitle="O essencial da feature" />

        <div className="space-y-4">
          <div>
            <Label required>Nome da feature</Label>
            <Input value={state.nome} onChange={v => set('nome', v)} placeholder="ex: Respostas com IA no WhatsApp" error={errors.nome} />
            {errors.nome && <p className="text-red-400 text-2xs mt-1.5">{errors.nome}</p>}
          </div>

          <div>
            <Label required>Tipo de novidade</Label>
            <div className="flex gap-1.5 flex-wrap">
              {[
                { value: 'lancamento', label: '🚀 Lançamento grande' },
                { value: 'melhoria', label: '✨ Melhoria' },
                { value: 'fix', label: '🔧 Fix relevante' },
              ].map(opt => (
                <Chip key={opt.value} active={state.tipoNovidade === opt.value} onClick={() => {
                  set('tipoNovidade', opt.value);
                  if (opt.value === 'lancamento') set('bannerEspecial', true);
                }}>
                  {opt.label}
                </Chip>
              ))}
            </div>
          </div>

          <div>
            <Label required>Problema que resolve</Label>
            <Textarea value={state.problema} onChange={v => set('problema', v)}
              placeholder="ex: Lojistas perdiam vendas porque demoravam horas para responder no WhatsApp."
              rows={2} error={errors.problema} />
            {errors.problema && <p className="text-red-400 text-2xs mt-1.5">{errors.problema}</p>}
          </div>

          <div>
            <Label>Para quem</Label>
            <div className="flex gap-1.5 flex-wrap">
              {PARA_QUEM_OPTIONS.map(opt => (
                <Chip key={opt.value} active={(state.paraQuem || []).includes(opt.value)} onClick={() => toggleParaQuem(opt.value)}>
                  {opt.label}
                </Chip>
              ))}
            </div>
          </div>
        </div>

        {/* CONTEÚDO */}
        <SectionHeader icon="✎" title="Conteúdo" subtitle="O que vai dentro de cada peça" />

        <div className="space-y-4">
          <div>
            <Label required>Benefício-chave</Label>
            <Input value={state.beneficioChave} onChange={v => set('beneficioChave', v)}
              placeholder="ex: Responda clientes no WhatsApp em segundos." error={errors.beneficioChave} />
            {errors.beneficioChave && <p className="text-red-400 text-2xs mt-1.5">{errors.beneficioChave}</p>}
          </div>

          <div>
            <Label hint={`${(state.comofunciona || []).length}/5`}>Como funciona</Label>
            <div className="space-y-2">
              {(state.comofunciona || []).map((b, i) => (
                <div key={i} className="flex gap-2 items-start group">
                  <div className="flex-shrink-0 mt-2 w-5 h-5 rounded-md bg-surface-2 border border-border-subtle flex items-center justify-center text-2xs font-semibold text-ink-2">
                    {i + 1}
                  </div>
                  <Input value={b} onChange={v => updateBullet(i, v)} placeholder={`Passo ${i + 1}...`} />
                  {(state.comofunciona || []).length > 1 && (
                    <button onClick={() => removeBullet(i)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity btn-icon flex-shrink-0 mt-1 hover:text-red-400">
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>
            {(state.comofunciona || []).length < 5 && (
              <button onClick={addBullet} className="mt-2 text-xs text-revi-blue hover:text-revi-blue/80 font-medium flex items-center gap-1">
                <span className="text-base leading-none">+</span> Adicionar passo
              </button>
            )}
          </div>

          <div>
            <Label>Como ativar / usar</Label>
            <Textarea value={state.comoAtivar} onChange={v => set('comoAtivar', v)}
              placeholder="Disponível no painel da Revi — fale com seu CSM." rows={2} />
          </div>

          <div>
            <Label hint="Só preencha com dado real">Métrica de impacto</Label>
            <Input value={state.metricaImpacto} onChange={v => set('metricaImpacto', v)}
              placeholder="Deixe vazio se não tiver dado verificado" />
            {state.metricaImpacto && (
              <div className="mt-2 flex items-start gap-2 px-3 py-2 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
                <span className="text-yellow-400 text-sm leading-tight">⚠</span>
                <p className="text-2xs text-yellow-200/90 leading-relaxed">
                  Certifique-se de que este dado é real e verificado. Não invente números.
                </p>
              </div>
            )}
          </div>

          <div>
            <Label>Link da documentação</Label>
            <Input value={state.linkDoc} onChange={v => set('linkDoc', v)} placeholder="https://docs.revi.com.br/..." />
          </div>
        </div>

        {/* EMAIL */}
        <SectionHeader icon="✉" title="Email" subtitle="Estrutura e seções" />

        <div className="space-y-4">
          <div>
            <Label>Modo</Label>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { value: 'single', label: 'Single-feature', desc: 'Foco em 1 novidade' },
                { value: 'roundup', label: 'Newsletter', desc: 'Roundup semanal' },
              ].map(opt => (
                <button key={opt.value} onClick={() => set('modoEmail', opt.value)}
                  className={`text-left p-3 rounded-lg border transition-all ${
                    state.modoEmail === opt.value
                      ? 'bg-revi-blue/5 border-revi-blue/50 shadow-glow-blue'
                      : 'bg-surface-2 border-border-subtle hover:border-border'
                  }`}>
                  <div className="text-sm font-medium text-ink-0">{opt.label}</div>
                  <div className="text-2xs text-ink-3 mt-0.5">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {state.modoEmail === 'roundup' && (
            <div>
              <Label hint={`${(state.featuresSecundarias || []).length} feature(s)`}>Features secundárias</Label>
              {(state.featuresSecundarias || []).length === 0 && (
                <button onClick={addSecundaria}
                  className="w-full py-6 rounded-lg border border-dashed border-border-subtle hover:border-revi-blue/50 hover:bg-revi-blue/5 transition-all text-sm text-ink-2 hover:text-revi-blue">
                  + Adicionar primeira feature
                </button>
              )}
              {(state.featuresSecundarias || []).map((f, i) => (
                <div key={i} className="bg-surface-2 border border-border-subtle rounded-lg p-3 mb-2 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xs font-semibold text-ink-2 uppercase tracking-wider">Feature #{i + 1}</span>
                    <button onClick={() => removeSecundaria(i)} className="btn-icon hover:text-red-400">✕</button>
                  </div>
                  <Input value={f.nome || ''} onChange={v => updateSecundaria(i, 'nome', v)} placeholder="Nome da feature" />
                  <Input value={f.beneficio || ''} onChange={v => updateSecundaria(i, 'beneficio', v)} placeholder="Benefício em 1 frase" />
                </div>
              ))}
              {(state.featuresSecundarias || []).length > 0 && (
                <button onClick={addSecundaria} className="text-xs text-revi-blue hover:text-revi-blue/80 font-medium flex items-center gap-1">
                  <span className="text-base leading-none">+</span> Adicionar feature
                </button>
              )}
            </div>
          )}

          <div className="card p-4 space-y-3">
            <Toggle checked={state.bannerEspecial} onChange={v => set('bannerEspecial', v)}
              label="Banner especial no topo"
              description="Faixa Electric Green com texto destacando o lançamento" />
            {state.tipoNovidade === 'lancamento' && !state.bannerEspecial && (
              <p className="text-2xs text-yellow-400/80 pl-11">→ Recomendado para lançamentos grandes</p>
            )}
            {state.bannerEspecial && (
              <Input value={state.textoBanner} onChange={v => set('textoBanner', v)} placeholder="🚀 Lançamento da semana" />
            )}
          </div>

          <div>
            <Label required>Assunto</Label>
            <Input value={state.assunto} onChange={v => set('assunto', v)}
              placeholder="ex: 🚀 Respostas automáticas no WhatsApp" error={errors.assunto} />
            {errors.assunto && <p className="text-red-400 text-2xs mt-1.5">{errors.assunto}</p>}
          </div>

          <div>
            <Label hint="Texto invisível no preview do inbox">Pré-cabeçalho</Label>
            <Input value={state.preheader} onChange={v => set('preheader', v)} placeholder="Apareceu no inbox preview..." />
          </div>

          <div>
            <Label>Saudação</Label>
            <Input value={state.saudacao} onChange={v => set('saudacao', v)} placeholder="Oi, {{primeiro_nome}}" />
          </div>

          {/* Seções opcionais */}
          <div className="card p-4">
            <div className="mb-3">
              <h4 className="text-xs font-semibold text-ink-0">Seções opcionais</h4>
              <p className="text-2xs text-ink-3 mt-0.5">Liga e desliga blocos do email</p>
            </div>
            <div className="space-y-2.5">
              {[
                { key: 'heroImagem', label: 'Hero com imagem' },
                { key: 'comoFunciona', label: 'Bloco "Como funciona"' },
                { key: 'paraQuemBloco', label: 'Bloco "Para quem"' },
                { key: 'quote', label: 'Quote / depoimento' },
                { key: 'ctaPrincipal', label: 'CTA principal' },
                { key: 'ctaSecundario', label: 'CTA secundário' },
                { key: 'proximasNovidades', label: 'Bloco "Próximas novidades"' },
              ].map(s => (
                <Toggle key={s.key} checked={state.secoes[s.key]} onChange={v => setSecao(s.key, v)} label={s.label} />
              ))}
            </div>

            {state.secoes.heroImagem && (
              <div className="mt-3 pt-3 border-t border-border-subtle">
                <Input value={state.secoes.heroImagemUrl} onChange={v => setSecao('heroImagemUrl', v)}
                  placeholder="https://... (URL absoluta)" />
                {state.secoes.heroImagemUrl && !/^https?:\/\//i.test(state.secoes.heroImagemUrl) && (
                  <p className="text-2xs text-yellow-400 mt-1.5">⚠ Use https:// — clientes de email exigem URL absoluta.</p>
                )}
              </div>
            )}
            {state.secoes.quote && (
              <div className="mt-3 pt-3 border-t border-border-subtle space-y-2">
                <Textarea value={state.secoes.quoteTexto} onChange={v => setSecao('quoteTexto', v)} placeholder="Texto do depoimento..." rows={2} />
                <div className="grid grid-cols-2 gap-2">
                  <Input value={state.secoes.quoteAutor} onChange={v => setSecao('quoteAutor', v)} placeholder="Autor" />
                  <Input value={state.secoes.quoteCargo} onChange={v => setSecao('quoteCargo', v)} placeholder="Cargo / empresa" />
                </div>
              </div>
            )}
            {state.secoes.ctaPrincipal && (
              <div className="mt-3 pt-3 border-t border-border-subtle">
                <p className="text-2xs text-ink-3 mb-2">CTA principal</p>
                <div className="grid grid-cols-2 gap-2">
                  <Input value={state.secoes.ctaPrincipalTexto} onChange={v => setSecao('ctaPrincipalTexto', v)} placeholder="Texto do botão" />
                  <Input value={state.secoes.ctaPrincipalUrl} onChange={v => setSecao('ctaPrincipalUrl', v)} placeholder="URL" />
                </div>
              </div>
            )}
            {state.secoes.ctaSecundario && (
              <div className="mt-3 pt-3 border-t border-border-subtle">
                <p className="text-2xs text-ink-3 mb-2">CTA secundário</p>
                <div className="grid grid-cols-2 gap-2">
                  <Input value={state.secoes.ctaSecundarioTexto} onChange={v => setSecao('ctaSecundarioTexto', v)} placeholder="Texto do botão" />
                  <Input value={state.secoes.ctaSecundarioUrl} onChange={v => setSecao('ctaSecundarioUrl', v)} placeholder="URL" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ENTREGÁVEIS */}
        <SectionHeader icon="◈" title="Entregáveis" subtitle="O que gerar além do email" />

        <div className="card p-4 space-y-2.5">
          {[
            { key: 'whatsapp', label: 'Card de WhatsApp', icon: '💬' },
            { key: 'instagram', label: 'Post de Instagram', icon: '📸' },
            { key: 'linkedin', label: 'Post de LinkedIn', icon: '💼' },
            { key: 'blog', label: 'Briefing de blog', icon: '📝' },
            { key: 'cardEstatico', label: 'Briefing de card estático', icon: '🎨' },
            { key: 'carrossel', label: 'Briefing de carrossel', icon: '🎠', suggested: suggestCarrossel },
          ].map(e => (
            <div key={e.key} className="flex items-center gap-3">
              <span className="text-base">{e.icon}</span>
              <div className="flex-1">
                <Toggle checked={state.entregaveis[e.key]} onChange={v => setEntregavel(e.key, v)} label={e.label} />
              </div>
              {e.suggested && !state.entregaveis[e.key] && (
                <span className="chip bg-revi-green/10 text-revi-green border border-revi-green/20">sugerido</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
