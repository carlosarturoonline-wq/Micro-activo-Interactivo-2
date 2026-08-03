import React, { useState } from 'react';
import { Sparkles, Send, X, Bot, User, Loader2 } from 'lucide-react';

interface AiConsultantModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentStepTitle?: string;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const AiConsultantModal: React.FC<AiConsultantModalProps> = ({
  isOpen,
  onClose,
  currentStepTitle,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        '¡Hola! Soy Carlos Arturo Diaz Donato, autor de Céfiro Bio-Piel y tu mentor en Biología Cutánea y Reseteo Circadiano. ¿En qué puedo guiarte hoy sobre tu piel, el protocolo de cortisol o tu rutina de descanso?',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const res = await fetch('/api/ai/consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userQuery: userMsg,
          stepContext: currentStepTitle || 'Consulta General Céfiro',
        }),
      });

      const data = await res.json();
      if (data.reply) {
        setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content:
              'No pude procesar la consulta en este instante. Por favor intenta de nuevo en unos momentos.',
          },
        ]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Ocurrió un inconveniente de conexión. Revisa tu red e intenta de nuevo.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-stone-900 text-stone-100 w-full max-w-2xl rounded-3xl border border-stone-800 shadow-2xl flex flex-col h-[85vh] max-h-[650px] overflow-hidden">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-stone-950 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-500/20 text-amber-300 rounded-xl border border-amber-500/30">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm sm:text-base flex items-center space-x-1.5">
                <span>Autor: Carlos Arturo Diaz Donato</span>
                <span className="text-[10px] px-2 py-0.5 bg-amber-500/20 text-amber-300 rounded-full border border-amber-500/30">
                  Gemini 3.6 Flash
                </span>
              </h3>
              <p className="text-[11px] text-stone-400">
                Autor y Mentor en Biología Cutánea Nocturna y Ritmo Circadiano
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat History */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start space-x-3 ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.role === 'assistant' && (
                <div className="w-7 h-7 rounded-full bg-amber-600/30 text-amber-300 font-bold text-xs flex items-center justify-center shrink-0 mt-1 border border-amber-500/40">
                  C
                </div>
              )}

              <div
                className={`max-w-[80%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                  msg.role === 'user'
                    ? 'bg-amber-600 text-slate-950 font-medium rounded-tr-none'
                    : 'bg-stone-800 text-stone-200 border border-stone-700/80 rounded-tl-none'
                }`}
              >
                {msg.content}
              </div>

              {msg.role === 'user' && (
                <div className="w-7 h-7 rounded-full bg-stone-700 text-stone-300 font-bold text-xs flex items-center justify-center shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center space-x-2 text-xs text-amber-300 p-2">
              <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
              <span>Carlos Arturo Diaz Donato evaluando tu consulta fisiológica...</span>
            </div>
          )}
        </div>

        {/* Suggested Quick Prompts */}
        <div className="px-4 py-2 bg-stone-950 border-t border-stone-800/60 overflow-x-auto flex items-center space-x-2 text-[11px] text-stone-300">
          <span className="text-stone-500 shrink-0 font-medium">Sugeridos:</span>
          <button
            onClick={() => setInput('¿Puedo usar mi suero de niacinamida durante el protocolo?')}
            className="px-2.5 py-1 bg-stone-800 hover:bg-stone-700 rounded-lg text-stone-300 shrink-0 transition-colors"
          >
            Niacinamida y sueros
          </button>
          <button
            onClick={() => setInput('¿Qué hago si despierto con la cara muy hinchada por la mañana?')}
            className="px-2.5 py-1 bg-stone-800 hover:bg-stone-700 rounded-lg text-stone-300 shrink-0 transition-colors"
          >
            Edema matutino
          </button>
          <button
            onClick={() => setInput('¿Cómo sustituyo el escualano si tengo piel propensa al acné?')}
            className="px-2.5 py-1 bg-stone-800 hover:bg-stone-700 rounded-lg text-stone-300 shrink-0 transition-colors"
          >
            Piel acneica
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSend} className="p-3 sm:p-4 bg-stone-950 border-t border-stone-800 flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pregunta sobre tu piel, rutina de descanso o ingredientes..."
            className="flex-1 bg-stone-900 text-xs sm:text-sm text-stone-100 px-4 py-2.5 rounded-xl border border-stone-800 focus:outline-none focus:border-amber-500"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-2.5 bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-slate-950 rounded-xl transition-colors font-bold"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
