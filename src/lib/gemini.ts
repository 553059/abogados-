import { GoogleGenAI } from "@google/genai";

let aiInstance: GoogleGenAI | null = null;

function getAI() {
  if (!aiInstance) {
    const apiKey = typeof process !== 'undefined' && process.env ? process.env.GEMINI_API_KEY : (import.meta as any).env?.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please configure it in the Secrets panel.");
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
}

export async function generateLegalOpinion(entryData: string): Promise<string> {
  const ai = getAI();
  const prompt = `Actúa como un Abogado Experto en el Estado de Yucatán, México. 
  Analiza la siguiente publicación del Diario Oficial y proporciona una opinión jurídica concisa que incluya:
  1. Naturaleza jurídica del acto.
  2. Implicaciones para las partes mencionadas.
  3. Plazos procesales probables y recursos disponibles.
  4. Recomendación estratégica inmediata.

  Publicación:
  ${entryData}
  
  Responde en español, con tono institucional, profesional y autoritario. Sé preciso con la terminología legal de Yucatán.`;

  const response = await ai.models.generateContent({
    model: "gemini-1.5-flash",
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
  });

  return response.text;
}

export async function generateDeepAnalysis(titulo: string, tipo: string, descripcion: string): Promise<string> {
  const ai = getAI();
  const prompt = `Actúa como un Senior Legal Analyst para un despacho de alto prestigio en Yucatán.
  Genera un Dictamen de Estrategia Procesal para el siguiente caso:
  Título: ${titulo}
  Materia: ${tipo}
  Descripción: ${descripcion}

  El dictamen debe estar estructurado en Markdown con las siguientes secciones:
  # Resumen Ejecutivo
  # Hechos Relevantes y Puntos de Conflicto
  # Fundamentos Legales Aplicables (Leyes de Yucatán y Federales)
  # Diagnóstico de Riesgos y Contingencias
  # Estrategia Procesal Recomendada (Pasos a seguir)
  # Probabilidad de Éxito Estimada
  # Conclusiones y Siguientes Movimientos

  Usa un lenguaje extremadamente profesional, formal y técnico. Evita generalidades.`;

  const response = await ai.models.generateContent({
    model: "gemini-1.5-flash",
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
  });

  return response.text;
}

export async function summarizeDocument(content: string): Promise<string> {
  const ai = getAI();
  const prompt = `Realiza un análisis exhaustivo y técnico del siguiente documento legal. 
  Proporciona un desglose detallado estructurado en Markdown que incluya:
  
  # Resumen de Identificación
  - Partes involucradas (Actores, Demandados, Terceros).
  - Expedientes y Tribunales referenciados.
  - Fechas críticas y plazos procesales detectados.

  # Argumentos Legales Clave
  - Identifica y desglosa los argumentos principales presentados por cada parte.
  - Explica la lógica jurídica y los fundamentos de derecho invocados.

  # Precedentes y Jurisprudencia
  - Enumera explícitamente cualquier tesis, jurisprudencia o precedente citado en el documento.
  - Describe brevemente cómo se aplican estos precedentes al caso concreto.

  # Síntesis de Hechos
  - Cronología sucinta de los eventos relevantes.

  Documento:
  ${content}

  Responde exclusivamente en español, manteniendo un rigor profesional y técnico propio de la práctica legal en México.`;

  const response = await ai.models.generateContent({
    model: "gemini-1.5-flash",
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
  });

  return response.text;
}
