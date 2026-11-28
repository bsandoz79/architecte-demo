// @ts-check
import { defineConfig } from 'astro/config';

// Site statique : pages HTML générées à la construction, images optimisées (AVIF / WebP) par Astro.
export default defineConfig({
  // Adresse d'exemple : le site est fictif et n'a pas de domaine.
  site: 'https://architecte-demo.example.com',
  trailingSlash: 'ignore',
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  // Politique de sécurité des contenus générée avec les empreintes des scripts et styles du site.
  security: { csp: true },
  image: { responsiveStyles: true },
  // Aucun bloc de code sur le site : pas de coloration syntaxique (Shiki écrit des styles en ligne, bloqués par la CSP).
  markdown: { syntaxHighlight: false },
});
