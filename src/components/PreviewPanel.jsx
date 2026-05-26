import React, { useState, useCallback } from 'react';
import { generateEmailHTML } from '../generators/emailGenerator';
import { generateWhatsAppText, generateWhatsAppHTML } from '../generators/whatsappGenerator';
import { generateInstagramCopy, generateInstagramBriefing, generateLinkedInCopy, generateBlogBriefing } from '../generators/socialGenerator';
import { generateCardEstaticoBriefing, generateCarrosselBriefing } from '../generators/designGenerator';

const TABS = [
  { id: 'email', label: 'Email' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'blog', label: 'Blog' },
  { id: 'card', label: 'Card estático' },
  { id: 'carrossel', label: 'Carrossel' },
];

const TONE_MAP = {
  lancamento: { label: 'Empolgado', color: 'bg-revi-green text-revi-navy' },
  melhoria: { label: 'Direto', color: 'bg-revi-blue text-white' },
  fix: { label: 'Sóbrio', color: 'bg-gray-600 text-white' },
};

function CopyButton({ getText, label = 'Copiar' }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(getText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback for older browsers
      const el = document.createElement('textarea');
      el.value = getText();
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [getText]);
  return (
    <button
      onClick={handleCopy}
      className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${
        copied ? 'bg-revi-green text-revi-navy' : 'bg-gray-700 hover:bg-gray-600 text-white'
      }`}
    >
      {copied ? '✓ Copiado!' : label}
    </button>
  );
}

function DownloadButton({ getContent, filename, label = 'Baixar .html' }) {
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
    <button
      onClick={handleDownload}
      className="px-3 py-1.5 rounded text-xs font-semibold bg-revi-navy border border-revi-blue text-revi-blue hover:bg-revi-blue hover:text-white transition-colors"
    >
      {label}
    </button>
  );
}

function PreSection({ children }) {
  return (
    <pre className="bg-gray-950 border border-gray-800 rounded-md p-4 text-xs text-gray-300 leading-relaxed overflow-x-auto whitespace-pre-wrap break-words">
      {children}
    </pre>
  );
}

// ── EMAIL TAB ──────────────────────────────────────────────────────────────────
function EmailTab({ state }) {
  const html = generateEmailHTML(state);
  const [view, setView] = useState('preview');
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-2 p-3 border-b border-gray-800 bg-gray-900">
        <div className="flex gap-1 bg-gray-800 rounded-md p-0.5">
          {['preview', 'html'].map(v => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors ${view === v ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'}`}
            >
              {v === 'preview' ? 'Preview' : 'Código HTML'}
            </button>
          ))}
        </div>
        <div className="ml-auto flex gap-2">
          <CopyButton getText={() => html} label="Copiar HTML" />
          <DownloadButton getContent={() => html} filename={`revi-email-${Date.now()}.html`} />
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        {view === 'preview' ? (
          <iframe
            srcDoc={html}
            title="Email preview"
            className="w-full h-full border-0"
            sandbox="allow-same-origin"
          />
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
      <div className="flex items-center gap-2 p-3 border-b border-gray-800 bg-gray-900">
        <div className="flex gap-1 bg-gray-800 rounded-md p-0.5">
          {['preview', 'texto'].map(v => (
            <button key={v} onClick={() => setView(v)}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors ${view === v ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'}`}>
              {v === 'preview' ? 'Preview' : 'Texto'}
            </button>
          ))}
        </div>
        <div className="ml-auto">
          <CopyButton getText={() => text} label="Copiar texto" />
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        {view === 'preview' ? (
          <iframe srcDoc={html} title="WhatsApp preview" className="w-full h-full border-0" sandbox="allow-same-origin" />
        ) : (
          <div className="h-full overflow-y-auto scrollbar-thin p-4">
            <PreSection>{text}</PreSection>
          </div>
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
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-2 p-3 border-b border-gray-800 bg-gray-900">
        <div className="flex gap-1 bg-gray-800 rounded-md p-0.5">
          {['copy', 'briefing'].map(v => (
            <button key={v} onClick={() => setView(v)}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors ${view === v ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'}`}>
              {v === 'copy' ? 'Copy' : 'Briefing visual'}
            </button>
          ))}
        </div>
        <div className="ml-auto">
          <CopyButton getText={() => view === 'copy' ? copy : briefing} />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
        <PreSection>{view === 'copy' ? copy : briefing}</PreSection>
      </div>
    </div>
  );
}

// ── LINKEDIN TAB ───────────────────────────────────────────────────────────────
function LinkedInTab({ state }) {
  const copy = generateLinkedInCopy(state);
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-2 p-3 border-b border-gray-800 bg-gray-900">
        <span className="text-xs text-gray-400 font-medium">Post LinkedIn</span>
        <div className="ml-auto">
          <CopyButton getText={() => copy} />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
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
      <div className="flex items-center gap-2 p-3 border-b border-gray-800 bg-gray-900">
        <span className="text-xs text-gray-400 font-medium">Briefing de blog</span>
        <div className="ml-auto">
          <CopyButton getText={() => briefing} />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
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
      <div className="flex items-center gap-2 p-3 border-b border-gray-800 bg-gray-900">
        <span className="text-xs text-gray-400 font-medium">Briefing de card estático</span>
        <div className="ml-auto">
          <CopyButton getText={() => briefing} />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
        <PreSection>{briefing}</PreSection>
      </div>
    </div>
  );
}

// ── CARROSSEL TAB ──────────────────────────────────────────────────────────────
function CarrosselTab({ state }) {
  const result = generateCarrosselBriefing(state);
  const [view, setView] = useState('briefing');

  const [copiedJson, setCopiedJson] = useState(false);
  const handleCopyJson = async () => {
    await navigator.clipboard.writeText(result.json);
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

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
      <div className="flex items-center gap-2 p-3 border-b border-gray-800 bg-gray-900">
        <div className="flex gap-1 bg-gray-800 rounded-md p-0.5">
          {['briefing', 'json'].map(v => (
            <button key={v} onClick={() => setView(v)}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors ${view === v ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'}`}>
              {v === 'briefing' ? 'Briefing' : 'JSON para designer'}
            </button>
          ))}
        </div>
        <div className="ml-auto flex gap-2">
          {view === 'briefing'
            ? <CopyButton getText={() => result.text} />
            : <>
                <button onClick={handleCopyJson} className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${copiedJson ? 'bg-revi-green text-revi-navy' : 'bg-gray-700 hover:bg-gray-600 text-white'}`}>
                  {copiedJson ? '✓ Copiado!' : 'Copiar JSON'}
                </button>
                <button onClick={handleDownloadJson} className="px-3 py-1.5 rounded text-xs font-semibold bg-revi-navy border border-revi-blue text-revi-blue hover:bg-revi-blue hover:text-white transition-colors">
                  Baixar JSON
                </button>
              </>
          }
        </div>
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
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
    return true; // email always visible
  });

  // If active tab becomes hidden, reset to email
  const activeVisible = visibleTabs.find(t => t.id === activeTab);
  const currentTab = activeVisible ? activeTab : 'email';

  return (
    <div className="h-full flex flex-col bg-gray-900">
      {/* Tabs + tone badge */}
      <div className="flex items-center gap-1 px-3 pt-2 border-b border-gray-800 overflow-x-auto scrollbar-thin flex-shrink-0">
        <div className="flex gap-0.5 flex-shrink-0">
          {visibleTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors border-b-2 ${
                currentTab === tab.id
                  ? 'border-revi-blue text-white'
                  : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="ml-auto pl-2 flex-shrink-0 pb-1">
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${tone.color}`}>
            Tom: {tone.label}
          </span>
        </div>
      </div>

      {/* Content */}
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
