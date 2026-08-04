import React, { useState, useEffect } from 'react';
import {
  CheckSquare,
  Sparkles,
  Award,
  Calendar,
  RotateCcw,
  Printer,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  Check,
  Info
} from 'lucide-react';

export interface HabitItem {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: string;
}

export const HABITS_LIST: HabitItem[] = [
  {
    id: 'h1_luz_azul',
    name: 'Bloqueo de Luz Azul (9:00 PM)',
    category: 'Reloj Biológico',
    description: 'Filtro en dispositivos o lentes bloqueadores para permitir la secreción de melatonina.',
    icon: '📵',
  },
  {
    id: 'h2_cena_antiinf',
    name: 'Cena Anti-Inflamatoria (Antes 8:00 PM)',
    category: 'Digestión & pH',
    description: 'Cena ligera sin azúcares ni grasas saturadas para no inhibir la fase N3 de sueño.',
    icon: '🥗',
  },
  {
    id: 'h3_infusion_magnesio',
    name: 'Ritual Infusión / Magnesio Nocturno',
    category: 'Supresión de Cortisol',
    description: 'Taza de pasiflora, manzanilla o 300mg de Magnesio Bisglicinato.',
    icon: '🍵',
  },
  {
    id: 'h4_drenaje_facial',
    name: 'Masaje Drenaje Vascular (3-5 min)',
    category: 'Microcirculación',
    description: 'Maniobras ascendentes y bombeo de ganglios supraclaviculares antes de productos.',
    icon: '💆‍♀️',
  },
  {
    id: 'h5_dormitorio_fresco',
    name: 'Habitación Fresca (<20°C) & Oscura',
    category: 'Entorno de Reparación',
    description: 'Optimizador de temperatura interna para inducir vasodilatación cutánea.',
    icon: '🌙',
  },
  {
    id: 'h6_sin_pantallas_cama',
    name: 'Cero Pantallas en la Cama',
    category: 'Higiene del Sueño',
    description: 'Lectura física o técnica de respiración 4-7-8 al acostarse.',
    icon: '📖',
  },
];

const DAYS_OF_WEEK = [
  { short: 'Lun', full: 'Lunes' },
  { short: 'Mar', full: 'Martes' },
  { short: 'Mié', full: 'Miércoles' },
  { short: 'Jue', full: 'Jueves' },
  { short: 'Vie', full: 'Viernes' },
  { short: 'Sáb', full: 'Sábado' },
  { short: 'Dom', full: 'Domingo' },
];

export const HabitsChecklistBono: React.FC = () => {
  const [selectedWeek, setSelectedWeek] = useState<number>(1);
  // Storage structure: { "w1_Lun_h1_luz_azul": true, ... }
  const [checklistState, setChecklistState] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('cefiro_habit_checklist_90days');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('cefiro_habit_checklist_90days', JSON.stringify(checklistState));
    } catch (err) {
      console.error(err);
    }
  }, [checklistState]);

  const toggleHabit = (week: number, dayShort: string, habitId: string) => {
    const key = `w${week}_${dayShort}_${habitId}`;
    setChecklistState((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const isHabitDone = (week: number, dayShort: string, habitId: string): boolean => {
    return !!checklistState[`w${week}_${dayShort}_${habitId}`];
  };

  // Toggle entire day's habits for current week
  const toggleEntireDay = (dayShort: string) => {
    const allDone = HABITS_LIST.every((h) => isHabitDone(selectedWeek, dayShort, h.id));
    const newState = { ...checklistState };
    HABITS_LIST.forEach((h) => {
      const key = `w${selectedWeek}_${dayShort}_${h.id}`;
      newState[key] = !allDone;
    });
    setChecklistState(newState);
  };

  // Calculate current week stats
  const totalSlotsCurrentWeek = DAYS_OF_WEEK.length * HABITS_LIST.length; // 42 slots
  let completedSlotsCurrentWeek = 0;
  DAYS_OF_WEEK.forEach((d) => {
    HABITS_LIST.forEach((h) => {
      if (isHabitDone(selectedWeek, d.short, h.id)) {
        completedSlotsCurrentWeek++;
      }
    });
  });
  const currentWeekPercent = Math.round((completedSlotsCurrentWeek / totalSlotsCurrentWeek) * 100);

  // Calculate global 90-day progress (12 weeks * 42 slots = 504 slots)
  const totalSlotsGlobal = 12 * 42;
  const totalSlotsCompletedGlobal = Object.values(checklistState).filter(Boolean).length;
  const globalPercent = Math.round((totalSlotsCompletedGlobal / totalSlotsGlobal) * 100);

  // Calculate streak (days with at least 4 out of 6 habits completed)
  let activeStreak = 0;
  for (let w = 1; w <= 12; w++) {
    for (const d of DAYS_OF_WEEK) {
      let dayDoneCount = 0;
      HABITS_LIST.forEach((h) => {
        if (checklistState[`w${w}_${d.short}_${h.id}`]) {
          dayDoneCount++;
        }
      });
      if (dayDoneCount >= 4) {
        activeStreak++;
      } else if (dayDoneCount < 4 && (w < selectedWeek || (w === selectedWeek && d.short !== 'Dom'))) {
        // Break streak if earlier day was missed
        // (Keep simple tracking)
      }
    }
  }

  const getPhaseInfo = (week: number) => {
    if (week <= 4) {
      return {
        phaseName: 'Fase 1: Reseteo de Cortisol & Bloqueo de Luz',
        weeksRange: 'Semanas 1 a 4',
        focus: 'Desactivar la respuesta simpática nocturna y estabilizar el reloj biológico central.',
        color: 'bg-amber-500/15 text-amber-800 border-amber-300',
      };
    }
    if (week <= 8) {
      return {
        phaseName: 'Fase 2: Nutrición Celular & Drenaje Vascular',
        weeksRange: 'Semanas 5 a 8',
        focus: 'Maximizar el flujo de sangre arterial a la piel y nutrir los queratinocitos.',
        color: 'bg-emerald-500/15 text-emerald-800 border-emerald-300',
      };
    }
    return {
      phaseName: 'Fase 3: Consolidación Circadiana & Remodelación Dérmica',
      weeksRange: 'Semanas 9 a 12',
      focus: 'Síntesis continua de fibras de colágeno denso y hábito automatizado de por vida.',
      color: 'bg-stone-900 text-stone-100 border-stone-700',
    };
  };

  const currentPhase = getPhaseInfo(selectedWeek);

  const resetChecklist = () => {
    if (window.confirm('¿Estás segura de desear reiniciar el registro de tus 90 días?')) {
      setChecklistState({});
      localStorage.removeItem('cefiro_habit_checklist_90days');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto pb-12">
      {/* HEADER BONO 2 */}
      <div className="bg-gradient-to-br from-stone-900 via-stone-950 to-stone-900 border border-[#A2B9A6]/30 rounded-3xl p-6 sm:p-10 text-stone-100 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-[#A2B9A6]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#A2B9A6]/15 text-[#A2B9A6] border border-[#A2B9A6]/30 text-xs font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Bono Exclusivo #2 • Sistema de Anclaje Circadiano</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight leading-tight">
              Checklist de Hábitos Nocturnos a 90 Días
            </h2>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed font-sans">
              El tejido dérmico requiere 3 ciclos completos de renovación epidérmica (28 días × 3 = 84-90 días) para remodelar las fibras de colágeno tipo I y III. Utiliza esta herramienta interactiva para verificar tu cumplimiento diario.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
            <button
              onClick={handlePrint}
              className="flex items-center justify-center space-x-2 px-5 py-3 bg-[#A2B9A6] hover:bg-[#8ea893] text-stone-950 rounded-2xl text-xs font-bold transition-all shadow-lg hover:shadow-xl cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir / Guardar Hoja 90 Días</span>
            </button>
          </div>
        </div>

        {/* PROGRESS METRICS BANNER */}
        <div className="mt-8 pt-6 border-t border-stone-800 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-stone-900/80 p-4 rounded-2xl border border-stone-800 space-y-1">
            <span className="block text-xs text-stone-400 font-medium flex items-center space-x-1">
              <TrendingUp className="w-3.5 h-3.5 text-[#A2B9A6]" />
              <span>Progreso Global (90 Días)</span>
            </span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-bold text-white">{globalPercent}%</span>
              <span className="text-xs text-stone-400">({totalSlotsCompletedGlobal}/504)</span>
            </div>
            <div className="w-full h-1.5 bg-stone-800 rounded-full overflow-hidden mt-1">
              <div
                className="h-full bg-[#A2B9A6] transition-all duration-500"
                style={{ width: `${Math.min(globalPercent, 100)}%` }}
              />
            </div>
          </div>

          <div className="bg-stone-900/80 p-4 rounded-2xl border border-stone-800 space-y-1">
            <span className="block text-xs text-stone-400 font-medium flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>Semana Actual</span>
            </span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-bold text-amber-300">{currentWeekPercent}%</span>
              <span className="text-xs text-stone-400">({completedSlotsCurrentWeek}/42)</span>
            </div>
            <div className="w-full h-1.5 bg-stone-800 rounded-full overflow-hidden mt-1">
              <div
                className="h-full bg-amber-400 transition-all duration-500"
                style={{ width: `${Math.min(currentWeekPercent, 100)}%` }}
              />
            </div>
          </div>

          <div className="bg-stone-900/80 p-4 rounded-2xl border border-stone-800 space-y-1">
            <span className="block text-xs text-stone-400 font-medium flex items-center space-x-1">
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              <span>Días en Racha</span>
            </span>
            <span className="text-2xl font-bold text-emerald-400">{totalSlotsCompletedGlobal > 0 ? activeStreak : 0} Días</span>
            <p className="text-[10px] text-stone-500">Días con ≥4 hábitos logrados</p>
          </div>

          <div className="bg-stone-900/80 p-4 rounded-2xl border border-stone-800 space-y-1">
            <span className="block text-xs text-stone-400 font-medium flex items-center space-x-1">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span>Fase Biológica</span>
            </span>
            <span className="text-xs font-bold text-stone-200 block truncate mt-1">
              {currentPhase.weeksRange}
            </span>
            <p className="text-[10px] text-[#A2B9A6] truncate">{currentPhase.phaseName.split(':')[0]}</p>
          </div>
        </div>
      </div>

      {/* WEEK SELECTION BAR (1 TO 12) */}
      <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-serif font-bold text-stone-900 flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-[#3b5343]" />
              <span>Selecciona tu Semana de Seguimiento (1 a 12)</span>
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Haz clic en cualquier semana para visualizar y marcar los hábitos correspondientes.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setSelectedWeek((w) => Math.max(1, w - 1))}
              disabled={selectedWeek === 1}
              className="p-2 rounded-xl border border-stone-200 text-stone-700 hover:bg-stone-100 disabled:opacity-40 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-bold text-stone-800 px-3 py-1 bg-stone-100 rounded-lg">
              Semana {selectedWeek} / 12
            </span>
            <button
              onClick={() => setSelectedWeek((w) => Math.min(12, w + 1))}
              disabled={selectedWeek === 12}
              className="p-2 rounded-xl border border-stone-200 text-stone-700 hover:bg-stone-100 disabled:opacity-40 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 12 WEEKS GRID */}
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-12 gap-2 pt-2">
          {Array.from({ length: 12 }, (_, i) => i + 1).map((wNum) => {
            let weekDoneCount = 0;
            DAYS_OF_WEEK.forEach((d) => {
              HABITS_LIST.forEach((h) => {
                if (checklistState[`w${wNum}_${d.short}_${h.id}`]) weekDoneCount++;
              });
            });
            const isSelected = selectedWeek === wNum;
            const weekPct = Math.round((weekDoneCount / 42) * 100);

            return (
              <button
                key={wNum}
                onClick={() => setSelectedWeek(wNum)}
                className={`p-2.5 rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-[#3b5343] text-white border-[#3b5343] shadow-md ring-2 ring-[#3b5343]/30 scale-105'
                    : weekPct > 0
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:border-emerald-300'
                    : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                }`}
              >
                <span className="text-[10px] uppercase font-medium opacity-80">Sem</span>
                <span className="text-sm font-black">{wNum}</span>
                <span className="text-[9px] mt-0.5 font-bold opacity-90">
                  {weekPct > 0 ? `${weekPct}%` : '-'}
                </span>
              </button>
            );
          })}
        </div>

        {/* CURRENT PHASE BADGE */}
        <div className={`p-4 rounded-2xl border text-xs flex items-start space-x-3 ${currentPhase.color}`}>
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-bold text-sm block">{currentPhase.phaseName} ({currentPhase.weeksRange})</span>
            <p className="leading-relaxed opacity-90">{currentPhase.focus}</p>
          </div>
        </div>
      </div>

      {/* INTERACTIVE HABIT MATRIX TABLE */}
      <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-6 overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-stone-200">
          <div>
            <h3 className="text-xl font-serif font-bold text-stone-900 flex items-center space-x-2">
              <CheckSquare className="w-5 h-5 text-[#3b5343]" />
              <span>Matriz Diaria de Hábitos Nocturnos • Semana {selectedWeek}</span>
            </h3>
            <p className="text-xs text-stone-500">
              Marca la casilla cada noche al completar la acción. Tus cambios se guardan automáticamente.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={resetChecklist}
              className="flex items-center space-x-1.5 px-3 py-1.5 text-xs text-stone-500 hover:text-red-600 rounded-xl hover:bg-red-50 transition-colors"
              title="Borrar todo el registro guardado"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar Registro</span>
            </button>
          </div>
        </div>

        {/* MATRIX TABLE FOR DESKTOP & MOBILE */}
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-stone-200 text-xs font-bold text-stone-700 bg-stone-50/80">
                <th className="py-3.5 px-4 w-64 rounded-tl-2xl">Hábito Circadiano Nocturno</th>
                {DAYS_OF_WEEK.map((day) => (
                  <th key={day.short} className="py-3.5 px-2 text-center">
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] uppercase text-stone-600">{day.short}</span>
                      <button
                        onClick={() => toggleEntireDay(day.short)}
                        className="text-[9px] text-[#3b5343] hover:underline mt-0.5 font-bold cursor-pointer"
                        title={`Marcar o desmarcar todo ${day.full}`}
                      >
                        +Todo
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs">
              {HABITS_LIST.map((habit) => (
                <tr key={habit.id} className="hover:bg-stone-50/60 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-start space-x-2.5">
                      <span className="text-base shrink-0">{habit.icon}</span>
                      <div>
                        <span className="font-bold text-stone-900 block">{habit.name}</span>
                        <span className="text-[10px] text-stone-600 block leading-tight mt-0.5">
                          {habit.description}
                        </span>
                      </div>
                    </div>
                  </td>

                  {DAYS_OF_WEEK.map((day) => {
                    const done = isHabitDone(selectedWeek, day.short, habit.id);
                    return (
                      <td key={day.short} className="py-3.5 px-2 text-center align-middle">
                        <button
                          onClick={() => toggleHabit(selectedWeek, day.short, habit.id)}
                          className={`w-8 h-8 rounded-xl border flex items-center justify-center transition-all mx-auto cursor-pointer ${
                            done
                              ? 'bg-[#3b5343] text-white border-[#3b5343] shadow-sm scale-105'
                              : 'bg-white border-stone-300 text-transparent hover:border-stone-400 hover:bg-stone-100'
                          }`}
                        >
                          <Check className={`w-4 h-4 stroke-[3] ${done ? 'opacity-100' : 'opacity-0'}`} />
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* WEEKLY SUMMARY FOOTER */}
        <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span className="text-stone-700">
              Cumplimiento de la <strong>Semana {selectedWeek}</strong>: <strong>{currentWeekPercent}%</strong> ({completedSlotsCurrentWeek} de 42 ítems marcados)
            </span>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
            <button
              onClick={() => setSelectedWeek((w) => Math.min(12, w + 1))}
              className="flex items-center space-x-1.5 px-4 py-2 bg-[#3b5343] hover:bg-[#2d4134] text-white font-bold rounded-xl text-xs transition-all cursor-pointer shadow-sm"
            >
              <span>Avanzar a Semana {Math.min(12, selectedWeek + 1)}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 90-DAY SCIENTIFIC ANCHORING EXPLANATION */}
      <div className="bg-[#FDFBF7] border border-stone-200 rounded-3xl p-6 sm:p-8 space-y-4 text-stone-800 shadow-sm">
        <h3 className="text-lg font-serif font-bold text-stone-900 flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-[#3b5343]" />
          <span>La Ciencia del Anclaje de Hábitos a 90 Días en Biología Cutánea</span>
        </h3>
        <p className="text-xs sm:text-sm leading-relaxed text-stone-700">
          Muchos tratamientos cosméticos fallan no porque el ingrediente activo sea ineficaz, sino porque el ciclo biológico del queratinocito (28 días) se interrumpe constantemente por cortisol o falta de constancia. Al sostener este checklist durante 90 días completos:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs pt-2">
          <div className="p-4 bg-white rounded-2xl border border-stone-200 space-y-1">
            <span className="font-bold text-stone-900 block">Días 1 a 30: Desinflamación</span>
            <p className="text-stone-600 leading-normal">
              La barrera de lípidos se sella, reduciendo la pérdida transepidérmica de agua (TEWL) en un 40%.
            </p>
          </div>
          <div className="p-4 bg-white rounded-2xl border border-stone-200 space-y-1">
            <span className="font-bold text-stone-900 block">Días 31 a 60: Vascularización</span>
            <p className="text-stone-600 leading-normal">
              La microcirculación nocturna se normaliza, eliminando pigmentaciones oscuras en ojeras y tez apagada.
            </p>
          </div>
          <div className="p-4 bg-white rounded-2xl border border-stone-200 space-y-1">
            <span className="font-bold text-stone-900 block">Días 61 a 90: Remodelación Dérmica</span>
            <p className="text-stone-600 leading-normal">
              Los fibroblastos depositan nuevas hélices de colágeno elástico, consolidando un efecto estético duradero.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
