/** Contenus de l'agence fictive, partagés entre l'accueil, la page Agence et la page Expertises. */

export interface Expertise {
  titre: string;
  resume: string;
  details: string[];
  /** Tracé SVG (viewBox 0 0 64 64) : une forme géométrique simple par expertise. */
  trace: string;
}

export const expertises: Expertise[] = [
  {
    titre: 'Architecture neuve',
    resume: 'Maisons, logements, bureaux et équipements, de l’esquisse à la livraison.',
    details: ['Études de faisabilité et de capacité', 'Conception et permis de construire', 'Dossiers de consultation des entreprises', 'Direction de chantier et réception'],
    trace: 'M8 8 H56 V56 H8 Z M8 56 L56 8',
  },
  {
    titre: 'Réhabilitation et patrimoine',
    resume: 'Redonner un usage aux bâtiments existants, en respectant ce qui fait leur valeur.',
    details: ['Diagnostic et relevés', 'Restauration avec artisans spécialisés', 'Mise aux normes discrète', 'Interventions contemporaines lisibles'],
    trace: 'M32 6 A26 26 0 1 1 31.9 6 Z M32 18 A14 14 0 1 1 31.9 18 Z',
  },
  {
    titre: 'Architecture intérieure',
    resume: 'Plans, matières, lumière et mobilier sur mesure, pensés avec l’architecture.',
    details: ['Aménagement et distribution', 'Choix des matériaux et échantillons', 'Mobilier et menuiseries sur mesure', 'Plan lumière'],
    trace: 'M32 6 L58 56 H6 Z M32 30 L44 54 H20 Z',
  },
  {
    titre: 'Concours et urbanisme',
    resume: 'Réponses aux concours publics et études urbaines, de l’îlot au quartier.',
    details: ['Analyse du site et des enjeux', 'Scénarios et plans de masse', 'Maquettes physiques et numériques', 'Concertation avec les habitants'],
    trace: 'M6 56 A26 26 0 0 1 58 56 M18 56 A14 14 0 0 1 46 56 M6 56 H58',
  },
];

export const demarche = [
  { titre: 'Écouter', texte: 'Une première rencontre sur place pour comprendre vos usages, vos envies, votre budget et les contraintes du terrain.' },
  { titre: 'Esquisser', texte: 'Plusieurs intentions dessinées et une maquette blanche, pour choisir ensemble la bonne direction.' },
  { titre: 'Préciser', texte: 'Plans détaillés, matériaux, lumière et coûts : chaque décision est expliquée avant d’être prise.' },
  { titre: 'Construire', texte: 'Consultation des entreprises et présence régulière sur le chantier, jusqu’au moindre détail.' },
  { titre: 'Transmettre', texte: 'Réception des travaux, dossier complet de l’ouvrage et suivi pendant la première année.' },
];

/** Équipe fictive : initiales seulement, sans photo, pour ne représenter personne de réel. */
export const equipe = [
  { initiales: 'BS', nom: 'Baptiste Sandoz', role: 'Architecte fondateur (personnage fictif)' },
  { initiales: 'CL', nom: 'Camille L.', role: 'Architecte, cheffe de projet' },
  { initiales: 'NM', nom: 'Nora M.', role: 'Architecte d’intérieur' },
  { initiales: 'TG', nom: 'Théo G.', role: 'Économiste de la construction' },
];

export const distinctions = [
  { annee: 2025, titre: 'Prix de la première œuvre (fictif)', projet: 'Maison des Dunes' },
  { annee: 2024, titre: 'Mention patrimoine et création (fictive)', projet: 'Hôtel du Marais' },
  { annee: 2023, titre: 'Prix du bâtiment bas carbone (fictif)', projet: 'Siège Trame' },
];
