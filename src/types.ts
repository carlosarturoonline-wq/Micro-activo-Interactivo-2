export interface StepExecutionMatrix {
  hacer: string[];
  saber: string[];
  tener: string[];
  aprender: string[];
}

export interface StepData {
  id: number;
  slug: string;
  shortTitle: string;
  title: string;
  propuestaValor: string;
  justificacionCientifica: {
    datosCifras: string[];
    explicacion: string;
  };
  definicionConceptual: {
    mecanismo: string;
    impactoCutaneo: string;
  };
  fundamentoPractico: string;
  matrizEjecucion: StepExecutionMatrix;
  casoExito: {
    perfil: string;
    situacionInicial: string;
    intervencion: string;
    resultado: string;
  };
  casoFracaso: {
    perfil: string;
    errorCometido: string;
    consecuencia: string;
    leccion: string;
  };
  ejercicioPractico: {
    nombre: string;
    instrucciones: string[];
    entregableOAccion: string;
  };
  recursoYouTube: {
    tituloBusqueda: string;
    urlBusqueda: string;
    porQueVerlo: string;
  };
  recursoComplementario: {
    titulo: string;
    autorOFuente: string;
    resumenClave: string;
  };
  descripcionElementoVisual: {
    tipo: 'infografia' | 'diagrama' | 'tabla' | 'esquema';
    tituloCanva: string;
    elementosAIncluir: string[];
    paletaRecomendada: string;
  };
}

export interface DayActionPlan {
  dia: number;
  titulo: string;
  focoPrincipal: string;
  accionesManana: string[];
  accionesTarde: string[];
  ritualesNoche: string[];
}

export interface TechResource {
  nombre: string;
  categoria: 'Sueño' | 'Luz Circadiana' | 'Drenaje / Hábitos';
  plataforma: string;
  proposito: string;
  comoUsarlo: string;
}

export interface ReferenceBiblio {
  autor: string;
  obra: string;
  aporteClave: string;
}

export interface QuizQuestion {
  id: number;
  pregunta: string;
  opciones: {
    texto: string;
    puntosCortisol: number; // Higher means higher cortisol/damage
  }[];
}
