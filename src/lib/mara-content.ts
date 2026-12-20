/*
 * MARA DESIGN — contenus du site : réalisations, catégories, promotions et messages WhatsApp.
 * Pour ajouter une réalisation : enregistrer son image dans src/assets/works/ puis ajouter une ligne ci-dessous.
 */
const pointers = import.meta.glob<{ url: string }>("../assets/works/*.asset.json", {
  eager: true,
  import: "default",
});

function media(file: string): string {
  const pointer = pointers[`../assets/works/${file}.asset.json`];
  if (!pointer) throw new Error(`Média introuvable : ${file}`);
  return pointer.url;
}

export type Work = {
  name: string;
  category: string;
  image: string;
  width: number;
  height: number;
  fit?: "cover" | "contain";
  video?: string;
};

export const works: Work[] = [
  {
    name: "Yade Saveurs",
    category: "affiche",
    image: media("01-yade-saveurs-affiche.webp"),
    width: 900,
    height: 1200,
  },
  {
    name: "Mugs Bank of Africa · Ramadan Mubarak",
    category: "sublimation",
    image: media("02-mugs-bank-of-africa-ramadan-mubarak-sublimation.webp"),
    width: 900,
    height: 1200,
  },
  {
    name: "Panneau grand format · Sokhna Pene, championne",
    category: "affiche",
    image: media("03-panneau-grand-format-sokhna-pene-champio-affiche.webp"),
    width: 900,
    height: 1200,
  },
  {
    name: "Étiquettes fa Beauté · gamme collagène",
    category: "packaging",
    image: media("04-etiquettes-fa-beaute-gamme-collagene-packaging.webp"),
    width: 900,
    height: 1200,
  },
  {
    name: "Le Bon Endroit",
    category: "affiche",
    image: media("05-le-bon-endroit-affiche.webp"),
    width: 900,
    height: 1157,
  },
  {
    name: "World Organic · sérum capillaire et baume à barbe",
    category: "packaging",
    image: media("06-world-organic-serum-capillaire-et-baume-packaging.webp"),
    width: 720,
    height: 1080,
  },
  {
    name: "Délices Rapide",
    category: "affiche",
    image: media("07-delices-rapide-affiche.webp"),
    width: 900,
    height: 1125,
  },
  {
    name: "Mugs Xarala personnalisés",
    category: "sublimation",
    image: media("08-mugs-xarala-personnalises-sublimation.webp"),
    width: 900,
    height: 1200,
  },
  {
    name: "Nissa Hijab",
    category: "affiche",
    image: media("09-nissa-hijab-affiche.webp"),
    width: 900,
    height: 1050,
  },
  {
    name: "Rubans satin · Desserts et Douceurs",
    category: "personnalisation",
    image: media("10-rubans-satin-desserts-et-douceurs-personnalisation.webp"),
    width: 849,
    height: 1080,
  },
  {
    name: "Dépliants · Amavision SUARL",
    category: "depliant",
    image: media("11-depliants-amavision-suarl-depliant.webp"),
    width: 900,
    height: 1200,
    fit: "cover",
  },
  {
    name: "Les Delices de Aicha · couverture",
    category: "depliant",
    image: media("12-les-delices-de-aicha-couverture-depliant.webp"),
    width: 900,
    height: 641,
  },
  {
    name: "Les Delices de Aicha · menu",
    category: "depliant",
    image: media("13-les-delices-de-aicha-menu-depliant.webp"),
    width: 900,
    height: 641,
  },
  {
    name: "Cadres photo · portraits",
    category: "cadre",
    image: media("14-cadres-photo-portraits-cadre.webp"),
    width: 900,
    height: 1200,
  },
  {
    name: "Cadres photo · portraits de famille",
    category: "cadre",
    image: media("15-cadres-photo-portraits-de-famille-cadre.webp"),
    width: 809,
    height: 1080,
  },
  {
    name: "Tirages photo encadrés · série",
    category: "cadre",
    image: media("16-tirages-photo-encadres-serie-cadre.webp"),
    width: 719,
    height: 1080,
  },
  {
    name: "Mugs « Bon Magal » · Oumy Sine",
    category: "sublimation",
    image: media("17-mugs-bon-magal-oumy-sine-sublimation.webp"),
    width: 800,
    height: 1200,
  },
  {
    name: "World Organic · huile de baobab",
    category: "packaging",
    image: media("18-world-organic-huile-de-baobab-packaging.webp"),
    width: 719,
    height: 1080,
  },
  {
    name: "World Organic · baumes corps, cheveux et barbe",
    category: "packaging",
    image: media("19-world-organic-baumes-corps-cheveux-et-ba-packaging.webp"),
    width: 719,
    height: 1080,
  },
  {
    name: "Signalétique · ICORE Group",
    category: "signaletique",
    image: media("20-signaletique-icore-group-signaletique.webp"),
    width: 800,
    height: 1200,
  },
  {
    name: "Sacs mariage dorés · M. & Mme Sall",
    category: "personnalisation",
    image: media("21-sacs-mariage-dores-m-mme-sall-personnalisation.webp"),
    width: 900,
    height: 1125,
  },
  {
    name: "Sac mariage · Mr & Mrs Thiam",
    category: "personnalisation",
    image: media("22-sac-mariage-mr-mrs-thiam-personnalisation.webp"),
    width: 720,
    height: 960,
  },
  {
    name: "Sac mariage · Mr & Mme Gaye",
    category: "personnalisation",
    image: media("23-sac-mariage-mr-mme-gaye-personnalisation.webp"),
    width: 900,
    height: 1125,
  },
  {
    name: "Sac cadeau doré avec carte · Mr & Mme Lo",
    category: "personnalisation",
    image: media("24-sac-cadeau-dore-avec-carte-mr-mme-lo-personnalisation.webp"),
    width: 900,
    height: 1125,
  },
  {
    name: "Sac première communion · rose",
    category: "personnalisation",
    image: media("25-sac-premiere-communion-rose-personnalisation.webp"),
    width: 900,
    height: 1125,
  },
  {
    name: "Sac première communion · bleu",
    category: "personnalisation",
    image: media("26-sac-premiere-communion-bleu-personnalisation.webp"),
    width: 900,
    height: 1125,
  },
  {
    name: "Sac thèse de pharmacie · Dr Awa Fall",
    category: "personnalisation",
    image: media("27-sac-these-de-pharmacie-dr-awa-fall-personnalisation.webp"),
    width: 864,
    height: 1080,
  },
  {
    name: "Sac non tissé · Gamou 2024",
    category: "personnalisation",
    image: media("28-sac-non-tisse-gamou-2024-personnalisation.webp"),
    width: 864,
    height: 1080,
  },
  {
    name: "Sacs non tissés · Be ShiC",
    category: "personnalisation",
    image: media("29-sacs-non-tisses-be-shic-personnalisation.webp"),
    width: 900,
    height: 1200,
  },
  {
    name: "Bouteille personnalisée · remerciements",
    category: "personnalisation",
    image: media("30-bouteille-personnalisee-remerciements-personnalisation.webp"),
    width: 898,
    height: 1200,
  },
  {
    name: "Rubans satin · RIHA",
    category: "personnalisation",
    image: media("31-rubans-satin-riha-personnalisation.webp"),
    width: 882,
    height: 1080,
  },
  {
    name: "Rubans satin · Chic & Class",
    category: "personnalisation",
    image: media("32-rubans-satin-chic-class-personnalisation.webp"),
    width: 806,
    height: 1080,
  },
  {
    name: "Étiquettes · Les Délices de Youma",
    category: "packaging",
    image: media("33-etiquettes-les-delices-de-youma-packaging.webp"),
    width: 719,
    height: 1080,
  },
  {
    name: "World Organic · baume corps et cheveux",
    category: "packaging",
    image: media("34-world-organic-baume-corps-et-cheveux-packaging.webp"),
    width: 719,
    height: 1080,
  },
  {
    name: "Triptyque photo · panneaux découpés",
    category: "cadre",
    image: media("35-triptyque-photo-panneaux-decoupes-cadre.webp"),
    width: 900,
    height: 1200,
  },
  {
    name: "Planche de cadres photo",
    category: "cadre",
    image: media("36-planche-de-cadres-photo-cadre.webp"),
    width: 809,
    height: 1080,
  },
  {
    name: "Kébé Fashion",
    category: "logo",
    image: media("37-kebe-fashion-logo.webp"),
    width: 800,
    height: 695,
  },
  {
    name: "Délices Rapide",
    category: "logo",
    image: media("38-delices-rapide-logo.webp"),
    width: 800,
    height: 533,
  },
  {
    name: "La Zeinab Parfums",
    category: "logo",
    image: media("39-la-zeinab-parfums-logo.webp"),
    width: 785,
    height: 800,
  },
  {
    name: "AME · Al Maktoum Élevage",
    category: "logo",
    image: media("40-ame-al-maktoum-elevage-logo.webp"),
    width: 800,
    height: 648,
  },
  {
    name: "MARA DESIGN · identité de l’entreprise",
    category: "logo",
    image: media("41-mara-design-identite-de-lentreprise-logo.webp"),
    width: 800,
    height: 462,
  },
  {
    name: "Cartes Keralove (soins capillaires)",
    category: "carte",
    image: media("42-cartes-keralove-soins-capillaires-carte.webp"),
    width: 360,
    height: 648,
    video: media("42-cartes-keralove-soins-capillaires-carte.mp4"),
  },
  {
    name: "Sacs Bishop Cosmétique",
    category: "packaging",
    image: media("43-sacs-bishop-cosmetique-packaging.webp"),
    width: 360,
    height: 648,
    video: media("43-sacs-bishop-cosmetique-packaging.mp4"),
  },
  {
    name: "Pot en céramique (sublimation)",
    category: "sublimation",
    image: media("44-pot-en-ceramique-sublimation-sublimation.webp"),
    width: 506,
    height: 900,
    video: media("44-pot-en-ceramique-sublimation-sublimation.mp4"),
  },
  {
    name: "Tasse sur plateau (sublimation)",
    category: "sublimation",
    image: media("45-tasse-sur-plateau-sublimation-sublimation.webp"),
    width: 506,
    height: 900,
    video: media("45-tasse-sur-plateau-sublimation-sublimation.mp4"),
  },
  {
    name: "Gourde isotherme (sublimation)",
    category: "sublimation",
    image: media("46-gourde-isotherme-sublimation-sublimation.webp"),
    width: 506,
    height: 900,
    video: media("46-gourde-isotherme-sublimation-sublimation.mp4"),
  },
  {
    name: "Sacs Be ShiC",
    category: "personnalisation",
    image: media("47-sacs-be-shic-personnalisation.webp"),
    width: 360,
    height: 648,
    video: media("47-sacs-be-shic-personnalisation.mp4"),
  },
];

/** Libellés des filtres, dans l’ordre d’affichage. */
export const categoryLabels: Record<string, string> = {
  logo: "Logos",
  affiche: "Affiches",
  flyer: "Flyers",
  depliant: "Dépliants",
  brochure: "Brochures",
  carte: "Cartes (visite, fidélité, membre)",
  cadre: "Cadres photo",
  signaletique: "Signalétique",
  branding: "Branding",
  packaging: "Packaging",
  serigraphie: "Sérigraphie",
  sublimation: "Sublimation",
  personnalisation: "Personnalisation",
  autre: "Autres",
  video: "Vidéos",
};

/** Libellés au singulier, affichés sous chaque réalisation. */
export const workLabels: Record<string, string> = {
  logo: "Logo",
  affiche: "Affiche",
  flyer: "Flyer",
  depliant: "Dépliant",
  brochure: "Brochure",
  carte: "Carte",
  cadre: "Cadre photo",
  signaletique: "Signalétique",
  branding: "Branding",
  packaging: "Packaging",
  serigraphie: "Sérigraphie",
  sublimation: "Sublimation",
  personnalisation: "Personnalisation",
  autre: "Autre",
};

const coverCategories = [
  "affiche",
  "cadre",
  "signaletique",
  "sublimation",
  "packaging",
  "personnalisation",
  "serigraphie",
  "autre",
];

export const ALL = "all";

/** Catégories réellement présentes, plus « Vidéos » s’il y en a. */
export function categoriesInUse(list: Work[] = works): string[] {
  const order = Object.keys(categoryLabels);
  const rank = (key: string) => (order.indexOf(key) < 0 ? 99 : order.indexOf(key));
  const keys = new Set(list.map((work) => work.category));
  if (list.some((work) => work.video)) keys.add("video");
  return [...keys].sort((a, b) => rank(a) - rank(b));
}

export function matchesCategory(work: Work, category: string): boolean {
  if (category === "video") return Boolean(work.video);
  return category === ALL || work.category === category;
}

/** Une catégorie inconnue affiche tout. */
export function normalizeCategory(category: string | undefined, list: Work[] = works): string {
  return category && categoriesInUse(list).includes(category) ? category : ALL;
}

export function workFit(work: Work): "cover" | "contain" {
  return work.fit ?? (coverCategories.includes(work.category) || work.video ? "cover" : "contain");
}

export function workLabel(work: Work): string {
  return work.video ? "Vidéo" : (workLabels[work.category] ?? work.category);
}

export function workAlt(work: Work): string {
  return `${workLabels[work.category] ?? "Réalisation"} — ${work.name}`;
}

/* ---------- WhatsApp ---------- */
export const WHATSAPP_NUMBER = "221784282776";

export function whatsappLink(text = "Bonjour MARA DESIGN, je souhaite des informations.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/* ---------- Demande de devis ---------- */
export type QuoteRequest = {
  nom: string;
  tel: string;
  ville: string;
  type: string;
  desc: string;
  qte: string;
  dim: string;
};

export const emptyQuote: QuoteRequest = {
  nom: "",
  tel: "",
  ville: "",
  type: "",
  desc: "",
  qte: "",
  dim: "",
};

export const serviceTypes = [
  "Logo / identité visuelle",
  "Affiche, flyer, dépliant",
  "Impression numérique / grand format",
  "Sérigraphie / textile",
  "Sublimation (mugs, gourdes…)",
  "Packaging / étiquettes",
  "Site web ou application mobile",
  "Audiovisuel (photo, vidéo)",
  "Maintenance informatique",
  "Autre",
];

const requiredQuoteFields: [keyof QuoteRequest, string][] = [
  ["nom", "le nom"],
  ["tel", "le téléphone"],
  ["ville", "la ville ou région"],
  ["type", "le type de prestation"],
  ["desc", "la description"],
];

/** Champs obligatoires encore vides, dans l’ordre du formulaire. */
export function missingQuoteFields(quote: QuoteRequest) {
  return requiredQuoteFields
    .filter(([key]) => !quote[key].trim())
    .map(([key, label]) => ({ key, label }));
}

export function quoteMessage(quote: QuoteRequest): string {
  return (
    "Bonjour MARA DESIGN, je souhaite un devis." +
    `\nNom : ${quote.nom}` +
    `\nTéléphone : ${quote.tel}` +
    `\nVille/région : ${quote.ville}` +
    `\nPrestation : ${quote.type}` +
    `\nBesoin : ${quote.desc}` +
    (quote.qte ? `\nQuantité : ${quote.qte}` : "") +
    (quote.dim ? `\nDimensions/support : ${quote.dim}` : "")
  );
}

/* ---------- Promotions ---------- */
export type Promotion = {
  /** Titre */
  t: string;
  /** Description */
  d?: string;
  offre?: string;
  /** Image */
  i?: string;
  /** Dates au format AAAA-MM-JJ */
  debut?: string;
  fin: string;
};

/** Liste vide = aucune promotion affichée. */
export const promotions: Promotion[] = [];

function parseDay(value: string | undefined, endOfDay: boolean): Date | null {
  const parts = String(value ?? "")
    .split("-")
    .map(Number);
  const [year, month, day] = parts;
  if (parts.length !== 3 || !year || !month || !day) return null;
  return endOfDay
    ? new Date(year, month - 1, day, 23, 59, 59, 999)
    : new Date(year, month - 1, day, 0, 0, 0, 0);
}

/** Promotions en cours à la date donnée, la plus proche de sa fin en premier. */
export function activePromotions(list: Promotion[], now: Date) {
  return list
    .map((promotion) => ({
      promotion,
      start: parseDay(promotion.debut, false),
      end: parseDay(promotion.fin, true),
    }))
    .flatMap(({ promotion, start, end }) => {
      if (!end || (start && start > now) || now > end) return [];
      const days = Math.ceil((end.getTime() - now.getTime()) / 864e5);
      const badge =
        days <= 1 ? "Dernier jour !" : days <= 7 ? `Plus que ${days} jours` : "Offre limitée";
      return [{ promotion, end, badge }];
    })
    .sort((a, b) => a.end.getTime() - b.end.getTime());
}

/* Services présentés sur l’accueil : un titre, une phrase et les prestations les plus demandées. */
export type Service = { title: string; text: string; items: string[] };

export const services: Service[] = [
  {
    title: "Design graphique & identité visuelle",
    text: "Une image claire et reconnaissable pour votre marque, du logo aux supports de communication.",
    items: [
      "Logo, charte graphique et branding",
      "Affiches, flyers, cartes de visite, menus et catalogues",
      "Visuels pour réseaux sociaux",
      "Packaging et étiquettes",
    ],
  },
  {
    title: "Sites web & applications mobiles",
    text: "Une présence en ligne pensée pour être trouvée, comprise et utilisée sur téléphone comme sur ordinateur.",
    items: [
      "Site vitrine et portfolio",
      "Boutique en ligne",
      "Application mobile",
      "Maquettes d’interface (UX/UI)",
      "Mise à jour et suivi de site existant",
    ],
  },
  {
    title: "Impression numérique sur tous supports",
    text: "Vos documents et supports imprimés, du petit format au grand format.",
    items: [
      "Supports commerciaux et documents",
      "Bâches, affiches et grand format",
      "Autocollants et étiquettes",
      "Supports pour événements",
    ],
  },
  {
    title: "Sérigraphie & personnalisation",
    text: "Des vêtements et des objets à votre image, pour une marque, un événement ou un cadeau.",
    items: [
      "T-shirts et vêtements",
      "Sublimation : mugs, gourdes, porte-clés",
      "Sacs, rubans et sachets personnalisés",
      "Objets publicitaires",
    ],
  },
  {
    title: "Audiovisuel & contenus",
    text: "Des images et des vidéos pour montrer votre activité et animer vos réseaux.",
    items: [
      "Prise de vue photo",
      "Tournage et montage vidéo",
      "Vidéos courtes pour réseaux sociaux",
      "Spots et présentations de produits",
    ],
  },
  {
    title: "Maintenance informatique",
    text: "Un matériel qui fonctionne, pour travailler sans interruption.",
    items: [
      "Diagnostic et dépannage d’ordinateurs",
      "Installation de systèmes et de logiciels",
      "Nettoyage, mise à jour et optimisation",
      "Conseil pour le choix du matériel",
    ],
  },
];

/* Présentation du fondateur, validée par lui-même. */
export const founder = {
  name: "Serigne Moustapha Niang",
  alias: "MARA",
  skills: [
    "Design web",
    "Développement web et mobile",
    "Infographie",
    "Sérigraphie",
    "Impression numérique",
    "Audiovisuel",
    "Maintenance informatique",
  ],
};
