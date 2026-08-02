import React from 'react';
import { COMMON_ERRORS, RECOMMENDED_APPS, SCIENTIFIC_BIBLIOGRAPHY, DAILY_ACTION_PLAN } from '../data/playbookData';
import { AlertTriangle, Smartphone, BookMarked, Calendar, CheckCircle2, ShieldAlert } from 'lucide-react';

export const FinalSections: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-10 my-8">
      {/* 1. Plan de Acción Consolidado Día por Día */}
      <section className="bg-stone-50 text-stone-900 p-6 sm:p-10 rounded-3xl border border-stone-200 shadow-xl">
        <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-stone-200">
          <div className="p-2.5 bg-amber-600 text-white rounded-xl">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900">
              Plan de Acción Consolidado de Implementación Rápida (Día por Día)
            </h2>
            <p className="text-xs text-stone-500">
              Secuencia cronológica paso a paso para ejecutar en tu primera semana
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {DAILY_ACTION_PLAN.map((day) => (
            <div key={day.dia} className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="px-3 py-1 bg-amber-100 text-amber-900 text-xs font-black rounded-full">
                  DÍA {day.dia}
                </span>
                <span className="text-xs font-bold text-stone-400 uppercase">
                  Foco: {day.focoPrincipal}
                </span>
              </div>
              <h3 className="text-base font-bold text-stone-900 mb-3">{day.titulo}</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="bg-amber-50/50 p-3 rounded-xl border border-amber-100">
                  <span className="font-bold text-amber-900 block mb-1">🌅 Mañana:</span>
                  <ul className="space-y-1 text-stone-700">
                    {day.accionesManana.map((act, i) => (
                      <li key={i}>• {act}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-orange-50/50 p-3 rounded-xl border border-orange-100">
                  <span className="font-bold text-orange-900 block mb-1">☀️ Tarde:</span>
                  <ul className="space-y-1 text-stone-700">
                    {day.accionesTarde.map((act, i) => (
                      <li key={i}>• {act}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-indigo-50/50 p-3 rounded-xl border border-indigo-100">
                  <span className="font-bold text-indigo-950 block mb-1">🌙 Noche:</span>
                  <ul className="space-y-1 text-stone-700">
                    {day.ritualesNoche.map((act, i) => (
                      <li key={i}>• {act}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Errores Más Comunes a Evitar */}
      <section className="bg-stone-900 text-stone-100 p-6 sm:p-10 rounded-3xl border border-stone-800 shadow-xl">
        <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-stone-800">
          <div className="p-2.5 bg-rose-500/20 text-rose-300 rounded-xl border border-rose-500/30">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Errores Más Comunes a Evitar (Para No Perder Tiempo ni Dinero)
            </h2>
            <p className="text-xs text-stone-400">
              Desviaciones habituales que sabotean la regeneración celular nocturna
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {COMMON_ERRORS.map((err, idx) => (
            <div key={idx} className="bg-stone-950 p-5 rounded-2xl border border-stone-800 space-y-2">
              <div className="flex items-center space-x-2 text-rose-400 font-bold text-sm">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <h4>Error #{idx + 1}: {err.error}</h4>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed pl-6">
                <strong>Por qué es un error:</strong> {err.porQueEsUnError}
              </p>
              <div className="ml-6 p-3 bg-emerald-950/40 border border-emerald-800/40 rounded-xl text-xs text-emerald-200">
                <strong>Solución Correcta Céfiro:</strong> {err.solucionCorrecta}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Recursos Tecnológicos y Aplicaciones Recomendadas */}
      <section className="bg-stone-50 text-stone-900 p-6 sm:p-10 rounded-3xl border border-stone-200 shadow-xl">
        <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-stone-200">
          <div className="p-2.5 bg-indigo-600 text-white rounded-xl">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900">
              Recursos Tecnológicos y Aplicaciones Recomendadas
            </h2>
            <p className="text-xs text-stone-500">
              Herramientas digitales de biohacking circadiano para automatizar tu descanso
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {RECOMMENDED_APPS.map((app, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-stone-900 text-sm">{app.nombre}</h4>
                <span className="px-2.5 py-0.5 bg-indigo-100 text-indigo-900 text-[10px] font-bold rounded-full">
                  {app.categoria}
                </span>
              </div>
              <p className="text-xs text-stone-600">{app.proposito}</p>
              <div className="p-2.5 bg-stone-100 rounded-xl text-[11px] text-stone-700">
                <strong>Cómo Usarlo:</strong> {app.comoUsarlo}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Referencias Bibliográficas de Respaldo Científico */}
      <section className="bg-stone-900 text-stone-100 p-6 sm:p-10 rounded-3xl border border-stone-800 shadow-xl">
        <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-stone-800">
          <div className="p-2.5 bg-amber-500/20 text-amber-300 rounded-xl border border-amber-500/30">
            <BookMarked className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Referencias Bibliográficas y Respaldo Científico
            </h2>
            <p className="text-xs text-stone-400">
              Literatura médica, neurobiológica y dermatológica que sustenta el método
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {SCIENTIFIC_BIBLIOGRAPHY.map((bib, idx) => (
            <div key={idx} className="bg-stone-950 p-5 rounded-2xl border border-stone-800 space-y-1.5">
              <h4 className="font-extrabold text-amber-300 text-sm">{bib.autor}</h4>
              <p className="text-xs text-stone-200 italic">{bib.obra}</p>
              <p className="text-xs text-stone-400 pt-1 border-t border-stone-900">
                <strong>Aporte Clave al Método:</strong> {bib.aporteClave}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
