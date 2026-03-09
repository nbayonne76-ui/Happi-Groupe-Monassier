window.CONFIG = {

  /* ─── IDENTITÉ CLIENT ─── */
  client: {
    name:    "Groupe Monassier",
    initials:"GM",
    tagline: "1er réseau notarial de France · 28 études · 160 notaires · Paris · Régions · International",
    colors: {
      primary:   "#1A2B4A",   /* navy notarial          */
      secondary: "#B8960C",   /* or institutionnel      */
      accent:    "#D4AF37"    /* or chaud               */
    }
  },

  /* ─── SLIDE 1 — COVER ─── */
  cover: {
    headline:  "H'appi pour Groupe Monassier",
    sub:       "Le premier assistant notarial intelligent — qualifier, orienter et informer vos clients 24h/24 sur 28 études sans augmenter vos effectifs",
    chips: [
      { label: "⚖️ 1er bot notarial de France"           },
      { label: "🏠 Guide achat / vente immobilier"        },
      { label: "📋 FAQ succession & famille automatisée"  },
      { label: "🌍 Clients internationaux multilingues"   }
    ],
    presenter: "Nicolas Bayonne",
    role:      "Fondateur H'appi",
    contact:   "nbayonne76@gmail.com · contact@happi-bot.com",
    date:      "Mars 2026"
  },

  /* ─── SLIDE 2 — PROBLÈME ─── */
  problems: [
    {
      icon:  "📞",
      title: "80% des appels entrants sont des questions récurrentes",
      desc:  "Quels documents apporter ? Combien coûte un acte ? Quels sont les délais pour une succession ? Ces questions représentent la majorité des appels dans toute étude notariale. Sans canal automatisé, elles mobilisent vos collaborateurs sur des tâches à faible valeur ajoutée — au détriment du conseil et du traitement des dossiers complexes."
    },
    {
      icon:  "🏠",
      title: "Parcours client achat immobilier long et mal balisé",
      desc:  "Un acquéreur qui contacte votre étude pour la première fois ne sait pas quelles sont les étapes, quels documents préparer, à quel moment vous contacter ni combien il va payer. Ce manque de visibilité génère une anxiété client qui se traduit par des appels répétés et un allongement perçu du délai — sans que vous puissiez y faire grand-chose."
    },
    {
      icon:  "🌍",
      title: "Clients internationaux sans support adapté à l'échelle",
      desc:  "Avec des partenariats dans plus de 10 pays (Allemagne, Espagne, États-Unis, Royaume-Uni, Sénégal…), vous recevez des demandes internationales en plusieurs langues. Gérer ces dossiers sans canal dédié crée des délais de réponse incompatibles avec les attentes d'une clientèle patrimoniale internationale."
    }
  ],

  /* ─── SLIDE 3 — SOLUTION ─── */
  features: [
    {
      icon:  "⚖️",
      title: "Assistant notarial : FAQ, qualification et orientation 24h/24",
      desc:  "Le bot répond aux questions récurrentes (documents, délais, tarifs, étapes), qualifie le besoin du client (immobilier, succession, famille, sociétés) et oriente vers la bonne étude Monassier ou le bon notaire. Réduction estimée de 70% des appels entrants de premier niveau sur l'ensemble du réseau.",
      tag:   "En production"
    },
    {
      icon:  "🏠",
      title: "Guide pas à pas : achat, succession, PACS, donation",
      desc:  "Chaque client obtient un parcours personnalisé : liste de documents à préparer, étapes chronologiques, estimation indicative des frais et rappels aux moments clés. L'étude notariale reçoit un dossier pré-rempli avec les informations collectées — zéro ressaisie, premier rendez-vous directement opérationnel.",
      tag:   "En production"
    },
    {
      icon:  "🌍",
      title: "Assistant multilingue pour votre clientèle internationale",
      desc:  "Disponible en français, anglais et dans les langues de vos marchés partenaires — le bot accompagne vos clients étrangers sur le droit immobilier français, les successions internationales et les formalités d'investissement. Aucun recrutement supplémentaire, couverture 24h/24 sur tous vos fuseaux horaires.",
      tag:   "Phase 2"
    }
  ],

  /* ─── SLIDE 4 — DÉMO CHATBOT ─── */
  chatbot: {
    name:    "Assistant Notarial H'appi · Groupe Monassier",
    welcome: "Bonjour et bienvenue chez Groupe Monassier. ⚖️\nJe suis votre assistant notarial digital. Comment puis-je vous aider ?",
    steps: {
      start: {
        opts: [
          ["🏠 Achat ou vente immobilière",           "immobilier"],
          ["📋 Succession & héritage",                "succession"],
          ["👨‍👩‍👧 Droit de la famille",               "famille"],
          ["🏢 Droit des sociétés",                   "societes"],
          ["📅 Prendre rendez-vous",                  "rdv"],
          ["💶 Estimer mes frais de notaire",         "frais"]
        ]
      },

      /* ── IMMOBILIER ── */
      immobilier: {
        fan: "🏠 Achat ou vente immobilière",
        bot: "Je vous accompagne dans votre projet immobilier. Vous êtes plutôt :",
        opts: [
          ["🛒 Acheteur — primo ou confirmé",         "immo_acheteur"],
          ["🏷️ Vendeur",                             "immo_vendeur"],
          ["🏗️ Investissement locatif / LMNP",        "immo_invest"],
          ["← Retour",                                "start"]
        ]
      },
      immo_acheteur: {
        fan: "🛒 Acheteur",
        bot: "Félicitations pour votre projet ! Voici les grandes étapes d'un achat immobilier chez Monassier :\n\n1. Offre acceptée → compromis de vente chez le notaire\n2. Délai SRU 10 jours pour vous rétracter\n3. Obtention du financement (60-90 jours)\n4. Signature de l'acte authentique et remise des clés\n\nDocuments à préparer dès maintenant : pièce d'identité, justificatif de domicile, offre de prêt, compromis signé. Souhaitez-vous une estimation des frais de notaire ?",
        opts: [
          ["💶 Estimer mes frais",                    "frais"],
          ["📅 Prendre rendez-vous",                  "rdv"],
          ["← Retour",                                "start"]
        ]
      },
      immo_vendeur: {
        fan: "🏷️ Vendeur",
        bot: "Pour une vente immobilière, voici les documents à rassembler dès maintenant :\n\n• Titre de propriété\n• Diagnostics immobiliers obligatoires (DPE, amiante, plomb selon l'ancienneté)\n• Dernière taxe foncière\n• Plans et permis de construire si disponibles\n• Copropriété : derniers PV d'AG, règlement, charges\n\nNous prenons en charge la rédaction du compromis et de l'acte authentique. Un notaire vous contacte sous 24h.",
        opts: [
          ["📅 Prendre rendez-vous",                  "rdv"],
          ["← Retour",                                "start"]
        ]
      },
      immo_invest: {
        fan: "🏗️ Investissement locatif",
        bot: "Nos équipes sont spécialisées dans l'investissement immobilier locatif, le statut LMNP, le démembrement de propriété et l'ingénierie patrimoniale. Nous pouvons vous conseiller sur la structure juridique optimale (SCI, SARL de famille, achat en nom propre) selon votre situation fiscale. Souhaitez-vous un premier échange avec un notaire spécialisé ?",
        opts: [
          ["📅 Prendre rendez-vous",                  "rdv"],
          ["← Retour",                                "start"]
        ]
      },

      /* ── SUCCESSION ── */
      succession: {
        fan: "📋 Succession & héritage",
        bot: "Je suis là pour vous accompagner. Dans quelle situation vous trouvez-vous ?",
        opts: [
          ["😔 Je viens de perdre un proche",         "succ_deces"],
          ["📝 Anticiper ma succession",              "succ_anticiper"],
          ["🎁 Donation & transmission",              "succ_donation"],
          ["← Retour",                                "start"]
        ]
      },
      succ_deces: {
        fan: "😔 Perte d'un proche",
        bot: "Toutes mes condoléances. Voici les premières démarches à effectuer :\n\n• Dans les 6 mois : déclaration de succession auprès du notaire\n• Documents à rassembler : acte de décès, livret de famille, testament s'il existe, titres de propriété, relevés bancaires\n\nNotre équipe vous accompagne à chaque étape avec discrétion et bienveillance. Quel est votre département pour vous orienter vers l'étude la plus proche ?",
        opts: [
          ["📅 Prendre rendez-vous",                  "rdv"],
          ["← Retour",                                "start"]
        ]
      },
      succ_anticiper: {
        fan: "📝 Anticiper ma succession",
        bot: "Anticiper sa succession est un acte de responsabilité. Nos notaires vous conseillent sur le testament, le contrat de mariage, la donation-partage et les stratégies d'optimisation fiscale. Tout cela en tenant compte de votre situation familiale, patrimoniale et de vos souhaits. Souhaitez-vous un premier rendez-vous de conseil ?",
        opts: [
          ["📅 Prendre rendez-vous",                  "rdv"],
          ["← Retour",                                "start"]
        ]
      },
      succ_donation: {
        fan: "🎁 Donation & transmission",
        bot: "La donation permet de transmettre de votre vivant en bénéficiant d'abattements fiscaux importants. En ligne directe (enfants), l'abattement est de 100 000 € par enfant et par parent, renouvelable tous les 15 ans. Nos notaires vous accompagnent sur la donation simple, la donation-partage et le démembrement. Souhaitez-vous en savoir plus ?",
        opts: [
          ["📅 Prendre rendez-vous",                  "rdv"],
          ["← Retour",                                "start"]
        ]
      },

      /* ── FAMILLE ── */
      famille: {
        fan: "👨‍👩‍👧 Droit de la famille",
        bot: "Quel sujet vous concerne ?",
        opts: [
          ["💍 Mariage & contrat de mariage",         "fam_mariage"],
          ["🤝 PACS",                                 "fam_pacs"],
          ["💔 Séparation & divorce",                 "fam_divorce"],
          ["👵 Protection d'un proche vulnérable",    "fam_protection"],
          ["← Retour",                                "start"]
        ]
      },
      fam_mariage: {
        fan: "💍 Mariage & contrat de mariage",
        bot: "Sans contrat de mariage, vous êtes automatiquement soumis au régime légal de la communauté réduite aux acquêts. Un contrat de mariage vous permet de choisir un régime adapté à votre situation (séparation de biens, communauté universelle…). Nos notaires vous accompagnent avant le mariage ou en cours d'union pour un changement de régime. Souhaitez-vous un rendez-vous ?",
        opts: [["📅 Prendre rendez-vous", "rdv"], ["← Retour", "start"]]
      },
      fam_pacs: {
        fan: "🤝 PACS",
        bot: "Le PACS peut désormais être signé directement chez le notaire ou en mairie. Chez le notaire, vous bénéficiez d'un conseil personnalisé sur les clauses à inclure selon votre situation patrimoniale. Documents à préparer : pièces d'identité, actes de naissance de moins de 3 mois, justificatifs de domicile et convention de PACS. Souhaitez-vous prendre rendez-vous ?",
        opts: [["📅 Prendre rendez-vous", "rdv"], ["← Retour", "start"]]
      },
      fam_divorce: {
        fan: "💔 Séparation & divorce",
        bot: "Le divorce par consentement mutuel peut être réglé directement chez le notaire, sans juge, en quelques semaines. Pour les autres procédures, nos notaires interviennent sur la liquidation du régime matrimonial et le partage des biens immobiliers. Un notaire vous contacte pour un premier échange confidentiel.",
        opts: [["📅 Prendre rendez-vous", "rdv"], ["← Retour", "start"]]
      },
      fam_protection: {
        fan: "👵 Protection d'un proche",
        bot: "Le mandat de protection future vous permet de désigner à l'avance la personne qui gèrera vos affaires si vous devenez vulnérable. La donation avec réserve d'usufruit protège également votre conjoint. Nos notaires spécialisés vous accompagnent avec discrétion et bienveillance sur ces sujets sensibles.",
        opts: [["📅 Prendre rendez-vous", "rdv"], ["← Retour", "start"]]
      },

      /* ── SOCIÉTÉS ── */
      societes: {
        fan: "🏢 Droit des sociétés",
        bot: "Quelle est votre démarche ?",
        opts: [
          ["🚀 Création de société",                  "soc_creation"],
          ["🔄 Cession ou acquisition",               "soc_cession"],
          ["📄 Statuts, AG & gouvernance",            "soc_statuts"],
          ["← Retour",                                "start"]
        ]
      },
      soc_creation: {
        fan: "🚀 Création de société",
        bot: "Nos notaires vous accompagnent sur le choix de la structure juridique (SAS, SARL, SCI…), la rédaction des statuts, les apports immobiliers et l'ingénierie juridico-fiscale. Indiquez-moi votre secteur d'activité et votre projet — un notaire spécialisé en droit des sociétés vous recontacte sous 24h.",
        opts: [["📅 Prendre rendez-vous", "rdv"], ["← Retour", "start"]]
      },
      soc_cession: {
        fan: "🔄 Cession ou acquisition",
        bot: "Une cession d'entreprise ou de fonds de commerce est un acte complexe qui nécessite un accompagnement juridique rigoureux. Nos notaires sécurisent les actes, vérifient les charges, rédigent les clauses de garantie d'actif-passif et assurent la sécurité juridique de la transaction. Souhaitez-vous en discuter ?",
        opts: [["📅 Prendre rendez-vous", "rdv"], ["← Retour", "start"]]
      },
      soc_statuts: {
        fan: "📄 Statuts & gouvernance",
        bot: "Nos notaires interviennent sur la modification de statuts, les assemblées générales extraordinaires, les augmentations de capital et les pactes d'associés. Indiquez-moi votre besoin précis et je transmets votre demande à notre équipe droit des sociétés.",
        opts: [["← Retour", "start"]]
      },

      /* ── RDV ── */
      rdv: {
        fan: "📅 Prendre rendez-vous",
        bot: "Je vous oriente vers l'étude Monassier la plus adaptée à votre besoin. Dans quelle région êtes-vous ?",
        opts: [
          ["🗺️ Paris & Île-de-France",               "rdv_paris"],
          ["🗺️ Nord — Lille / Arras / Reims",        "rdv_nord"],
          ["🗺️ Ouest — Nantes / Rennes / Tours",     "rdv_ouest"],
          ["🗺️ Sud — Bordeaux / Toulouse / Lyon",    "rdv_sud"],
          ["🌍 Client international",                  "rdv_intl"],
          ["← Retour",                                "start"]
        ]
      },
      rdv_paris: {
        fan: "🗺️ Paris & Île-de-France",
        bot: "Notre étude parisienne Monassier & Associés est située au 63 avenue Franklin D. Roosevelt, Paris 8e. Elle intervient sur l'immobilier, la gestion de patrimoine, le droit des sociétés et le droit international. Un collaborateur vous contacte sous 24h pour convenir d'un rendez-vous.",
        opts: [["← Retour", "start"]]
      },
      rdv_nord: {
        fan: "🗺️ Nord",
        bot: "Nous disposons d'études à Lille, Arras et Reims (Hermonville). Indiquez-moi votre département et la nature de votre projet — je vous oriente vers le notaire le plus proche et le plus adapté à votre besoin.",
        opts: [["← Retour", "start"]]
      },
      rdv_ouest: {
        fan: "🗺️ Ouest",
        bot: "Nous disposons d'études à Nantes (Treillières), Rennes, Cholet et Joué-lès-Tours. Indiquez-moi votre département et votre projet — un notaire Monassier vous recontacte sous 24h.",
        opts: [["← Retour", "start"]]
      },
      rdv_sud: {
        fan: "🗺️ Sud",
        bot: "Nos études du sud couvrent Bordeaux, Toulouse, Lyon, Montpellier et la région PACA (Trans-en-Provence). Indiquez-moi votre ville et votre besoin — nous vous orientons vers l'étude la mieux placée.",
        opts: [["← Retour", "start"]]
      },
      rdv_intl: {
        fan: "🌍 Client international",
        bot: "Groupe Monassier dispose de partenariats dans plus de 10 pays (Allemagne, Espagne, États-Unis, Royaume-Uni, Suisse, Sénégal…). Our team also speaks English. Indiquez-moi votre pays et la nature de votre projet — notre équipe internationale vous répond dans votre langue sous 48h.",
        opts: [["← Retour", "start"]]
      },

      /* ── FRAIS ── */
      frais: {
        fan: "💶 Estimer mes frais de notaire",
        bot: "Les frais de notaire varient selon la nature de l'acte. Quel type d'acte vous concerne ?",
        opts: [
          ["🏠 Achat immobilier (ancien)",            "frais_immo_ancien"],
          ["🏗️ Achat immobilier (neuf)",             "frais_immo_neuf"],
          ["📋 Succession",                           "frais_succession"],
          ["🎁 Donation",                             "frais_donation"],
          ["← Retour",                                "start"]
        ]
      },
      frais_immo_ancien: {
        fan: "🏠 Achat dans l'ancien",
        bot: "Pour un achat immobilier dans l'ancien, les frais de notaire représentent environ 7 à 8% du prix d'achat. Ils comprennent les droits de mutation (5,80% dans la plupart des départements), les émoluments du notaire, la contribution de sécurité immobilière et les débours. Pour un bien à 300 000€, comptez environ 21 000 à 24 000€ de frais. Souhaitez-vous une estimation précise ?",
        opts: [["📅 Prendre rendez-vous", "rdv"], ["← Retour", "start"]]
      },
      frais_immo_neuf: {
        fan: "🏗️ Achat dans le neuf",
        bot: "Pour un achat en VEFA (neuf), les frais de notaire sont réduits : environ 2 à 3% du prix. Les droits de mutation sont plus faibles (0,715%). Pour un bien à 300 000€ en VEFA, comptez environ 6 000 à 9 000€ de frais. Une économie significative par rapport à l'ancien.",
        opts: [["📅 Prendre rendez-vous", "rdv"], ["← Retour", "start"]]
      },
      frais_succession: {
        fan: "📋 Succession",
        bot: "Les émoluments du notaire pour une succession sont calculés sur l'actif brut selon un barème dégressif réglementé (de 1,596% à 0,285%). Pour une succession de 200 000€, les honoraires notariaux sont d'environ 1 800 à 2 500€ HT, auxquels s'ajoutent les débours et formalités. Je vous transmets une estimation détaillée sur demande.",
        opts: [["📅 Prendre rendez-vous", "rdv"], ["← Retour", "start"]]
      },
      frais_donation: {
        fan: "🎁 Donation",
        bot: "Les frais de donation dépendent du montant transmis et du lien de parenté. Les émoluments du notaire suivent le même barème dégressif que les successions. Les droits de donation sont calculés après application des abattements (100 000€ par enfant en ligne directe). Un notaire vous établit un plan de transmission optimisé.",
        opts: [["📅 Prendre rendez-vous", "rdv"], ["← Retour", "start"]]
      }
    }
  },

  /* ─── SLIDE 5 — TÉMOIGNAGE CLIENT ─── */
  testimonial: {
    show: true,
    client: {
      name:     "Mobilier de France",
      initials: "MF",
      sector:   "Ameublement · Réseau multi-magasins · SAV & qualification client"
    },
    built: [
      { icon: "🤖", title: "Bot qualification et triage client",    desc: "Orientation automatique des demandes entrantes sur réseau multi-sites — même logique que les 28 études Monassier" },
      { icon: "📱", title: "Application mobile terrain",            desc: "Suivi d'interventions sur réseau distribué — en production, mêmes enjeux que votre réseau national" }
    ],
    quote:   "Olivier Bouteiller peut témoigner directement de la qualité de notre travail et de la valeur concrète apportée à leur réseau multi-sites.",
    contact: "Olivier Bouteiller · Référence client Mobilier de France",
    note:    "Coordonnées LinkedIn et téléphone disponibles sur demande"
  },

  /* ─── SLIDE 6 — CONTACT ─── */
  cta: {
    title:    "Prochaine étape",
    subtitle: "30 minutes pour une démo live : votre assistant notarial, sur vos vrais cas d'usage, adapté à votre réseau",
    chips: [
      "📅 Démo sur vos cas d'usage réels",
      "⚖️ 1er réseau notarial avec ce bot",
      "📋 Référence client réseau disponible",
      "🚀 Déploiement en 4 semaines"
    ],
    contact: {
      name:   "Nicolas Bayonne",
      role:   "Fondateur H'appi",
      email:  "nbayonne76@gmail.com",
      email2: "contact@happi-bot.com",
      site:   "happi-bot.com"
    }
  }

};
