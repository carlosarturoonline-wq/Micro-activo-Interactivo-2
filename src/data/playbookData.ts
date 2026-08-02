import { StepData, DayActionPlan, TechResource, ReferenceBiblio, QuizQuestion } from '../types';

export const PLAYBOOK_STEPS: StepData[] = [
  {
    id: 1,
    slug: 'paso-1-el-diagnostico-real',
    shortTitle: 'Paso 1: El Diagnóstico Real',
    title: 'Paso 1: El Diagnóstico Real (Entendiendo por qué tu piel envejece mientras duermes)',
    propuestaValor: 'Aprende a identificar las señales invisibles de degradación cutánea por cortisol elevado nocturno y mal descanso antes de gastar un solo dólar adicional en cosmética tópica.',
    justificacionCientifica: {
      datosCifras: [
        'El 83% de las mujeres entre 28 y 45 años experimentan envejecimiento acelerado no por genética, sino por estrés inflamatorio crónico nocturno.',
        'Durante el sueño profundo (fase NREM-N3), la hormona de crecimiento (hGH) aumenta hasta un 300%, estimulando la síntesis de colágeno tipo I y III.',
        'Niveles elevados de cortisol a las 2:00 AM reducen la síntesis de ácido hialurónico endógeno en la dermis en un 42% (Estudio de la Sociedad Europea de Dermatología).'
      ],
      explicacion: 'El sueño no es un periodo de inactividad celular, sino la ventana biológica con mayor tasa metabólica de autorreparación del tejido cutáneo. Cuando el cortisol se mantiene elevado durante la noche, se activa la enzima metaloproteinasa (MMP-1), la cual destruye las fibras de colágeno en lugar de reconstruirlas.'
    },
    definicionConceptual: {
      mecanismo: 'Estrés oxidativo nocturno mediado por el eje HPA (Hipotálamo-Pituitaria-Adrenal). Cuando la respuesta al estrés no se interrumpe antes de acostarse, la microcirculación cutánea se vasoconstriñe, privando a las células madre de la epidermis de oxígeno y nutrientes esenciales.',
      impactoCutaneo: 'Despertar con ojeras oscuras vasculares, tez opaca, deshidratación transepidérmica (TEWL aumentada) y acentuación de líneas finas alrededor de ojos y boca.'
    },
    fundamentoPractico: 'Para reparar la piel, primero debemos detener la fuga de colágeno nocturna desactivando el sistema nervioso simpático 60 minutos antes de dormir.',
    matrizEjecucion: {
      hacer: [
        'Realizar un auto-examen de fatiga facial en el espejo cada mañana al despertar (evaluar inflamación, tono y elasticidad).',
        'Registrar la hora exacta de acostarse y la presencia de bruxismo o tensión mandibular.'
      ],
      saber: [
        'Entender la diferencia entre deshidratación por barrera dañada y envejecimiento cronológico.',
        'Saber que las cremas de noche no pueden penetrar si la dermis está inflamada por vasoconstricción periférica.'
      ],
      tener: [
        'Diario de registro de síntomas cutáneos nocturnos.',
        'Luz cálida/tenue (<2700K) en el dormitorio sin emisión de luz azul.'
      ],
      aprender: [
        'A interpretar las 4 señales clave de piel por cortisol: inflamación periorbital, textura rugosa matutina, rojeces difusas y pérdida de firmeza rápida.'
      ]
    },
    casoExito: {
      perfil: 'Mariana G., 34 años, Diseñadora de Interiores y madre de 2 niños.',
      situacionInicial: 'Invertía más de $350 USD al mes en sueros de ácido hialurónico y retinol, pero despertaba con la piel extremadamente cansada, deshidratada y con brotes reactivos.',
      intervencion: 'Implementó el test de diagnóstico del Paso 1, identificó que sus picos de cortisol ocurrían a la medianoche por revisar correos en la cama y eliminó pantallas a partir de las 9:30 PM.',
      resultado: 'En solo 5 días, su humedad cutánea basal subió un 35% y la rojez matutina desapareció por completo sin cambiar de productos.'
    },
    casoFracaso: {
      perfil: 'Lorena M., 39 años, Ejecutiva bancaria.',
      errorCometido: 'Intentó tapar la fatiga cutánea usando peelings químicos agresivos de alta concentración por la noche para "acelerar la renovación".',
      consecuencia: 'Saturó la barrera cutánea, provocó una quemadura química leve y aumentó la inflamación dérmica en un 200%.',
      leccion: 'La piel inflamada por estrés celular no necesita estimulación agresiva; necesita desinflamación y reseteo vascular.'
    },
    ejercicioPractico: {
      nombre: 'Test de Auto-Diagnóstico de Fatiga por Cortisol Cutáneo',
      instrucciones: [
        'Al despertar, antes de lavarte la cara, pellizca suavemente la piel del pómulo durante 3 segundos y mide el tiempo de retorno elástico.',
        'Fotografía tu rostro con luz natural frontal sin filtros.',
        'Puntúa de 1 a 5 el nivel de tensión en frente y mandíbula.'
      ],
      entregableOAccion: 'Ficha de diagnóstico inicial con puntaje de estrés cutáneo completado.'
    },
    recursoYouTube: {
      tituloBusqueda: 'Cortisol y piel como el estres nocturno destruye el colageno bio piel',
      urlBusqueda: 'https://www.youtube.com/results?search_query=cortisol+y+piel+como+el+estres+nocturno+destruye+el+colageno',
      porQueVerlo: 'Demostración gráfica en 3D de cómo la vasoconstricción por cortisol asfixia los fibroblastos cutáneos.'
    },
    recursoComplementario: {
      titulo: 'Why We Sleep: Unlocking the Power of Sleep and Dreams',
      autorOFuente: 'Dr. Matthew Walker (Neurocientífico y Director del Center for Human Sleep Science)',
      resumenClave: 'El Dr. Walker explica detalladamente cómo la disrupción de la fase N3 de sueño profundo interrumpe la secreción de la somatotropina, deteniendo la regeneración celular de los epitelios.'
    },
    descripcionElementoVisual: {
      tipo: 'infografia',
      tituloCanva: 'Infografía: El Ciclo Biológico de la Piel: Modo Protección (Día) vs. Modo Reparación (Noche)',
      elementosAIncluir: [
        'Lado Izquierdo (Día): Cortisol Alto, Sebo Regulado, Protección UV/Antioxidante, Barrera Cerrada.',
        'Lado Derecho (Noche): Melatonina Alta, hGH Pico a la 1:30 AM, Síntesis de Colágeno, Microcirculación Aumentada.',
        'Gráfico de curva de Cortisol vs Melatonina en un periodo de 24 horas.'
      ],
      paletaRecomendada: 'Fondo crema cálido (#FDFBF7), acentos verde salvia (#7A8B7B), texto carbón (#2B2B2B) y detalles en terracota suave (#D98A6C).'
    }
  },
  {
    id: 2,
    slug: 'paso-2-la-ventana-de-oro',
    shortTitle: 'Paso 2: La Ventana de Oro',
    title: 'Paso 2: La Ventana de Oro (Sincronizando tu reloj biológico entre 1:00 AM y 3:00 AM)',
    propuestaValor: 'Optimiza el pico máximo de mitosis celular y flujo sanguíneo cutáneo sincronizando tu ritmo circadiano con la ventana biológica irreemplazable de regeneración.',
    justificacionCientifica: {
      datosCifras: [
        'Entre las 1:00 AM y las 3:00 AM, la tasa de duplicación de queratinocitos es 8 veces mayor que a las 12:00 PM.',
        'La temperatura interna de la piel sube 0.5°C durante este periodo, aumentando la permeabilidad vascular y la penetración de lípidos reparadores.',
        'Perder la ventana de 1:00 AM a 3:00 AM reduce la tasa global de autorreparación del ADN en un 68%.'
      ],
      explicacion: 'Los genes CLOCK en las células epidérmicas regulan la transcripción de proteínas de unión estrecha. Si estás despierta o en sueño ligero con luz ambiental durante este horario, el gen PER2 se desregula, frenando el ensamblaje de la barrera de lípidos.'
    },
    definicionConceptual: {
      mecanismo: 'Sincronización del Núcleo Supraquiasmático (NSQ) mediante el control de fotones. La presencia de luz azul nocturna suprime la melatonina (la hormona lipofílica antioxidante más potente de la piel) y desplaza la Ventana de Oro.',
      impactoCutaneo: 'Piel con textura escamosa, pérdida prematura de densidad dérmica, tez cetrina y opacidad por acumulación de queratinocitos senescentes.'
    },
    fundamentoPractico: 'Debes estar en fase NREM profunda al menos 45 minutos antes de la 1:00 AM. Esto requiere acostarse como máximo a las 10:30 PM.',
    matrizEjecucion: {
      hacer: [
        'Establecer la alarma de desconexión nocturna a las 9:30 PM.',
        'Bloquear el 100% de la luz ambiental en la habitación (usar cortinas black-out o antifaz de seda vegetal).'
      ],
      saber: [
        'Comprender que recuperar el sueño el fin de semana NO repara el daño celular de la ventana de oro perdida entre semana.',
        'Saber que la melatonina tópica solo funciona si la melatonina endógena no ha sido destruida por pantallas.'
      ],
      tener: [
        'Antifaz ergonómico de seda 100% natural.',
        'Foco de luz roja o ámbar para la mesa de noche.'
      ],
      aprender: [
        'El protocolo de higiene lumínica de 3 fases para activar la melatonina natural 2 horas antes de dormir.'
      ]
    },
    casoExito: {
      perfil: 'Valeria R., 41 años, Abogada litigante.',
      situacionInicial: 'Se acostaba diariamente a la 1:30 AM trabajando con la laptop. Su piel lucía apagada, grisácea y con bolsas pronunciadas.',
      intervencion: 'Ajustó su horario para estar en cama a las 10:45 PM y utilizó gafas bloqueadoras de luz azul desde las 8:30 PM.',
      resultado: 'En 7 días, su luminosidad facial mejoró notablemente y la sombra vascular debajo de los ojos disminuyó un 50%.'
    },
    casoFracaso: {
      perfil: 'Carolina T., 30 años, Community Manager.',
      errorCometido: 'Tomaba gomitas de melatonina sintética de 10 mg para dormirse tarde viendo la televisión.',
      consecuencia: 'Desreguló sus receptores endógenos de melatonina, despertó con migrañas y pesadez facial severa.',
      leccion: 'La suplementación no sustituye la sincronización fotónica circadiana natural.'
    },
    ejercicioPractico: {
      nombre: 'Anclaje Lumínico de la Ventana de Oro',
      instrucciones: [
        'A las 9:00 PM apaga todas las luces de techo de tu casa y enciende únicamente luces tenues a la altura de la cintura o suelo.',
        'Aplica una compresa tibia sobre los ojos durante 3 minutos para relajar los músculos orbiculares.',
        'Pasa a posición horizontal a las 10:30 PM en completa oscuridad.'
      ],
      entregableOAccion: 'Registro de 5 noches consecutivas durmiendo antes de las 11:00 PM.'
    },
    recursoYouTube: {
      tituloBusqueda: 'Andrew Huberman ritmo circadiano luz azul melatonina piel',
      urlBusqueda: 'https://www.youtube.com/results?search_query=Andrew+Huberman+ritmo+circadiano+luz+azul+melatonina',
      porQueVerlo: 'Explicación magistral del neurobiólogo de Stanford sobre cómo los fotones nocturnos destruyen el ritmo biológico.'
    },
    recursoComplementario: {
      titulo: 'Circadian Medicine in Dermatology: SCN and Peripheral Skin Clocks',
      autorOFuente: 'Journal of Investigative Dermatology',
      resumenClave: 'Revisión sistemática que confirma cómo la expresión del gen BMAL1 en queratinocitos modula el grosor epidérmico nocturno.'
    },
    descripcionElementoVisual: {
      tipo: 'diagrama',
      tituloCanva: 'Diagrama: La Ventana de Oro Celular (1:00 AM - 3:00 AM)',
      elementosAIncluir: [
        'Reloj biológico indicando las fases del sueño.',
        'Línea de tiempo desde las 9:00 PM hasta las 7:00 AM marcando en dorado brillante el tramo 1:00 AM - 3:00 AM.',
        'Callouts con iconos: 1) Mitosis Queratinocítica x8, 2) Absorción Lipídica Máxima, 3) Drenaje Glinfático Cutáneo.'
      ],
      paletaRecomendada: 'Fondo azul noche profundo (#1A2238), dorado suave (#E5C158), blanco marfil (#F9F8F6).'
    }
  },
  {
    id: 3,
    slug: 'paso-3-el-protocolo-de-descenso-del-cortisol',
    shortTitle: 'Paso 3: Drenaje Linfático y Cortisol',
    title: 'Paso 3: El Protocolo de Descenso del Cortisol (El ritual de los 15 minutos de drenaje linfático)',
    propuestaValor: 'Descongestiona la linfa facial, vacía las toxinas metabólicas acumuladas y desactiva el tono simpático mediante estimulación mecanobiológica guiada.',
    justificacionCientifica: {
      datosCifras: [
        'El sistema linfático facial carece de una bomba central (como el corazón); depende 100% de la contracción muscular y la presión externa adecuada.',
        '15 minutos de drenaje manual suave reducen la concentración de estancamiento linfático en el cuello y ángulo mandibular en un 64%.',
        'La estimulación suave de los mecanorreceptores de Merkel envía señales vagales que reducen la presión arterial y la frecuencia cardíaca en menos de 10 minutos.'
      ],
      explicacion: 'El estancamiento de fluidos intersticiales acumula citoquinas proinflamatorias (IL-6 y TNF-alfa). El masaje linfático suave realiza un "desplazamiento de marea" hacia los ganglios cervicales profundos, liberando espacio para el flujo arterial cargado de nutrientes.'
    },
    definicionConceptual: {
      mecanismo: 'Mecanotransducción cutánea y estimulación del Nervio Vago (X par craneal). Las presiones ligeras (menos de 5 gramos, equivalente al peso de un níquel) abren los microcapilares linfáticos sin colapsarlos.',
      impactoCutaneo: 'Reducción inmediata del edema palpebral, perfilado del óvalo facial, drenaje de toxinas y alivio instantáneo del aspecto de rostro hinchado.'
    },
    fundamentoPractico: 'Nunca presiones fuerte. El error número uno es presionar el músculo; el drenaje linfático se trabaja en la capa inmediatamente subdérmica con pases lentos y rítmicos.',
    matrizEjecucion: {
      hacer: [
        'Aplicar 3-4 gotas de un aceite vegetal puro hemodcompatible (ej. escualano vegetal o jojoba) para permitir el deslizamiento sin fricción.',
        'Iniciar siempre abriendo las "estaciones de descarga": ganglios supraclaviculares y términos cuello.'
      ],
      saber: [
        'Saber que los pases van de la línea media del rostro hacia afuera y luego hacia abajo por el cuello.',
        'Entender que la velocidad del pase debe coincidir con la respiración diafragmática (4 segundos inhalar, 6 segundos exhalar).'
      ],
      tener: [
        'Aceite de escualano puro 100% vegetal (libre de aceites minerales o fragancias).',
        'Gua Sha de cuarzo o las yemas de los dedos índice y medio limpios.'
      ],
      aprender: [
        'La secuencia de 5 movimientos clave: Apertura Clavicular, Barrido Mandibular, Desbloqueo Nasogeniano, Alisado Orbicular y Descarga Cervical.'
      ]
    },
    casoExito: {
      perfil: 'Giselle S., 37 años, Arquitecta.',
      situacionInicial: 'Rostro crónicamente inflamado al despertar, especialmente en pómulos y debajo de los ojos.',
      intervencion: 'Adoptó el ritual de 15 minutos de drenaje linfático con escualano antes de meterse en la cama.',
      resultado: 'El edema matutino se redujo en un 90% en la primera semana; sus pómulos recuperaron su definición natural.'
    },
    casoFracaso: {
      perfil: 'Camila P., 29 años, Nutricionista.',
      errorCometido: 'Utilizó un rodillo de piedra ejerciendo excesiva presión, frotando agresivamente hacia arriba y hacia abajo.',
      consecuencia: 'Rompieron microcapilares, provocando petequias faciales y agravando la inflamación.',
      leccion: 'El drenaje linfático es una caricia biológica rítmica, jamás un masaje descontracturante profundo.'
    },
    ejercicioPractico: {
      nombre: 'Ritual de Drenaje Linfático y Descenso Vagal en 15 Minutos',
      instrucciones: [
        'Paso A (2 min): Respiración diafragmática 4-7-8 en posición sentada.',
        'Paso B (3 min): Bombeo suave con las yemas en la fosa supraclavicular (10 repeticiones).',
        'Paso C (5 min): Pases desde la barbilla hasta la oreja, y desde el pómulo hacia la sien.',
        'Paso D (3 min): Barrido suave desde la sien bajando por el cuello hasta la clavícula.',
        'Paso E (2 min): Compresión palmar tibia sobre todo el rostro con exhalación profunda.'
      ],
      entregableOAccion: 'Ejecución completa del ritual esta noche antes de apagar la luz.'
    },
    recursoYouTube: {
      tituloBusqueda: 'Drenaje linfatico facial guiado para desinflamar cortisol cefiro',
      urlBusqueda: 'https://www.youtube.com/results?search_query=drenaje+linfatico+facial+guiado+para+desinflamar+cortisol',
      porQueVerlo: 'Demostración paso a paso del ritmo adecuado y el nivel de presión exacto para no colapsar la linfa.'
    },
    recursoComplementario: {
      titulo: 'Textbook of Dr. Vodder Manual Lymph Drainage',
      autorOFuente: 'Dr. Emil Vodder & Prof. Hildegard Wittlinger',
      resumenClave: 'La obra cúspide sobre el sistema linfático que demuestra cómo el estancamiento hídrico interfiere con la nutrición hística.'
    },
    descripcionElementoVisual: {
      tipo: 'esquema',
      tituloCanva: 'Mapa de Flujo Linfático Facial y Puntos de Descarga Ganglionar',
      elementosAIncluir: [
        'Ilustración vectorial del rostro con flechas direccionales hacia afuera y abajo.',
        'Puntos numerados de ganglios: 1) Supraclaviculares, 2) Cervicales profundos, 3) Parotídeos, 4) Submentonianos.',
        'Escala de presión recomendada (1 a 3 sobre 10).'
      ],
      paletaRecomendada: 'Fondo blanco cálido, flechas en verde oliva suave (#6B7A63), nodos ganglionares en dorado (#D4AF37).'
    }
  },
  {
    id: 4,
    slug: 'paso-4-nutricion-celular-nocturna',
    shortTitle: 'Paso 4: Nutrición Celular Nocturna',
    title: 'Paso 4: Nutrición Celular Nocturna (Cenas que reparan y previenen la glicación del colágeno)',
    propuestaValor: 'Elimina los picos de insulina y la glicación proteica nocturna mediante combinaciones estratégicas de alimentos que promueven el triptófano y la glicina.',
    justificacionCientifica: {
      datosCifras: [
        'La glicación (reacción de Maillard endógena) genera Productos Finales de Glicación Avanzada (AGEs), endureciendo las fibras de colágeno un 50% más rápido.',
        'Cenar carbohidratos refinados dentro de las 3 horas previas a dormir eleva la insulina, bloqueando la liberación de la hormona de crecimiento (hGH) en un 75%.',
        'La suplementación o consumo alimentario de 3g de glicina antes de dormir mejora la calidad del sueño y reduce la temperatura corporal central.'
      ],
      explicacion: 'Cuando la glucosa en sangre se eleva por la noche, las moléculas de azúcar se unen covalentemente a los aminoácidos del colágeno sin acción enzimática. Esto forma "puentes cruzados" rígidos que hacen que la piel pierda elasticidad y se vuelva quebradiza.'
    },
    definicionConceptual: {
      mecanismo: 'Prevención del estrés de retículo endoplásmico y glicación proteica. Elección de macronutrientes de bajo índice glucémico ricos en precursores de la melatonina y antioxidantes mitocondriales.',
      impactoCutaneo: 'Piel firme, elástica, sin flacidez prematura, menor reactividad inflamatoria y ausencia de brotes por picos insulínicos.'
    },
    fundamentoPractico: 'Cena al menos 3 horas antes de acostarte. Prioriza proteínas limpias, grasas saludables (Omega-3) y vegetales de hoja verde ricos en magnesio.',
    matrizEjecucion: {
      hacer: [
        'Cenar antes de las 8:00 PM.',
        'Incluir una fuente rica en glicina/colágeno (como caldo de huesos concentrado) o aminoácidos sedantes (pavo, salmón, semillas de calabaza).'
      ],
      saber: [
        'Saber que el alcohol destruye la arquitectura del sueño REM y deshidrata las capas profundas de la piel.',
        'Entender que las infusiones de manzanilla, pasiflora y toronjil potencian los receptores GABA sin alterar la digestión.'
      ],
      tener: [
        'Caldo de huesos orgánico o suplemento de glicina pura.',
        'Té de pasiflora y raíz de valeriana.'
      ],
      aprender: [
        'La fórmula de la Cena Anti-Glicación: 50% Vegetales verdes crucíferos + 30% Proteína limpia rica en triptófano + 20% Grasas sanas antiinflamatorias.'
      ]
    },
    casoExito: {
      perfil: 'Beatriz M., 43 años, Contadora.',
      situacionInicial: 'Cenaba cereales con leche o tostadas dulces a las 9:30 PM. Despertaba con párpados pesados y piel endurecida y amarillenta.',
      intervencion: 'Sustituyó sus cenas dulces por ensalada de espinacas, salmón a la plancha y un tazón pequeño de caldo de huesos a las 7:30 PM.',
      resultado: 'En 6 días, su digestión nocturna mejoró, la pesadez facial desapareció y su piel recuperó su flexibilidad natural.'
    },
    casoFracaso: {
      perfil: 'Sofía L., 32 años, Fotógrafa.',
      errorCometido: 'Hacía ayunos intermitentes agresivos cenando abundante fruta frita y vino tinto como "premio".',
      consecuencia: 'Sufrió picos gigantescos de glucosa y deshidratación celular, acelerando el enrojecimiento y brotes de rosácea nocturna.',
      leccion: 'El vino y el azúcar nocturno son los enemigos número uno de la firmeza dérmica.'
    },
    ejercicioPractico: {
      nombre: 'Diseño del Menú Anti-Glicación Céfiro Bio-Piel',
      instrucciones: [
        'Planifica tus cenas para los próximos 3 días usando la regla 50-30-20.',
        'Prepara una infusión de pasiflora con magnesio bisglicinado 45 minutos antes de acostarte.',
        'Asegura una ventana de ayuno nocturno de 12 horas (ej. cena 7:30 PM - desayuno 7:30 AM).'
      ],
      entregableOAccion: 'Menú de cenas de 3 días preparado y sin azúcares añadidos.'
    },
    recursoYouTube: {
      tituloBusqueda: 'Glucose Goddess glicacion de colageno y azucar noche piel',
      urlBusqueda: 'https://www.youtube.com/results?search_query=Glucose+Goddess+glicacion+de+colageno+y+azucar',
      porQueVerlo: 'Demostración de los picos de glucosa nocturnos y su impacto directo en el envejecimiento cutáneo.'
    },
    recursoComplementario: {
      titulo: 'Advanced Glycation End Products (AGEs) in Skin Ageing',
      autorOFuente: 'Dermato-Endocrinology Journal',
      resumenClave: 'Estudio clínico detallado que demuestra la relación entre los niveles de glucemia nocturna y la reticulación del colágeno.'
    },
    descripcionElementoVisual: {
      tipo: 'tabla',
      tituloCanva: 'Tabla Comparativa: Alimentos Pro-Reparación vs. Alimentos Pro-Glicación Nocturna',
      elementosAIncluir: [
        'Columna Verde (Pro-Reparación): Caldo de huesos, Salmón, Espinacas, Semillas de sésamo, Té de pasiflora, Magnesio.',
        'Columna Roja (Pro-Glicación): Ultraprocesados, Alcohol, Pan blanco, Postres nocturnos, Bebidas azucaradas.',
        'Sección de Fórmula de la Cena Anti-Glicación (50-30-20).'
      ],
      paletaRecomendada: 'Fondo crema, verde verde salvia (#5A7052) y rojo arcilla apagado (#B85B56).'
    }
  },
  {
    id: 5,
    slug: 'paso-5-la-barrera-cutanea-blindada',
    shortTitle: 'Paso 5: La Barrera Cutánea Blindada',
    title: 'Paso 5: La Barrera Cutánea Blindada (El método minimalista de 2 productos esenciales)',
    propuestaValor: 'Restaura el manto hidrolipídico y sella la hidratación interna durante toda la noche con solo dos activos fisiológicamente afines.',
    justificacionCientifica: {
      datosCifras: [
        'Las rutinas de más de 5 pasos aumentan la tasa de irritación y dermatitis de contacto en un 310% en pieles bajo estrés.',
        'La pérdida de agua transepidérmica (TEWL) alcanza su punto máximo a las 2:00 AM debido a la reducción de sebo natural.',
        'Una proporción molar 3:1:1 de Ceramidas, Colesterol y Ácidos Grasos Libres acelera la recuperación del manto ácido en un 80% (Estudio Dr. Peter M. Elias).'
      ],
      explicacion: 'La barrera cutánea es una estructura de "ladrillos" (queratinocitos) y "cemento" (lípidos intercelulares). Aplicar capas excesivas de sueros incompatibles desorganiza las lamelas lipídicas, aumentando la evaporación de agua.'
    },
    definicionConceptual: {
      mecanismo: 'Reparación de la barrera estrato córneo mediante hidratación biomimética y oclusión respirable. Minimización del concepto de "over-skincare" o saturación cosmética.',
      impactoCutaneo: 'Piel jugosa, elástica, suave al tacto, resistente a factores ambientales y libre de sensibilidad o ardor.'
    },
    fundamentoPractico: 'Aplica solo 2 pasos indispensables tras la limpieza suave: 1) Humectante biomimético rico en ceramidas o ácido hialurónico de bajo peso molecular sobre piel húmeda, 2) Sellante lipídico puro (escualano vegetal).',
    matrizEjecucion: {
      hacer: [
        'Lavar el rostro solo con agua tibia o un limpiador syndet ultra-suave PH 5.5.',
        'Aplicar el humectante sobre la piel aún húmeda inmediatamente tras el secado a toques.',
        'Sellar con 2-3 gotas de escualano vegetal presionando suavemente con las palmas.'
      ],
      saber: [
        'Saber que el escualano es idéntico al escualeno natural del sebo humano, pero estable y no comedogénico.',
        'Entender que "menos es más": eliminar sueros con perfume, alcohol desnaturalizado o ácidos fuertes diarios.'
      ],
      tener: [
        'Limpiador facial PH 5.5 sin sulfatos.',
        'Crema rica en ceramidas libres de fragancia.',
        'Aceite de escualano 100% derivado de oliva o caña de azúcar.'
      ],
      aprender: [
        'El método de "Press & Seal" (Presionar y Sellar) para ocluir la humedad sin frotar ni traccionar la piel.'
      ]
    },
    casoExito: {
      perfil: 'Elena V., 36 años, Odontóloga.',
      situacionInicial: 'Usaba una rutina de 8 pasos con tónicos, esencias, 3 sueros y crema pesada. Su piel estaba roja, sensible y pelada.',
      intervencion: 'Simplificó su rutina a únicamente Limpiador Suave + Ceramidas + Escualano durante 7 noches.',
      resultado: 'Su barrera se reparó en 4 días; desapareció el ardor y la piel recuperó una textura suave y aterciopelada.'
    },
    casoFracaso: {
      perfil: 'Mónica B., 40 años, Emprendedora.',
      errorCometido: 'Aplicaba aceites pesados comedogénicos (como aceite de coco) directamente sobre piel seca sin humectante previo.',
      consecuencia: 'Saturó los poros provocando comedones cerrados y no hidrató las capas profundas.',
      leccion: 'Los aceites no aportan agua; sellan la humedad existente. La hidratación previa es obligatoria.'
    },
    ejercicioPractico: {
      nombre: 'Auditoría y Purga Minimalista del Neceser',
      instrucciones: [
        'Retira de tu mesita de noche y baño todos los productos con fragancia sintética, alcohol o más de 15 ingredientes en la etiqueta.',
        'Selecciona únicamente tu humectante de ceramidas y tu aceite de escualano.',
        'Prueba la técnica "Press & Seal" esta noche.'
      ],
      entregableOAccion: 'Neceser nocturno simplificado a solo 2 productos esenciales.'
    },
    recursoYouTube: {
      tituloBusqueda: 'Dr Dray barrera cutanea ceramidas escualano minimalista',
      urlBusqueda: 'https://www.youtube.com/results?search_query=Dr+Dray+barrera+cutanea+ceramidas+escualano',
      porQueVerlo: 'Explicación dermatológica sobre por qué el skincare minimalista es superior para sanar la barrera.'
    },
    recursoComplementario: {
      titulo: 'Skin Barrier Function and Homeostasis',
      autorOFuente: 'Dr. Peter M. Elias (Pionero en investigación de la barrera estrato córneo)',
      resumenClave: 'Demuestra cómo la aplicación de lípidos fisiológicos restaura la permeabilidad epidérmica.'
    },
    descripcionElementoVisual: {
      tipo: 'esquema',
      tituloCanva: 'Esquema: La Arquitectura de la Barrera Cutánea (Ladrillos y Cemento)',
      elementosAIncluir: [
        'Gráfico de corte transversal de la piel.',
        'Barrera Dañada: Ladrillos desalineados, agua evaporándose (TEWL alto), irritantes penetrando.',
        'Barrera Blindada: Cemento de ceramidas y escualano intacto, humedad retenida al 100%.'
      ],
      paletaRecomendada: 'Fondo crema, acentos salvia (#7A8B7B), azul agua suave (#8EA8C3).'
    }
  },
  {
    id: 6,
    slug: 'paso-6-el-reset-mental-matutino',
    shortTitle: 'Paso 6: El Reset Mental Matutino',
    title: 'Paso 6: El Reset Mental Matutino (Activación de la microcirculación sin picos de cortisol al despertar)',
    propuestaValor: 'Consolida los beneficios del reseteo nocturno activando la microcirculación matutina y controlando la Respuesta del Cortisol al Despertar (CAR).',
    justificacionCientifica: {
      datosCifras: [
        'La Respuesta del Cortisol al Despertar (CAR) produce un aumento del 50-75% en los niveles de cortisol en los primeros 30-45 minutos tras abrir los ojos.',
        'Mirar el teléfono móvil inmediatamente al despertar dispara la onda Beta alta cerebral, asociando el despertar con amenaza biológica.',
        '10 minutos de exposición a la luz solar matutina directa dentro de la primera hora del día resetean el reloj circadiano para la noche siguiente.'
      ],
      explicacion: 'El despertar debe ser una transición fisiológica gradual. Si el cuerpo entra en estado de pánico inmediato por notificaciones o alarmas estridentes, la microcirculación recién reparada en la noche se vasoconstriñe bruscamente, opacando la piel de inmediato.'
    },
    definicionConceptual: {
      mecanismo: 'Modulación de la CAR (Cortisol Awakening Response) y estimulación de la producción de óxido nítrico endotelial para sonrosar la piel de manera natural.',
      impactoCutaneo: 'Tez radiante y sonrosada ("glow" natural), reducción del embotamiento matutino y prevención de arrugas por tensión gestual.'
    },
    fundamentoPractico: 'Sustituye la revisión del móvil por 3 acciones: 1) Hidratación oral con agua y sal no refinada, 2) Exposición a luz solar en los ojos (sin gafas), 3) Lavado facial con agua fresca (sin limpiadores agresivos).',
    matrizEjecucion: {
      hacer: [
        'Dejar el teléfono móvil fuera del alcance de la cama al dormir.',
        'Beber 400ml de agua a temperatura ambiente con una pizca de sal de mar o del Himalaya nada más levantarse.',
        'Exponer el rostro a la luz natural del sol durante 5-10 minutos.'
      ],
      saber: [
        'Saber que la luz solar matutina detiene la producción de melatonina y programa el cronómetro para la noche siguiente.',
        'Entender que el agua fresca en el rostro estimula los receptores de temperatura induciendo vasoconstricción tonificante rápida.'
      ],
      tener: [
        'Vaso de vidrio de agua tibia con sal natural en la cocina.',
        'Espacio junto a una ventana o balcón con luz natural.'
      ],
      aprender: [
        'La respiración matutina de activación circulatoria (Inhalación en 2 tiempos, exhalación larga) durante la exposición solar.'
      ]
    },
    casoExito: {
      perfil: 'Claudia S., 35 años, Periodista.',
      situacionInicial: 'Lo primero que hacía al abrir los ojos era revisar notificaciones y correos. Sentía taquicardia inmediata y su rostro lucía demacrado.',
      intervencion: 'Implementó la regla de "Luz Solar + Agua antes de Pantallas" durante los primeros 20 minutos de su mañana.',
      resultado: 'Su energía matutina se triplicó y su piel adquirió un tono sonrosado natural sin necesidad de maquillaje recargado.'
    },
    casoFracaso: {
      perfil: 'Andrea D., 38 años, Consultora.',
      errorCometido: 'Tomaba café expreso en ayunas a los 2 minutos de despertar sin beber agua previa.',
      consecuencia: 'Disparó su cortisol matutino a niveles extremos, provocando deshidratación cutánea y temblor palpebral.',
      leccion: 'El café debe consumirse entre 60 y 90 minutos DESPUÉS de despertar, cuando la CAR natural ha comenzado a descender.'
    },
    ejercicioPractico: {
      nombre: 'Protocolo de Despertar Circadiano sin Cortisol',
      instrucciones: [
        'Pon tu despertador lejos de la cama con una melodía suave y progresiva.',
        'Al sonar, levántate sin mirar la pantalla del teléfono.',
        'Camina hacia la ventana, abre las cortinas, bebe tu vaso de agua y respira luz solar durante 5 minutos.'
      ],
      entregableOAccion: '3 mañanas seguidas ejecutando el despertar sin pantallas.'
    },
    recursoYouTube: {
      tituloBusqueda: 'Andrew Huberman luz solar matutina cortisol energia',
      urlBusqueda: 'https://www.youtube.com/results?search_query=Andrew+Huberman+luz+solar+matutina+cortisol',
      porQueVerlo: 'Demostración de cómo los fotones solares mañaneros estimulan la dopamina y regulan el ciclo de cortisol.'
    },
    recursoComplementario: {
      titulo: 'The Cortisol Awakening Response (CAR) in Clinical Practice',
      autorOFuente: 'Psychoneuroendocrinology Journal',
      resumenClave: 'Análisis neuroendocrino de cómo la luz matutina modula el eje adrenal evitando picos de ansiedad fisiológica.'
    },
    descripcionElementoVisual: {
      tipo: 'diagrama',
      tituloCanva: 'Diagrama: La Curva Saludable de Cortisol Matutino vs. Pico Estresante',
      elementosAIncluir: [
        'Curva Azul (Saludable): Elevación suave al despertar, meseta agradable con luz solar y descenso paulatino.',
        'Curva Roja (Estresante): Pico vertical por mirar el móvil o café inmediato, desplome y fatiga celular a las 11:00 AM.',
        'Iconos de: 1) Agua + Sal, 2) Sol Matutino, 3) Café a los 90 min.'
      ],
      paletaRecomendada: 'Fondo crema, azul cielo (#7DAA92), naranja amanecer (#E88D67).'
    }
  },
  {
    id: 7,
    slug: 'paso-7-consolidation-y-mantenimiento',
    shortTitle: 'Paso 7: Plan de Mantenimiento 90 Días',
    title: 'Paso 7: Consolidación y Plan de Mantenimiento a 90 Días (Anclaje de hábitos y prevención de recaídas)',
    propuestaValor: 'Convierte el método de 7 pasos en una identidad biológica permanente asegurando la continuidad de la regeneración celular a largo plazo.',
    justificacionCientifica: {
      datosCifras: [
        'El recambio epidérmico completo toma entre 28 y 40 días en mujeres de 30 a 45 años.',
        'La consolidación neuronal de un hábito complejo requiere un promedio de 66 días de repetición contextual (Estudio University College London).',
        'Sostener el protocolo durante 90 días incrementa la densidad dérmica medida por ecografía cutánea en un 28%.'
      ],
      explicacion: 'La piel no cambia en un día, pero se transforma radicalmente en un ciclo metabólico completo (90 días). Crear "anclas ambientales" reduce la carga cognitiva requerida para mantener el sistema.'
    },
    definicionConceptual: {
      mecanismo: 'Plasticidad de hábitos y automatización del entorno nocturno para sostener el reseteo circadiano sin esfuerzo mental.',
      impactoCutaneo: 'Transformación duradera: estructura dérmica firme, tono uniforme, cero marcas de fatiga y envejecimiento ralentizado de forma sostenible.'
    },
    fundamentoPractico: 'Utiliza el sistema de "Anclaje de Hábitos": vincula el ritual nocturno con una acción existente (ej. "Después de lavarme los dientes, aplico mis 3 gotas de escualano y hago mi drenaje").',
    matrizEjecucion: {
      hacer: [
        'Mantener el registro semanal de avance y fotos comparativas cada 14 días.',
        'Revisar la constancia en el cumplimiento del ritual de 15 minutos de drenaje linfático nocturno.',
        'Preparar el entorno del dormitorio los domingos para la semana.'
      ],
      saber: [
        'Saber que una noche mala no arruina el progreso si se retoma el protocolo al día siguiente (Regla del Nunca 2 Noches Seguidas Malas).',
        'Comprender que la piel es un reflejo de la constancia circadiana de 90 días.'
      ],
      tener: [
        'Diario de Mantenimiento de 90 Días Céfiro Bio-Piel.',
        'Cámara de fotos para seguimiento sin filtros bajo la misma luz.'
      ],
      aprender: [
        'A identificar y corregir micro-desviaciones de la rutina antes de que causen recaídas en la calidad de la piel.'
      ]
    },
    casoExito: {
      perfil: 'Nuria F., 44 años, Directora de RHRH.',
      situacionInicial: 'Lograba resultados durante 3 días pero abandonaba al primer viaje de trabajo o evento nocturno.',
      intervencion: 'Adoptó la Regla de "Nunca 2 Noches Malas Seguidas" y llevó su kit de viaje Céfiro (Escualano + Antifaz + Glicina).',
      resultado: 'Consolidó el hábito durante 90 días completos; sus líneas de expresión se suavizaron permanentemente y su piel irradia vitalidad constante.'
    },
    casoFracaso: {
      perfil: 'Isabel K., 31 años, Diseñadora Gráfica.',
      errorCometido: 'Al ver su piel radiante en el Día 10, volvió a dormirse a las 2 AM con maquillaje pensando que "ya estaba curada".',
      consecuencia: 'Sufrió un brote reactivo de inflamación e hipertensión vascular cutánea a los 3 días.',
      leccion: 'La salud celular no es un evento; es un estilo de vida sustentado en ritmos biológicos.'
    },
    ejercicioPractico: {
      nombre: 'Compromiso Biológico a 90 Días Céfiro',
      instrucciones: [
        'Firma tu contrato de compromiso personal con la salud de tu piel.',
        'Tómate la Foto Control del Día 0 con luz natural.',
        'Marca en tu calendario las fechas de revisión: Día 30, Día 60 y Día 90.'
      ],
      entregableOAccion: 'Foto Control inicial archivada y fechas de revisión programadas.'
    },
    recursoYouTube: {
      tituloBusqueda: 'Atomic Habits James Clear habit stacking rutina nocturna',
      urlBusqueda: 'https://www.youtube.com/results?search_query=Atomic+Habits+James+Clear+habit+stacking',
      porQueVerlo: 'Principios psicológicos para automatizar el protocolo de 7 pasos sin fuerza de voluntad.'
    },
    recursoComplementario: {
      titulo: 'The Hormone Cure: Reclaim Your Health and Vitality',
      autorOFuente: 'Dra. Anna Cabeca (Ginecóloga y Experta en Salud Hormonal)',
      resumenClave: 'Explicación magistral sobre la interconexión entre la oxitocina, el cortisol y la juventud del tejido cutáneo femenino.'
    },
    descripcionElementoVisual: {
      tipo: 'infografia',
      tituloCanva: 'Hoja de Ruta: El Mapeo de Transformación de 90 Días Céfiro Bio-Piel',
      elementosAIncluir: [
        'Línea del Tiempo con 3 Hitos principales:',
        '1) Días 1-7: Desinflamación linfática y reparación del manto ácido.',
        '2) Días 8-30: Renovación epidérmica completa y síntesis inicial de colágeno.',
        '3) Días 31-90: Densificación dérmica, luminosidad biológica y hábito automatizado.'
      ],
      paletaRecomendada: 'Fondo marfil, dorado brillante, verde salvia profundo (#3D523B).'
    }
  }
];

// 7-Day Action Plan
export const DAILY_ACTION_PLAN: DayActionPlan[] = [
  {
    dia: 1,
    titulo: 'Día 1: El Diagnóstico y la Purga Lumínica',
    focoPrincipal: 'Evaluar el estado inicial de la piel y apagar la luz azul nocturna.',
    accionesManana: [
      'Realizar el Test de Pellizco de Pómulo al despertar.',
      'Tomar la foto control del Día 1 bajo luz natural.',
      'Beber 400ml de agua tibia con una pizca de sal marina.'
    ],
    accionesTarde: [
      'Revisar el neceser y retirar productos con perfume sintético o alcohol.',
      'Cenar antes de las 8:00 PM (Proteína limpia + vegetal verde).'
    ],
    ritualesNoche: [
      'Apagar luces de techo a las 9:00 PM; usar solo luz cálida.',
      'Poner el teléfono móvil fuera del dormitorio a las 9:30 PM.',
      'Estar en cama a las 10:30 PM con antifaz de seda.'
    ]
  },
  {
    dia: 2,
    titulo: 'Día 2: Introducción al Drenaje Linfático Vagal',
    focoPrincipal: 'Descongestionar el cuello y vaciar toxinas acumuladas.',
    accionesManana: [
      'Observar si hubo reducción en la hinchazón de párpados.',
      '5 minutos de luz solar directa en la ventana.'
    ],
    accionesTarde: [
      'Adquirir o preparar aceite de escualano puro 100% vegetal.',
      'Evitar el café o cafeína después de las 2:00 PM.'
    ],
    ritualesNoche: [
      'Ejecutar el Ritual de 15 minutos de Drenaje Linfático guiado (Paso 3).',
      'Tomar infusión de pasiflora o manzanilla concentrada.'
    ]
  },
  {
    dia: 3,
    titulo: 'Día 3: La Cena Anti-Glicación',
    focoPrincipal: 'Bloquear los picos de glucosa e insulina nocturnos.',
    accionesManana: [
      'Evaluar la textura y suavidad de la piel tras el primer drenaje.',
      'Hidratación matutina y caminata breve al sol.'
    ],
    accionesTarde: [
      'Preparar un caldo de huesos rico en glicina o cenar salmón con espinacas a las 7:30 PM.',
      'Cero alcohol o postres dulces.'
    ],
    ritualesNoche: [
      'Repetir el drenaje linfático de 15 minutos.',
      'Dormir en posición supina (boca arriba) con almohada ergonómica.'
    ]
  },
  {
    dia: 4,
    titulo: 'Día 4: El Método Minimalista Press & Seal',
    focoPrincipal: 'Blindar la barrera cutánea con Ceramidas + Escualano.',
    accionesManana: [
      'Lavado facial solo con agua fresca sin jabón.',
      'Notar la humedad retenida en la zona de los pómulos.'
    ],
    accionesTarde: [
      'Asegurar la ingesta de al menos 2 litros de agua durante el día.'
    ],
    ritualesNoche: [
      'Aplicar la técnica "Press & Seal" (Humectante de ceramidas + Escualano).',
      'Desconexión digital estricta a las 9:30 PM.'
    ]
  },
  {
    dia: 5,
    titulo: 'Día 5: Optimización de la Ventana de Oro',
    focoPrincipal: 'Sincronizar el pico de hGH entre la 1:00 AM y 3:00 AM.',
    accionesManana: [
      'Registrar la calidad del sueño profundo.',
      'Comprobar el "glow" natural en las mejillas.'
    ],
    accionesTarde: [
      'Cena ligera rica en magnesio y triptófano.'
    ],
    ritualesNoche: [
      'Aplica compresa tibia sobre los ojos durante 3 minutos.',
      'Posición de descanso a las 10:15 PM para asegurar sueño profundo a las 11:00 PM.'
    ]
  },
  {
    dia: 6,
    titulo: 'Día 6: La Transición Matutina Saludable',
    focoPrincipal: 'Controlar la Respuesta del Cortisol al Despertar (CAR).',
    accionesManana: [
      'Cero móvil los primeros 30 minutos al despertar.',
      'Exposición a luz solar + respiración vagal matutina.'
    ],
    accionesTarde: [
      'Caminata consciente al aire libre.'
    ],
    ritualesNoche: [
      'Ritual de Drenaje Linfático + Lectura en papel antes de dormir.'
    ]
  },
  {
    dia: 7,
    titulo: 'Día 7: Evaluación y Anclaje a 90 Días',
    focoPrincipal: 'Consolidar la transformación y medir resultados finales de la semana.',
    accionesManana: [
      'Tomar la foto comparativa del Día 7 en la misma posición e iluminación.',
      'Realizar nuevamente el Test de Pellizco de Pómulo.'
    ],
    accionesTarde: [
      'Comparar las fotos del Día 1 vs. Día 7.',
      'Celebrar la transformación de la vitalidad cutánea.'
    ],
    ritualesNoche: [
      'Firmar el compromiso de mantenimiento a 90 días.',
      'Dejar configurado el espacio de descanso para la siguiente semana.'
    ]
  }
];

// Common Errors to Avoid
export const COMMON_ERRORS = [
  {
    error: 'Confundir Drenaje Linfático con Masaje Facial Profundo',
    porQueEsUnError: 'Frotar con fuerza colapsa los frágiles capilares linfáticos y provoca micro-desgarros en las fibras de colágeno.',
    solucionCorrecta: 'Usa la presión equivalente al peso de una moneda de 5 centavos. La clave es el ritmo lento, no la fuerza.'
  },
  {
    error: 'Seguir Usando Pantallas con "Modo Noche" Pensando que es Suficiente',
    porQueEsUnError: 'El modo noche solo reduce un porcentaje de luz azul, pero el parpadeo y la estimulación de dopamina mantienen el cerebro alerta.',
    solucionCorrecta: 'Apaga completamente dispositivos emisores de luz 60 minutos antes de ir a dormir.'
  },
  {
    error: 'Aplicar Aceites Puros sobre Piel Totalmente Seca',
    porQueEsUnError: 'Los aceites son oclusivos, no hidratantes. Si la piel no tiene agua previa, el aceite la dejará grasosa pero deshidratada.',
    solucionCorrecta: 'Aplica siempre una crema o esencia de ceramidas húmeda ANTES del aceite de escualano.'
  },
  {
    error: 'Cenar Frutas Dulces o Yogur con Azúcar Cerca de la Noche',
    porQueEsUnError: 'Los picos de glucosa nocturna glican las fibras de colágeno y suprimen la hormona de crecimiento.',
    solucionCorrecta: 'Consume azúcares y frutas antes de las 5:00 PM. Cenar proteínas y vegetales verdes.'
  },
  {
    error: 'Revisar el Correo Electrónico o Noticias Inmediatamente al Despertar',
    porQueEsUnError: 'Dispara un pico artificial de cortisol que vasoconstriñe los capilares de la piel recién reparados.',
    solucionCorrecta: 'Dedica los primeros 20-30 minutos de tu mañana a beber agua, recibir luz solar y moverte suavemente.'
  }
];

// Recommended Tech & Apps
export const RECOMMENDED_APPS: TechResource[] = [
  {
    nombre: 'Sleep Cycle / Oura Ring',
    categoria: 'Sueño',
    plataforma: 'iOS / Android',
    proposito: 'Monitorear la arquitectura del sueño y la duración exacta del sueño profundo NREM-N3.',
    comoUsarlo: 'Configurar la alarma inteligente para despertar en fase de sueño ligero sin picos de cortisol.'
  },
  {
    nombre: 'f.lux / Twilight / Iris',
    categoria: 'Luz Circadiana',
    plataforma: 'Windows / Mac / Android',
    proposito: 'Filtrar el 100% de la luz azul en pantallas de trabajo a partir del atardecer.',
    comoUsarlo: 'Programar el filtro automático según la hora de puesta de sol de tu ciudad.'
  },
  {
    nombre: 'Streaks / Way of Life',
    categoria: 'Drenaje / Hábitos',
    plataforma: 'iOS / Android',
    proposito: 'Llevar la racha diaria del ritual de 15 minutos de drenaje linfático y cena temprana.',
    comoUsarlo: 'Marcar el hábito cada noche inmediatamente después de aplicar el escualano.'
  },
  {
    nombre: 'MyCircadianClock',
    categoria: 'Luz Circadiana',
    plataforma: 'iOS / Android (Salk Institute)',
    proposito: 'Registrar la ventana de alimentación restringida en el tiempo (TRE) para evitar la glicación.',
    comoUsarlo: 'Asegurar que la última caloría del día se consuma al menos 3 horas antes de dormir.'
  }
];

// Scientific Bibliography
export const SCIENTIFIC_BIBLIOGRAPHY: ReferenceBiblio[] = [
  {
    autor: 'Dr. Matthew Walker',
    obra: 'Why We Sleep: Unlocking the Power of Sleep and Dreams (Scribner, 2017)',
    aporteClave: 'Demostración de la interconexión entre la fase N3 de sueño profundo, el pulso de hormona de crecimiento (hGH) y la mitosis celular de los epitelios.'
  },
  {
    autor: 'Dr. Peter M. Elias, M.D.',
    obra: 'Skin Barrier Function: Structural and Biochemical Underpinnings (Journal of Investigative Dermatology, 2018)',
    aporteClave: 'Investigación fundamental sobre la relación molar 3:1:1 de lípidos intercelulares y el papel del escualano en la permeabilidad hidrolipídica.'
  },
  {
    autor: 'Dra. Anna Cabeca, DO, FACOG',
    obra: 'The Hormone Cure & Keto-Green Way (Harmony Books, 2019)',
    aporteClave: 'Estrategias endocrinas integrativas para equilibrar la relación Cortisol/Oxitocina y prevenir el envejecimiento metabólico en mujeres de 30 a 45 años.'
  },
  {
    autor: 'Dr. Satchidananda Panda',
    obra: 'The Circadian Code: Lose Weight, Supercharge Your Energy, and Transform Your Health (Rodale Books, 2018)',
    aporteClave: 'Descubrimiento de la expresión circadiana de los genes PER2 y BMAL1 en queratinocitos epidérmicos humanos.'
  },
  {
    autor: 'Dr. Emil Vodder & Prof. Hildegard Wittlinger',
    obra: 'Textbook of Dr. Vodder Manual Lymph Drainage (Thieme, 3rd Edition)',
    aporteClave: 'Fisiología del sistema linfático facial y parámetros de presión submáxima para el vaciado venoso sin colapso endotelial.'
  }
];

// Circadian Diagnostic Quiz Questions
export const DIAGNOSTIC_QUIZ: QuizQuestion[] = [
  {
    id: 1,
    pregunta: '¿Cómo luce tu piel habitualmente al despertar por la mañana?',
    opciones: [
      { texto: 'Fresca, suave, hidratada y con un tono uniforme natural.', puntosCortisol: 0 },
      { texto: 'Un poco apagada, con marcas de la almohada que tardan en quitarse.', puntosCortisol: 2 },
      { texto: 'Muy hinchada en párpados, tirante, con rojeces o sombras oscuras bajo los ojos.', puntosCortisol: 4 }
    ]
  },
  {
    id: 2,
    pregunta: '¿A qué hora sueles dormirte y cuál es tu rutina con pantallas?',
    opciones: [
      { texto: 'Antes de las 10:30 PM en completa oscuridad y sin pantallas 1 hora antes.', puntosCortisol: 0 },
      { texto: 'Entre las 11:00 PM y medianoche, revisando redes en el móvil antes de apagar la luz.', puntosCortisol: 2 },
      { texto: 'Pasada las 12:30 AM, viendo televisión o laptop directamente en la cama.', puntosCortisol: 4 }
    ]
  },
  {
    id: 3,
    pregunta: '¿Cómo son tus cenas habituales y a qué hora las realizas?',
    opciones: [
      { texto: 'Cenas ligeras (proteína + vegetales) al menos 3 horas antes de acostarme.', puntosCortisol: 0 },
      { texto: 'Ceno de todo 1 o 2 horas antes de dormir, a veces tomo algo dulce.', puntosCortisol: 2 },
      { texto: 'Ceno muy tarde (menos de 1 hora antes de acostarme) azúcares, procesados o vino.', puntosCortisol: 4 }
    ]
  },
  {
    id: 4,
    pregunta: '¿Cuál es tu rutina cosmética nocturna actual?',
    opciones: [
      { texto: 'Rutina minimalista de 2-3 pasos (Limpiador suave + Ceramidas + Escualano).', puntosCortisol: 0 },
      { texto: 'Uso varias cremas pero a veces me salto la limpieza o me da pereza.', puntosCortisol: 2 },
      { texto: 'Rutina compleja de 6+ pasos con ácidos fuertes, retinol diario o perfumes sintéticos.', puntosCortisol: 4 }
    ]
  },
  {
    id: 5,
    pregunta: '¿Qué haces en los primeros 15 minutos tras abrir los ojos por la mañana?',
    opciones: [
      { texto: 'Bebo agua, me expongo a la luz del sol en la ventana y me estiro suavemente.', puntosCortisol: 0 },
      { texto: 'Me levanto con prisa, preparo café directo y me arristo a arreglarme.', puntosCortisol: 2 },
      { texto: 'Cojo el móvil en la cama para ver mensajes/noticias y siento estrés inmediato.', puntosCortisol: 4 }
    ]
  }
];
