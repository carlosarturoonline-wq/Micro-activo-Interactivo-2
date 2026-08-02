import React, { useState, useEffect } from 'react';
import { DAILY_ACTION_PLAN } from '../data/playbookData';
import { CheckSquare, Square, Flame, Award, RefreshCw, Calendar } from 'lucide-react';

export const ActionPlanTracker: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const saved = localStorage.getItem('cefiro_action_plan');
    if (saved) {
      try {
        setCompletedItems(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing localStorage', e);
      }
    }
  }, []);

  const toggleCheck = (itemId: string) => {
    const nextState = { ...completedItems, [itemId]: !completedItems[itemId] };
    setCompletedItems(nextState);
    localStorage.setItem('cefiro_action_plan', JSON.stringify(nextState));
  };

  const handleResetPlan = () => {
    if (window.confirm('¿Deseas reiniciar tu progreso del Plan de Acción de 7 Días?')) {
      setCompletedItems({});
      localStorage.removeItem('cefiro_action_plan');
    }
  };

  const currentDayPlan = DAILY_ACTION_PLAN.find((d) => d.dia === selectedDay) || DAILY_ACTION_PLAN[0];

  // Calculate overall completion percentage
  let totalTasksCount = 0;
  let completedTasksCount = 0;

  DAILY_ACTION_PLAN.forEach((day) => {
    const dayTasks = [
      ...day.accionesManana,
      ...day.accionesTarde,
      ...day.ritualesNoche,
    ];
    dayTasks.forEach((_, idx) => {
      totalTasksCount++;
      const taskId = `day_${day.dia}_task_${idx}`;
      if (completedItems[taskId]) {
        completedTasksCount++;
      }
    });
  });

  const completionPercentage = Math.round((completedTasksCount / totalTasksCount) * 100) || 0;

  return (
    <div className="max-w-4xl mx-auto bg-stone-50 text-stone-900 rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-xl my-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stone-200">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-amber-600 text-white rounded-xl">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-stone-900">
              Plan de Acción Consolidado (Día a Día: 1 al 7)
            </h2>
            <p className="text-xs text-stone-500">
              Matriz de implementación rápida de hábitos circadiano-cutáneos
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="text-right">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block">
              Progreso General
            </span>
            <span className="text-lg font-black text-amber-700">
              {completionPercentage}% Completado
            </span>
          </div>

          <button
            onClick={handleResetPlan}
            className="p-2 text-stone-400 hover:text-stone-700 transition-colors"
            title="Reiniciar Plan de 7 Días"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-stone-200 h-2.5 rounded-full my-6 overflow-hidden">
        <div
          className="bg-gradient-to-r from-amber-600 to-emerald-600 h-full transition-all duration-500"
          style={{ width: `${completionPercentage}%` }}
        />
      </div>

      {/* Day Selector Tabs */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2 my-6">
        {DAILY_ACTION_PLAN.map((day) => {
          const isSelected = day.dia === selectedDay;
          return (
            <button
              key={day.dia}
              onClick={() => setSelectedDay(day.dia)}
              className={`py-2.5 px-1 rounded-xl text-center transition-all ${
                isSelected
                  ? 'bg-stone-900 text-amber-300 font-extrabold shadow-md'
                  : 'bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 font-semibold'
              }`}
            >
              <span className="text-[10px] uppercase block opacity-75">Día</span>
              <span className="text-sm sm:text-base">{day.dia}</span>
            </button>
          );
        })}
      </div>

      {/* Current Day Content */}
      <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-black text-amber-700 uppercase tracking-wider block">
            Día {currentDayPlan.dia} de 7
          </span>
          <h3 className="text-xl font-extrabold text-stone-900 mt-0.5">
            {currentDayPlan.titulo}
          </h3>
          <p className="text-xs sm:text-sm text-stone-600 italic mt-1">
            Foco Principal: "{currentDayPlan.focoPrincipal}"
          </p>
        </div>

        {/* Sections: Mañana, Tarde, Noche */}
        <div className="space-y-6">
          {/* Mañana */}
          <div>
            <h4 className="text-xs font-bold uppercase text-amber-800 tracking-wider mb-2 flex items-center space-x-1.5">
              <span>🌅 ACCIONES DE LA MAÑANA</span>
            </h4>
            <div className="space-y-2">
              {currentDayPlan.accionesManana.map((task, idx) => {
                const taskId = `day_${currentDayPlan.dia}_task_m_${idx}`;
                const checked = !!completedItems[taskId];
                return (
                  <button
                    key={idx}
                    onClick={() => toggleCheck(taskId)}
                    className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm flex items-start space-x-3 transition-colors ${
                      checked
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950 line-through opacity-80'
                        : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-800'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-stone-400 mt-0.5 shrink-0" />
                    )}
                    <span>{task}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tarde */}
          <div>
            <h4 className="text-xs font-bold uppercase text-orange-800 tracking-wider mb-2 flex items-center space-x-1.5">
              <span>☀️ ACCIONES DE LA TARDE</span>
            </h4>
            <div className="space-y-2">
              {currentDayPlan.accionesTarde.map((task, idx) => {
                const taskId = `day_${currentDayPlan.dia}_task_t_${idx}`;
                const checked = !!completedItems[taskId];
                return (
                  <button
                    key={idx}
                    onClick={() => toggleCheck(taskId)}
                    className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm flex items-start space-x-3 transition-colors ${
                      checked
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950 line-through opacity-80'
                        : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-800'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-stone-400 mt-0.5 shrink-0" />
                    )}
                    <span>{task}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Noche */}
          <div>
            <h4 className="text-xs font-bold uppercase text-indigo-900 tracking-wider mb-2 flex items-center space-x-1.5">
              <span>🌙 RITUALES DE LA NOCHE</span>
            </h4>
            <div className="space-y-2">
              {currentDayPlan.ritualesNoche.map((task, idx) => {
                const taskId = `day_${currentDayPlan.dia}_task_n_${idx}`;
                const checked = !!completedItems[taskId];
                return (
                  <button
                    key={idx}
                    onClick={() => toggleCheck(taskId)}
                    className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm flex items-start space-x-3 transition-colors ${
                      checked
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950 line-through opacity-80'
                        : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-800'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-stone-400 mt-0.5 shrink-0" />
                    )}
                    <span>{task}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
