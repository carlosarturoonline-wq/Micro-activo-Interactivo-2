import React, { useState } from 'react';
import { StepData } from '../types';
import { InteractiveDiagram } from './InteractiveDiagram';
import {
  CheckCircle2,
  BookOpen,
  Youtube,
  Lightbulb,
  AlertTriangle,
  Award,
  ArrowRight,
  ArrowLeft,
  Copy,
  Check,
  Palette,
  Target,
  Sparkles
} from 'lucide-react';

interface StepDetailProps {
  step: StepData;
  totalSteps: number;
  onSelectStep: (stepId: number) => void;
}

export const StepDetail: React.FC<StepDetailProps> = ({
  step,
  totalSteps,
  onSelectStep,
}) => {
  const [copied, setCopied] = useState(false);
  const [exerciseDone, setExerciseDone] = useState(false);
  const [exerciseNote, setExerciseNote] = useState('');

  const handleCopyStepText = () => {
    const textToCopy = `
=== ${step.title.toUpperCase()} ===
Propuesta de Valor: ${step.propuestaValor}

1. JUSTIFICACIÓN CIENTÍFICA:
${step.justificacionCientifica.datosCifras.map((d) => `• ${d}`).join('\n')}
${step.justificacionCientifica.explicacion}

2. DEFINICIÓN CONCEPTUAL PROFUNDA:
Mecanismo: ${step.definicionConceptual.mecanismo}
Impacto Cutáneo: ${step.definicionConceptual.impactoCutaneo}

3. FUNDAMENTO PRÁCTICO:
${step.fundamentoPractico}

4. MATRIZ DE EJECUCIÓN (HACER / SABER / TENER / APRENDER):
- HACER: ${step.matrizEjecucion.hacer.join('; ')}
- SABER: ${step.matrizEjecucion.saber.join('; ')}
- TENER: ${step.matrizEjecucion.tener.join('; ')}
- APRENDER: ${step.matrizEjecucion.aprender.join('; ')}

5. CASO DE ÉXITO:
Perfil: ${step.casoExito.perfil}
Intervención: ${step.casoExito.intervencion}
Resultado: ${step.casoExito.resultado}

6. CASO DE FRACASO:
Perfil: ${step.casoFracaso.perfil}
Error: ${step.casoFracaso.errorCometido}
Lección: ${step.casoFracaso.leccion}

7. EJERCICIO PRÁCTICO:
${step.ejercicioPractico.nombre}
Instrucciones: ${step.ejercicioPractico.instrucciones.join(' | ')}

8. RECURSO CANVA RECOMENDADO:
${step.descripcionElementoVisual.tituloCanva}
Paleta: ${step.descripcionElementoVisual.paletaRecomendada}
`.trim();

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto bg-stone-50 text-stone-900 rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-xl my-6">
      {/* Top Bar with Step Navigation and Copy Tool */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stone-200">
        <div className="flex items-center space-x-2">
          <span className="px-3 py-1 bg-stone-900 text-amber-300 text-xs font-black uppercase tracking-wider rounded-full">
            Paso {step.id} de {totalSteps}
          </span>
          <span className="text-xs text-stone-500 font-medium">
            Céfiro Bio-Piel / Cellular Reset System
          </span>
        </div>

        <button
          onClick={handleCopyStepText}
          className="flex items-center space-x-2 px-3.5 py-1.5 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-xl text-xs font-semibold transition-colors"
          title="Copiar texto del paso"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? '¡Copiado al Portapapeles!' : 'Copiar Texto del Paso'}</span>
        </button>
      </div>

      {/* 1. TÍTULO DEL PASO Y PROPUESTA DE VALOR */}
      <div className="mt-6 mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight leading-tight">
          {step.title}
        </h1>
        <div className="mt-4 p-4 sm:p-5 bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-600 rounded-r-2xl shadow-sm">
          <span className="text-xs font-black text-amber-800 uppercase tracking-widest block mb-1">
            Propuesta de Valor de este Paso:
          </span>
          <p className="text-sm sm:text-base text-stone-800 font-medium italic">
            "{step.propuestaValor}"
          </p>
        </div>
      </div>

      {/* Interactive Visual Diagram Component */}
      <InteractiveDiagram stepId={step.id} />

      {/* 2. JUSTIFICACIÓN CIENTÍFICA */}
      <section className="my-8">
        <div className="flex items-center space-x-2 mb-3">
          <BookOpen className="w-5 h-5 text-amber-700" />
          <h3 className="text-lg font-bold text-stone-900">1. Justificación Científica y Datos Clínicos</h3>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-4">
          <ul className="space-y-2">
            {step.justificacionCientifica.datosCifras.map((dato, i) => (
              <li key={i} className="flex items-start space-x-3 text-sm text-stone-800">
                <span className="w-2 h-2 rounded-full bg-amber-600 mt-2 shrink-0" />
                <span>{dato}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-stone-700 pt-2 border-t border-stone-100 leading-relaxed">
            <strong>Análisis Fisiológico:</strong> {step.justificacionCientifica.explicacion}
          </p>
        </div>
      </section>

      {/* 3. DEFINICIÓN CONCEPTUAL PROFUNDA */}
      <section className="my-8">
        <div className="flex items-center space-x-2 mb-3">
          <Sparkles className="w-5 h-5 text-amber-700" />
          <h3 className="text-lg font-bold text-stone-900">2. Definición Conceptual Profunda</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-stone-900 text-stone-100 p-5 rounded-2xl">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
              Mecanismo Biológico Subyacente
            </span>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              {step.definicionConceptual.mecanismo}
            </p>
          </div>
          <div className="bg-amber-950 text-amber-50 p-5 rounded-2xl border border-amber-900">
            <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block mb-1">
              Impacto Cutáneo Visible
            </span>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
              {step.definicionConceptual.impactoCutaneo}
            </p>
          </div>
        </div>
      </section>

      {/* 4. FUNDAMENTO PARA LA IMPLEMENTACIÓN PRÁCTICA */}
      <section className="my-8">
        <div className="flex items-center space-x-2 mb-3">
          <Target className="w-5 h-5 text-amber-700" />
          <h3 className="text-lg font-bold text-stone-900">3. Fundamento para la Implementación Práctica</h3>
        </div>
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-950 text-sm sm:text-base leading-relaxed">
          {step.fundamentoPractico}
        </div>
      </section>

      {/* 5. QUÉ HACER, SABER, TENER Y APRENDER (Matriz de ejecución) */}
      <section className="my-8">
        <div className="flex items-center space-x-2 mb-4">
          <Award className="w-5 h-5 text-amber-700" />
          <h3 className="text-lg font-bold text-stone-900">4. Matriz de Ejecución Directa (HACER / SABER / TENER / APRENDER)</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* HACER */}
          <div className="bg-white p-5 rounded-2xl border-t-4 border-emerald-600 shadow-sm">
            <h4 className="text-xs font-black uppercase text-emerald-800 tracking-wider mb-2">
              ✓ QUÉ HACER (Acciones Inmediatas)
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-800">
              {step.matrizEjecucion.hacer.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* SABER */}
          <div className="bg-white p-5 rounded-2xl border-t-4 border-amber-600 shadow-sm">
            <h4 className="text-xs font-black uppercase text-amber-800 tracking-wider mb-2">
              💡 QUÉ SABER (Conceptos Clave)
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-800">
              {step.matrizEjecucion.saber.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* TENER */}
          <div className="bg-white p-5 rounded-2xl border-t-4 border-indigo-600 shadow-sm">
            <h4 className="text-xs font-black uppercase text-indigo-800 tracking-wider mb-2">
              📦 QUÉ TENER (Recursos / Elementos)
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-800">
              {step.matrizEjecucion.tener.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-indigo-600 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* APRENDER */}
          <div className="bg-white p-5 rounded-2xl border-t-4 border-purple-600 shadow-sm">
            <h4 className="text-xs font-black uppercase text-purple-800 tracking-wider mb-2">
              🧠 QUÉ APRENDER (Nuevos Hábitos)
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-800">
              {step.matrizEjecucion.aprender.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-purple-600 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. CASO DE ESTUDIO EXITOSO & 7. CASO DE FRACASO */}
      <section className="my-8">
        <h3 className="text-lg font-bold text-stone-900 mb-4">5. Casos de Estudio de Referencia</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Éxito */}
          <div className="bg-emerald-900 text-emerald-50 p-5 rounded-2xl border border-emerald-800 shadow-md">
            <div className="flex items-center space-x-2 text-emerald-300 font-bold text-xs uppercase mb-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Caso de Éxito de Transformación</span>
            </div>
            <h5 className="font-bold text-white text-sm mb-1">{step.casoExito.perfil}</h5>
            <p className="text-xs text-emerald-200/90 mb-3">
              <strong>Situación Inicial:</strong> {step.casoExito.situacionInicial}
            </p>
            <div className="p-3 bg-emerald-950/80 rounded-xl text-xs space-y-1.5 border border-emerald-700/50">
              <p><strong>Intervención:</strong> {step.casoExito.intervencion}</p>
              <p className="text-emerald-300 font-medium">
                <strong>Resultado:</strong> {step.casoExito.resultado}
              </p>
            </div>
          </div>

          {/* Fracaso */}
          <div className="bg-rose-950 text-rose-50 p-5 rounded-2xl border border-rose-900 shadow-md">
            <div className="flex items-center space-x-2 text-rose-300 font-bold text-xs uppercase mb-2">
              <AlertTriangle className="w-4 h-4" />
              <span>Caso de Fracaso (Error a Evitar)</span>
            </div>
            <h5 className="font-bold text-white text-sm mb-1">{step.casoFracaso.perfil}</h5>
            <p className="text-xs text-rose-200/90 mb-3">
              <strong>Error Cometido:</strong> {step.casoFracaso.errorCometido}
            </p>
            <div className="p-3 bg-stone-900 rounded-xl text-xs space-y-1.5 border border-rose-800/50">
              <p><strong>Consecuencia:</strong> {step.casoFracaso.consecuencia}</p>
              <p className="text-amber-300 font-medium">
                <strong>Lección Clave:</strong> {step.casoFracaso.leccion}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. EJERCICIO PRÁCTICO PARA EJECUTAR LO APRENDIDO */}
      <section className="my-8 p-6 bg-gradient-to-br from-amber-500/10 via-stone-100 to-amber-100/50 rounded-2xl border border-amber-300/80">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Lightbulb className="w-5 h-5 text-amber-700" />
            <h3 className="text-lg font-bold text-stone-900">
              6. Ejercicio Práctico del Paso {step.id}
            </h3>
          </div>
          {exerciseDone && (
            <span className="px-2.5 py-1 bg-emerald-600 text-white text-xs font-bold rounded-full flex items-center space-x-1">
              <Check className="w-3.5 h-3.5" />
              <span>¡Completado!</span>
            </span>
          )}
        </div>

        <h4 className="text-base font-bold text-amber-900 mb-2">
          {step.ejercicioPractico.nombre}
        </h4>
        <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-stone-800 mb-4">
          {step.ejercicioPractico.instrucciones.map((inst, idx) => (
            <li key={idx} className="pl-1 leading-relaxed">
              {inst}
            </li>
          ))}
        </ol>

        <div className="bg-white p-4 rounded-xl border border-amber-200 space-y-3">
          <label className="text-xs font-bold text-stone-700 block">
            Bitácora de Ejecución (Notas de tu resultado):
          </label>
          <textarea
            value={exerciseNote}
            onChange={(e) => setExerciseNote(e.target.value)}
            placeholder="Escribe tus observaciones o marca el ejercicio completado..."
            className="w-full text-xs p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none"
            rows={2}
          />
          <button
            onClick={() => setExerciseDone(!exerciseDone)}
            className={`w-full py-2 px-4 rounded-xl text-xs font-bold transition-colors ${
              exerciseDone
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-stone-900 text-amber-300 hover:bg-stone-800'
            }`}
          >
            {exerciseDone ? '✓ Ejercicio Marcado como Completado' : 'Marcar Ejercicio como Ejecutado'}
          </button>
        </div>
      </section>

      {/* 9. RECURSO DE YOUTUBE & 10. RECURSO COMPLEMENTARIO */}
      <section className="my-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* YouTube */}
        <div className="bg-red-950 text-red-50 p-5 rounded-2xl border border-red-900 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-red-400 font-bold text-xs uppercase mb-2">
              <Youtube className="w-4 h-4 text-red-500" />
              <span>7. Recurso de Video Recomendado</span>
            </div>
            <h5 className="font-bold text-white text-sm mb-1">{step.recursoYouTube.tituloBusqueda}</h5>
            <p className="text-xs text-red-200/90 mb-4">
              {step.recursoYouTube.porQueVerlo}
            </p>
          </div>
          <a
            href={step.recursoYouTube.urlBusqueda}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-colors"
          >
            <span>Buscar Video en YouTube</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Complementario */}
        <div className="bg-stone-900 text-stone-100 p-5 rounded-2xl border border-stone-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase mb-2">
              <BookOpen className="w-4 h-4" />
              <span>8. Lectura / Autor Recomendado</span>
            </div>
            <h5 className="font-bold text-white text-sm mb-1">{step.recursoComplementario.titulo}</h5>
            <span className="text-[11px] text-amber-300 block mb-2">
              Fuente: {step.recursoComplementario.autorOFuente}
            </span>
            <p className="text-xs text-stone-300 leading-relaxed">
              {step.recursoComplementario.resumenClave}
            </p>
          </div>
        </div>
      </section>

      {/* 9. DESCRIPCIÓN DETALLADA DEL ELEMENTO VISUAL */}
      <section className="my-8 p-5 bg-stone-900 text-amber-50 rounded-2xl border border-[#A2B9A6]/40">
        <div className="flex items-center space-x-2 text-[#A2B9A6] font-bold text-xs uppercase mb-2">
          <Palette className="w-4 h-4" />
          <span>9. Especificación de Diseño Visual y Paleta Céfiro</span>
        </div>
        <h4 className="text-base font-bold text-white mb-2">
          {step.descripcionElementoVisual.tituloCanva}
        </h4>
        <div className="space-y-2 text-xs text-stone-300">
          <p><strong>Tipo de Recurso Visual:</strong> {step.descripcionElementoVisual.tipo.toUpperCase()}</p>
          <div>
            <strong>Elementos Clave de Maquetación:</strong>
            <ul className="list-disc list-inside mt-1 space-y-1 text-stone-400">
              {step.descripcionElementoVisual.elementosAIncluir.map((el, i) => (
                <li key={i}>{el}</li>
              ))}
            </ul>
          </div>
          <p className="pt-2 border-t border-stone-800 text-[#A2B9A6]">
            <strong>Paleta de Color Sugerida:</strong> {step.descripcionElementoVisual.paletaRecomendada}
          </p>
        </div>
      </section>

      {/* Bottom Step Switcher */}
      <div className="mt-10 pt-6 border-t border-stone-200 flex items-center justify-between">
        <button
          onClick={() => onSelectStep(Math.max(1, step.id - 1))}
          disabled={step.id === 1}
          className="flex items-center space-x-2 px-4 py-2 bg-stone-200 hover:bg-stone-300 disabled:opacity-40 disabled:cursor-not-allowed text-stone-800 rounded-xl text-xs font-bold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Paso Anterior</span>
        </button>

        <span className="text-xs font-bold text-stone-500">
          {step.id} / {totalSteps}
        </span>

        <button
          onClick={() => onSelectStep(Math.min(totalSteps, step.id + 1))}
          disabled={step.id === totalSteps}
          className="flex items-center space-x-2 px-4 py-2 bg-stone-900 hover:bg-stone-800 disabled:opacity-40 disabled:cursor-not-allowed text-amber-300 rounded-xl text-xs font-bold transition-colors"
        >
          <span>Siguiente Paso</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
