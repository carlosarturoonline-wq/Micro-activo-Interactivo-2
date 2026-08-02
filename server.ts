import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Server-side Gemini AI Client
  const getGenAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // API Route: AI Cellular Bio-Piel Consultant
  app.post('/api/ai/consult', async (req, res) => {
    try {
      const { userQuery, stepContext, userProfile } = req.body;

      const ai = getGenAI();
      if (!ai) {
        return res.status(500).json({
          error: 'Gemini API key no configurada en las variables de entorno.',
        });
      }

      const systemInstruction = `Eres la Dra. Céfiro, una eminente experta internacional en Cronobiología Cutánea, Fisiología Vascular y Dermatología Integrativa para la marca "Céfiro Bio-Piel / Cellular Reset System".
Tu tono es empático, clínico-estético, directo, cálido y altamente riguroso.
El lema de la marca es: "La verdadera belleza no se aplica por fuera, se recupera mientras duermes."
Responde a las preguntas de las usuarias (mujeres de 28 a 45 años) con explicaciones fisiológicas sencillas, consejos ultra-prácticos, recomendaciones de ingredientes minimalistas (como escualano, ceramidas, té de pasiflora/manzanilla, técnica de drenaje linfático con los dedos o Gua Sha) y optimización del ciclo de cortisol.
Usa formato markdown limpio, viñetas estratégicas y negritas en términos clave. Mantén un estilo elegante y motivador.`;

      const prompt = `
Contexto de la usuaria:
${userProfile ? `Perfil: Edad ${userProfile.age || '30-40'}, Tipo de piel: ${userProfile.skinType || 'Mixta/Sensible'}, Calidad de sueño: ${userProfile.sleepScore || 'Media'}` : ''}
${stepContext ? `Paso del Playbook en revisión: ${stepContext}` : 'Consulta General sobre el Reseteo Celular Nocturno'}

Pregunta/Inquietud de la usuaria:
"${userQuery}"

Por favor responde de forma clara, motivadora y científicamente respaldada:`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      return res.json({ reply: response.text });
    } catch (error: any) {
      console.error('Error in /api/ai/consult:', error);
      return res.status(500).json({
        error: 'Hubo un inconveniente al consultar con la Dra. Céfiro AI. Por favor intenta de nuevo.',
        details: error.message,
      });
    }
  });

  // Vite middleware or static serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor Céfiro Bio-Piel ejecutándose en http://0.0.0.0:${PORT}`);
  });
}

startServer();
