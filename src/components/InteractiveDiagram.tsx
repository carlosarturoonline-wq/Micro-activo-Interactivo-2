import React from 'react';

interface InteractiveDiagramProps {
  stepId: number;
}

export const InteractiveDiagram: React.FC<InteractiveDiagramProps> = ({ stepId }) => {
  switch (stepId) {
    case 1:
      return (
        <div className="bg-gradient-to-br from-stone-900 to-amber-950 text-amber-50 p-6 rounded-2xl border border-amber-800/30 shadow-xl my-6">
          <div className="flex items-center justify-between mb-4 border-b border-amber-800/40 pb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              Visualización Biológica • Paso 1
            </span>
            <span className="text-xs bg-amber-500/20 text-amber-200 px-2.5 py-1 rounded-full border border-amber-500/30">
              Eje HPA y Vasoconstricción Dermis
            </span>
          </div>
          <h4 className="text-lg font-bold text-amber-100 mb-2">
            El Mecanismo de Destrucción de Colágeno por Cortisol Nocturno
          </h4>
          <p className="text-sm text-stone-300 mb-6">
            Compare cómo responde el micro-capilar dermocutáneo bajo cortisol controlado vs. estrés activo a la 2:00 AM:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Cortisol Normal */}
            <div className="bg-stone-900/80 p-4 rounded-xl border border-emerald-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-emerald-400">
                  ✓ Cortisol Bajo (Modo Reparación)
                </span>
                <span className="text-xs text-emerald-300">Vasodiatación Optima</span>
              </div>
              <div className="h-28 bg-stone-950 rounded-lg p-3 relative flex items-center justify-center overflow-hidden">
                <div className="w-full h-8 bg-emerald-900/40 rounded-full border-2 border-emerald-500 flex items-center justify-around px-4">
                  <div className="w-4 h-4 bg-emerald-400 rounded-full animate-ping" />
                  <div className="w-4 h-4 bg-emerald-400 rounded-full" />
                  <div className="w-4 h-4 bg-emerald-400 rounded-full" />
                  <div className="w-4 h-4 bg-emerald-400 rounded-full" />
                </div>
                <span className="absolute bottom-1 text-[10px] text-emerald-200/80">
                  Nutrientes y hGH fluyen libremente a los Fibroblastos
                </span>
              </div>
              <ul className="text-xs text-stone-300 mt-3 space-y-1">
                <li>• Síntesis de Colágeno I y III activa (+300%)</li>
                <li>• Síntesis de Ácido Hialurónico endógeno al 100%</li>
                <li>• Cero inflamación intersticial</li>
              </ul>
            </div>

            {/* Cortisol Alto */}
            <div className="bg-stone-900/80 p-4 rounded-xl border border-rose-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-rose-400">
                  ✗ Cortisol Elevado (Modo Pánico)
                </span>
                <span className="text-xs text-rose-300">Vasoconstricción Acelerada</span>
              </div>
              <div className="h-28 bg-stone-950 rounded-lg p-3 relative flex items-center justify-center overflow-hidden">
                <div className="w-full h-2 bg-rose-950 rounded-full border-2 border-rose-600 flex items-center justify-around px-4">
                  <div className="w-2 h-2 bg-rose-500 rounded-full" />
                </div>
                <span className="absolute bottom-1 text-[10px] text-rose-300/80">
                  Asfixia Celular • Enzima MMP-1 destruyendo fibras
                </span>
              </div>
              <ul className="text-xs text-stone-300 mt-3 space-y-1">
                <li>• Bloqueo de la hormona hGH</li>
                <li>• Reducción de ácido hialurónico (-42%)</li>
                <li>• Deshidratación transepidérmica aumentada</li>
              </ul>
            </div>
          </div>
        </div>
      );

    case 2:
      return (
        <div className="bg-slate-950 text-slate-100 p-6 rounded-2xl border border-indigo-900 shadow-xl my-6">
          <div className="flex items-center justify-between mb-4 border-b border-indigo-900/60 pb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              Visualización Circadiana • Paso 2
            </span>
            <span className="text-xs bg-amber-400/20 text-amber-300 px-2.5 py-1 rounded-full border border-amber-400/30">
              Ventana de Oro (1:00 AM - 3:00 AM)
            </span>
          </div>
          <h4 className="text-lg font-bold text-amber-200 mb-2">
            El Sincronizador de la Ventana de Oro de Mitosis Celular
          </h4>
          <p className="text-sm text-slate-300 mb-6">
            Observa cómo la curva de melatonina y la mitosis de queratinocitos alcanzan su meseta dorada entre la 1:00 AM y las 3:00 AM si estás en sueño profundo:
          </p>

          <div className="bg-slate-900/90 p-5 rounded-xl border border-slate-800 relative">
            {/* Timeline Curve */}
            <div className="flex items-end h-32 space-x-2 pt-6 pb-2 px-2 border-b border-slate-700">
              <div className="flex-1 flex flex-col items-center">
                <div className="w-full bg-slate-700 h-8 rounded-t-md opacity-40" />
                <span className="text-[10px] text-slate-400 mt-2">9:00 PM</span>
              </div>
              <div className="flex-1 flex flex-col items-center">
                <div className="w-full bg-indigo-600 h-16 rounded-t-md opacity-70" />
                <span className="text-[10px] text-slate-400 mt-2">11:00 PM</span>
              </div>
              {/* Ventana de Oro */}
              <div className="flex-2 flex flex-col items-center bg-amber-500/10 p-1 rounded-t-xl border-t-2 border-x-2 border-amber-400">
                <div className="w-full bg-gradient-to-t from-amber-500 to-amber-300 h-28 rounded-t-lg shadow-lg shadow-amber-500/20 flex items-center justify-center">
                  <span className="text-xs font-black text-slate-950 text-center px-1">
                    PICO hGH & MITOSIS x8
                  </span>
                </div>
                <span className="text-[11px] font-bold text-amber-300 mt-2">1:00 AM - 3:00 AM</span>
              </div>
              <div className="flex-1 flex flex-col items-center">
                <div className="w-full bg-indigo-800 h-14 rounded-t-md opacity-60" />
                <span className="text-[10px] text-slate-400 mt-2">5:00 AM</span>
              </div>
              <div className="flex-1 flex flex-col items-center">
                <div className="w-full bg-amber-600/50 h-6 rounded-t-md opacity-50" />
                <span className="text-[10px] text-slate-400 mt-2">7:00 AM</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
              <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800">
                <span className="text-amber-300 font-semibold block">1. Melatonina Tópica/Endógena</span>
                Limpia radicales libres mitocondriales en la epidermis.
              </div>
              <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800">
                <span className="text-amber-300 font-semibold block">2. Aumento de Temp. (+0.5°C)</span>
                Aumenta la absorción de lípidos biocompatibles.
              </div>
              <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800">
                <span className="text-amber-300 font-semibold block">3. Drenaje Glinfático</span>
                Elimina detritos celulares acumulados en el día.
              </div>
            </div>
          </div>
        </div>
      );

    case 3:
      return (
        <div className="bg-emerald-950/40 text-emerald-950 p-6 rounded-2xl border border-emerald-200 shadow-xl my-6 bg-stone-50">
          <div className="flex items-center justify-between mb-4 border-b border-emerald-100 pb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
              Mapa Mecanobiológico • Paso 3
            </span>
            <span className="text-xs bg-emerald-100 text-emerald-900 px-2.5 py-1 rounded-full font-medium">
              Vaciado Linfático Vagal
            </span>
          </div>
          <h4 className="text-lg font-bold text-stone-900 mb-2">
            Ruta Bio-Linfática Facial y Estaciones Ganglionares de Descarga
          </h4>
          <p className="text-sm text-stone-600 mb-6">
            Direcciones exactas de barrido suave (Presión máxima: 3/10) para vaciar la inflamación intersticial nocturna:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm space-y-3">
              <div className="flex items-center space-x-3">
                <span className="w-7 h-7 rounded-full bg-emerald-700 text-white font-bold text-xs flex items-center justify-center">1</span>
                <div>
                  <h5 className="text-xs font-bold text-stone-900">Estación Principal: Términos / Clavícula</h5>
                  <p className="text-[11px] text-stone-600">Apertura obligatoria inicial con 10 bombeos suaves.</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className="w-7 h-7 rounded-full bg-emerald-700 text-white font-bold text-xs flex items-center justify-center">2</span>
                <div>
                  <h5 className="text-xs font-bold text-stone-900">Óvalo Mandibular y Mentón</h5>
                  <p className="text-[11px] text-stone-600">Desde la barbilla bordeando la mandíbula hacia el lóbulo de la oreja.</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className="w-7 h-7 rounded-full bg-emerald-700 text-white font-bold text-xs flex items-center justify-center">3</span>
                <div>
                  <h5 className="text-xs font-bold text-stone-900">Pómulos y Zonas Nasogenianas</h5>
                  <p className="text-[11px] text-stone-600">Pases horizontales suaves desde la comisura nasal hacia las sienes.</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm space-y-3">
              <div className="flex items-center space-x-3">
                <span className="w-7 h-7 rounded-full bg-emerald-700 text-white font-bold text-xs flex items-center justify-center">4</span>
                <div>
                  <h5 className="text-xs font-bold text-stone-900">Contorno de Ojos y Párpados</h5>
                  <p className="text-[11px] text-stone-600">Movimiento circular ultrasuave sin traccionar la piel.</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className="w-7 h-7 rounded-full bg-emerald-700 text-white font-bold text-xs flex items-center justify-center">5</span>
                <div>
                  <h5 className="text-xs font-bold text-stone-900">Descarga Cervical Lateral</h5>
                  <p className="text-[11px] text-stone-600">Barrido descendente desde la sien detrás de la oreja hasta la clavícula.</p>
                </div>
              </div>
              <div className="p-2.5 bg-emerald-50 rounded-lg text-[11px] text-emerald-900 border border-emerald-200">
                <strong>Consejo Clave:</strong> Mantén la exhalación profunda durante cada pase para activar el nervio vago.
              </div>
            </div>
          </div>
        </div>
      );

    case 4:
      return (
        <div className="bg-amber-950/20 text-stone-900 p-6 rounded-2xl border border-amber-200 shadow-xl my-6 bg-stone-50">
          <div className="flex items-center justify-between mb-4 border-b border-amber-200 pb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-900">
              Nutrición Celular • Paso 4
            </span>
            <span className="text-xs bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full font-medium">
              Prevención de la Glicación (AGEs)
            </span>
          </div>
          <h4 className="text-lg font-bold text-stone-900 mb-2">
            El Proceso de Reticulación Rígida del Colágeno por Azúcar
          </h4>
          <p className="text-sm text-stone-600 mb-6">
            Mira la diferencia en la matriz extacelular cuando cenamos carbohidratos refinados vs. la cena anti-glicación 50-30-20:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-rose-50 p-4 rounded-xl border border-rose-200">
              <h5 className="font-bold text-rose-900 mb-2 text-sm">✗ Cena Alta en Glucosa (Glicación)</h5>
              <div className="space-y-2 text-rose-950">
                <div className="p-2 bg-white rounded border border-rose-200">
                  <strong>1. Pico de Insulina:</strong> Bloquea la hormona hGH en un 75%.
                </div>
                <div className="p-2 bg-white rounded border border-rose-200">
                  <strong>2. Formación de AGEs:</strong> Las moléculas de azúcar se pegan al colágeno.
                </div>
                <div className="p-2 bg-white rounded border border-rose-200">
                  <strong>3. Colágeno Rígido:</strong> Pérdida de elasticidad, flacidez y piel amarillenta.
                </div>
              </div>
            </div>

            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200">
              <h5 className="font-bold text-emerald-900 mb-2 text-sm">✓ Cena Anti-Glicación Céfiro (50-30-20)</h5>
              <div className="space-y-2 text-emerald-950">
                <div className="p-2 bg-white rounded border border-emerald-200">
                  <strong>50% Vegetales Cruciferos:</strong> Ricos en Magnesio y azufre reparador.
                </div>
                <div className="p-2 bg-white rounded border border-emerald-200">
                  <strong>30% Proteína Límpia + Glicina:</strong> Caldo de huesos / Salmón / Triptófano.
                </div>
                <div className="p-2 bg-white rounded border border-emerald-200">
                  <strong>20% Grasas Saludables:</strong> Omega-3 y Aguacate para el manto lípido.
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 5:
      return (
        <div className="bg-stone-900 text-stone-100 p-6 rounded-2xl border border-stone-700 shadow-xl my-6">
          <div className="flex items-center justify-between mb-4 border-b border-stone-800 pb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              Arquitectura Epitelial • Paso 5
            </span>
            <span className="text-xs bg-stone-800 text-stone-300 px-2.5 py-1 rounded-full border border-stone-700">
              Modelo Ladrillos y Cemento
            </span>
          </div>
          <h4 className="text-lg font-bold text-amber-100 mb-2">
            La Estructura Biomimética de la Barrera Blindada (Press & Seal)
          </h4>
          <p className="text-sm text-stone-300 mb-6">
            El secreto para detener la fuga de agua transepidérmica (TEWL) durante la noche:
          </p>

          <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 space-y-4">
            {/* Layers */}
            <div className="border-b border-stone-800 pb-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-amber-300">Capa 2: Oclusión Respirable (Escualano Vegetal)</span>
                <span className="text-[10px] text-stone-400">Sellado Lípido 100% Biocompatible</span>
              </div>
              <div className="h-3 bg-gradient-to-r from-amber-500 to-amber-300 rounded-full opacity-80" />
            </div>

            <div className="border-b border-stone-800 pb-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-emerald-400">Capa 1: Matriz de Ceramidas + Ácido Hialurónico</span>
                <span className="text-[10px] text-stone-400">Hidratación Profunda en Piel Húmeda</span>
              </div>
              <div className="h-6 bg-emerald-900/60 rounded-lg border border-emerald-500/30 flex items-center justify-center">
                <span className="text-[10px] text-emerald-200">Lamelas Lipídicas Restauradas (Proporción 3:1:1)</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-stone-400">Estrato Córneo (Queratinocitos)</span>
                <span className="text-[10px] text-stone-500">Ladrillos Epiteliales Protegidos</span>
              </div>
              <div className="grid grid-cols-6 gap-1 h-8">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-stone-800 rounded border border-stone-700 flex items-center justify-center">
                    <span className="text-[9px] text-stone-400">Cell</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case 6:
      return (
        <div className="bg-amber-50 text-stone-900 p-6 rounded-2xl border border-amber-200 shadow-xl my-6">
          <div className="flex items-center justify-between mb-4 border-b border-amber-200 pb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-900">
              Reset Matutino • Paso 6
            </span>
            <span className="text-xs bg-amber-200 text-amber-950 px-2.5 py-1 rounded-full font-medium">
              Modulación CAR (Cortisol)
            </span>
          </div>
          <h4 className="text-lg font-bold text-stone-900 mb-2">
            Control de la Respuesta del Cortisol al Despertar (CAR)
          </h4>
          <p className="text-sm text-stone-600 mb-6">
            Comparativa de la curva de energía y microcirculación facial en los primeros 45 minutos del día:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="bg-white p-3.5 rounded-xl border border-amber-200 shadow-sm">
              <span className="w-6 h-6 rounded-full bg-amber-700 text-white font-bold flex items-center justify-center mb-2">1</span>
              <strong className="block text-stone-900 mb-1">Agua + Pizca de Sal</strong>
              Rehidrata el volumen plasmático y enciende los receptores celulares en ayunas.
            </div>
            <div className="bg-white p-3.5 rounded-xl border border-amber-200 shadow-sm">
              <span className="w-6 h-6 rounded-full bg-amber-700 text-white font-bold flex items-center justify-center mb-2">2</span>
              <strong className="block text-stone-900 mb-1">Luz Solar Directa (5-10 min)</strong>
              Sincroniza el núcleo supraquiasmático y libera serotonina sin pantallas.
            </div>
            <div className="bg-white p-3.5 rounded-xl border border-amber-200 shadow-sm">
              <span className="w-6 h-6 rounded-full bg-amber-700 text-white font-bold flex items-center justify-center mb-2">3</span>
              <strong className="block text-stone-900 mb-1">Café a los 90 minutos</strong>
              Consume la cafeína solo cuando el flujo de cortisol natural ha comenzado su descenso.
            </div>
          </div>
        </div>
      );

    case 7:
      return (
        <div className="bg-stone-900 text-stone-100 p-6 rounded-2xl border border-stone-800 shadow-xl my-6">
          <div className="flex items-center justify-between mb-4 border-b border-stone-800 pb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Hoja de Ruta 90 Días • Paso 7
            </span>
            <span className="text-xs bg-amber-400/20 text-amber-300 px-2.5 py-1 rounded-full border border-amber-400/30">
              Anclaje de Hábitos Céfiro
            </span>
          </div>
          <h4 className="text-lg font-bold text-amber-100 mb-2">
            La Transformación Epidérmica en 3 Ciclos Biológicos
          </h4>
          <p className="text-sm text-stone-300 mb-6">
            Evolución fisiológica esperada al mantener el protocolo durante 90 días seguidos:
          </p>

          <div className="space-y-3 text-xs">
            <div className="bg-stone-950 p-3.5 rounded-xl border-l-4 border-emerald-500 flex items-center justify-between">
              <div>
                <strong className="text-emerald-400 block text-sm">Fase 1: Días 1 a 7 (Desinflamación Linfática)</strong>
                <p className="text-stone-400">Vaciado hídrico, disminución del edema periorbital y restauración de la barrera ácida.</p>
              </div>
              <span className="text-emerald-300 font-bold text-base ml-2">✓ Rápida</span>
            </div>

            <div className="bg-stone-950 p-3.5 rounded-xl border-l-4 border-amber-500 flex items-center justify-between">
              <div>
                <strong className="text-amber-400 block text-sm">Fase 2: Días 8 a 30 (Renovación Epidérmica)</strong>
                <p className="text-stone-400">Recambio completo de queratinocitos, luminosidad uniforme y suavidad al tacto.</p>
              </div>
              <span className="text-amber-300 font-bold text-base ml-2">★ Mitosis</span>
            </div>

            <div className="bg-stone-950 p-3.5 rounded-xl border-l-4 border-indigo-400 flex items-center justify-between">
              <div>
                <strong className="text-indigo-300 block text-sm">Fase 3: Días 31 a 90 (Densificación Dérmica)</strong>
                <p className="text-stone-400">Síntesis acumulada de colágeno I y III, firmeza sostenida y hábito biológico automático.</p>
              </div>
              <span className="text-indigo-200 font-bold text-base ml-2">◆ Firmeza</span>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
};
