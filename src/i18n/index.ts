export type Lang = 'fr' | 'en';

export type Copy = {
  nav: { home: string; entities: string; services: string; about: string; methods: string; production: string; clients: string; suppliers: string; contact: string };
  hero: { eyebrow: string; title: string; subtitle: string; ctaPrimary: string; ctaSecondary: string; badges: string[] };
  entities: { title: string; subtitle: string; cards: { title: string; desc: string; tag: string; logo: string; }[] };
  services: { title: string; subtitle: string; groups: { title: string; items: { title: string; desc: string }[] }[] };
  about: { title: string; subtitle: string; blocks: { title: string; desc: string }[] };
  methods: { title: string; subtitle: string; pillars: { title: string; desc: string }[]; };
  production: { title: string; subtitle: string; };
  clients: { title: string; subtitle: string; bullets: string[] };
  suppliers: { title: string; subtitle: string; items: { name: string; desc: string; logo: string }[] };
  contact: { title: string; subtitle: string; form: { name: string; company: string; email: string; phone: string; message: string; submit: string; } };
  footer: { tagline: string; cols: { title: string; items: string[] }[]; bottom: string };
};

export const copy: Record<Lang, Copy> = {
  fr: {
    nav: { home: "Accueil", entities: "Entités", services: "Services", about: "À propos", methods: "Engagement", production: "Production", clients: "Clients", suppliers: "Partenaires", contact: "Contact" },
    hero: {
  eyebrow: "Impression & emballage industriels",
  title: "FLEXO MONDE",
  subtitle:
    "Solutions flexographiques structurées, axées sur la régularité, la précision et la performance industrielle.",
  ctaPrimary: "Nous contacter",
  ctaSecondary: "Découvrir nos services",
  badges: [
    "Clichés photopolymères",
    "Impression flexo",
    "Organisation industrielle"
  ]
},
    entities: {
  title: "Nos entités",
  subtitle:
    "FLEXO MONDE est un groupe industriel structuré autour de plusieurs entités spécialisées, couvrant l’ensemble de la chaîne flexographique, de la préparation graphique à l’impression et à l’emballage.",
  cards: [
    {
      tag: "Studio FL",
      title: "Cliché photopolymère flexo",
      desc:
        "Fabrication de clichés photopolymères avec maîtrise de l’épaisseur, régularité de gravure et conformité machine, pour une production stable et répétable.",
      logo: "/logos/studiofl.svg"
    },
    {
      tag: "Étiquette Plus",
      title: "Étiquettes & impression",
      desc:
        "Impression d’étiquettes sur différents supports, avec contrôle des cadences, constance colorimétrique et respect des exigences industrielles.",
      logo: "/logos/etiqplus.svg"
    },
    {
      tag: "Techno Étiquettes / CPS",
      title: "Impression industrielle",
      desc:
        "Solutions d’impression industrielle et gestion de supports techniques, orientées fiabilité, répétabilité et continuité de production.",
      logo: "/logos/TE.svg"
    },
    {
      tag: "PPS",
      title: "Pharma Print Solutions",
      desc:
        "Impression dédiée au secteur pharmaceutique, intégrant des exigences renforcées de conformité, de traçabilité et de contrôle qualité.",
      logo: "/logos/pps.svg"
    },
    {
      tag: "INK World",
      title: "Encres & consommables",
      desc:
        "Expertise et fourniture d’encres et de consommables adaptés aux contraintes de l’impression flexographique et industrielle.",
      logo: "/logos/inkworld.svg"
    }
  ]
},
    services: {
  title: "Services",
  subtitle:
    "L’offre du groupe FLEXO MONDE s’appuie sur la complémentarité de ses entités pour couvrir l’ensemble des besoins en impression, flexographie et emballage, avec une organisation orientée régularité et délais.",
  groups: [
    {
      title: "Pré-presse & conception",
      items: [
        {
          title: "Conception de maquettes (Flexo & Offset)",
          desc:
            "Préparation graphique et technique des fichiers, intégrant les contraintes d’impression et de production dès l’amont."
        },
        {
          title: "Épreuvage & validation",
          desc:
            "Contrôle visuel et validation couleur pour sécuriser le rendu avant mise en production."
        }
      ]
    },
    {
      title: "Photopolymère & gravure",
      items: [
        {
          title: "Fabrication de clichés photopolymère",
          desc:
            "Production de plaques adaptées aux supports et machines, avec contrôle d’épaisseur et stabilité de gravure."
        },
        {
          title: "Gravure laser (CDI)",
          desc:
            "Gravure de haute précision assurant finesse du point, répétabilité et régularité d’un tirage à l’autre."
        },
        {
          title: "Contrôle & conformité",
          desc:
            "Mesures et vérifications continues pour limiter les écarts et fiabiliser la production."
        }
      ]
    },
    {
      title: "Impression & supports",
      items: [
        {
          title: "Impression sur supports en bobine",
          desc:
            "Gestion des contraintes spécifiques liées aux cadences industrielles et aux supports flexibles."
        },
        {
          title: "Supports papier, aluminium & techniques",
          desc:
            "Solutions d’impression adaptées aux exigences de l’emballage et des matériaux sensibles."
        },
        {
          title: "Production multi-formats",
          desc:
            "Capacité à traiter différents formats et volumes, du prototype aux séries industrielles."
        }
      ]
    },
    {
      title: "Étiquettes & finitions",
      items: [
        {
          title: "Étiquettes papier et autocollantes",
          desc:
            "Impression et préparation d’étiquettes avec attention portée à la constance et à la lisibilité."
        },
        {
          title: "Dorure & finitions spéciales",
          desc:
            "Traitements de finition pour valoriser les supports tout en respectant les contraintes de production."
        },
        {
          title: "Découpe & formes",
          desc:
            "Conception et mise au point de formes de découpe adaptées aux différents matériaux."
        }
      ]
    }
  ]
},
    about: {
  title: "Qui sommes-nous ?",
  subtitle:
    "Fondé en 1999, FLEXO MONDE est un groupe industriel algérien spécialisé dans l’impression industrielle et l’emballage, structuré pour répondre aux exigences de régularité, de précision et de fiabilité.",
  blocks: [
    {
      title: "Expertise humaine et technique",
      desc:
        "Le groupe s’appuie sur des équipes techniques expérimentées dans les traitements de couleur, la préparation graphique, le photopolymère et les procédés d’impression flexographique."
    },
    {
      title: "Large périmètre industriel",
      desc:
        "Fabrication de clichés photopolymères, impression sur boyaux de charcuterie, étiquettes, supports papier, aluminium, plastique cosmétique et autres supports d’emballage."
    },
    {
      title: "Engagement de performance",
      desc:
        "Chaque projet est abordé avec une logique industrielle claire : maîtrise des process, conformité des productions, régularité des résultats et respect des délais."
    }
  ]
},
    methods: {
  title: "Notre engagement industriel",
  subtitle:
    "Une organisation industrielle conçue pour garantir constance, conformité et maîtrise opérationnelle à chaque production.",
  pillars: [
    {
      title: "Régularité & répétabilité",
      desc:
        "Des process stabilisés pour garantir une constance de production, d’un tirage à l’autre, quels que soient le volume et le support."
    },
    {
      title: "Contrôle & conformité",
      desc:
        "Des contrôles intégrés à chaque étape afin d’assurer la conformité technique, colorimétrique et machine."
    },
    {
      title: "Maîtrise des délais",
      desc:
        "Une organisation industrielle structurée permettant de tenir les délais annoncés sans compromis sur la qualité."
    },
    {
      title: "Communication & suivi",
      desc:
        "Un pilotage clair des projets, avec un suivi continu et une communication transparente."
    }
  ]
},
production: {
  title: "Savoir-faire & production",
  subtitle:
    "Aperçu de nos capacités de production, supports imprimés et solutions flexographiques, intégrés dans une organisation industrielle orientée régularité et conformité."
},
    clients: {
      title: "Clients",
      subtitle: "Un partenaire industriel fiable, orienté régularité, conformité et pilotage des délais.",
      bullets: ["Délais courts et respectés", "Régularité d’un tirage à l’autre", "Conformité & contrôle", "Communication claire et suivi"]
    },
    suppliers: {
  title: "Partenaires technologiques",
  subtitle:
    "Nous nous appuyons sur des partenaires technologiques reconnus afin de garantir régularité, précision et fiabilité industrielle.",
  items: [
    {
      name: "Esko",
      desc: "Technologies de gravure haute définition pour la régularité des impressions.",
      logo: "/logos/hd-flexo-esko.svg"
    },
    {
      name: "Kodak Flexcel NX",
      desc: "Système photopolymère avancé pour la finesse du point et la répétabilité.",
      logo: "/logos/kodak-flexcel-nx.svg"
    },
    {
      name: "Xsys Thermoflexx",
      desc: "Plaques photopolymères adaptées aux contraintes industrielles.",
      logo: "/logos/thermoflexx.svg"
    }
  ]
},
    contact: {
      title: "Contact",
      subtitle: "Dites-nous ce que vous voulez produire (support, dimensions, délai). Réponse rapide.",
      form: { name: "Nom", company: "Entreprise", email: "Email", phone: "Téléphone", message: "Votre message", submit: "Envoyer" }
    },
    footer: {
      tagline: "Communication • Cliché photopolymère • Flexo",
      cols: [{ title: "Services", items: ["Photopolymère", "Gravure (CDI)", "Maquettes", "Découpe"] }, { title: "Contact", items: ["Réponse rapide", "Suivi de production", "Devis & conseils"] }],
      bottom: "© Studio FL — Base Astro premium (light)."
    }
  },
  en: {
    nav: { home: "Home", entities: "Entities", services: "Services", about: "About", methods: "Engagement", production: "Production", clients: "Clients", suppliers: "Partners", contact: "Contact" },
    hero: {
  eyebrow: "Industrial printing & packaging",
  title: "FLEXO MONDE",
  subtitle:
    "Structured flexographic solutions focused on consistency, precision and industrial performance.",
  ctaPrimary: "Contact us",
  ctaSecondary: "Explore our services",
  badges: [
    "Photopolymer plates",
    "Flexographic printing",
    "Industrial organization"
  ]
},
    entities: {
  title: "Our entities",
  subtitle:
    "FLEXO MONDE is an industrial group structured around specialized entities, covering the entire flexographic chain—from graphic preparation to printing and packaging.",
  cards: [
    {
      tag: "Studio FL",
      title: "Flexographic photopolymer plates",
      desc:
        "Photopolymer plate manufacturing with thickness control, engraving consistency and machine conformity for stable, repeatable production.",
      logo: "/logos/studiofl.svg"
    },
    {
      tag: "Étiquette Plus",
      title: "Labels & printing",
      desc:
        "Label printing on multiple substrates, with controlled production speeds, color consistency and industrial standards compliance.",
      logo: "/logos/etiqplus.svg"
    },
    {
      tag: "Techno Étiquettes / CPS",
      title: "Industrial printing",
      desc:
        "Industrial printing solutions and technical substrate management focused on reliability, repeatability and production continuity.",
      logo: "/logos/TE.svg"
    },
    {
      tag: "PPS",
      title: "Pharma Print Solutions",
      desc:
        "Printing solutions dedicated to the pharmaceutical sector, meeting high requirements in conformity, traceability and quality control.",
      logo: "/logos/pps.svg"
    },
    {
      tag: "INK World",
      title: "Inks & consumables",
      desc:
        "Expertise and supply of inks and consumables adapted to flexographic and industrial printing constraints.",
      logo: "/logos/inkworld.svg"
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
  subtitle:
    "Founded in 1999, FLEXO MONDE is an Algerian industrial group specialized in industrial printing and packaging, structured to meet high standards of consistency, precision and reliability.",
  blocks: [
    {
      title: "Human and technical expertise",
      desc:
        "The group relies on experienced technical teams in color management, graphic preparation, photopolymer processing and flexographic printing technologies."
    },
    {
      title: "Broad industrial scope",
      desc:
        "Photopolymer plate manufacturing, printing on sausage casings, labels, paper, aluminium, cosmetic plastics and various packaging substrates."
    },
    {
      title: "Performance-driven approach",
      desc:
        "Each project follows a clear industrial logic: controlled processes, production conformity, consistent output and on-time delivery."
    }
  ]
},
    methods: {
  title: "Our industrial commitment",
  subtitle:
    "An industrial organization designed to ensure consistency, compliance and operational control across every production.",
  pillars: [
    {
      title: "Consistency & repeatability",
      desc:
        "Stabilized processes ensuring consistent output from one run to another, regardless of volume or substrate."
    },
    {
      title: "Control & compliance",
      desc:
        "Integrated controls at every stage to ensure technical, color and machine compliance."
    },
    {
      title: "Lead time management",
      desc:
        "A structured industrial organization enabling reliable delivery timelines without compromising quality."
    },
    {
      title: "Communication & follow-up",
      desc:
        "Clear project steering with continuous monitoring and transparent communication."
    }
  ]
},
production: {
  title: "Know-how & production",
  subtitle:
    "Overview of our production capabilities, printed substrates and flexographic solutions, integrated within an industrial organization focused on consistency and compliance."
},
    clients: {
      title: "Clients",
      subtitle: "A reliable industrial partner focused on consistency, compliance and lead-time management.",
      bullets: ["Short lead-times", "Run-to-run consistency", "Conformity & control", "Clear communication"]
    },
    suppliers: {
  title: "Technology partners",
  subtitle:
    "We rely on recognized technology partners to ensure consistency, precision and industrial reliability.",
  items: [
    {
      name: "Esko",
      desc: "High-definition imaging and engraving technologies for print consistency.",
      logo: "/logos/hd-flexo-esko.svg"
    },
    {
      name: "Kodak Flexcel NX",
      desc: "Advanced photopolymer plate system for fine detail and repeatability.",
      logo: "/logos/kodak-flexcel-nx.svg"
    },
    {
      name: "Xsys Thermoflexx",
      desc: "Photopolymer plates designed for industrial printing constraints.",
      logo: "/logos/thermoflexx.svg"
    },
  ]
},
    contact: {
      title: "Contact",
      subtitle: "Tell us what you want to produce (material, dimensions, timeline). Quick reply.",
      form: { name: "Name", company: "Company", email: "Email", phone: "Phone", message: "Your message", submit: "Send" }
    },
    footer: {
      tagline: "Communication • Photopolymer • Flexo",
      cols: [{ title: "Services", items: ["Photopolymer", "Engraving (CDI)", "Artwork", "Die-cuts"] }, { title: "Contact", items: ["Fast response", "Production follow-up", "Quotes & advice"] }],
      bottom: "© Studio FL — Premium light Astro base."
    }
  }
};
