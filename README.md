# Baptiste Sandoz Architecture (site fictif)

Site vitrine d'une agence d'architecture parisienne **imaginaire**, spécialisée dans l'hôtellerie de luxe (palaces,
resorts, spas, restaurants), réalisé à titre de démonstration. Adresse prévue : `architecte.demo.bsandoz.fr`.

> **Avertissement.** Baptiste Sandoz est développeur web, pas architecte. L'agence, les projets, les chiffres, les
> distinctions, l'équipe, l'adresse et les coordonnées sont inventés. En France, le titre d'architecte est protégé
> (loi du 3 janvier 1977) : seules les personnes inscrites à l'Ordre des architectes peuvent le porter. Toutes les pages
> portent un bandeau « Site fictif » et demandent aux moteurs de recherche de ne pas les indexer (`noindex`).

## Pages

- Accueil : ouverture, manifeste, projets choisis, citation, expertises, démarche, contact
- Projets : 8 hôtels et lieux d'accueil fictifs, filtrés par catégorie (palace, resort, hôtel urbain, spa,
  restaurant, patrimoine), et une page par projet (fiche, récit, galerie, projet suivant)
- Agence : parcours, valeurs, équipe (initiales, sans photo), distinctions fictives
- Expertises : quatre domaines et la démarche en cinq temps
- Contact : formulaire validé par le navigateur, qui n'envoie rien
- Mentions légales, Crédits photos, page 404

## Technique

- [Astro](https://astro.build) 7 en site statique, TypeScript en mode le plus strict (`astro/tsconfigs/strictest`)
- Projets dans une collection de contenu (`src/content.config.ts`, chargeur `glob`, schéma Zod 4 via `astro/zod`)
- Images optimisées à la construction (AVIF / WebP, tailles adaptées à l'écran) avec `astro:assets`
- Politique de sécurité des contenus (CSP) générée par Astro (`security.csp`), aucun style en ligne
- CSS natif moderne, sans préprocesseur : couches `@layer`, imbrication, couleurs `oklch` et couleurs relatives,
  `clamp()`, propriétés logiques, requêtes de conteneur, `:has()` (filtre des projets sans JavaScript),
  animations liées au défilement (`animation-timeline: view()`), transitions entre pages (`@view-transition`),
  `@starting-style`, `field-sizing`, `:user-invalid`
- Menu sur téléphone avec l'API Popover native (sans JavaScript)
- Accessibilité : lien d'évitement, `aria-current`, textes alternatifs, focus visible, animations coupées si
  `prefers-reduced-motion`
- Polices auto-hébergées (Fontsource) : Cormorant Garamond et Manrope

## Commandes

```bash
npm install
npm run build     # vérification des types (astro check) puis construction dans dist/
npm run preview   # aperçu local du site construit
```

## Photos

Photographies de [Wikimedia Commons](https://commons.wikimedia.org) sous licences libres (CC0, CC BY, CC BY-SA),
choisies pour leur ambiance : elles ne représentent pas les projets décrits. Certaines montrent de vrais hôtels, sans
aucun lien avec cette agence imaginaire. Auteurs, licences et sources :
`src/data/credits.json` et page « Crédits photos » du site.

## Mise en ligne

À chaque push sur `main`, GitHub Actions (`.github/workflows/deploiement.yml`) vérifie les types, construit le site et
envoie `dist/` sur o2switch en FTPS (certificat vérifié). Secrets du dépôt : `FTP_SERVER` (nom du serveur o2switch),
`FTP_USERNAME`, `FTP_PASSWORD` et `FTP_SERVER_DIR` (dossier du sous-domaine, terminé par `/`). Sans ces secrets,
l'envoi est ignoré et seule la construction tourne.
