import React, { useState } from 'react';
import { PLAYBOOK_STEPS } from './data/playbookData';
import { Header, NavTab } from './components/Header';
import { StepDetail } from './components/StepDetail';
import { CircadianQuiz } from './components/CircadianQuiz';
import { LymphaticTimer } from './components/LymphaticTimer';
import { ActionPlanTracker } from './components/ActionPlanTracker';
import { FinalSections } from './components/FinalSections';
import { AntiInflammatoryMenuBono } from './components/AntiInflammatoryMenuBono';
import { HabitsChecklistBono } from './components/HabitsChecklistBono';
import { AiConsultantModal } from './components/AiConsultantModal';
import { BookOpen, ChevronRight, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('playbook');
  const [selectedStepId, setSelectedStepId] = useState<number>(1);
  const [isAiOpen, setIsAiOpen] = useState(false);

  const currentStep = PLAYBOOK_STEPS.find((s) => s.id === selectedStepId) || PLAYBOOK_STEPS[0];

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 font-sans selection:bg-amber-500 selection:text-stone-950 flex flex-col">
      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAi={() => setIsAiOpen(true)}
      />

      {/* Hero Sub-Header / Quick Bar */}
      <div className="bg-stone-950/80 border-b border-stone-800 text-xs py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-stone-400">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Céfiro Bio-Piel • Ecosistema Digital Unificado</span>
          </div>
          <div className="flex items-center space-x-4">
            <span>Playbook Principal + 2 Bonos Exclusivos</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Sin cremas costosas ni tratamientos invasivos</span>
          </div>
        </div>
      </div>

      {/* Main Body Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'playbook' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Step Selection Sidebar (Desktop & Mobile Pills) */}
            <aside className="lg:col-span-3 space-y-3">
              <div className="p-4 bg-stone-950 rounded-2xl border border-stone-800">
                <h3 className="text-xs font-black text-amber-400 uppercase tracking-wider mb-3 flex items-center justify-between">
                  <span>ÍNDICE DE LOS 7 PASOS</span>
                  <span className="text-[10px] bg-stone-800 px-2 py-0.5 rounded text-stone-300">7 Pasos</span>
                </h3>

                <div className="space-y-1.5">
                  {PLAYBOOK_STEPS.map((step) => {
                    const isSelected = step.id === selectedStepId;
                    return (
                      <button
                        key={step.id}
                        onClick={() => setSelectedStepId(step.id)}
                        className={`w-full text-left p-3 rounded-xl text-xs font-medium transition-all flex items-center justify-between group cursor-pointer ${
                          isSelected
                            ? 'bg-amber-500 text-stone-950 font-extrabold shadow-md'
                            : 'bg-stone-900/80 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-800'
                        }`}
                      >
                        <div className="flex items-center space-x-2.5 overflow-hidden">
                          <span
                            className={`w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center shrink-0 ${
                              isSelected ? 'bg-stone-950 text-amber-300' : 'bg-stone-800 text-stone-400'
                            }`}
                          >
                            {step.id}
                          </span>
                          <span className="truncate">{step.shortTitle}</span>
                        </div>
                        <ChevronRight
                          className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                            isSelected ? 'text-stone-950 translate-x-0.5' : 'text-stone-600 group-hover:text-stone-400'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quick AI Help Box */}
              <div className="p-4 bg-gradient-to-br from-amber-950/40 to-stone-950 rounded-2xl border border-amber-800/30 text-xs text-amber-200/90 space-y-2">
                <div className="flex items-center space-x-1.5 font-bold text-amber-300">
                  <Sparkles className="w-4 h-4" />
                  <span>Autor: Carlos Arturo Diaz Donato</span>
                </div>
                <p className="text-[11px] leading-relaxed text-stone-300">
                  ¿Tienes alguna duda sobre tu piel o cómo adaptar un paso? Pregúntale a nuestro mentor.
                </p>
                <button
                  onClick={() => setIsAiOpen(true)}
                  className="w-full py-2 bg-amber-600 hover:bg-amber-500 text-stone-950 font-extrabold rounded-xl transition-colors text-center text-[11px] cursor-pointer"
                >
                  Consultar con Carlos Arturo Diaz Donato
                </button>
              </div>
            </aside>

            {/* Step Detail Reader */}
            <div className="lg:col-span-9">
              <StepDetail
                step={currentStep}
                totalSteps={PLAYBOOK_STEPS.length}
                onSelectStep={(id) => setSelectedStepId(id)}
              />
            </div>
          </div>
        )}

        {activeTab === 'bono1' && <AntiInflammatoryMenuBono />}

        {activeTab === 'bono2' && <HabitsChecklistBono />}

        {activeTab === 'quiz' && <CircadianQuiz />}

        {activeTab === 'timer' && <LymphaticTimer />}

        {activeTab === 'plan' && <ActionPlanTracker />}

        {activeTab === 'final' && <FinalSections />}
      </main>

      {/* Footer */}
      <footer className="bg-stone-950 border-t border-stone-800 py-8 px-4 text-center text-xs text-stone-500">
        <div className="max-w-7xl mx-auto space-y-2">
          <p className="font-bold text-stone-400">
            Céfiro Bio-Piel / Cellular Reset System © 2026 • Todos los derechos reservados
          </p>
          <p>
            "La verdadera belleza no se aplica por fuera, se recupera mientras duermes."
          </p>
        </div>
      </footer>

      {/* AI Consultant Modal */}
      <AiConsultantModal
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
        currentStepTitle={currentStep.title}
      />
    </div>
  );
}
