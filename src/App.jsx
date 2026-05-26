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
  } catch {
    return null;
  }
}

function saveToStorage(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ data, savedAt: new Date().toISOString() }));
  } catch {
    // localStorage may be full — fail silently
  }
}

function getSavedAt() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed.savedAt || null;
  } catch {
    return null;
  }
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
    const d = new Date(iso);
    return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  } catch {
    return null;
  }
}

export default function App() {
  const [state, setState] = useState(() => loadFromStorage() || DEFAULT_STATE);
  const [errors, setErrors] = useState({});
  const [savedAt, setSavedAt] = useState(getSavedAt);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Auto-save to localStorage on every state change
  useEffect(() => {
    saveToStorage(state);
    setSavedAt(new Date().toISOString());
  }, [state]);

  const handleChange = useCallback((newState) => {
    setState(newState);
    // Re-validate on change but only show errors for fields already touched
    const newErrors = validate(newState);
    setErrors(prev => {
      const next = {};
      Object.keys(prev).forEach(k => { if (newErrors[k]) next[k] = newErrors[k]; });
      return next;
    });
  }, []);

  const handleClear = useCallback(() => {
    setShowClearConfirm(true);
  }, []);

  const confirmClear = useCallback(() => {
    setState(EMPTY_STATE);
    setErrors({});
    setShowClearConfirm(false);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gray-950 text-gray-100 overflow-hidden">
      {/* Top bar */}
      <header className="flex items-center justify-between px-5 py-3 bg-revi-navy border-b border-gray-800 flex-shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold text-white tracking-tight">Revi</span>
          <span className="text-gray-500 text-sm">|</span>
          <span className="text-sm text-gray-300 font-medium">Feature Launcher</span>
        </div>
        <div className="flex items-center gap-3">
          {savedAt && (
            <span className="text-xs text-gray-500">
              Salvo às {formatSavedAt(savedAt)}
            </span>
          )}
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-revi-green animate-pulse" />
            <span className="text-xs text-gray-400">Auto-save ativo</span>
          </div>
        </div>
      </header>

      {/* Split-screen layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Form */}
        <div className="w-[420px] flex-shrink-0 border-r border-gray-800 bg-gray-900 overflow-hidden flex flex-col">
          <FormPanel
            state={state}
            onChange={handleChange}
            errors={errors}
            onClear={handleClear}
          />
        </div>

        {/* Right: Preview */}
        <div className="flex-1 overflow-hidden bg-gray-900">
          <PreviewPanel state={state} />
        </div>
      </div>

      {/* Clear confirmation modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 max-w-sm w-full shadow-2xl">
            <h3 className="text-base font-bold text-white mb-2">Limpar tudo?</h3>
            <p className="text-sm text-gray-400 mb-5">
              O formulário será resetado para o estado vazio. Esta ação não pode ser desfeita.
            </p>
            <div className="flex gap-3">
              <button
                onClick={confirmClear}
                className="flex-1 py-2 bg-red-700 hover:bg-red-600 text-white rounded-md text-sm font-semibold transition-colors"
              >
                Sim, limpar
              </button>
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-md text-sm font-semibold transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
