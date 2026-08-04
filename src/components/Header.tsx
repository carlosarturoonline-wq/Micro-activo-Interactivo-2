import React from 'react';
import {
  BookOpen,
  Sparkles,
  HeartHandshake,
  CheckSquare,
  Bot,
  ShieldCheck,
  Utensils,
  CalendarCheck
} from 'lucide-react';
import { CefiroLogo } from './CefiroLogo';

export type NavTab = 'playbook' | 'bono1' | 'bono2' | 'quiz' | 'timer' | 'plan' | 'final';

interface HeaderProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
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

        {/* Primary Navigation Tabs */}
        <div className="pt-3 space-y-2">
          {/* Top Level 3 Main Sections */}
          <nav className="flex items-center space-x-2 overflow-x-auto text-xs font-bold scrollbar-none pb-1">
            <button
              onClick={() => setActiveTab('playbook')}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'playbook' || activeTab === 'quiz' || activeTab === 'timer' || activeTab === 'plan' || activeTab === 'final'
                  ? 'bg-[#A2B9A6] text-stone-950 font-black shadow-lg ring-2 ring-[#A2B9A6]/30'
                  : 'bg-stone-900 text-stone-300 hover:bg-stone-800 hover:text-white border border-stone-800'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>📖 Playbook Principal (7 Pasos)</span>
            </button>

            <button
              onClick={() => setActiveTab('bono1')}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'bono1'
                  ? 'bg-amber-500 text-stone-950 font-black shadow-lg ring-2 ring-amber-500/30'
                  : 'bg-stone-900 text-stone-300 hover:bg-stone-800 hover:text-white border border-stone-800'
              }`}
            >
              <Utensils className="w-4 h-4" />
              <span>🥗 Bono #1: Menú Nocturno Anti-Inflamatorio</span>
            </button>

            <button
              onClick={() => setActiveTab('bono2')}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'bono2'
                  ? 'bg-emerald-500 text-stone-950 font-black shadow-lg ring-2 ring-emerald-500/30'
                  : 'bg-stone-900 text-stone-300 hover:bg-stone-800 hover:text-white border border-stone-800'
              }`}
            >
              <CalendarCheck className="w-4 h-4" />
              <span>📊 Bono #2: Checklist de Hábitos a 90 Días</span>
            </button>
          </nav>

          {/* Secondary Sub-Tool Pills when Playbook area is active */}
          {(activeTab === 'playbook' || activeTab === 'quiz' || activeTab === 'timer' || activeTab === 'plan' || activeTab === 'final') && (
            <div className="flex items-center space-x-1 sm:space-x-2 pt-1 border-t border-stone-800/60 overflow-x-auto text-[11px] font-semibold scrollbar-none">
              <span className="text-stone-400 uppercase text-[10px] font-bold px-1 hidden sm:inline">Herramientas:</span>
              
              <button
                onClick={() => setActiveTab('playbook')}
                className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg transition-all whitespace-nowrap ${
                  activeTab === 'playbook'
                    ? 'bg-stone-800 text-[#A2B9A6] font-bold border border-[#A2B9A6]/30'
                    : 'text-stone-400 hover:bg-stone-900 hover:text-stone-200'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Pasos 1-7</span>
              </button>

              <button
                onClick={() => setActiveTab('quiz')}
                className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg transition-all whitespace-nowrap ${
                  activeTab === 'quiz'
                    ? 'bg-stone-800 text-amber-400 font-bold border border-amber-500/30'
                    : 'text-stone-400 hover:bg-stone-900 hover:text-stone-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Test Cortisol</span>
              </button>

              <button
                onClick={() => setActiveTab('timer')}
                className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg transition-all whitespace-nowrap ${
                  activeTab === 'timer'
                    ? 'bg-stone-800 text-amber-400 font-bold border border-amber-500/30'
                    : 'text-stone-400 hover:bg-stone-900 hover:text-stone-200'
                }`}
              >
                <HeartHandshake className="w-3.5 h-3.5" />
                <span>Timer 15m</span>
              </button>

              <button
                onClick={() => setActiveTab('plan')}
                className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg transition-all whitespace-nowrap ${
                  activeTab === 'plan'
                    ? 'bg-stone-800 text-amber-400 font-bold border border-amber-500/30'
                    : 'text-stone-400 hover:bg-stone-900 hover:text-stone-200'
                }`}
              >
                <CheckSquare className="w-3.5 h-3.5" />
                <span>Plan 7 Días</span>
              </button>

              <button
                onClick={() => setActiveTab('final')}
                className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg transition-all whitespace-nowrap ${
                  activeTab === 'final'
                    ? 'bg-stone-800 text-amber-400 font-bold border border-amber-500/30'
                    : 'text-stone-400 hover:bg-stone-900 hover:text-stone-200'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Errores & Apps</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

