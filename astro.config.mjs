import { defineConfig } from 'astro/config';

// La dirección pública sale sola del hosting (Vercel o Netlify); sirve para que la vista previa de WhatsApp encuentre la imagen.
// Cuando haya dominio propio, poner acá: site: 'https://www.dominio.com'
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : process.env.URL;

export default defineConfig({
  site: host,
  // Cuando tengamos el dominio real, descomentar y completar:
  // site: 'https://www.dominiodelcliente.com.ar',
});
