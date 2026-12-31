export interface NavLink {
  label: string;
  href: string;
}

export interface SiteInfo {
  brandName: string;
  practitionerName: string;
  tagline: string;
  city: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDisplay: string;
  whatsappHref: string;
  email: string;
  audience: string;
  copyrightYear: number;
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  imageSrc: string;
  imageAlt: string;
}

export interface PilierApproche {
  id: string;
  title: string;
  description: string;
}

export interface Prestation {
  id: string;
  title: string;
  subtitle: string;
  support: string;
  huile: string;
  description: string;
  pointsCles: string[];
  imageSrc: string;
  imageAlt: string;
}

export interface EtapeDeroulement {
  numero: string;
  title: string;
  description: string;
}

export interface Tarif {
  id: string;
  title: string;
  prestation: string;
  dureeMassage: string;
  disponibilite: string;
  prix: string;
  detail: string;
  badge?: string;
  highlighted?: boolean;
  ctaLabel: string;
  ctaHref: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const siteInfo: SiteInfo = {
  brandName: "Massage Tantrique",
  practitionerName: "Emmanuel",
  tagline:
    "Se reconnecter à son corps par le toucher dans le plaisir et l'amour de soi.",
  city: "75008 Paris, France",
  phoneDisplay: "06 12 84 74 50",
  phoneHref: "tel:+33612847450",
  whatsappDisplay: "+33 6 12 84 74 50",
  whatsappHref: "https://wa.me/33612847450",
  email: "contact@massages-tantriques.fr",
  audience: "Réservé à toutes les femmes de 18 à 99 ans.",
  copyrightYear: 2026,
};

export const navigationLinks: NavLink[] = [
  { label: "Présentation", href: "#presentation" },
  { label: "Prestations", href: "#prestations" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const heroContent: HeroContent = {
  eyebrow: "Paris 8e · Bien-être & écoute du corps",
  title: "Massage Tantrique",
  subtitle:
    "Se reconnecter à son corps par le toucher dans le plaisir et l'amour de soi. Un moment doux et relaxant, guidé par vos sensations, dans la bienveillance et l'absence de jugement.",
  primaryCtaLabel: "Découvrir les tarifs",
  primaryCtaHref: "#tarifs",
  secondaryCtaLabel: "Me contacter",
  secondaryCtaHref: "#contact",
  imageSrc: "/images/hero-massage.jpg",
  imageAlt:
    "Espace de massage apaisant à Paris avec table recouverte de lin naturel, lumière douce et flacon d'huile végétale bio",
};

export const piliersApproche: PilierApproche[] = [
  {
    id: "bienveillance",
    title: "Bienveillance & écoute",
    description:
      "Un massage doux, relaxant et respectueux, vécu dans l'acceptation de soi et l'absence totale de jugement.",
  },
  {
    id: "sur-mesure",
    title: "Sans schéma prédéfini",
    description:
      "Un dialogue des sens s'établit naturellement : ce sont vos sensations qui guident chaque geste.",
  },
  {
    id: "apaisement",
    title: "Profond bien-être",
    description:
      "Un temps pour retrouver une communion avec votre corps, apaiser l'esprit et réveiller des sensations en sommeil.",
  },
];

export const prestations: Prestation[] = [
  {
    id: "massage-tantrique-table",
    title: "Massage Tantrique",
    subtitle: "Sur table avec huile végétale bio",
    support: "Table de massage",
    huile: "Huile végétale bio",
    description:
      "Un massage enveloppant, lent et attentif, réalisé à l'huile végétale biologique. Il invite au lâcher-prise, au plaisir du toucher et à la redécouverte de ses sensations corporelles.",
    pointsCles: [
      "Réalisé sur table confortable",
      "Huile végétale biologique",
      "Entretien d'accueil et de fin inclus",
      "Rythme guidé par vos sensations",
    ],
    imageSrc: "/images/massage-table.jpg",
    imageAlt:
      "Flacon en verre ambré d'huile végétale biologique, serviette en lin et galets lisses posés sur un plateau en bois",
  },
  {
    id: "massage-cachemirien-matelas",
    title: "Massage Cachemirien",
    subtitle: "Sur matelas au sol",
    support: "Matelas au sol",
    huile: "Sans huile (ou très peu)",
    description:
      "Pratiqué sur matelas au sol avec très peu d'huile, voire sans huile, ce massage privilégie la présence, l'ancrage et la fluidité du contact dans une atmosphère calme et chaleureuse.",
    pointsCles: [
      "Réalisé sur matelas au sol",
      "Sans huile ou très légèrement huilé",
      "Entretien d'accueil et de fin inclus",
      "Approche douce, intuitive et enveloppante",
    ],
    imageSrc: "/images/massage-cachemirien.jpg",
    imageAlt:
      "Matelas bas recouvert de linge en lin ivoire et sable dans une pièce calme baignée d'une lumière douce",
  },
];

export const etapesDeroulement: EtapeDeroulement[] = [
  {
    numero: "01",
    title: "Temps d'échange",
    description:
      "Chaque séance débute par un court entretien afin de faire connaissance, poser vos attentes et répondre à vos questions en toute sérénité.",
  },
  {
    numero: "02",
    title: "Le massage",
    description:
      "Sans protocole figé, le massage suit un dialogue silencieux des sens : vos ressentis guident les mains, la pression et le rythme.",
  },
  {
    numero: "03",
    title: "Temps d'intégration",
    description:
      "À la fin du massage, un moment d'échange et de repos permet d'intégrer pleinement l'expérience et de revenir tranquillement à soi.",
  },
];

export const tarifs: Tarif[] = [
  {
    id: "decouverte",
    title: "Première séance",
    prestation: "Massage Tantrique sur table",
    dureeMassage: "1 h 00 de massage",
    disponibilite: "Prévoir 2 h 00 de disponibilité",
    prix: "50 €",
    detail:
      "Tarif découverte réservé à la première séance pour faire l'expérience du massage tantrique à l'huile végétale bio.",
    badge: "Découverte",
    highlighted: true,
    ctaLabel: "Réserver sur WhatsApp",
    ctaHref:
      "https://wa.me/33612847450?text=Bonjour%20Emmanuel%2C%20je%20souhaite%20me%20renseigner%20sur%20la%20premi%C3%A8re%20s%C3%A9ance%20d%C3%A9couverte%20%C3%A0%2050%20%E2%82%AC.",
  },
  {
    id: "classique",
    title: "Séance classique",
    prestation: "Massage Tantrique sur table",
    dureeMassage: "1 h 00 de massage",
    disponibilite: "Prévoir 2 h 00 de disponibilité",
    prix: "100 €",
    detail:
      "Séance complète sur table à l'huile végétale bio, incluant les temps d'échange avant et après le massage.",
    ctaLabel: "Prendre rendez-vous",
    ctaHref:
      "https://wa.me/33612847450?text=Bonjour%20Emmanuel%2C%20je%20souhaite%20prendre%20rendez-vous%20pour%20une%20s%C3%A9ance%20de%20massage%20tantrique.",
  },
  {
    id: "cachemirien",
    title: "Massage Cachemirien",
    prestation: "Sur matelas au sol",
    dureeMassage: "Durée à convenir ensemble",
    disponibilite: "Prévoir un temps d'échange",
    prix: "Sur demande",
    detail:
      "Séance pratiquée sur matelas au sol, sans huile ou avec très peu d'huile. N'hésitez pas à me contacter pour les modalités.",
    ctaLabel: "Me contacter",
    ctaHref: "#contact",
  },
];

export const faqItems: FaqItem[] = [
  {
    id: "definition",
    question: "Qu'est-ce qu'un Massage Tantrique ?",
    answer:
      "C'est un massage doux, relaxant, placé sous le signe du plaisir et du bien-être. Il se vit dans la bienveillance, l'acceptation et l'absence de jugement.",
  },
  {
    id: "public",
    question: "À qui s'adressent mes Massages Tantriques ?",
    answer: "À toutes les femmes majeures, de 18 à 99 ans.",
  },
  {
    id: "deroulement",
    question: "Comment se déroule une séance ?",
    answer:
      "La séance comprend un petit entretien avant et après le massage. Il n'y a pas de schéma prédéfini : un dialogue des sens s'établit et ce sont vos sensations qui guident les mains du masseur. Le Massage Tantrique se pratique sur table avec huile végétale bio, et le Massage Cachemirien sur matelas sans huile ou presque.",
  },
  {
    id: "bienfaits",
    question: "Quels en sont les bienfaits ?",
    answer:
      "Au-delà d'un moment de plaisir, on en retire un profond bien-être. Chacune réagit différemment, mais les personnes qui vivent cette expérience évoquent souvent une communion retrouvée avec leur corps, un sentiment d'apaisement, une meilleure acceptation de soi et des autres, ainsi que le réveil de sensations en sommeil.",
  },
  {
    id: "duree",
    question: "Combien de temps dois-je prévoir pour une séance ?",
    answer:
      "Pour un Massage Tantrique d'une heure sur table, il est conseillé de prévoir environ 2 h 00 de disponibilité afin de profiter pleinement des temps d'échange avant et après le massage, sans précipitation.",
  },
];
