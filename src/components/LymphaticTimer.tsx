import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, CheckCircle2, Heart, ShieldCheck, Sparkles } from 'lucide-react';

interface MassageStep {
  name: string;
  durationSeconds: number;
  instruction: string;
  pressure: string;
  direction: string;
}

const MASSAGE_STEPS: MassageStep[] = [
  {
    name: '1. Respiración Vagal Inicial',
    durationSeconds: 120, // 2 min
    instruction: 'Inhala en 4 segundos inflando el abdomen, exhala lentamente en 8 segundos. Suelta hombros y mandíbula.',
    pressure: 'Cero presión corporal',
    direction: 'Respiración diafragmática profunda'
  },
  {
    name: '2. Apertura de la Estación Clavicular (Términos)',
    durationSeconds: 180, // 3 min
    instruction: 'Coloca las yemas de los dedos sobre la fosa supraclavicular y realiza 10 bombeos circulares ultra-suaves.',
    pressure: '1/10 (Como rozar una pluma)',
    direction: 'Movimiento circular suave hacia abajo'
  },
  {
    name: '3. Barrido Mandibular y Óvalo Facial',
    durationSeconds: 300, // 5 min
    instruction: 'Aplica 3 gotas de escualano. Desliza suavemente los dedos desde el mentón siguiendo la mandíbula hacia el lóbulo.',
    pressure: '2/10 (Muy ligero)',
    direction: 'Desde la barbilla hacia las orejas'
  },
  {
    name: '4. Alisado Pómulos y Contorno Orbicular',
    durationSeconds: 180, // 3 min
    instruction: 'Pases horizontales lentos desde la comisura de la boca hacia las sienes. Sin traccionar la piel.',
    pressure: '2/10 (Glides rítmico)',
    direction: 'Desde el centro del rostro hacia afuera'
  },
  {
    name: '5. Descarga Cervical y Cierre Vagal',
    durationSeconds: 120, // 2 min
    instruction: 'Desliza suavemente desde la sien detrás de la oreja bajando por todo el cuello hasta la clavícula. Compresión tibia.',
    pressure: '1/10 (Vaciado final)',
    direction: 'Descendente continuo por el cuello'
  }
];

export const LymphaticTimer: React.FC = () => {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(MASSAGE_STEPS[0].durationSeconds);
  const [isActive, setIsActive] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      if (currentStepIdx + 1 < MASSAGE_STEPS.length) {
        const nextStep = currentStepIdx + 1;
        setCurrentStepIdx(nextStep);
        setTimeLeft(MASSAGE_STEPS[nextStep].durationSeconds);
      } else {
        setIsActive(false);
        setIsCompleted(true);
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, currentStepIdx]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setCurrentStepIdx(0);
    setTimeLeft(MASSAGE_STEPS[0].durationSeconds);
    setIsCompleted(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentStep = MASSAGE_STEPS[currentStepIdx];
  const totalDuration = MASSAGE_STEPS.reduce((acc, s) => acc + s.durationSeconds, 0);

  return (
    <div className="max-w-3xl mx-auto bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-10 border border-stone-800 shadow-2xl my-6">
      <div className="flex items-center justify-between mb-6 border-b border-stone-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-emerald-500/20 text-emerald-300 rounded-xl border border-emerald-500/30">
            <Heart className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">
              Timer Guiado: Drenaje Linfático y Cortisol Reset (15 min)
            </h2>
            <p className="text-xs text-stone-400">
              Protocolo mecanobiológico paso a paso para ejecutar antes de acostarte
            </p>
          </div>
        </div>

        <button
          onClick={resetTimer}
          className="flex items-center space-x-1.5 text-xs text-stone-400 hover:text-white transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reiniciar</span>
        </button>
      </div>

      {!isCompleted ? (
        <div className="space-y-6">
          {/* Main Timer Display */}
          <div className="bg-stone-950 p-6 sm:p-8 rounded-3xl border border-stone-800 text-center relative overflow-hidden">
            <div className="absolute top-3 right-3 px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-bold rounded-full border border-emerald-500/30">
              Paso {currentStepIdx + 1} de {MASSAGE_STEPS.length}
            </div>

            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-1">
              {currentStep.name}
            </span>

            <div className="text-5xl sm:text-6xl font-black text-white my-3 tracking-tight font-mono">
              {formatTime(timeLeft)}
            </div>

            <p className="text-sm sm:text-base text-stone-300 max-w-xl mx-auto mb-6 leading-relaxed">
              "{currentStep.instruction}"
            </p>

            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto text-xs text-stone-400 mb-6">
              <div className="bg-stone-900 p-2.5 rounded-xl border border-stone-800">
                <span className="text-amber-300 block font-bold">Presión:</span>
                {currentStep.pressure}
              </div>
              <div className="bg-stone-900 p-2.5 rounded-xl border border-stone-800">
                <span className="text-amber-300 block font-bold">Dirección:</span>
                {currentStep.direction}
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={toggleTimer}
                className={`flex items-center space-x-2 px-6 py-3 rounded-2xl text-sm font-bold shadow-lg transition-all ${
                  isActive
                    ? 'bg-amber-600 hover:bg-amber-500 text-slate-950'
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                }`}
              >
                {isActive ? (
                  <>
                    <Pause className="w-5 h-5" />
                    <span>Pausar Ritual</span>
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    <span>Iniciar Ritual (15 min)</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Sequence Steps List */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">
              Secuencia del Ritual de Drenaje Céfiro:
            </h4>
            {MASSAGE_STEPS.map((step, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl border text-xs flex items-center justify-between transition-all ${
                  idx === currentStepIdx
                    ? 'bg-amber-500/10 border-amber-500/50 text-amber-200'
                    : idx < currentStepIdx
                    ? 'bg-stone-950 border-stone-800 text-stone-500'
                    : 'bg-stone-800/40 border-stone-800 text-stone-400'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[11px] ${
                      idx === currentStepIdx
                        ? 'bg-amber-500 text-stone-950'
                        : idx < currentStepIdx
                        ? 'bg-stone-700 text-stone-300'
                        : 'bg-stone-800 text-stone-400'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="font-medium">{step.name}</span>
                </div>
                <span>{Math.floor(step.durationSeconds / 60)} min</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-8 bg-emerald-950/60 border border-emerald-700/60 rounded-3xl text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
          <h3 className="text-2xl font-extrabold text-white">¡Ritual de 15 Minutos Completado!</h3>
          <p className="text-sm text-emerald-200/90 max-w-md mx-auto">
            Has vaciado la linfa facial, activado el tono vagal y preparado tu piel para absorber la hidratación nocturna. Ahora aplica tus 2-3 gotas de escualano y pasa a posición de reposo en completa oscuridad.
          </p>
          <button
            onClick={resetTimer}
            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-colors"
          >
            Realizar Mañana Nuevamente
          </button>
        </div>
      )}
    </div>
  );
};
