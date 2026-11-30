import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/login', '/projects/create'],
    },
    sitemap: 'https://wdd430-portfolio-henna.vercel.app/sitemap.xml',
  };
}


/*notas
robots.txt no es un mecanismo de seguridad
userAgent: '*': aplica las reglas a todos los rastreadores.
allow: '/': permite rastrear el sitio.
disallow: solicita a los rastreadores que no visiten las rutas indicadas.
sitemap: indica dónde estará ubicado el sitemap del sitio.
*/