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
  /** "contain" montre l'image entière (captures d'écran, bannières) au lieu de la recadrer */
  fit?: "cover" | "contain";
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
  /** Illustration de la couverture : public/couverture-cheveux-rouges-2.jpg (nouveau nom à chaque changement, à cause du cache) */
  heroImage: "/couverture-cheveux-rouges-2.jpg",
  heroImageAlt:
    "Illustration en noir et blanc : une fillette aux grands yeux lève la tête, ses longs cheveux rouges s'envolent vers une foule de petits personnages griffonnés.",
  greeting: "Bonjour !",
  /**
   * Photo du badge : public/portrait-a-propos-2.jpg. Sans fichier, les initiales s'affichent.
   * Pour changer de photo, donne au nouveau fichier un autre nom et mets-le ici
   * (le navigateur garde l'ancienne image en cache sous le même nom).
   */
  avatar: "/portrait-a-propos-2.jpg",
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
    tools: ["Blender"],
    about: [
      "LUNAR est un projet de lunettes intelligentes qui détectent les signes d'une crise cardiaque. Sa signature : « Innovation entre vos yeux ».",
      "J'ai modélisé les lunettes en 3D, créé l'identité de la marque (logo, typographies, palette, packaging et boutique) et réalisé les affiches de campagne.",
      "L'application mobile suit le rythme cardiaque, le stress et la respiration, change la couleur des verres selon le mode choisi, et permet de consulter un médecin, de commander et d'appeler une ambulance.",
    ],
    tasks: [],
    media: [
      { src: "/projects/lunar-1.jpg", label: "Lunettes LUNAR, rendu 3D sur fond bleu" },
      { src: "/projects/lunar-2.jpg", label: "Lunettes LUNAR aux reflets orange et bleus", aspect: "square" },
      { src: "/projects/lunar-3.jpg", label: "Lunettes LUNAR vues de face", aspect: "square" },
      {
        src: "/projects/lunar-4.jpg",
        label: "Identité LUNAR : logo, typographies, palette, sac, étui et boutique",
        fit: "contain",
      },
      { src: "/projects/lunar-5.jpg", label: "Modélisation 3D des lunettes" },
      { src: "/projects/lunar-6.jpg", label: "Application : accueil et présentation", fit: "contain" },
      { src: "/projects/lunar-7.jpg", label: "Application : médecins et rendez-vous", fit: "contain" },
      { src: "/projects/lunar-8.jpg", label: "Application : boutique, paiement et ambulance", fit: "contain" },
      { src: "/projects/lunar-9.jpg", label: "Application : profil et rapport de santé", fit: "contain" },
      {
        src: "/projects/lunar-10.jpg",
        label: "Affiche LUNAR : « Tout ce que l'esprit peut concevoir et croire, il peut le réaliser »",
        aspect: "portrait",
      },
      { src: "/projects/lunar-11.jpg", label: "Affiche LUNAR « Never hide »", aspect: "portrait" },
    ],
  },
  {
    id: "urgence-moto",
    title: "Urgence Moto",
    kind: "Smart Emergency Response, IA et IoT",
    tools: ["Python", "YOLOv8", "OpenCV", "Flask", "Firebase", "Android Studio"],
    about: [
      "Urgence Moto (Smart Emergency Response) est un système intelligent de détection d'accidents et d'assistance médicale.",
      "Une IA (YOLOv8) analyse les vidéos des caméras de circulation et repère les accidents. L'alerte part aussitôt par Firebase vers l'application des secouristes à moto, avec l'adresse de l'incident.",
      "Dans l'application Android, le secouriste voit l'incident sur la carte, l'ambulance assignée, les hôpitaux disponibles et le suivi médical de la victime : fréquence cardiaque, SpO2, ECG et tension.",
    ],
    tasks: [],
    media: [
      { src: "/projects/urgence-moto-1.jpg", label: "Détection d'accidents par l'IA sur une vidéo de circulation" },
      { src: "/projects/urgence-moto-2.jpg", label: "Maquette de l'application mobile", aspect: "square" },
      { src: "/projects/urgence-moto-3.jpg", label: "Moniteur ECG du patient", aspect: "square", fit: "contain" },
      { src: "/projects/urgence-moto-4.jpg", label: "Application : tableau de bord", aspect: "portrait", fit: "contain" },
      { src: "/projects/urgence-moto-5.jpg", label: "Application : détails de l'incident", aspect: "portrait", fit: "contain" },
      { src: "/projects/urgence-moto-6.jpg", label: "Application : suivi médical", aspect: "portrait", fit: "contain" },
      { src: "/projects/urgence-moto-7.jpg", label: "Notification d'alerte sur le téléphone", aspect: "portrait", fit: "contain" },
    ],
  },
  {
    id: "lamma-cafe",
    title: "Lamma Café",
    kind: "Concept, identité, stand 3D et site web",
    tools: ["Illustrator", "Cinema 4D", "After Effects", "WordPress"],
    about: [
      "Lamma Café est un café marocain moderne autour du msemen, de la harcha et du thé.",
      "Le logo écrit « لمة » en calligraphie arabe : je l'ai dessiné à la main avant de le vectoriser, puis animé dans After Effects.",
      "J'ai modélisé le stand du café dans Cinema 4D, créé la brochure et construit le site web, avec des pages sur l'atay, les types de thé, le msemen et le baghrir.",
    ],
    tasks: [],
    media: [
      { src: "/projects/lamma-cafe-1.jpg", label: "Site web Lamma : page d'accueil" },
      { src: "/projects/lamma-cafe-2.jpg", label: "Logo Lamma en calligraphie arabe", aspect: "square", fit: "contain" },
      { src: "/projects/lamma-cafe-3.jpg", label: "Croquis du logo sur papier quadrillé", aspect: "square" },
      { src: "/projects/lamma-cafe-4.jpg", label: "Stand Lamma modélisé dans Cinema 4D" },
      { src: "/projects/lamma-cafe-5.jpg", label: "Stand Lamma, vue rapprochée" },
      { src: "/projects/lamma-cafe-6.jpg", label: "Site web : page sur l'atay, le thé au Maroc" },
      { src: "/projects/lamma-cafe-7.jpg", label: "Site web : page sur le msemen" },
      { src: "/projects/lamma-cafe-8.jpg", label: "Animation du logo dans After Effects" },
      { src: "/projects/lamma-cafe-9.jpg", label: "Brochure Lamma", fit: "contain" },
    ],
  },
];

// Une catégorie dont la première image n'a pas d'`aspect` l'affiche en grand,
// les suivantes dessous.
export const galleries: Gallery[] = [
  {
    id: "3d-animation",
    title: "3D et animation",
    description: "Renders 3D : objets, intérieurs et scènes marocaines.",
    slots: [
      { src: "/galerie/3d-machine-cafe.jpg", label: "Render 3D d'une machine à café" },
      { src: "/galerie/3d-chaises.jpg", label: "Render 3D de chaises et d'une table en métal sur sol en marbre" },
      { src: "/galerie/3d-bureau.jpg", label: "Render 3D d'un bureau devant une fenêtre" },
      { src: "/galerie/3d-lampe.jpg", label: "Render 3D d'une lampe" },
      {
        src: "/galerie/3d-table-ramadan.jpg",
        label: "Table du Ramadan modélisée dans Blender : sfenj, harira et chebakia sur une table en zellige",
      },
    ],
  },
  {
    id: "interieur",
    title: "design d'intérieur et d'extérieur",
    description: "La Storia, restaurant : façade, salle et terrasse.",
    slots: [
      { src: "/galerie/la-storia-facade.jpg", label: "La Storia, façade et terrasse" },
      { src: "/galerie/la-storia-salle.jpg", label: "La Storia, salle du restaurant" },
      { src: "/galerie/la-storia-entree.jpg", label: "La Storia, entrée" },
      { src: "/galerie/la-storia-terrasse.jpg", label: "La Storia, vue de la terrasse" },
    ],
  },
  {
    id: "design-produit",
    title: "design de produit",
    description: "Packaging TAQA, produits Nova Pure, lunettes LUNAR et vêtements Golden Mane.",
    slots: [
      { src: "/galerie/produit-taqa.jpg", label: "Canette TAQA, mise en scène 3D" },
      { src: "/galerie/produit-nova-pure.jpg", label: "Produits Nova Pure", aspect: "square" },
      { src: "/galerie/produit-lunar.jpg", label: "Lunettes LUNAR", aspect: "square" },
      {
        src: "/galerie/produit-golden-mane.jpg",
        label: "Golden Mane, collection Seven Seas : sweat, t-shirt, bonnet, tote bag et fiches techniques",
        aspect: "square",
      },
      {
        src: "/galerie/produit-golden-mane-2.jpg",
        label: "Golden Mane, collection d'été : sweat, t-shirt, bob, tote bag, bandana et accessoires",
        aspect: "square",
      },
    ],
  },
  {
    id: "logos",
    title: "logos et identités",
    description: "Logos, cartes de visite et bannières.",
    slots: [
      { src: "/galerie/logo-nova-pure.jpg", label: "Logo Nova Pure Cosmetic", aspect: "square" },
      { src: "/galerie/carte-rabat-servizio.jpg", label: "Carte de visite Rabat Servizio", aspect: "square" },
      { src: "/galerie/banniere-corner-plaza.jpg", label: "Bannière Corner Plaza", aspect: "square", fit: "contain" },
    ],
  },
  {
    id: "identites",
    title: "identités de marque",
    description: "Golden Mane, marque streetwear, Corner Plaza et Nova Pure.",
    slots: [
      {
        src: "/galerie/identite-golden-mane.jpg",
        label: "Golden Mane : sweat, t-shirt, bob, tote bag boussole, pins et carnets de croquis",
      },
      { src: "/galerie/identite-corner-plaza.jpg", label: "Corner Plaza, affiche du restaurant", aspect: "square", fit: "contain" },
      { src: "/galerie/identite-nova-pure.jpg", label: "Nova Pure, publication pour les réseaux sociaux", aspect: "square" },
    ],
  },
  {
    id: "mockups",
    title: "mockups",
    description: "Affiche, magazine, brochures et carte de visite.",
    slots: [
      { src: "/galerie/mockup-affiche.jpg", label: "Affiche Corner Plaza sur un mur" },
      { src: "/galerie/mockup-magazine.jpg", label: "Magazine, article sur Boujloud", aspect: "square" },
      { src: "/galerie/mockup-brochure.jpg", label: "Brochure sur Marrakech", aspect: "square" },
      { src: "/galerie/mockup-depliant.jpg", label: "Dépliant Discover Morocco", aspect: "square", fit: "contain" },
      { src: "/galerie/mockup-carte-visite.jpg", label: "Carte de visite tenue en main", aspect: "square" },
    ],
  },
  {
    id: "dessin",
    title: "dessin",
    description: "Croquis et illustrations numériques.",
    slots: [
      { src: "/galerie/dessin-portrait-bleu.jpg", label: "Portrait numérique en bleu", aspect: "portrait" },
      { src: "/galerie/dessin-mains.jpg", label: "Croquis d'un visage et de mains", aspect: "portrait" },
      { src: "/galerie/dessin-tablette.jpg", label: "Illustration en cours sur tablette", aspect: "portrait" },
      { src: "/galerie/dessin-main.jpg", label: "Étude de main sur tablette", aspect: "portrait" },
      { src: "/galerie/dessin-personnage.jpg", label: "Croquis d'un personnage", aspect: "portrait" },
    ],
  },
  {
    id: "peinture",
    title: "peinture et art",
    description: "Mes tableaux.",
    slots: [
      { src: "/galerie/tableau-bord-de-mer.jpg", label: "Tableau : maisons blanches au bord de la mer" },
      { src: "/galerie/tableau-geometrique.jpg", label: "Tableau : perspective géométrique en bleus", aspect: "portrait" },
      { src: "/galerie/tableau-pop-art.jpg", label: "Portrait pop art", aspect: "portrait" },
      { src: "/galerie/tableau-pochoir.jpg", label: "Portrait au pochoir signé Hanae Saber", aspect: "portrait" },
    ],
  },
];
