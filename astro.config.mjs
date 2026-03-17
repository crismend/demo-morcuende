// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://suministrosmorcuende.com',
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      customPages: [
        'https://suministrosmorcuende.com/',
        'https://suministrosmorcuende.com/quienes-somos',
        'https://suministrosmorcuende.com/trabajos',
        'https://suministrosmorcuende.com/contacto',
        'https://suministrosmorcuende.com/productos',
        'https://suministrosmorcuende.com/productos/tejas',
        'https://suministrosmorcuende.com/productos/aridos',
        'https://suministrosmorcuende.com/productos/placas-alveolares',
        'https://suministrosmorcuende.com/productos/panel-sandwich',
        'https://suministrosmorcuende.com/productos/cubiertas-ganaderas',
        'https://suministrosmorcuende.com/productos/transporte',
      ],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
