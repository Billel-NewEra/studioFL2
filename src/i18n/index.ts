export type Lang = 'fr' | 'en';

export type Copy = {
  nav: { home: string; entities: string; services: string; about: string; methods: string; clients: string; contact: string };
  hero: { eyebrow: string; title: string; subtitle: string; ctaPrimary: string; ctaSecondary: string; badges: string[] };
  entities: { title: string; subtitle: string; cards: { title: string; desc: string; tag: string }[] };
  services: { title: string; subtitle: string; groups: { title: string; items: { title: string; desc: string }[] }[] };
  about: { title: string; subtitle: string; blocks: { title: string; desc: string }[] };
  methods: { title: string; subtitle: string; steps: { title: string; desc: string }[] };
  clients: { title: string; subtitle: string; bullets: string[] };
  contact: { title: string; subtitle: string; form: { name: string; company: string; email: string; phone: string; message: string; submit: string; note: string } };
  footer: { tagline: string; cols: { title: string; items: string[] }[]; bottom: string };
};

export const copy: Record<Lang, Copy> = {
  fr: {
    nav: { home: "Accueil", entities: "Entités", services: "Services", about: "À propos", methods: "Méthodes", clients: "Nos clients", contact: "Contact" },
    hero: {
      eyebrow: "Communication • Flexo • Photopolymère",
      title: "Studio FL — précision & qualité pour l’impression flexo.",
      subtitle: "De la conception à la fabrication de clichés photopolymères, nous sécurisons vos délais et la régularité de vos tirages. Un accompagnement clair, une exécution industrielle.",
      ctaPrimary: "Demander un devis",
      ctaSecondary: "Voir nos services",
      badges: ["Cliché photopolymère", "Gravure laser (CDI)", "Maquettes flexo & offset", "Supports en bobine"]
    },
    entities: {
  title: "Nos entités",
  subtitle:
    "Studio FL s’appuie sur plusieurs pôles complémentaires pour garantir précision, régularité et délais maîtrisés.",
  cards: [
    {
      tag: "Studio FL",
      title: "Cliché photopolymère",
      desc:
        "Fabrication de clichés photopolymères flexo avec contrôle d’épaisseur, régularité de gravure et conformité machine."
    },
    {
      tag: "Flexo Monde",
      title: "Pré-presse & gravure CDI",
      desc:
        "Conception de maquettes, traitement des fichiers et gravure laser CDI pour une impression flexo fiable et répétable."
    },
    {
      tag: "TechnoÉtiquettes",
      title: "Impression & supports",
      desc:
        "Impression sur bobine, papier, aluminium et supports spécifiques, avec maîtrise des contraintes industrielles."
    },
    {
      tag: "Finition",
      title: "Découpe & dorure",
      desc:
        "Découpe rotative, formes spécifiques et finitions premium pour valoriser vos étiquettes et emballages."
    }
  ]
},
    services: {
      title: "Services",
      subtitle: "Une offre complète pour vos projets flexo : création, fabrication, impression et finitions. Tout est conçu pour réduire les aller-retours et tenir vos délais.",
      groups: [
        { title: "Pré-presse & conception", items: [
          { title: "Conception de maquettes (Flexo & Offset)", desc: "Mise en page, préparation technique, gestion des profils et vérifications pour un rendu fidèle dès le premier BAT." },
          { title: "Épreuvage Cromalin", desc: "Validation couleur et contrôle visuel avant production pour sécuriser le résultat final." }
        ]},
        { title: "Photopolymère & gravure", items: [
          { title: "Fabrication de plaques photopolymère", desc: "Production de clichés adaptés à votre support, avec suivi de conformité et régularité d’épaisseur." },
          { title: "Gravure laser (CDI)", desc: "Gravure précise pour un détail fin, une meilleure tenue du point et une répétabilité optimale." },
          { title: "Contrôle & conformité", desc: "Mesures, contrôle d’épaisseur et vérifications pour limiter les écarts et stabiliser la production." }
        ]},
        { title: "Impression & supports", items: [
          { title: "Impression sur boyau", desc: "Maîtrise des contraintes spécifiques pour garantir lisibilité, tenue et régularité du tirage." },
          { title: "Papier emballage & aluminium", desc: "Solutions d’impression adaptées aux supports sensibles et exigences d’emballage." },
          { title: "Tout support en bobine", desc: "Gestion des formats et production orientée cadence pour vos séries." }
        ]},
        { title: "Étiquettes & finitions", items: [
          { title: "Étiquettes papier autocollant", desc: "Impression et préparation pour étiquetage, avec attention à la constance et au rendu." },
          { title: "Dorure à chaud", desc: "Finition premium pour marquage et mise en valeur, avec réglages précis." },
          { title: "Forme de découpe (rotative & aplat)", desc: "Découpe carton ondulé, compact ou autres matières : conception de formes et mise au point." }
        ]}
      ]
    },
    about: {
      title: "Qui sommes-nous ?",
      subtitle: "Une entreprise industrielle et prestataire de services : nous mettons à disposition des moyens de production pour assurer régularité et meilleur délai.",
      blocks: [
        { title: "Mission", desc: "Simplifier votre production flexo : moins de frictions, plus de constance, des délais tenus." },
        { title: "Exigence technique", desc: "Flux orienté standards, contrôle, et accompagnement pour éviter les surprises en production." },
        { title: "Partenariat", desc: "Nous travaillons comme une extension de votre équipe, avec clarté sur les étapes, les contraintes et les priorités." }
      ]
    },
    methods: {
      title: "Notre méthode",
      subtitle: "Un process simple, transparent, et conçu pour accélérer : chaque étape valide la suivante.",
      steps: [
        { title: "Analyse & brief", desc: "Support, dimensions, contraintes, délai. On vérifie les points critiques dès le départ." },
        { title: "Préparation & validation", desc: "Contrôles fichiers, ajustements, épreuves si nécessaire. Objectif : zéro surprise." },
        { title: "Production", desc: "Fabrication / gravure / impression selon le besoin. Contrôles en cours de route." },
        { title: "Contrôle final & livraison", desc: "Conformité, régularité, packaging. Livraison et suivi si besoin." }
      ]
    },
    clients: {
      title: "Nos clients",
      subtitle: "Nous accompagnons des imprimeurs et industriels qui cherchent un partenaire fiable, réactif et régulier.",
      bullets: ["Délais courts et respectés", "Régularité d’un tirage à l’autre", "Conformité & contrôle", "Communication claire et suivi"]
    },
    contact: {
      title: "Contact",
      subtitle: "Dites-nous ce que vous voulez produire (support, dimensions, délai). Réponse rapide.",
      form: { name: "Nom", company: "Entreprise", email: "Email", phone: "Téléphone", message: "Votre message", submit: "Envoyer", note: "Ce formulaire ouvre votre messagerie (mailto). On peut brancher un envoi API ensuite." }
    },
    footer: {
      tagline: "Communication • Cliché photopolymère • Flexo",
      cols: [{ title: "Services", items: ["Photopolymère", "Gravure (CDI)", "Maquettes", "Découpe"] }, { title: "Contact", items: ["Réponse rapide", "Suivi de production", "Devis & conseils"] }],
      bottom: "© Studio FL — Base Astro premium (light)."
    }
  },
  en: {
    nav: { home: "Home", entities: "Entities", services: "Services", about: "About", methods: "Method", clients: "Clients", contact: "Contact" },
    hero: {
      eyebrow: "Communication • Flexo • Photopolymer",
      title: "Studio FL — precision & consistency for flexo printing.",
      subtitle: "From artwork preparation to photopolymer plate making, we protect your timelines and print regularity. Clear guidance, industrial execution.",
      ctaPrimary: "Request a quote",
      ctaSecondary: "Explore services",
      badges: ["Photopolymer plates", "Laser engraving (CDI)", "Flexo & offset artwork", "Roll materials"]
    },
    entities: {
  title: "Our entities",
  subtitle:
    "Studio FL relies on complementary business units to ensure precision, consistency and controlled lead times.",
  cards: [
    {
      tag: "Studio FL",
      title: "Photopolymer plates",
      desc:
        "Manufacturing of flexo photopolymer plates with thickness control, engraving consistency and machine compliance."
    },
    {
      tag: "Flexo Monde",
      title: "Prepress & CDI engraving",
      desc:
        "Artwork preparation, file processing and laser CDI engraving for reliable and repeatable flexo printing."
    },
    {
      tag: "TechnoLabels",
      title: "Printing & substrates",
      desc:
        "Printing on rolls, paper, aluminum and dedicated substrates, with full industrial process control."
    },
    {
      tag: "Finishing",
      title: "Cutting & hot stamping",
      desc:
        "Rotary die-cutting, custom shapes and premium finishing to enhance your labels and packaging."
    }
  ]
},
    services: {
      title: "Services",
      subtitle: "A complete flexo offer: creation, plate making, printing and finishing. Built to reduce iterations and keep your schedule.",
      groups: [
        { title: "Prepress & design", items: [
          { title: "Artwork design (Flexo & Offset)", desc: "Layout, technical preparation and checks to get it right from the first proof." },
          { title: "Cromalin proofing", desc: "Color validation and visual control before production." }
        ]},
        { title: "Photopolymer & engraving", items: [
          { title: "Photopolymer plate making", desc: "Plates adapted to your support with thickness consistency and conformity." },
          { title: "Laser engraving (CDI)", desc: "Precise engraving for fine detail, dot stability and repeatability." },
          { title: "Quality checks", desc: "Measurements and controls to stabilize production." }
        ]},
        { title: "Printing & materials", items: [
          { title: "Printing on casing (boyau)", desc: "Handling specific constraints for readability and stable runs." },
          { title: "Wrapping paper & aluminium", desc: "Printing solutions adapted to sensitive packaging materials." },
          { title: "Any roll material", desc: "Format handling and production-ready throughput." }
        ]},
        { title: "Labels & finishing", items: [
          { title: "Self-adhesive paper labels", desc: "Label printing and preparation with focus on consistent output." },
          { title: "Hot foil stamping", desc: "Premium finishing with accurate settings." },
          { title: "Die-cut forms (rotary & flatbed)", desc: "Die-line creation and setup for board and other materials." }
        ]}
      ]
    },
    about: {
      title: "About us",
      subtitle: "An industrial company and service provider: we offer production capabilities to ensure regularity and best lead-time.",
      blocks: [
        { title: "Mission", desc: "Make flexo production easier: fewer frictions, more consistency, deadlines kept." },
        { title: "Technical rigor", desc: "Standards-driven workflow, checks and guidance to avoid surprises." },
        { title: "Partnership", desc: "We act as an extension of your team, with clarity on steps and priorities." }
      ]
    },
    methods: {
      title: "How we work",
      subtitle: "A simple and transparent process—each step validates the next.",
      steps: [
        { title: "Brief & constraints", desc: "Material, dimensions, constraints, timeline. We surface critical points early." },
        { title: "Preparation & validation", desc: "File checks, adjustments, proofs if needed—aiming for zero surprises." },
        { title: "Production", desc: "Plate making / engraving / printing as required, with in-process controls." },
        { title: "Final check & delivery", desc: "Conformity, consistency and packaging, with follow-up if needed." }
      ]
    },
    clients: {
      title: "Clients",
      subtitle: "We support printers and industrial teams who need a reliable, reactive and consistent partner.",
      bullets: ["Short lead-times", "Run-to-run consistency", "Conformity & control", "Clear communication"]
    },
    contact: {
      title: "Contact",
      subtitle: "Tell us what you want to produce (material, dimensions, timeline). Quick reply.",
      form: { name: "Name", company: "Company", email: "Email", phone: "Phone", message: "Your message", submit: "Send", note: "This form opens your email client (mailto). We can connect an API later." }
    },
    footer: {
      tagline: "Communication • Photopolymer • Flexo",
      cols: [{ title: "Services", items: ["Photopolymer", "Engraving (CDI)", "Artwork", "Die-cuts"] }, { title: "Contact", items: ["Fast response", "Production follow-up", "Quotes & advice"] }],
      bottom: "© Studio FL — Premium light Astro base."
    }
  }
};
