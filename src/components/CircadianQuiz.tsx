import React, { useState } from 'react';
import { DIAGNOSTIC_QUIZ } from '../data/playbookData';
import { Sparkles, RotateCcw, AlertCircle, CheckCircle2 } from 'lucide-react';

export const CircadianQuiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [score, setScore] = useState<number | null>(null);

  const handleSelectOption = (points: number) => {
    const newAnswers = [...answers, points];
    setAnswers(newAnswers);

    if (currentQuestion + 1 < DIAGNOSTIC_QUIZ.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const totalPoints = newAnswers.reduce((acc, curr) => acc + curr, 0);
      setScore(totalPoints);
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setScore(null);
  };

  const getDiagnosis = (totalScore: number) => {
    if (totalScore <= 4) {
      return {
        nivel: 'Nivel Verde: Estrés Cutáneo Bajo / Buen Ritmo Circadiano',
        color: 'bg-emerald-900 text-emerald-100 border-emerald-700',
        mensaje:
          'Tu ritmo circadiano y barrera cutánea están en excelente equilibrio. Sigue el protocolo de 7 pasos para blindar tu firmeza y potenciar la luminosidad celular a 90 días.',
        focoPaso: 'Prioriza Paso 5 (Barrera Blindada) y Paso 7 (Mantenimiento).'
      };
    } else if (totalScore <= 10) {
      return {
        nivel: 'Nivel Ámbar: Cortisol Elevado Nocturno y Fatiga Intersticial',
        color: 'bg-amber-950 text-amber-100 border-amber-800',
        mensaje:
          'Tu piel está experimentando inflamación silente y deshidratación transepidérmica nocturna por interferencia con pantallas o digestión pesada.',
        focoPaso: 'Prioriza Paso 2 (Ventana de Oro) y Paso 3 (Ritual de Drenaje Linfático 15 min).'
      };
    } else {
      return {
        nivel: 'Nivel Rojo: Estrés Celular Severo y Destrucción Acelerada de Colágeno',
        color: 'bg-rose-950 text-rose-100 border-rose-800',
        mensaje:
          'Atención: Tu cuerpo está bloqueando la hormona de crecimiento nocturna (hGH) y destruyendo el colágeno por vasoconstricción periférica y glicación.',
        focoPaso: 'Requiere ejecución estricta del Plan de Acción de 7 Días comenzando hoy mismo.'
      };
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-10 border border-stone-800 shadow-2xl my-6">
      <div className="flex items-center justify-between mb-6 border-b border-stone-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-amber-500/20 text-amber-300 rounded-xl border border-amber-500/30">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">
              Test de Diagnóstico de Cortisol Cutáneo
            </h2>
            <p className="text-xs text-stone-400">
              Evaluación biométrica de la calidad del reseteo nocturno (5 Preguntas)
            </p>
          </div>
        </div>

        {score !== null && (
          <button
            onClick={handleReset}
            className="flex items-center space-x-1.5 text-xs text-stone-400 hover:text-white transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Repetir Test</span>
          </button>
        )}
      </div>

      {score === null ? (
        <div>
          {/* Progress bar */}
          <div className="w-full bg-stone-800 h-2 rounded-full mb-6 overflow-hidden">
            <div
              className="bg-gradient-to-r from-amber-500 to-orange-400 h-full transition-all duration-300"
              style={{
                width: `${((currentQuestion + 1) / DIAGNOSTIC_QUIZ.length) * 100}%`,
              }}
            />
          </div>

          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-2">
            Pregunta {currentQuestion + 1} de {DIAGNOSTIC_QUIZ.length}
          </span>

          <h3 className="text-lg font-bold text-stone-100 mb-6">
            {DIAGNOSTIC_QUIZ[currentQuestion].pregunta}
          </h3>

          <div className="space-y-3">
            {DIAGNOSTIC_QUIZ[currentQuestion].opciones.map((opcion, idx) => (
              <button
                key={idx}
                onClick={() => handleSelectOption(opcion.puntosCortisol)}
                className="w-full text-left p-4 bg-stone-800/80 hover:bg-stone-800 border border-stone-700/80 hover:border-amber-500/50 rounded-2xl transition-all text-xs sm:text-sm text-stone-200 hover:text-white flex items-center justify-between group"
              >
                <span>{opcion.texto}</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-amber-400 font-bold ml-2">
                  Seleccionar →
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {(() => {
            const diagnosis = getDiagnosis(score);
            return (
              <div className={`p-6 rounded-2xl border ${diagnosis.color} space-y-4`}>
                <div className="flex items-center space-x-3">
                  {score <= 4 ? (
                    <CheckCircle2 className="w-7 h-7 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertCircle className="w-7 h-7 text-amber-400 shrink-0" />
                  )}
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider opacity-80">
                      Puntaje de Cortisol Cutáneo: {score} / 20 Puntos
                    </span>
                    <h3 className="text-lg font-extrabold">{diagnosis.nivel}</h3>
                  </div>
                </div>

                <p className="text-sm leading-relaxed opacity-90">{diagnosis.mensaje}</p>

                <div className="p-4 bg-black/40 rounded-xl border border-white/10 text-xs font-semibold text-amber-200">
                  {diagnosis.focoPaso}
                </div>
              </div>
            );
          })()}

          <div className="p-5 bg-stone-800 rounded-2xl border border-stone-700 text-xs text-stone-300 space-y-2">
            <h4 className="font-bold text-amber-300 text-sm">Siguiente Paso Recomendado:</h4>
            <p>
              Comienza leyendo el <strong>Paso 1 del Playbook</strong> para entender la fisiología exacta de tu piel y aplica esta noche el <strong>Ritual de 15 Minutos de Drenaje Linfático</strong>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
