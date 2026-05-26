import React, { useState, useCallback } from 'react';
import { generateEmailHTML } from '../generators/emailGenerator';
import { generateWhatsAppText, generateWhatsAppHTML } from '../generators/whatsappGenerator';
import { generateInstagramCopy, generateInstagramBriefing, generateLinkedInCopy, generateBlogBriefing } from '../generators/socialGenerator';
import { generateCardEstaticoBriefing, generateCarrosselBriefing } from '../generators/designGenerator';

const TABS = [
  { id: 'email', label: 'Email', icon: '✉' },
  { id: 'whatsapp', label: 'WhatsApp', icon: '💬' },
  { id: 'instagram', label: 'Instagram', icon: '📸' },
  { id: 'linkedin', label: 'LinkedIn', icon: '💼' },
  { id: 'blog', label: 'Blog', icon: '📝' },
  { id: 'card', label: 'Card', icon: '🎨' },
  { id: 'carrossel', label: 'Carrossel', icon: '🎠' },
];

const TONE_MAP = {
  lancamento: { label: 'Empolgado', color: 'bg-revi-green/10 text-revi-green border-revi-green/30' },
  melhoria: { label: 'Direto', color: 'bg-revi-blue/10 text-revi-blue border-revi-blue/40' },
  fix: { label: 'Sóbrio', color: 'bg-ink-2/10 text-ink-1 border-border' },
};

function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);
  return [copied, copy];
}

function CopyButton({ getText, label = 'Copiar' }) {
  const [copied, copy] = useCopy();
  return (
    <button
      onClick={() => copy(getText())}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150 ${
        copied
          ? 'bg-revi-green/15 text-revi-green border border-revi-green/30'
          : 'bg-surface-2 hover:bg-surface-3 text-ink-1 hover:text-ink-0 border border-border-subtle hover:border-border'
      }`}
    >
      {copied
        ? <><svg className="w-3 h-3" viewBox="0 0 20 20" fill="currentColor"><path d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4L8.5 12 15.3 5.3a1 1 0 0 1 1.4 0Z"/></svg> Copiado</>
        : <><svg className="w-3 h-3" viewBox="0 0 20 20" fill="currentColor"><path d="M7 3a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H7Zm-3 4v8a4 4 0 0 0 4 4h6a2 2 0 0 0 2-2H8a2 2 0 0 1-2-2V7H4Z"/></svg> {label}</>
      }
    </button>
  );
}

function DownloadButton({ getContent, filename, label = 'Baixar' }) {
  const handleDownload = () => {
    const blob = new Blob([getContent()], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <button onClick={handleDownload}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-revi-blue/10 text-revi-blue border border-revi-blue/30 hover:bg-revi-blue/20 hover:border-revi-blue/50 transition-all duration-150">
      <svg className="w-3 h-3" viewBox="0 0 20 20" fill="currentColor"><path d="M10 3a1 1 0 0 1 1 1v7.6l2.3-2.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L9 11.6V4a1 1 0 0 1 1-1Zm-6 13a1 1 0 0 1 1-1h10a1 1 0 0 1 0 2H5a1 1 0 0 1-1-1Z"/></svg>
      {label}
    </button>
  );
}

function PreSection({ children }) {
  return (
    <pre className="bg-surface-1 border border-border-subtle rounded-xl p-5 text-[13px] text-ink-1 leading-relaxed overflow-x-auto whitespace-pre-wrap break-words font-mono shadow-card">
      {children}
    </pre>
  );
}

function SubToggle({ options, active, onChange }) {
  return (
    <div className="flex items-center gap-0.5 bg-surface-2 border border-border-subtle rounded-lg p-0.5">
      {options.map(opt => (
        <button key={opt.value} onClick={() => onChange(opt.value)}
          className={`px-3 py-1 rounded-md text-xs font-medium transition-all duration-150 ${
            active === opt.value
              ? 'bg-surface-3 text-ink-0 shadow-sm'
              : 'text-ink-2 hover:text-ink-0'
          }`}>
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function TabHeader({ children, actions }) {
  return (
    <div className="flex items-center gap-3 px-5 py-3 border-b border-border-subtle bg-surface-1/50 backdrop-blur-sm flex-shrink-0">
      <div className="flex items-center gap-2 flex-1 min-w-0">{children}</div>
      <div className="flex items-center gap-2 flex-shrink-0">{actions}</div>
    </div>
  );
}

// ── EMAIL TAB ──────────────────────────────────────────────────────────────────
function EmailTab({ state }) {
  const html = generateEmailHTML(state);
  const [view, setView] = useState('preview');
  return (
    <div className="h-full flex flex-col">
      <TabHeader actions={<>
        <CopyButton getText={() => html} label="Copiar HTML" />
        <DownloadButton getContent={() => html} filename={`revi-email-${Date.now()}.html`} label=".html" />
      </>}>
        <SubToggle options={[{ value: 'preview', label: 'Preview' }, { value: 'html', label: 'HTML' }]} active={view} onChange={setView} />
        <span className="text-2xs text-ink-3 ml-auto">{html.length.toLocaleString('pt-BR')} caracteres</span>
      </TabHeader>
      <div className="flex-1 overflow-hidden bg-surface-0">
        {view === 'preview' ? (
          <div className="h-full p-4">
            <div className="h-full rounded-xl overflow-hidden border border-border-subtle shadow-panel bg-white">
              <iframe srcDoc={html} title="Email preview" className="w-full h-full border-0" sandbox="allow-same-origin" />
            </div>
          </div>
        ) : (
          <div className="h-full overflow-y-auto scrollbar-thin p-4">
            <PreSection>{html}</PreSection>
          </div>
        )}
      </div>
    </div>
  );
}

// ── WHATSAPP TAB ───────────────────────────────────────────────────────────────
function WhatsAppTab({ state }) {
  const text = generateWhatsAppText(state);
  const html = generateWhatsAppHTML(state);
  const [view, setView] = useState('preview');
  return (
    <div className="h-full flex flex-col">
      <TabHeader actions={<CopyButton getText={() => text} label="Copiar texto" />}>
        <SubToggle options={[{ value: 'preview', label: 'Preview' }, { value: 'texto', label: 'Texto' }]} active={view} onChange={setView} />
      </TabHeader>
      <div className="flex-1 overflow-hidden bg-surface-0">
        {view === 'preview' ? (
          <div className="h-full p-4">
            <div className="h-full rounded-xl overflow-hidden border border-border-subtle shadow-panel">
              <iframe srcDoc={html} title="WhatsApp preview" className="w-full h-full border-0" sandbox="allow-same-origin" />
            </div>
          </div>
        ) : (
          <div className="h-full overflow-y-auto scrollbar-thin p-4"><PreSection>{text}</PreSection></div>
        )}
      </div>
    </div>
  );
}

// ── INSTAGRAM TAB ──────────────────────────────────────────────────────────────
function InstagramTab({ state }) {
  const copy = generateInstagramCopy(state);
  const briefing = generateInstagramBriefing(state);
  const [view, setView] = useState('copy');
  const current = view === 'copy' ? copy : briefing;
  return (
    <div className="h-full flex flex-col">
      <TabHeader actions={<CopyButton getText={() => current} />}>
        <SubToggle options={[{ value: 'copy', label: 'Copy' }, { value: 'briefing', label: 'Briefing visual' }]} active={view} onChange={setView} />
      </TabHeader>
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4 bg-surface-0">
        <PreSection>{current}</PreSection>
      </div>
    </div>
  );
}

// ── LINKEDIN TAB ───────────────────────────────────────────────────────────────
function LinkedInTab({ state }) {
  const copy = generateLinkedInCopy(state);
  return (
    <div className="h-full flex flex-col">
      <TabHeader actions={<CopyButton getText={() => copy} />}>
        <span className="text-xs text-ink-1 font-medium">Post LinkedIn</span>
      </TabHeader>
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4 bg-surface-0">
        <PreSection>{copy}</PreSection>
      </div>
    </div>
  );
}

// ── BLOG TAB ───────────────────────────────────────────────────────────────────
function BlogTab({ state }) {
  const briefing = generateBlogBriefing(state);
  return (
    <div className="h-full flex flex-col">
      <TabHeader actions={<CopyButton getText={() => briefing} />}>
        <span className="text-xs text-ink-1 font-medium">Briefing de blog</span>
      </TabHeader>
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4 bg-surface-0">
        <PreSection>{briefing}</PreSection>
      </div>
    </div>
  );
}

// ── CARD ESTÁTICO TAB ──────────────────────────────────────────────────────────
function CardTab({ state }) {
  const briefing = generateCardEstaticoBriefing(state);
  return (
    <div className="h-full flex flex-col">
      <TabHeader actions={<CopyButton getText={() => briefing} />}>
        <span className="text-xs text-ink-1 font-medium">Briefing de card estático</span>
      </TabHeader>
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4 bg-surface-0">
        <PreSection>{briefing}</PreSection>
      </div>
    </div>
  );
}

// ── CARROSSEL TAB ──────────────────────────────────────────────────────────────
function CarrosselTab({ state }) {
  const result = generateCarrosselBriefing(state);
  const [view, setView] = useState('briefing');
  const [copied, copy] = useCopy();

  const handleDownloadJson = () => {
    const blob = new Blob([result.json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `revi-carrossel-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-full flex flex-col">
      <TabHeader actions={
        view === 'briefing'
          ? <CopyButton getText={() => result.text} />
          : <>
              <button onClick={() => copy(result.json)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  copied ? 'bg-revi-green/15 text-revi-green border border-revi-green/30'
                         : 'bg-surface-2 hover:bg-surface-3 text-ink-1 border border-border-subtle hover:border-border'
                }`}>
                {copied ? '✓ Copiado' : 'Copiar JSON'}
              </button>
              <button onClick={handleDownloadJson}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-revi-blue/10 text-revi-blue border border-revi-blue/30 hover:bg-revi-blue/20 transition-all">
                .json
              </button>
            </>
      }>
        <SubToggle options={[{ value: 'briefing', label: 'Briefing' }, { value: 'json', label: 'JSON' }]} active={view} onChange={setView} />
      </TabHeader>
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4 bg-surface-0">
        <PreSection>{view === 'briefing' ? result.text : result.json}</PreSection>
      </div>
    </div>
  );
}

// ── MAIN PREVIEW PANEL ────────────────────────────────────────────────────────
export default function PreviewPanel({ state }) {
  const [activeTab, setActiveTab] = useState('email');
  const tone = TONE_MAP[state.tipoNovidade] || TONE_MAP.melhoria;

  const visibleTabs = TABS.filter(tab => {
    if (tab.id === 'whatsapp') return state.entregaveis.whatsapp;
    if (tab.id === 'instagram') return state.entregaveis.instagram;
    if (tab.id === 'linkedin') return state.entregaveis.linkedin;
    if (tab.id === 'blog') return state.entregaveis.blog;
    if (tab.id === 'card') return state.entregaveis.cardEstatico;
    if (tab.id === 'carrossel') return state.entregaveis.carrossel;
    return true;
  });

  const activeVisible = visibleTabs.find(t => t.id === activeTab);
  const currentTab = activeVisible ? activeTab : 'email';

  return (
    <div className="h-full flex flex-col">
      {/* Top bar with tabs and tone badge */}
      <div className="flex items-center px-4 h-12 border-b border-border-subtle bg-surface-1/40 backdrop-blur-sm flex-shrink-0">
        <div className="flex items-center gap-0.5 overflow-x-auto scrollbar-thin flex-1">
          {visibleTabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-1.5 px-3 h-9 rounded-md text-xs font-medium whitespace-nowrap transition-all duration-150 ${
                currentTab === tab.id
                  ? 'text-ink-0 bg-surface-2'
                  : 'text-ink-2 hover:text-ink-0 hover:bg-surface-2/50'
              }`}>
              <span className="text-sm leading-none">{tab.icon}</span>
              {tab.label}
              {currentTab === tab.id && (
                <span className="absolute -bottom-px left-2 right-2 h-px bg-revi-blue" />
              )}
            </button>
          ))}
        </div>
        <div className="flex-shrink-0 pl-3 flex items-center gap-2">
          <span className="text-2xs text-ink-3">Tom:</span>
          <span className={`chip border ${tone.color}`}>{tone.label}</span>
        </div>
      </div>

      {/* Active tab content */}
      <div className="flex-1 overflow-hidden">
        {currentTab === 'email' && <EmailTab state={state} />}
        {currentTab === 'whatsapp' && <WhatsAppTab state={state} />}
        {currentTab === 'instagram' && <InstagramTab state={state} />}
        {currentTab === 'linkedin' && <LinkedInTab state={state} />}
        {currentTab === 'blog' && <BlogTab state={state} />}
        {currentTab === 'card' && <CardTab state={state} />}
        {currentTab === 'carrossel' && <CarrosselTab state={state} />}
      </div>
    </div>
  );
}
