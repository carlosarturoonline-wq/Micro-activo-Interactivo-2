import React, { useState } from 'react';
import {
  Utensils,
  Clock,
  ChevronDown,
  ChevronUp,
  Download,
  Sparkles,
  CheckCircle2,
  Flame,
  Leaf,
  Printer,
  BookOpen
} from 'lucide-react';

export interface Recipe {
  dayNumber: number;
  dayName: string;
  title: string;
  subtitle: string;
  benefit: string;
  prepTime: string;
  difficulty: string;
  ingredients: string[];
  instructions: string[];
  cefiroTip: string;
  category: string;
}

export const MENU_RECIPES: Recipe[] = [
  {
    dayNumber: 1,
    dayName: 'Lunes',
    title: 'Crema Sedosa de Calabaza, Cúrcuma y Jengibre con Semillas de Girasol',
    subtitle: 'Reseteo vascular post-fin de semana y supresión de metaloproteinasas (MMP-1)',
    benefit: 'Bloquea las enzimas destruidoras de colágeno provocadas por estrés e inicia la hidratación profunda.',
    prepTime: '15 min',
    difficulty: 'Muy Fácil',
    category: 'Sopas & Cremas Lipofílicas',
    ingredients: [
      '300g de calabaza moscada o ahuyama pelada y picada',
      '1 cucharadita de cúrcuma orgánica en polvo',
      '1/2 cucharadita de jengibre fresco rallado',
      '1 cucharada de Aceite de Oliva Virgen Extra (EVOO) prensado en frío',
      '2 cucharadas de semillas de calabaza o girasol tostadas (ricas en Zinc y Magnesio)',
      '1 pizca de pimienta negra recién molida (esencial para activar la curcumina)',
      '250ml de caldo vegetal casero o agua mineral'
    ],
    instructions: [
      'Cocinar al vapor la calabaza durante 10 minutos hasta que esté muy suave.',
      'Transferir a la batidora junto con el caldo vegetal, la cúrcuma, el jengibre, la pimienta negra y el aceite de oliva.',
      'Triturar a alta velocidad durante 2 minutos hasta obtener una textura sedosa y aterciopelada.',
      'Servir en un cuenco tibio y espolvorear las semillas de girasol por encima justo antes de consumir.'
    ],
    cefiroTip: 'La pimienta negra contiene piperina, la cual multiplica la absorción de la curcumina en un 2,000%, potenciando la desactivación del estrés inflamatorio cutáneo.'
  },
  {
    dayNumber: 2,
    dayName: 'Martes',
    title: 'Salmón Silvestre al Horno sobre Cama de Espárragos y Eneldo',
    subtitle: 'Inyección directa de Ácidos Grasos Omega-3 y Astaxantina Lipídica',
    benefit: 'Repara la bicapa lipídica del queratinocito y aumenta la retención hídrica endógena.',
    prepTime: '20 min',
    difficulty: 'Fácil',
    category: 'Proteína Bioactiva & Protectora',
    ingredients: [
      '1 lomo de salmón silvestre (150-180g) con piel',
      '1 manojo de espárragos verdes triscados',
      '1 cucharada de eneldo fresco picado',
      '1 cucharada de aceite de oliva virgen extra',
      'Medio limón orgánico (jugo y ralladura)',
      'Una pizca de sal marina sin refinar'
    ],
    instructions: [
      'Precalentar el horno a 180°C (350°F).',
      'Colocar los espárragos en una fuente para horno y rociar con la mitad del aceite de oliva.',
      'Colocar el lomo de salmón sobre los espárragos, aderezar con la ralladura de limón, el eneldo fresco, la sal marina y el resto del aceite.',
      'Hornear durante 12-14 minutos. Servir tibio con unas gotas de jugo de limón fresco.'
    ],
    cefiroTip: 'La astaxantina natural del salmón actúa como un parasol interno que neutraliza los radicales libres acumulados durante la exposición diurna.'
  },
  {
    dayNumber: 3,
    dayName: 'Miércoles',
    title: 'Bowl Calmante de Quinoa, Aguacate, Espinacas Baby y Sésamo',
    subtitle: 'Precursores de L-Triptófano y Magnesio Celular para Síntesis de Melatonina',
    benefit: 'Facilita la transición suave hacia la fase N3 de sueño profundo y disminuye el cortisol nocturno.',
    prepTime: '12 min',
    difficulty: 'Muy Fácil',
    category: 'Carbohidrato Complejo Circadiano',
    ingredients: [
      '1/2 taza de quinoa cocida tibia',
      '1/2 aguacate maduro laminado',
      '2 tazas de espinacas baby frescas lavadas',
      '1 cucharadita de semillas de sésamo blanco y negro tostadas',
      '1 cucharada de aceite de sésamo o de oliva virgen extra',
      '1 cucharadita de vinagre de manzana bio sin filtrar (con la madre)'
    ],
    instructions: [
      'Disponer las espinacas frescas como base del cuenco.',
      'Agregar la quinoa tibia a un lado y el aguacate laminado al otro.',
      'Emulsionar el aceite con el vinagre de manzana y rociar suavemente por encima.',
      'Coronar con las semillas de sésamo tostadas.'
    ],
    cefiroTip: 'Los carbohidratos complejos de bajo índice glucémico como la quinoa tomados 2.5 horas antes de dormir ayudan a transportar el triptófano a través de la barrera hematoencefálica.'
  },
  {
    dayNumber: 4,
    dayName: 'Jueves',
    title: 'Pechuga de Pavo Bio al Vapor con Brócoli, Ajo y Aceite de Oliva',
    subtitle: 'Aporte masivo de Glicina y Prolina para la Síntesis Dérmica de Colágeno',
    benefit: 'Suministra los bloques estructurales necesarios para la reconstrucción de fibras elásticas a la 1:30 AM.',
    prepTime: '18 min',
    difficulty: 'Fácil',
    category: 'Proteína Bio-Reparadora Nocturna',
    ingredients: [
      '150g de filete de pechuga de pavo orgánico',
      '1.5 tazas de floretes de brócoli fresco',
      '1 diente de ajo laminado muy fino',
      '1.5 cucharadas de aceite de oliva virgen extra',
      'Unas gotas de aminoácidos de coco o salsa tamari sin gluten',
      'Pimienta blanca y sal marina al gusto'
    ],
    instructions: [
      'Cocinar el pavo y el brócoli al vapor durante 10-12 minutos hasta que estén tiernos.',
      'En una sartén pequeña, saltear brevemente el ajo laminado en el aceite de oliva a fuego muy bajo (sin dorar demasiado).',
      'Colocar el pavo y el brócoli en un plato y verter por encima el aceite infundido con ajo.',
      'Sazonar con los aminoácidos de coco y consumir pacíficamente.'
    ],
    cefiroTip: 'El pavo es la fuente alimenticia más rica en glicina nocturna, el aminoácido imprescindible para el enrollamiento en triple hélice del procolágeno.'
  },
  {
    dayNumber: 5,
    dayName: 'Viernes',
    title: 'Caldo Curativo de Huesos/Verduras con Miso Blanco, Shiitake y Wakame',
    subtitle: 'Reconstitución del Eje Intestino-Piel y Restauración de la Microflora',
    benefit: 'Sana la hiperpermeabilidad intestinal para reducir erupciones reactivas y rojeces por inflamación.',
    prepTime: '15 min',
    difficulty: 'Muy Fácil',
    category: 'Elixir Probiótico & Colágeno Líquido',
    ingredients: [
      '300ml de caldo concentrado de huesos bio o caldo de verduras curativo',
      '1 cucharada de Miso Blanco orgánico (no pasteurizado)',
      '4 setas shiitake frescas fileteadas',
      '1 cucharadita de algas wakame deshidratadas',
      '1 tallo de cebollín finamente picado'
    ],
    instructions: [
      'Calentar el caldo a fuego medio con las setas shiitake y el alga wakame durante 6 minutos hasta que se ablanden.',
      'Retirar del fuego (muy importante: el caldo NO debe estar hirviendo para no matar los probióticos del miso).',
      'En una taza, disolver la cucharada de miso blanco con un poco de caldo tibio e incorporarlo a la sopa.',
      'Decorar con cebollín fresco y tomar en sorbos lentos y conscientes.'
    ],
    cefiroTip: 'Nunca vistas o hiervas el miso a más de 60°C; la enzimas vivas del miso regulan la interleucina-10 intestinal, reduciendo rojeces faciales al despertar.'
  },
  {
    dayNumber: 6,
    dayName: 'Sábado',
    title: 'Filete de Lubina a la Plancha con Salteado de Calabacín y Almendras',
    subtitle: 'Digestión Ultra-Ligera y Protección Lipofílica de Vitamina E',
    benefit: 'Evita la termogénesis digestiva nocturna excesiva para mantener la piel fresca y esculpida.',
    prepTime: '15 min',
    difficulty: 'Muy Fácil',
    category: 'Cena Ligera Esculpidora',
    ingredients: [
      '1 filete de lubina o merluza salvaje (150g)',
      '1 calabacín mediano cortado en espirales o rodajas finas',
      '1 cucharada de almendras laminadas tostadas',
      '1 cucharada de aceite de oliva virgen extra',
      'Unas ramitas de romero fresco',
      'Sal marina y ralladura de limón'
    ],
    instructions: [
      'En una sartén antiadherente con unas gotas de aceite de oliva, marcar el filete de lubina con la piel hacia abajo durante 4 minutos. Dar la vuelta 2 minutos más.',
      'En otra sartén, saltear el calabacín con el romero y el resto del aceite durante 3-4 minutos (que quede firme/al dente).',
      'Servir el pescado sobre la cama de calabacín, espolvorear las almendras tostadas y la ralladura de limón.'
    ],
    cefiroTip: 'Cenar pescado blanco los sábados previene la retención hídrica por sodio, amaneciendo con los contornos faciales definidos y sin bolsas oculares.'
  },
  {
    dayNumber: 7,
    dayName: 'Domingo',
    title: 'Ensalada Templada de Boniato Asado, Rúcula, Nueces de Brasil e Hinojo',
    subtitle: 'Dosis Celular de Beta-Carotenos Precursores de Vitamina A & Selenio',
    benefit: 'Estimula la renovación de la epidermis y potencia la enzima antioxidante glutatión peroxidasa.',
    prepTime: '20 min',
    difficulty: 'Fácil',
    category: 'Detox Genómico Circadiano',
    ingredients: [
      '150g de boniato o camote en cubos asado previamente',
      '2 tazas de rúcula salvaje fresca',
      '2 nueces de Brasil troceadas (dosis completa de Selenio)',
      '1/4 de bulbo de hinojo cortado en juliana muy fina',
      '1 cucharada de aceite de oliva virgen extra',
      '1 cucharadita de mostaza antigua de Dijon y 1 cucharadita de miel cruda bio'
    ],
    instructions: [
      'En un bol grande, mezclar la rúcula salvaje con el hinojo en juliana.',
      'Añadir los cubos de boniato asado tibios por encima.',
      'Preparar la vinagreta batiendo el aceite de oliva, la mostaza de Dijon y la miel cruda.',
      'Rociar sobre la ensalada y rematar con las 2 nueces de Brasil troceadas.'
    ],
    cefiroTip: 'Tan solo dos nueces de Brasil al día cubren el 100% de la CDR de selenio orgánico, cofactor biológico indispensable para la detoxificación celulardérmica.'
  }
];

export const AntiInflammatoryMenuBono: React.FC = () => {
  const [openDays, setOpenDays] = useState<number[]>([1]); // First recipe open by default
  const [completedDays, setCompletedDays] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('cefiro_completed_menu_recipes');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleDay = (dayNum: number) => {
    setOpenDays((prev) =>
      prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum]
    );
  };

  const toggleCompleteRecipe = (dayNum: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = completedDays.includes(dayNum)
      ? completedDays.filter((d) => d !== dayNum)
      : [...completedDays, dayNum];
    setCompletedDays(updated);
    try {
      localStorage.setItem('cefiro_completed_menu_recipes', JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto pb-12">
      {/* HEADER BONO 1 */}
      <div className="bg-gradient-to-br from-stone-900 via-stone-950 to-stone-900 border border-[#A2B9A6]/30 rounded-3xl p-6 sm:p-10 text-stone-100 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-[#A2B9A6]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#A2B9A6]/15 text-[#A2B9A6] border border-[#A2B9A6]/30 text-xs font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Bono Exclusivo #1 • Nutrición Circadiana Cutánea</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight leading-tight">
              Menú Nocturno Anti-Inflamatorio de 7 Días
            </h2>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed font-sans">
              Diseñado para suprimir picos térmicos digestivos y desactivar la enzima MMP-1 (destructora de colágeno) entre las 1:00 AM y 3:00 AM. Recetas de rápida preparación (12 a 20 min) ricas en precursores lipídicos, triptófano y zinc.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
            <button
              onClick={handlePrint}
              className="flex items-center justify-center space-x-2 px-5 py-3 bg-[#A2B9A6] hover:bg-[#8ea893] text-stone-950 rounded-2xl text-xs font-bold transition-all shadow-lg hover:shadow-xl cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir / Guardar en PDF</span>
            </button>
          </div>
        </div>

        {/* STATS BANNER */}
        <div className="mt-8 pt-6 border-t border-stone-800 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="bg-stone-900/80 p-3 rounded-2xl border border-stone-800">
            <span className="block text-xs text-stone-400 font-medium">Duración</span>
            <span className="text-base font-bold text-[#A2B9A6]">7 Días / L-D</span>
          </div>
          <div className="bg-stone-900/80 p-3 rounded-2xl border border-stone-800">
            <span className="block text-xs text-stone-400 font-medium">Tiempo Medio</span>
            <span className="text-base font-bold text-[#A2B9A6]">15 Minutos</span>
          </div>
          <div className="bg-stone-900/80 p-3 rounded-2xl border border-stone-800">
            <span className="block text-xs text-stone-400 font-medium">Objetivo</span>
            <span className="text-base font-bold text-[#A2B9A6]">Cero Inflamación</span>
          </div>
          <div className="bg-stone-900/80 p-3 rounded-2xl border border-stone-800">
            <span className="block text-xs text-stone-400 font-medium">Progreso Probado</span>
            <span className="text-base font-bold text-[#A2B9A6]">
              {completedDays.length} / 7 Recetas
            </span>
          </div>
        </div>
      </div>

      {/* WHY ANTI-INFLAMMATORY DINNER MATTERS */}
      <div className="bg-[#FDFBF7] border border-stone-200/80 rounded-3xl p-6 sm:p-8 text-stone-800 shadow-sm space-y-4">
        <h3 className="text-lg font-serif font-bold text-stone-900 flex items-center space-x-2">
          <Leaf className="w-5 h-5 text-[#3b5343]" />
          <span>¿Por qué la cena dicta la juventud de tu piel por la mañana?</span>
        </h3>
        <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
          Cuando cenas alimentos ultra-procesados, altos en sodio, azúcares refinados o grasas trans saturadas después de las 8:00 PM, tu cuerpo destina hasta el 70% de la sangre periférica al tracto gastrointestinal para procesar la digestión pesada. Esto provoca dos efectos destructivos:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-red-50/70 rounded-2xl border border-red-100 text-red-900 space-y-1">
            <span className="font-bold block text-red-950">1. Vasoconstricción Facial Periférica</span>
            <p className="text-red-800/90 leading-normal">
              Las células madre de la dermis sufren hipoxia (falta de oxígeno), impidiendo la reconstrucción celular de la fase N3 de sueño.
            </p>
          </div>
          <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-100 text-emerald-950 space-y-1">
            <span className="font-bold block text-emerald-950">2. Solución Céfiro Bio-Piel</span>
            <p className="text-emerald-800/90 leading-normal">
              Cenas ligeras ricas en nutrientes lipofílicos se digieren en 45 min, liberando el flujo sanguíneo hacia el rostro durante la ventana de 1:00 AM a 3:00 AM.
            </p>
          </div>
        </div>
      </div>

      {/* 7 RECIPES LIST */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-xl font-serif font-bold text-stone-900 flex items-center space-x-2">
            <Utensils className="w-5 h-5 text-[#3b5343]" />
            <span>Recetario Semanal Organizado (Lunes a Domingo)</span>
          </h3>
          <span className="text-xs text-stone-500 font-medium">Haz clic en cada día para desplegar</span>
        </div>

        {MENU_RECIPES.map((recipe) => {
          const isOpen = openDays.includes(recipe.dayNumber);
          const isDone = completedDays.includes(recipe.dayNumber);

          return (
            <div
              key={recipe.dayNumber}
              className={`border rounded-2xl transition-all overflow-hidden ${
                isDone
                  ? 'bg-emerald-50/30 border-emerald-200'
                  : 'bg-white border-stone-200 hover:border-stone-300 shadow-sm'
              }`}
            >
              {/* ACCORDION HEADER */}
              <div
                onClick={() => toggleDay(recipe.dayNumber)}
                className="p-5 sm:p-6 flex items-center justify-between cursor-pointer select-none gap-4"
              >
                <div className="flex items-center space-x-4 min-w-0">
                  <div
                    className={`w-12 h-12 rounded-2xl flex flex-col items-center justify-center shrink-0 text-xs font-bold transition-colors ${
                      isDone
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#3b5343] text-stone-100'
                    }`}
                  >
                    <span className="text-[10px] uppercase font-semibold opacity-80">Día</span>
                    <span className="text-base leading-none font-black">{recipe.dayNumber}</span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-[#3b5343] uppercase tracking-wide">
                        {recipe.dayName}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 font-medium">
                        {recipe.category}
                      </span>
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-stone-900 truncate mt-0.5">
                      {recipe.title}
                    </h4>
                    <p className="text-xs text-stone-500 truncate hidden sm:block">
                      {recipe.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 shrink-0">
                  <button
                    onClick={(e) => toggleCompleteRecipe(recipe.dayNumber, e)}
                    className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      isDone
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200 border border-stone-200'
                    }`}
                  >
                    <CheckCircle2 className={`w-4 h-4 ${isDone ? 'text-emerald-600' : 'text-stone-400'}`} />
                    <span className="hidden sm:inline">{isDone ? 'Probada' : 'Marcar Probada'}</span>
                  </button>

                  <div className="p-2 rounded-xl bg-stone-100 text-stone-600">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </div>
              </div>

              {/* ACCORDION CONTENT */}
              {isOpen && (
                <div className="px-5 pb-6 sm:px-6 pt-2 border-t border-stone-100 space-y-6 animate-fadeIn">
                  {/* METADATA BAR */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 bg-stone-50 rounded-xl text-xs text-stone-700">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-[#3b5343]" />
                      <span>
                        <strong>Tiempo Prep:</strong> {recipe.prepTime}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Flame className="w-4 h-4 text-amber-600" />
                      <span>
                        <strong>Dificultad:</strong> {recipe.difficulty}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 sm:col-span-1">
                      <Sparkles className="w-4 h-4 text-emerald-600" />
                      <span>
                        <strong>Beneficio:</strong> {recipe.benefit}
                      </span>
                    </div>
                  </div>

                  {/* INGREDIENTS & PREPARATION GRID */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* INGREDIENTS */}
                    <div className="space-y-3 bg-[#FDFBF7] p-4 sm:p-5 rounded-2xl border border-stone-200/70">
                      <h5 className="font-bold text-stone-900 text-sm flex items-center space-x-2">
                        <Utensils className="w-4 h-4 text-[#3b5343]" />
                        <span>Ingredientes Bioactivos</span>
                      </h5>
                      <ul className="space-y-2 text-xs text-stone-700">
                        {recipe.ingredients.map((ing, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#3b5343] mt-1.5 shrink-0" />
                            <span className="leading-relaxed">{ing}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* PREPARATION STEPS */}
                    <div className="space-y-3 bg-stone-50 p-4 sm:p-5 rounded-2xl border border-stone-200/70">
                      <h5 className="font-bold text-stone-900 text-sm flex items-center space-x-2">
                        <BookOpen className="w-4 h-4 text-[#3b5343]" />
                        <span>Preparación Rápida Paso a Paso</span>
                      </h5>
                      <ol className="space-y-2.5 text-xs text-stone-700">
                        {recipe.instructions.map((step, idx) => (
                          <li key={idx} className="flex items-start space-x-2.5">
                            <span className="w-5 h-5 rounded-full bg-stone-200 text-stone-800 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <span className="leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  {/* SECRET CEFIRO TIP */}
                  <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-xs text-stone-900 space-y-1">
                    <span className="font-bold text-amber-900 flex items-center space-x-1.5">
                      <Sparkles className="w-4 h-4 text-amber-700" />
                      <span>Secreto Circadiano Céfiro:</span>
                    </span>
                    <p className="text-stone-800 leading-relaxed italic">{recipe.cefiroTip}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* FOOTER CTA */}
      <div className="p-6 bg-stone-900 text-white rounded-3xl border border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-bold text-base text-stone-100">¿Quieres tener este recetario en tu cocina?</h4>
          <p className="text-xs text-stone-400">Puedes imprimir la lista completa o guardarla en PDF directamente.</p>
        </div>
        <button
          onClick={handlePrint}
          className="flex items-center space-x-2 px-6 py-3 bg-[#A2B9A6] hover:bg-[#8ea893] text-stone-950 font-bold rounded-2xl text-xs transition-all shadow-md shrink-0 cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Imprimir / Exportar PDF</span>
        </button>
      </div>
    </div>
  );
};
