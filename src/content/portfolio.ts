// Tout le contenu du portfolio est ici.
//
// IMAGES : chaque emplacement a un chemin `src`. Mets ton fichier dans le dossier
// /public avec exactement ce nom (ex: src "/projects/lunar-1.jpg" →
// public/projects/lunar-1.jpg) et il remplace automatiquement le panneau d'attente.
// Pour une vidéo, garde kind: "video" et un fichier .mp4.

export type MediaSlot = {
  src: string;
  /** Ce que l'emplacement doit montrer ; sert aussi de texte alternatif par défaut */
  label: string;
  alt?: string;
  kind?: "image" | "video";
  aspect?: "landscape" | "square" | "portrait";
};

export type Project = {
  /** Ancre de la section (lien depuis le sommaire), sans espaces ni accents */
  id: string;
  title: string;
  /** Type de projet, affiché sous le titre */
  kind: string;
  /** Outils utilisés ; vide = rien n'est affiché */
  tools: string[];
  about: string[];
  /** Ton rôle sur le projet ; vide = la colonne "missions" est masquée */
  tasks: string[];
  /** La première image est le grand visuel, les suivantes s'affichent dessous */
  media: MediaSlot[];
};

export type Gallery = {
  id: string;
  title: string;
  description: string;
  slots: MediaSlot[];
};

type Education = { degree: string; school: string; years: string };
type Experience = { role: string; org: string; years?: string };
type Software = { abbr: string; name: string };
type Social = { label: string; handle: string; href: string };

export const profile = {
  firstName: "Hanae",
  lastName: "Saber",
  year: 2026,
  roles: ["artiste", "ingénieure IoT", "designer multimédia", "3D et animation"],
  /** Illustration de la couverture : public/hero.jpg */
  heroImage: "/hero.jpg",
  heroImageAlt:
    "Illustration : une silhouette noire géante aux yeux blancs se penche sur un petit personnage blanc, sur fond bleu.",
  greeting: "Bonjour !",
  /** Photo : public/avatar.jpg. Sans fichier, les initiales s'affichent. */
  avatar: "/avatar.jpg",
  intro:
    "Je m'appelle Hanae Saber, je vis à Rabat. Formée au design graphique, à la modélisation et à l'animation 3D, je poursuis un Master en développement logiciel, mobile et IoT à l'ISMAGI. Je réunis sensibilité artistique et compétences techniques pour concevoir des projets visuels, interactifs et connectés.",
  /** Les trois facettes affichées sous la présentation */
  facets: ["artiste", "ingénieure IoT", "designer multimédia"],
  skills: [
    "modélisation et animation 3D",
    "texturation 3D",
    "design graphique",
    "design d'intérieur et d'extérieur",
    "storyboard",
    "compositing",
    "UX/UI",
    "développement logiciel",
    "Internet des objets (IoT)",
  ],
  education: [
    {
      degree: "Master en développement logiciel, mobile et IoT",
      school: "ISMAGI Engineering School",
      years: "2025–2027, en cours",
    },
    {
      degree: "Licence en développement multimédia et animation 3D",
      school: "ISMAGI Engineering School",
      years: "2024–2025",
    },
    {
      degree: "Technicienne spécialisée en développement multimédia et animation 3D",
      school: "École professionnelle de l'audiovisuel et du graphisme",
      years: "2022–2024",
    },
    { degree: "Baccalauréat Arts Appliqués", school: "Lycée des Orangers", years: "2021–2022" },
  ] satisfies Education[],
  experience: [
    { role: "Assistante digitale (stage)", org: "Étude de Maître Bargache", years: "août – sept. 2023" },
    { role: "Assistante de plateau", org: "Société de production Léonard de Vinci", years: "août 2023" },
    { role: "Stage commercial", org: "École professionnelle de l'audiovisuel et du graphisme" },
    { role: "Stage", org: "Fondation Hassan II" },
  ] satisfies Experience[],
  languages: [
    { name: "Arabe", level: "langue maternelle" },
    { name: "Français", level: "avancé" },
    { name: "Anglais", level: "intermédiaire" },
    { name: "Espagnol", level: "notions" },
  ],
  /** Ajoute tes logiciels ici (ex: { abbr: "Bl", name: "Blender" }). Vide = section masquée. */
  software: [] as Software[],
  email: "hanaesaber6@gmail.com",
  city: "Rabat",
  /** Ajoute tes réseaux ici (Instagram, Behance, LinkedIn…). Vide = rien n'est affiché. */
  socials: [] as Social[],
};

export const projects: Project[] = [
  {
    id: "lunar",
    title: "LUNAR",
    kind: "Lunettes intelligentes, IoT et santé",
    tools: [],
    about: ["LUNAR est un projet de lunettes intelligentes qui détectent les signes d'une crise cardiaque."],
    tasks: [],
    media: [
      { src: "/projects/lunar-1.jpg", label: "LUNAR, visuel principal" },
      { src: "/projects/lunar-2.jpg", label: "LUNAR, détail du produit" },
      { src: "/projects/lunar-3.jpg", label: "LUNAR, fonctionnement" },
    ],
  },
  {
    id: "urgence-moto",
    title: "Urgence Moto",
    kind: "Plateforme IA et IoT",
    tools: [],
    about: [
      "Urgence Moto est une plateforme qui s'appuie sur l'IA et l'IoT pour organiser l'intervention médicale d'urgence.",
    ],
    tasks: [],
    media: [
      { src: "/projects/urgence-moto-1.jpg", label: "Urgence Moto, visuel principal" },
      { src: "/projects/urgence-moto-2.jpg", label: "Urgence Moto, interface" },
      { src: "/projects/urgence-moto-3.jpg", label: "Urgence Moto, schéma du système" },
    ],
  },
  {
    id: "lamma-cafe",
    title: "Lamma Café",
    kind: "Concept et identité de café",
    tools: [],
    about: ["Lamma Café est un café marocain moderne autour du msemen et de la harcha."],
    tasks: [],
    media: [
      { src: "/projects/lamma-cafe-1.jpg", label: "Lamma Café, visuel principal" },
      { src: "/projects/lamma-cafe-2.jpg", label: "Lamma Café, packaging" },
      { src: "/projects/lamma-cafe-3.jpg", label: "Lamma Café, lieu ou menu" },
    ],
  },
];

export const galleries: Gallery[] = [
  {
    id: "3d-animation",
    title: "3D et animation",
    description: "Renders et animations.",
    slots: [
      { src: "/galerie/3d-render-1.jpg", label: "Render 3D" },
      { src: "/galerie/3d-render-2.jpg", label: "Render 3D", aspect: "square" },
      { src: "/galerie/3d-render-3.jpg", label: "Render 3D", aspect: "square" },
      { src: "/galerie/3d-animation-1.mp4", label: "Animation 3D", kind: "video", aspect: "square" },
    ],
  },
  {
    id: "design-produit",
    title: "design de produit",
    description: "Les lunettes LUNAR et les vêtements Golden Mane.",
    slots: [
      { src: "/galerie/produit-lunar.jpg", label: "Lunettes LUNAR", aspect: "square" },
      { src: "/galerie/produit-golden-mane.jpg", label: "Vêtements Golden Mane", aspect: "square" },
    ],
  },
  {
    id: "logos",
    title: "logos et identités",
    description: "Création de marque, logos et chartes graphiques.",
    slots: [
      { src: "/galerie/logos.jpg", label: "Logos" },
      { src: "/galerie/charte-graphique.jpg", label: "Charte graphique", aspect: "square" },
      { src: "/galerie/creation-marque.jpg", label: "Création de marque", aspect: "square" },
    ],
  },
  {
    id: "identites",
    title: "identités de marque",
    description: "Golden Mane, marque streetwear, et Lamma Café.",
    slots: [
      { src: "/galerie/identite-golden-mane.jpg", label: "Golden Mane", aspect: "portrait" },
      { src: "/galerie/identite-lamma-cafe.jpg", label: "Lamma Café", aspect: "portrait" },
    ],
  },
  {
    id: "mockups",
    title: "mockups",
    description: "Packaging, vêtement, affiche et écran.",
    slots: [
      { src: "/galerie/mockup-packaging.jpg", label: "Packaging", aspect: "square" },
      { src: "/galerie/mockup-vetement.jpg", label: "Vêtement", aspect: "square" },
      { src: "/galerie/mockup-affiche.jpg", label: "Affiche", aspect: "square" },
      { src: "/galerie/mockup-ecran.jpg", label: "Écran", aspect: "square" },
    ],
  },
  {
    id: "peinture",
    title: "peinture et art",
    description: "Mes tableaux.",
    slots: [
      { src: "/galerie/tableau-1.jpg", label: "Tableau", aspect: "portrait" },
      { src: "/galerie/tableau-2.jpg", label: "Tableau", aspect: "portrait" },
      { src: "/galerie/tableau-3.jpg", label: "Tableau", aspect: "portrait" },
    ],
  },
];
