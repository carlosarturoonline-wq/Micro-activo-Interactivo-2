import React from 'react';
import {
  BookOpen,
  Sparkles,
  HeartHandshake,
  CheckSquare,
  Bot,
  ShieldCheck
} from 'lucide-react';
import { CefiroLogo } from './CefiroLogo';

interface HeaderProps {
  activeTab: 'playbook' | 'quiz' | 'timer' | 'plan' | 'final';
  setActiveTab: (tab: 'playbook' | 'quiz' | 'timer' | 'plan' | 'final') => void;
  onOpenAi: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenAi,
}) => {
  return (
    <header className="bg-stone-950 text-stone-100 border-b border-stone-800 sticky top-0 z-40 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Top Brand Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-stone-800/80">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <CefiroLogo variant="horizontal" size="md" theme="dark" />
            <div className="hidden sm:block h-8 w-px bg-stone-800" />
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-stone-100 tracking-tight">
                Playbook de Reseteo Celular Nocturno™
              </h1>
              <p className="text-xs text-[#A2B9A6] italic">
                "La verdadera belleza no se aplica por fuera, se recupera mientras duermes."
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={onOpenAi}
              className="flex items-center space-x-2 px-3.5 py-2 bg-stone-900 hover:bg-stone-800 text-[#A2B9A6] rounded-xl text-xs font-bold transition-all border border-[#A2B9A6]/30 shadow-sm"
            >
              <Bot className="w-4 h-4 text-[#A2B9A6]" />
              <span>Autor: Carlos Arturo Diaz Donato</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center space-x-1 sm:space-x-2 pt-3 overflow-x-auto text-xs font-bold scrollbar-none">
          <button
            onClick={() => setActiveTab('playbook')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
              activeTab === 'playbook'
                ? 'bg-amber-500 text-stone-950 font-black shadow'
                : 'text-stone-300 hover:bg-stone-900 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Los 7 Pasos del Playbook</span>
          </button>

          <button
            onClick={() => setActiveTab('quiz')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
              activeTab === 'quiz'
                ? 'bg-amber-500 text-stone-950 font-black shadow'
                : 'text-stone-300 hover:bg-stone-900 hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Test Diagnóstico Cortisol</span>
          </button>

          <button
            onClick={() => setActiveTab('timer')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
              activeTab === 'timer'
                ? 'bg-amber-500 text-stone-950 font-black shadow'
                : 'text-stone-300 hover:bg-stone-900 hover:text-white'
            }`}
          >
            <HeartHandshake className="w-4 h-4" />
            <span>Timer Drenaje 15 min</span>
          </button>

          <button
            onClick={() => setActiveTab('plan')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
              activeTab === 'plan'
                ? 'bg-amber-500 text-stone-950 font-black shadow'
                : 'text-stone-300 hover:bg-stone-900 hover:text-white'
            }`}
          >
            <CheckSquare className="w-4 h-4" />
            <span>Plan de Acción (7 Días)</span>
          </button>

          <button
            onClick={() => setActiveTab('final')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
              activeTab === 'final'
                ? 'bg-amber-500 text-stone-950 font-black shadow'
                : 'text-stone-300 hover:bg-stone-900 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Errores, Apps & Referencias</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
