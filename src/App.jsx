import React, { useState, useEffect, useCallback } from 'react';
import FormPanel from './components/FormPanel.jsx';
import PreviewPanel from './components/PreviewPanel.jsx';
import { DEFAULT_STATE, EMPTY_STATE } from './defaultState.js';

const STORAGE_KEY = 'revi_feature_launcher_v1';

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed.data || null;
  } catch { return null; }
}

function saveToStorage(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ data, savedAt: new Date().toISOString() }));
  } catch {}
}

function getSavedAt() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw).savedAt || null;
  } catch { return null; }
}

function validate(state) {
  const errors = {};
  if (!state.nome?.trim()) errors.nome = 'Campo obrigatório';
  if (!state.problema?.trim()) errors.problema = 'Campo obrigatório';
  if (!state.beneficioChave?.trim()) errors.beneficioChave = 'Campo obrigatório';
  if (!state.assunto?.trim()) errors.assunto = 'Campo obrigatório';
  return errors;
}

function formatSavedAt(iso) {
  if (!iso) return null;
  try {
    return new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  } catch { return null; }
}

// Revi mark — abstract geometric icon
function ReviMark({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="8" fill="#001149" />
      <path d="M9 22V10h7.5a4 4 0 0 1 4 4 4 4 0 0 1-2.5 3.7L21 22h-3l-2.7-4H12v4H9Z" fill="#5EF750"/>
      <circle cx="16" cy="14" r="1.5" fill="#001149"/>
    </svg>
  );
}

export default function App() {
  const [state, setState] = useState(() => loadFromStorage() || DEFAULT_STATE);
  const [errors, setErrors] = useState({});
  const [savedAt, setSavedAt] = useState(getSavedAt);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  useEffect(() => {
    saveToStorage(state);
    setSavedAt(new Date().toISOString());
  }, [state]);

  const handleChange = useCallback((newState) => {
    setState(newState);
    const newErrors = validate(newState);
    setErrors(prev => {
      const next = {};
      Object.keys(prev).forEach(k => { if (newErrors[k]) next[k] = newErrors[k]; });
      return next;
    });
  }, []);

  const handleClear = useCallback(() => setShowClearConfirm(true), []);
  const confirmClear = useCallback(() => {
    setState(EMPTY_STATE);
    setErrors({});
    setShowClearConfirm(false);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Header — refined, with subtle bottom border */}
      <header className="flex items-center justify-between px-6 h-14 border-b border-border-subtle bg-surface-0/70 backdrop-blur-xl flex-shrink-0 z-10">
        <div className="flex items-center gap-3">
          <ReviMark />
          <div className="flex items-baseline gap-2.5">
            <span className="text-[15px] font-semibold text-ink-0 tracking-tight">Revi</span>
            <span className="text-ink-3 text-xs">/</span>
            <span className="text-[13px] text-ink-1 font-medium">Feature Launcher</span>
          </div>
          <span className="ml-2 chip bg-surface-2 text-ink-2 border border-border-subtle">
            <span className="w-1 h-1 rounded-full bg-revi-green" />
            beta
          </span>
        </div>
        <div className="flex items-center gap-4">
          {savedAt && (
            <div className="flex items-center gap-2 text-xs text-ink-2">
              <span className="w-1.5 h-1.5 rounded-full bg-revi-green animate-pulse-soft" />
              <span>Salvo às {formatSavedAt(savedAt)}</span>
            </div>
          )}
        </div>
      </header>

      {/* Split layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: form */}
        <aside className="w-[440px] flex-shrink-0 border-r border-border-subtle bg-surface-1/60 overflow-hidden flex flex-col">
          <FormPanel state={state} onChange={handleChange} errors={errors} onClear={handleClear} />
        </aside>

        {/* Right: preview */}
        <main className="flex-1 overflow-hidden bg-surface-0">
          <PreviewPanel state={state} />
        </main>
      </div>

      {/* Clear modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-surface-1 border border-border rounded-2xl p-6 max-w-sm w-full shadow-panel animate-slide-up">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 text-lg">⚠</div>
              <h3 className="text-base font-semibold text-ink-0">Limpar tudo?</h3>
            </div>
            <p className="text-sm text-ink-1 mb-6 leading-relaxed">
              O formulário será resetado para o estado vazio. Esta ação não pode ser desfeita.
            </p>
            <div className="flex gap-2">
              <button onClick={() => setShowClearConfirm(false)} className="flex-1 py-2 bg-surface-2 hover:bg-surface-3 text-ink-0 rounded-lg text-sm font-medium transition-colors border border-border-subtle">
                Cancelar
              </button>
              <button onClick={confirmClear} className="flex-1 py-2 bg-red-500/90 hover:bg-red-500 text-white rounded-lg text-sm font-medium transition-colors">
                Sim, limpar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
