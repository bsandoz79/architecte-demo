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
    titre: 'Hôtels et resorts',
    resume: 'Palaces, hôtels de ville et resorts, de l’étude de faisabilité à l’ouverture.',
    details: ['Programmation avec l’exploitant', 'Conception et permis de construire', 'Chambre témoin grandeur nature', 'Direction de chantier jusqu’à l’ouverture'],
    trace: 'M8 8 H56 V56 H8 Z M8 56 L56 8',
  },
  {
    titre: 'Patrimoine en hôtel',
    resume: 'Transformer hôtels particuliers et immeubles anciens en lieux d’accueil d’exception.',
    details: ['Diagnostic et relevés', 'Restauration avec artisans spécialisés', 'Mise aux normes discrète', 'Interventions contemporaines lisibles'],
    trace: 'M32 6 A26 26 0 1 1 31.9 6 Z M32 18 A14 14 0 1 1 31.9 18 Z',
  },
  {
    titre: 'Architecture intérieure',
    resume: 'Suites, salons, salles de bains et mobilier sur mesure, pensés avec l’architecture.',
    details: ['Plans des chambres et des suites', 'Marbres, bois et textiles choisis sur échantillons', 'Mobilier et menuiseries sur mesure', 'Plan lumière, du jour à la nuit'],
    trace: 'M32 6 L58 56 H6 Z M32 30 L44 54 H20 Z',
  },
  {
    titre: 'Spas et tables',
    resume: 'Spas, piscines, restaurants et bars : les lieux qui font la réputation d’un hôtel.',
    details: ['Parcours de bien-être et bassins', 'Acoustique et ambiances lumineuses', 'Cuisines et salles de restaurant', 'Coordination avec chefs et praticiens'],
    trace: 'M6 56 A26 26 0 0 1 58 56 M18 56 A14 14 0 0 1 46 56 M6 56 H58',
  },
];

export const demarche = [
  { titre: 'Écouter', texte: 'Une première rencontre sur place avec le propriétaire et l’exploitant, pour comprendre la clientèle, le service et le budget.' },
  { titre: 'Esquisser', texte: 'Plusieurs intentions dessinées, une maquette blanche puis une chambre témoin, pour choisir ensemble la bonne direction.' },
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
  { annee: 2025, titre: 'Prix de l’architecture hôtelière (fictif)', projet: 'Palace du Faubourg' },
  { annee: 2024, titre: 'Mention patrimoine et création (fictive)', projet: 'Hôtel du Marais' },
  { annee: 2023, titre: 'Prix du resort durable (fictif)', projet: 'Villa Lagune' },
];
