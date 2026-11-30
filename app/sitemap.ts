import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://wdd430-portfolio-henna.vercel.app',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://wdd430-portfolio-henna.vercel.app/projects',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ];
}

/*
notas:
url: dirección pública de una página.
lastModified: fecha de la última modificación.
changeFrequency: frecuencia estimada con la que cambia el contenido.
priority: importancia relativa de la página dentro del sitio (entre 0 y 1).
 */