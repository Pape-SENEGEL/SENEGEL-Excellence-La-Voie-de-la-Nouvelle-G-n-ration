import { Leader, LearningModule, PublicRecord, Language, LSEGEntity, COYAOpportunity, VEPNominee, QuizQuestion } from '../types';

export const leaders: Leader[] = [
  {
    id: 1,
    name: 'Aissatou Diop',
    title: { fr: 'Ministre de l\'Économie', en: 'Minister of Economy', wo: 'Ministaru Koom-koom' },
    score: 92,
    category: 'Exemplary',
    avatarUrl: 'https://picsum.photos/id/1027/100/100',
    record: {
      positive: [
        { text: { fr: 'Publication des contrats miniers', en: 'Publication of mining contracts', wo: 'Génne nañu kontra min yépp' }, recordId: 'mining_contracts_2024' },
        { text: { fr: 'Réduction de la dette de 5%', en: 'Reduced debt by 5%', wo: 'Wàññi nañu bor bi 5%' }, recordId: 'budget_2024' }
      ],
      negative: [
        { text: { fr: 'Retard dans la subvention des artisans', en: 'Delay in artisan subsidies', wo: 'Yéex nañu ci jox xaalisu artisan yi' }, recordId: null }
      ]
    },
  },
  {
    id: 2,
    name: 'Moussa Faye',
    title: { fr: 'Directeur de l\'Agence de Santé', en: 'Director of Health Agency', wo: 'Njiitu Këru Wérgi-yaram' },
    score: 85,
    category: 'Exemplary',
    avatarUrl: 'https://picsum.photos/id/1005/100/100',
    record: {
      positive: [
        { text: { fr: 'Campagne de vaccination réussie', en: 'Successful vaccination campaign', wo: 'Campañu ñakk bi jàll na' }, recordId: 'vaccination_report_2023' },
        { text: { fr: 'Données hospitalières en temps réel', en: 'Real-time hospital data', wo: 'Xibaari lopitaan yi am nañu fi-ak-fépp' }, recordId: null }
      ],
      negative: [
        { text: { fr: 'Communication de crise jugée lente', en: 'Crisis communication deemed slow', wo: 'Yéex nañu ci xeexu kriz bi' }, recordId: null }
      ]
    },
  },
  {
    id: 3,
    name: 'Jean-Pierre Ndiaye',
    title: { fr: 'Chef de l\'Opposition', en: 'Leader of the Opposition', wo: 'Njiitu Oposisiyoŋ' },
    score: 55,
    category: 'Neutral',
    avatarUrl: 'https://picsum.photos/id/1011/100/100',
    record: {
      positive: [
        { text: { fr: 'Propositions de loi sur l\'environnement', en: 'Environmental law proposals', wo: 'Yoonu àdduna bi mu indi' }, recordId: null }
      ],
      negative: [
        { text: { fr: 'Manque de transparence sur le financement du parti', en: 'Lack of transparency on party funding', wo: 'Leerul ci wallu xaalisu parti bi' }, recordId: null }
      ]
    },
  },
  {
    id: 4,
    name: 'Fatima Gueye',
    title: { fr: 'Présidente de la Commission des Marchés Publics', en: 'Head of Public Procurement Commission', wo: 'Njiitu Koomisiong Koom-koomu Réew mi' },
    score: 38,
    category: 'Concerning',
    avatarUrl: 'https://picsum.photos/id/1012/100/100',
    record: {
      positive: [
        { text: { fr: 'Digitalisation des appels d\'offres', en: 'Digitization of tenders', wo: 'Numérisé nañu yëf yi' }, recordId: null }
      ],
      negative: [
        { text: { fr: 'Plusieurs contrats attribués sans appel d\'offres', en: 'Several contracts awarded without tender', wo: 'Am na ay kontra yu joxe te amul yoon' }, recordId: 'mining_contracts_2024' },
        { text: { fr: 'Opacité des critères de sélection', en: 'Opacity of selection criteria', wo: 'Kriter yi leeruñu' }, recordId: null }
      ]
    },
  },
];

const quiz1: QuizQuestion[] = [
    { id: 1, question: { fr: "Quel est un élément clé d'un plan de trésorerie ?", en: "What is a key element of a cash flow plan?", wo: "Lan mooy lenn ci plan de trésorerie?" }, options: [{ fr: "Le logo de l'entreprise", en: "The company logo", wo: "Logo entreprise bi" }, { fr: "Le suivi des dépenses", en: "Tracking expenses", wo: "Toppatoo depaas yi" }, { fr: "Le nombre d'employés", en: "The number of employees", wo: "Limu ligéeykat yi" }], correctAnswerIndex: 1 },
    { id: 2, question: { fr: "Pourquoi est-il important de préparer des rapports financiers ?", en: "Why is it important to prepare financial reports?", wo: "Lu tax am solo ñu defar ay rapportu xaalis?" }, options: [{ fr: "Pour prendre des décisions éclairées", en: "To make informed decisions", wo: "Ngir jël ay décision yu leer" }, { fr: "Pour les publier sur les réseaux sociaux", en: "To post them on social media", wo: "Ngir génne leen ci rezo sosiyo yi" }, { fr: "C'est une perte de temps", en: "It's a waste of time", wo: "Yàqu waxtu la" }], correctAnswerIndex: 0 },
];
const quiz2: QuizQuestion[] = [
    { id: 1, question: { fr: "Quelle est la première étape pour créer une boutique en ligne ?", en: "What is the first step to create an online store?", wo: "Lan mooy jéego bu njëkk ngir defar butik en liñ?" }, options: [{ fr: "Choisir un nom de domaine", en: "Choose a domain name", wo: "Tànn benn turu domaine" }, { fr: "Photographier ses produits", en: "Photograph your products", wo: "Nataal say produit" }, { fr: "Créer un compte bancaire", en: "Create a bank account", wo: "Defar kontu bank" }], correctAnswerIndex: 1 },
    { id: 2, question: { fr: "Comment gérer les paiements en ligne de manière sécurisée ?", en: "How to securely manage online payments?", wo: "Naka lañuy yoree payma en liñ ci anam gu wóor?" }, options: [{ fr: "En demandant un virement par WhatsApp", en: "By asking for a transfer via WhatsApp", wo: "Laaj virement ci WhatsApp" }, { fr: "En utilisant des plateformes de paiement reconnues", en: "By using recognized payment platforms", wo: "Jëfandikoo platformu payma yu ñu xam" }, { fr: "En ne vendant qu'en espèces", en: "By only selling in cash", wo: "Jaay ci xaalis rekk" }], correctAnswerIndex: 1 },
];
const quiz3: QuizQuestion[] = [
    { id: 1, question: { fr: "Un contrat de travail est-il obligatoire ?", en: "Is an employment contract mandatory?", wo: "Ndax kontra ligéey ab wareef la?" }, options: [{ fr: "Non, un accord verbal suffit", en: "No, a verbal agreement is enough", wo: "Déedéet, wax rekk doy na" }, { fr: "Oui, pour protéger l'employé et l'employeur", en: "Yes, to protect the employee and employer", wo: "Waw, ngir àar ligéeykat bi ak ki koy ligéeyloo" }, { fr: "Seulement pour les cadres", en: "Only for executives", wo: "Ngir cadre yi rekk" }], correctAnswerIndex: 1 },
];

export const learningModules: LearningModule[] = [
  { id: 1, title: { fr: 'Gestion Financière pour GIE', en: 'Financial Management for EIGs', wo: 'Yor Xaalisu GIE' }, description: { fr: 'Apprenez les bases de la comptabilité et de la gestion de trésorerie.', en: 'Learn the basics of accounting and cash flow management.', wo: 'Jàngal say yooni comptabilité ak yor xaalisu.' }, detailedDescription: { fr: 'Ce module couvre la création d\'un plan de trésorerie, le suivi des dépenses, et la préparation de rapports financiers simples pour votre Groupement d\'Intérêt Économique (GIE).', en: 'This module covers creating a cash flow plan, tracking expenses, and preparing simple financial reports for your Economic Interest Group (EIG).', wo: 'Modul bii dafay jàngale nuñuy defaree plan de trésorerie, toppatoo depaas yi, ak defar rapportu xaalis yu yomb ngir sa GIE.'}, icon: '💰', quiz: quiz1 },
  { id: 2, title: { fr: 'E-commerce pour Artisans', en: 'E-commerce for Artisans', wo: 'E-commerce ngir Artisan yi' }, description: { fr: 'Créez votre boutique en ligne et vendez vos produits partout.', en: 'Create your online store and sell your products everywhere.', wo: 'Defaral sa butik en liñ te jaay say jumtukaay fëpp.' }, detailedDescription: { fr: 'Apprenez à photographier vos produits, à créer une boutique sur les plateformes populaires, et à gérer les paiements et les livraisons en ligne de manière sécurisée.', en: 'Learn how to photograph your products, set up a shop on popular platforms, and securely manage online payments and shipping.', wo: 'Jàngal nuñuy nataale say produit, defar butik ci platform yu siiw, ak nuñuy yoree payma ak livraison ci internet ci anam gu wóor.' }, icon: '🛍️', quiz: quiz2 },
  { id: 3, title: { fr: 'Droit du Travail Simplifié', en: 'Labor Law Simplified', wo: 'Yoonu Ligéey bu Yomb' }, description: { fr: 'Comprenez vos droits et devoirs en tant qu\'employé ou employeur.', en: 'Understand your rights and duties as an employee or employer.', wo: 'Xamal sa yoon ak say wareef ci ligéey bi.' }, detailedDescription: { fr: 'Ce cours simplifie les aspects clés du code du travail sénégalais, y compris les contrats de travail, les heures de travail, les congés payés et les procédures de licenciement.', en: 'This course simplifies key aspects of the Senegalese labor code, including employment contracts, working hours, paid leave, and dismissal procedures.', wo: 'Kur bii dafay yombalal àtte yu am solo ci code du travail bu Senegaal, bokk na ci kontra ligéey, waxtu ligéey, congé, ak procedura lisansiema.' }, icon: '⚖️', quiz: quiz3 },
];

export const publicRecords: PublicRecord[] = [
    {
        id: 'budget_2024',
        title: {
            fr: 'Loi de Finances 2024 - Rapport Complet',
            en: 'Finance Act 2024 - Full Report',
            wo: 'Yoonu Xaalisu 2024 - Rappor bu mat',
        },
        content: {
            fr: 'Le budget total pour 2024 est de 5000 milliards FCFA. Les secteurs prioritaires sont la santé (15%), l\'éducation (20%), et les infrastructures (25%). Les subventions pour l\'artisanat sont fixées à 50 milliards FCFA, en hausse de 10% par rapport à 2023. La dette publique a été réduite de 5% grâce à une renégociation réussie.',
            en: 'The total budget for 2024 is 5000 billion FCFA. Priority sectors are health (15%), education (20%), and infrastructure (25%). Subsidies for crafts are set at 50 billion FCFA, an increase of 10% compared to 2023. Public debt was reduced by 5% through successful renegotiation.',
            wo: 'Budjetu 2024 mi ngi tollu ci 5000 milyaar FCFA. Sektor yu am solo yi ñoo di wérgi-yaram (15%), njàng (20%), ak infrastruktur (25%). Xaalisu artisan yi tollu na ci 50 milyaar FCFA, yokk na 10% bu ñu tullee 2023. Boru réew mi wàññi nañu ko 5% ndax renegociation bu jàll.',
        }
    },
    {
        id: 'mining_contracts_2024',
        title: {
            fr: 'Rapport sur les Contrats Miniers 2024',
            en: 'Report on Mining Contracts 2024',
            wo: 'Rappor ci Kontra Min yi 2024',
        },
        content: {
            fr: 'En 2024, 8 nouveaux contrats d\'exploration ont été signés. Tous les contrats ont été rendus publics sur le site du ministère. Cependant, une enquête de la Cour des comptes a révélé que 2 contrats de gré à gré, d\'une valeur de 25 milliards FCFA, ont été attribués à des entités non qualifiées, contournant la procédure d\'appel d\'offres standard.',
            en: 'In 2024, 8 new exploration contracts were signed. All contracts have been made public on the ministry\'s website. However, an investigation by the Court of Auditors revealed that 2 single-source contracts, worth 25 billion FCFA, were awarded to unqualified entities, bypassing the standard bidding process.',
            wo: 'Ci 2024, 8 kontra explorasion yu bees lañu sin. Kontra yépp génne nañu leen ci siteu ministère bi. Waaye, benn lanket bu Cour des comptes wone na ne 2 kontra gré à gré, yu tollu ci 25 milyaar FCFA, jox nañu leen ay entité yu amul qualifikasiyoŋ, te loolu du yoonu appel d\'offres bu normal.',
        }
    },
    {
        id: 'vaccination_report_2023',
        title: {
            fr: 'Bilan de la Campagne de Vaccination 2023',
            en: '2023 Vaccination Campaign Review',
            wo: 'Bilan Campañu Ñakk 2023',
        },
        content: {
            fr: 'La campagne nationale de vaccination a atteint une couverture de 95% de la population cible, dépassant l\'objectif de 90%. 10 millions de doses ont été administrées. La campagne a été soutenue par un système de données en temps réel qui a permis de suivre les stocks et de réaffecter les ressources de manière efficace.',
            en: 'The national vaccination campaign reached 95% coverage of the target population, exceeding the 90% goal. 10 million doses were administered. The campaign was supported by a real-time data system that allowed for stock tracking and efficient resource reallocation.',
            wo: 'Campañu ñakk bu réew mi jot na 95% ci askan wu ñu siblé, weesu objectif bu 90%. 10 milyoŋi dose lañu joxe. Campañ bi am na sistem xibaar bu fi-ak-fépp buy toppatoo stock yi tey seddale ressource yi ci anam gu jàppandi.',
        }
    }
];

export const scenario: { [key in Language]: string } = {
    fr: "Une rumeur se propage sur les réseaux sociaux : le gouvernement aurait secrètement vendu des terres agricoles à une société étrangère, menaçant les agriculteurs locaux. La panique monte. Comment intervenez-vous en tant qu'Acteur Civique ?",
    en: "A rumor is spreading on social media: the government has secretly sold agricultural land to a foreign company, threatening local farmers. Panic is rising. How do you intervene as a Civic Actor?",
    wo: "Benn rumeur mi ngi tass ci rezo sosiyo yi: nguur gi jaay na ay suufi mbay ci benn kompani bitim réew, di menase baykat yi. Jaaxle gi mi ngi yokku. Naka nga war a def ci sa turu Siw ?"
};

export const lsegEntities: LSEGEntity[] = [
  {
    id: 'lseg-1',
    name: { fr: 'Ministère de l\'Économie et des Finances', en: 'Ministry of Economy and Finance', wo: 'Ministère bu Koom-koom ak Xaalis' },
    type: { fr: 'Ministère', en: 'Ministry', wo: 'Ministère' },
    status: 'Awarded',
    score: 92,
    awardDate: '2024-06-15',
    achievements: {
      fr: ['Transparence budgétaire accrue de 30%', 'Digitalisation complète des marchés publics', 'Réduction record du temps de traitement des dossiers'],
      en: ['Increased budget transparency by 30%', 'Complete digitization of public procurement', 'Record reduction in file processing time'],
      wo: ['Yokku leerug budget bi 30%', 'Digitalisation bu mat ci marchés publics', 'Wàññi bu am solo ci diirug traitement dossiers yi'],
    },
  },
  {
    id: 'lseg-2',
    name: { fr: 'Agence De l\'Informatique de l\'État (ADIE)', en: 'State Informatics Agency (ADIE)', wo: 'Agence De l\'Informatique de l\'État (ADIE)' },
    type: { fr: 'Agence Nationale', en: 'National Agency', wo: 'Agence Nationale' },
    status: 'Awarded',
    score: 88,
    awardDate: '2024-05-20',
    achievements: {
      fr: ['Déploiement de la fibre optique dans 10 nouvelles régions', 'Lancement de la plateforme de services publics en ligne "Sen-Services"', 'Note de 95% en satisfaction des usagers'],
      en: ['Deployment of fiber optics in 10 new regions', 'Launch of the "Sen-Services" online public services platform', '95% user satisfaction score'],
      wo: ['Tassareg fibre optique ci 10 diiwaan yu bees', 'Lancement platformu services publics en ligne "Sen-Services"', 'Note bu 95% ci satisfaksiyoŋu jëfandikookat yi'],
    },
  },
  {
    id: 'lseg-3',
    name: { fr: 'Mairie de Dakar', en: 'Dakar City Hall', wo: 'Mairie bu Dakar' },
    type: { fr: 'Collectivité Locale', en: 'Local Authority', wo: 'Kollektiwite Lokal' },
    status: 'Candidate',
    userScore: 78,
    nominationCount: 152,
    justification: {
      fr: 'Nominée pour ses efforts en matière de budget participatif et la publication en ligne des délibérations du conseil.',
      en: 'Nominated for its efforts in participatory budgeting and the online publication of council deliberations.',
      wo: 'Nominé nañu ko ngir ay jëfam ci budget participatif ak génne ci internet délibération conseil bi.',
    },
  },
  {
    id: 'lseg-4',
    name: { fr: 'Office National de l\'Assainissement du Sénégal (ONAS)', en: 'National Sanitation Office of Senegal (ONAS)', wo: 'Office National de l\'Assainissement du Sénégal (ONAS)' },
    type: { fr: 'Agence Nationale', en: 'National Agency', wo: 'Agence Nationale' },
    status: 'Candidate',
    userScore: 65,
    nominationCount: 89,
    justification: {
      fr: 'Amélioration notable de la communication sur les projets d\'assainissement et la mise en place d\'un numéro vert pour les citoyens.',
      en: 'Notable improvement in communication on sanitation projects and the establishment of a toll-free number for citizens.',
      wo: 'Yokkuté gu am solo ci kommunikasiyoŋ ci prosey assainissement yi ak tek ci benn numéro vert ngir siwik yi.',
    },
  },
];

export const coyaOpportunities: COYAOpportunity[] = [
  {
    id: 'coya-1',
    title: { fr: 'Bootcamp "Code & Créa" pour Femmes', en: 'Bootcamp "Code & Create" for Women', wo: 'Bootcamp "Code & Créa" ngir Jigéen ñi' },
    type: 'Training',
    typeLabel: { fr: 'Formation', en: 'Training', wo: 'Njàng' },
    organization: 'Senegal Numerique SA',
    description: {
      fr: 'Formation intensive de 3 mois en développement web et design UI/UX, exclusivement pour les jeunes femmes souhaitant percer dans la tech.',
      en: 'Intensive 3-month training in web development and UI/UX design, exclusively for young women looking to break into tech.',
      wo: 'Njàng gu 3 weer ci développement web ak design UI/UX, ngir jigéen ñu bëgg dugg ci tech.',
    },
    targetAudience: { fr: 'Femmes (18-30 ans)', en: 'Women (18-30 years)', wo: 'Jigéen ñi (18-30 at)' },
    applicationLink: '#',
  },
  {
    id: 'coya-2',
    title: { fr: 'Fonds d\'Appui aux Industries Culturelles', en: 'Support Fund for Cultural Industries', wo: 'Fonds jàppale Industries Culturelles' },
    type: 'Funding',
    typeLabel: { fr: 'Financement', en: 'Funding', wo: 'Xaalisu jàppale' },
    organization: 'Ministère de la Culture',
    description: {
      fr: 'Appel à projets pour les artistes, créateurs et entrepreneurs culturels. Subventions allant jusqu\'à 5.000.000 FCFA.',
      en: 'Call for projects for artists, creators, and cultural entrepreneurs. Grants up to 5,000,000 FCFA.',
      wo: 'Woote proose ngir artiste yi, créateur yi, ak entrepreneur culturels yi. Subvention bu mën a tollu ci 5.000.000 FCFA.',
    },
    targetAudience: { fr: 'Artistes, Acteurs Culturels', en: 'Artists, Cultural Actors', wo: 'Artiste yi, Jëfkati Culture yi' },
    applicationLink: '#',
  },
  {
    id: 'coya-3',
    title: { fr: 'Stage en Marketing Digital', en: 'Digital Marketing Internship', wo: 'Stage ci Marketing Digital' },
    type: 'Job',
    typeLabel: { fr: 'Emploi', en: 'Job', wo: 'Liggéey' },
    organization: 'Jumia Senegal',
    description: {
      fr: 'Opportunité de stage rémunéré de 6 mois pour jeunes diplômés passionnés par le e-commerce et le marketing digital.',
      en: '6-month paid internship opportunity for young graduates passionate about e-commerce and digital marketing.',
      wo: 'Opportunité stage bu ñu fay ci 6 weer ngir diplomé yu bees yu passionné ci e-commerce ak marketing digital.',
    },
    targetAudience: { fr: 'Jeunes diplômés', en: 'Young graduates', wo: 'Diplômé yu bees' },
    applicationLink: '#',
  },
];

export const vepNominees: VEPNominee[] = [
  {
    id: 'vep-1',
    name: 'Mame Diarra Sow',
    avatarUrl: 'https://picsum.photos/id/1027/200/200',
    story: {
      fr: 'A fondé une cantine communautaire dans son quartier de Guédiawaye, offrant des repas gratuits à plus de 100 enfants et personnes âgées chaque jour, financée par sa propre petite entreprise de couture.',
      en: 'Founded a community kitchen in her neighborhood of Guédiawaye, providing free meals to over 100 children and elderly people every day, funded by her own small sewing business.',
      wo: 'Defar na benn cantine communautaire ci quartieram Guédiawaye, di jox ay ñam yu gratuit lu ëpp 100 xale ak mag bés bu nekk, di ko financer ak xaalisu businessam bu ndaw ci ñaw.',
    },
    category: { fr: 'Compassion', en: 'Compassion', wo: 'Yërmënde' },
    status: 'Winner',
  },
  {
    id: 'vep-2',
    name: 'Ousmane Camara',
    avatarUrl: 'https://picsum.photos/id/1005/200/200',
    story: {
      fr: 'En tant que fonctionnaire, il a publiquement dénoncé une tentative de corruption dans l\'attribution d\'un marché public, risquant sa carrière pour défendre l\'intégrité et l\'éthique.',
      en: 'As a civil servant, he publicly exposed a bribery attempt in the awarding of a public contract, risking his career to uphold integrity and ethics.',
      wo: 'Ci turu fonctionnaire, wone na ci mbooloo benn jéem koripsiyoŋ ci joxe benn marché public, di risqué carrière bi ngir àar teggin ak éthique.',
    },
    category: { fr: 'Intégrité', en: 'Integrity', wo: 'Teggin' },
    status: 'Winner',
  },
   {
    id: 'vep-3',
    name: 'Collectif "Setal Sunu Gox"',
    avatarUrl: 'https://picsum.photos/seed/community/200/200',
    story: {
      fr: 'Un groupe de jeunes de la diaspora qui organise des levées de fonds en ligne pour financer des projets de nettoyage et d\'embellissement de quartiers défavorisés à Dakar et Thiès, promouvant un esprit de communauté et de fierté locale.',
      en: 'A group of young people from the diaspora who organize online fundraisers to finance cleaning and beautification projects in disadvantaged neighborhoods in Dakar and Thiès, promoting a spirit of community and local pride.',
      wo: 'Benn groupe ndaw diaspora bi di def ay collecte de fonds en ligne ngir financer ay proose setal ak rafatal ay quartier défavorisé ci Dakar ak Thiès, di yokk benn xel communautaire ak fierté locale.',
    },
    category: { fr: 'Dévouement Communautaire', en: 'Community Dedication', wo: 'Dévouement Communautaire' },
    status: 'Winner',
  },
  {
    id: 'vep-4',
    name: 'Awa Cissé',
    avatarUrl: 'https://picsum.photos/seed/teacher/200/200',
    story: {
        fr: "Professeure dans un village reculé, elle utilise son propre salaire pour acheter des fournitures scolaires et organise des cours de soutien gratuits le week-end pour les élèves en difficulté.",
        en: "A teacher in a remote village, she uses her own salary to buy school supplies and organizes free tutoring sessions on weekends for struggling students.",
        wo: "Jàngalekat ci benn dëkk bu sori, dafay jëfandikoo xaalisam ngir jëndal doom-daara yi ay furnitur tey defar ay kur soutien yu gratuit ci week-end bi ngir ñi am jafe-jafe.",
    },
    category: { fr: 'Dévouement Communautaire', en: 'Community Dedication', wo: 'Dévouement Communautaire' },
    status: 'Nominee',
    userScore: 94,
    ratingCount: 215,
  },
  {
    id: 'vep-5',
    name: 'El Hadj Diallo',
    avatarUrl: 'https://picsum.photos/seed/taxi/200/200',
    story: {
        fr: "Chauffeur de taxi à Saint-Louis, il a trouvé un portefeuille contenant une importante somme d'argent et des documents officiels. Il a passé deux jours à retrouver le propriétaire, un touriste, pour tout lui rendre sans rien demander en retour.",
        en: "A taxi driver in Saint-Louis, he found a wallet containing a large sum of money and official documents. He spent two days tracking down the owner, a tourist, to return everything without asking for anything in return.",
        wo: "Dawalkat-auto ci Saint-Louis, gis na benn portofey bu am xaalis bu bare ak ay këyit. Ñaari fan la def di wër borom bi, benn turist, ngir delloo ko lépp te laajul dara.",
    },
    category: { fr: 'Intégrité', en: 'Integrity', wo: 'Teggin' },
    status: 'Nominee',
    userScore: 89,
    ratingCount: 178,
  },
];