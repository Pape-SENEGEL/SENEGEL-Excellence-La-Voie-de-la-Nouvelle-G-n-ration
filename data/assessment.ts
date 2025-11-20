import { Language, AssessmentQuestion, AssessmentInterpretation } from '../types';

export const assessmentQuestions: AssessmentQuestion[] = [
  // Section I: Wisdom
  {
    id: 1,
    section: 'wisdom',
    duty: {
      fr: "Devoir 2 : La Vigilance",
      en: "Duty 2: The Vigilance",
      wo: "Wareef 2: Fàggu",
    },
    question: {
      fr: "Rituel de Vigilance : Au moins cinq fois par mois, ai-je consulté les données publiques vérifiables (lois, budgets, rapports) plutôt que de me fier aux rumeurs ou aux réseaux sociaux ?",
      en: "Vigilance Ritual: At least five times a month, have I consulted verifiable public data (laws, budgets, reports) rather than relying on rumors or social media?",
      wo: "Rituel de Vigilance: Ci weer wi, am na juroomi yoon yu ma seet xibaar yu mbooloo yu wóor (yoon, budget, rapport) ci lieu wu ma dégg rumeur wala seet rezo sosiyo?",
    },
    principle: {
      fr: "Ce devoir est le Pilier de la Vigilance. Il évalue si vous utilisez des données vérifiables pour former votre opinion, luttant contre l'apathie.",
      en: "This duty is the Pillar of Vigilance. It assesses if you use verifiable data to form your opinion, fighting against apathy.",
      wo: "Wareef bii mooy Ponku Fàggu. Dafay natt ndax dangay jëfandikoo xibaar yu wóor ngir defar sa gis-gis, di xeex apathie.",
    },
  },
  {
    id: 2,
    section: 'wisdom',
    duty: {
      fr: "Devoir 4 : La Purification",
      en: "Duty 4: The Purification",
      wo: "Wareef 4: Setal",
    },
    question: {
      fr: "Jeûne Informationnel : Lorsque je lis une information politique choquante ou incendiaire, est-ce que je m'abstiens de la partager ou de la commenter tant que je n'ai pas vérifié la source ou le fait ?",
      en: "Informational Fasting: When I read shocking or inflammatory political information, do I refrain from sharing or commenting on it until I have verified the source or the fact?",
      wo: "Wooru Xibaar: Su ma gisee xibaar politig bu doy waar, ndax damay moytu diko bokk wala diko commenter balaa ma seet ndax dëgg la?",
    },
    principle: {
      fr: "Ce devoir est le Pilier de Purification. Il mesure votre discipline à éviter la propagation de la Fausse Parole.",
      en: "This duty is the Pillar of Purification. It measures your discipline in avoiding the spread of False Speech.",
      wo: "Wareef bii mooy Ponku Setal. Dafay natt sa discipline ci moytu tassare Kàddu gu Fen.",
    },
  },
  {
    id: 3,
    section: 'wisdom',
    duty: {
      fr: "Règle Anti-Manipulation",
      en: "Anti-Manipulation Rule",
      wo: "Àtte bu Kontar Manipilasyon",
    },
    question: {
      fr: "Discours Constructif : Lorsque j'exprime une critique à l'égard d'un leader ou d'une politique, est-ce que j'utilise des faits vérifiés (chiffres, articles, données publiques) plutôt que des insultes ou des critiques émotionnelles ?",
      en: "Constructive Discourse: When I express criticism of a leader or a policy, do I use verified facts (figures, articles, public data) rather than insults or emotional critiques?",
      wo: "Kàddu gu Tabax: Su may critiqué benn kilifa wala politik, ndax damay jëfandikoo ay fait yu wóor (chiffre, article, xibaar mbooloo) ci lieu wu ma def ay saga wala critique yu émotionnel?",
    },
    principle: {
      fr: "Cette règle fait partie des Règles d'Or contre l'exploitation de l'ignorance. Elle évalue si votre Discours Juste est basé sur la Raison (Sagesse) et non sur l'Aversion.",
      en: "This rule is part of the Golden Rules against exploiting ignorance. It assesses if your Right Speech is based on Reason (Wisdom) and not on Aversion.",
      wo: "Àtte bii bokk na ci Àttey Wuruss kontar jëfandikoo réeraange. Dafay natt ndax sa Kàddu gu Jub ci Xel (Sagesse) la tegu wala ci Mbañ.",
    },
  },
  {
    id: 4,
    section: 'wisdom',
    duty: {
      fr: "Règle Anti-Fraude",
      en: "Anti-Fraud Rule",
      wo: "Àtte bu Kontar Nax",
    },
    question: {
      fr: "Exigence de Documentation : Dans mon travail ou mon GIE, ai-je exigé ou utilisé des documents clairs, complets et officiels pour prendre des décisions importantes, refusant de me baser sur des 'accords verbaux' opaques ?",
      en: "Documentation Requirement: In my work or my EIG, have I required or used clear, complete, and official documents to make important decisions, refusing to rely on opaque 'verbal agreements'?",
      wo: "Wareefu Kéyit: Ci sama ligéey wala sama GIE, ndax laaj naa wala jëfandikoo naa ay kéyit yu leer, mat, te officiel ngir jël ay décision yu am solo, te bañ ma sukkandiku ci ay 'wax ju leerul'?",
    },
    principle: {
      fr: "Cette règle d'or interdit de cacher les données. Elle évalue votre capacité à promouvoir activement la Transparence dans votre sphère d'influence pour prévenir le vol civique.",
      en: "This golden rule prohibits hiding data. It assesses your ability to actively promote Transparency in your sphere of influence to prevent civic theft.",
      wo: "Àttey wuruss bii dafay tere nëbb xibaar yi. Dafay natt sa capacité ci yokk Leer ci sa wet ngir moytu sàcc gu siw.",
    },
  },
  // Section II: Discipline
  {
    id: 5,
    section: 'discipline',
    duty: {
      fr: "Devoir 7 : L'Éducation Continue",
      en: "Duty 7: Continuous Education",
      wo: "Wareef 7: Njàng gu Sax",
    },
    question: {
      fr: "Amélioration Active : Ai-je consacré du temps de manière régulière à l'amélioration de mes compétences professionnelles (cours, certification) ou de mes connaissances civiques au cours des 3 derniers mois ?",
      en: "Active Improvement: Have I regularly dedicated time to improving my professional skills (courses, certification) or my civic knowledge over the last 3 months?",
      wo: "Yokkuté bu Jëf: Ci 3 weer yi weesu, ndax jox naa waxtu bu sax ngir yokk samay compétence professionnel (cours, certification) wala samay xam-xam siw?",
    },
    principle: {
      fr: "Ce devoir est la Discipline Permanente. Il mesure votre effort soutenu (Concentration) pour éviter l'obsolescence et garantir une contribution Compétente à la nation (impact civique positif).",
      en: "This duty is Permanent Discipline. It measures your sustained effort (Concentration) to avoid obsolescence and ensure a Competent contribution to the nation (positive civic impact).",
      wo: "Wareef bii mooy Discipline bu Sax. Dafay natt sa goor-goorlu (Concentration) ngir moytu ñàkk актуальность te wóoral ab contribution Compétent ci réew mi (impact siw bu positif).",
    },
  },
  {
    id: 6,
    section: 'discipline',
    duty: {
      fr: "Devoir 5 : Le Travail Juste",
      en: "Duty 5: Right Livelihood",
      wo: "Wareef 5: Ligéey bu Jub",
    },
    question: {
      fr: "Alignement Éthique : Ai-je vérifié que mes revenus professionnels ou mon activité d'entrepreneur sont gagnés de manière éthique (sans corruption, sans exploitation, sans fraude) ?",
      en: "Ethical Alignment: Have I verified that my professional income or my entrepreneurial activity is earned ethically (without corruption, exploitation, or fraud)?",
      wo: "Dëppoo gu Teggin: Ndax seet naa ndax sama revenu professionnel wala sama activité entrepreneur am nañu ci yoonu teggin (amul corruption, exploitation, wala nax)?",
    },
    principle: {
      fr: "Ce devoir est l'Alignement Professionnel. Il évalue si votre travail est aligné sur le bien commun, rejetant les opportunités basées sur l'exploitation (Anti-Égocentrisme).",
      en: "This duty is Professional Alignment. It assesses if your work is aligned with the common good, rejecting opportunities based on exploitation (Anti-Egotism).",
      wo: "Wareef bii mooy Dëppoo gu Profesional. Dafay natt ndax sa ligéey dëppoo na ak njariñu mbooloo, di bañ opportunité yi ci exploitation (Anti-Égocentrisme).",
    },
  },
  {
    id: 7,
    section: 'discipline',
    duty: {
      fr: "Règle Anti-Monopole",
      en: "Anti-Monopoly Rule",
      wo: "Àtte bu Kontar Monopole",
    },
    question: {
      fr: "Transmission du Savoir : Ai-je activement partagé mes connaissances ou mes compétences professionnelles (mentorat, formation) avec la Nouvelle Génération ou mes collègues pour éviter d' 'accaparer' le savoir ?",
      en: "Knowledge Transmission: Have I actively shared my knowledge or professional skills (mentoring, training) with the New Generation or my colleagues to avoid 'hoarding' knowledge?",
      wo: "Tassare Xam-xam: Ndax bokk naa ci anam gu jëf samay xam-xam wala compétence professionnel (mentorat, formation) ak G Génération bi wala samay collègue ngir bañ 'denc' xam-xam bi?",
    },
    principle: {
      fr: "Cette règle d'or mesure votre adhésion à l'Exemplarité. Le savoir doit être décentralisé pour le bien collectif.",
      en: "This golden rule measures your adherence to Exemplariness. Knowledge must be decentralized for the collective good.",
      wo: "Àttey wuruss bii dafay natt sa dëppoo ak Royukaay. Xam-xam bi war nañu ko décentralisé ngir njariñu mbooloo.",
    },
  },
  {
    id: 8,
    section: 'discipline',
    duty: {
      fr: "Règle Anti-Masque",
      en: "Anti-Mask Rule",
      wo: "Àtte bu Kontar Masque",
    },
    question: {
      fr: "Responsabilité Identifiée : Dans mes projets collaboratifs (GIE, ONG), est-ce que je m'assure que les responsabilités sont claires et nominatives, sans laisser de place à l'anonymat dans la prise de décision ?",
      en: "Identified Accountability: In my collaborative projects (EIG, NGO), do I ensure that responsibilities are clear and named, leaving no room for anonymity in decision-making?",
      wo: "Responsabilité bu Leer: Ci samay projet collaboratif (GIE, ONG), ndax damay wóoral ne responsabilité yi leer nañu te am ay tur, te bañ anonymity ci jël décision?",
    },
    principle: {
      fr: "Cette règle d'or interdit d'agir anonymement. Elle garantit la Responsabilité Totale en liant l'impact de l'action à l'acteur.",
      en: "This golden rule prohibits acting anonymously. It ensures Total Accountability by linking the impact of the action to the actor.",
      wo: "Àttey wuruss bii dafay tere jëf ci anam gu anonyme. Dafay wóoral Responsabilité bu Mat ci liñk impak jëf bi ak ki ko def.",
    },
  },
  // Section III: Ethics
  {
    id: 9,
    section: 'ethics',
    duty: {
      fr: "Devoir 3 : La Contribution",
      en: "Duty 3: The Contribution",
      wo: "Wareef 3: Kontribusiyoŋ bi",
    },
    question: {
      fr: "Devoir de Notation : Ai-je participé activement à des évaluations objectives de leaders ou de projets, en basant ma critique uniquement sur les faits vérifiés et l'impact sur le bien commun ?",
      en: "Duty of Rating: Have I actively participated in objective evaluations of leaders or projects, basing my critique solely on verified facts and the impact on the common good?",
      wo: "Wareefu Nattal: Ndax bokk naa ci anam gu jëf ci ay nattal yu objectif yu kilifa wala projet, te sukkandiku rekk ci ay fait yu wóor ak impact bi ci njariñu mbooloo?",
    },
    principle: {
      fr: "Ce devoir est la Contribution Civique qui garantit la Reddition de Comptes. Il mesure votre contribution au système de Responsabilité Totale.",
      en: "This duty is the Civic Contribution that guarantees Accountability. It measures your contribution to the system of Total Accountability.",
      wo: "Wareef bii mooy Kontribusiyoŋ Siw bi di wóoral Nattalug Jëf. Dafay natt sa contribution ci sistem Responsabilité bu Mat.",
    },
  },
  {
    id: 10,
    section: 'ethics',
    duty: {
      fr: "Devoir 8 : La Vie Communautaire",
      en: "Duty 8: Community Life",
      wo: "Wareef 8: Dëkku Mbooloo",
    },
    question: {
      fr: "Soutien à la Communauté : Ai-je activement participé et soutenu ma communauté de citoyens éthiques pour partager l'effort ou aider un autre membre à surmonter un découragement civique ?",
      en: "Support for the Community: Have I actively participated in and supported my community of ethical citizens to share the effort or help another member overcome civic discouragement?",
      wo: "Jàppale Mbooloo: Ndax bokk naa ci anam gu jëf te jàppale sama mbooloo siw yu teggin ngir bokk effort bi wala jàppale benn membre mu jeexal découragement siw?",
    },
    principle: {
      fr: "Ce devoir est le Contrepoids contre l'apathie. Il évalue votre engagement envers la résilience collective et l'Unité Nationale.",
      en: "This duty is the Counterweight against apathy. It assesses your commitment to collective resilience and National Unity.",
      wo: "Wareef bii mooy Contrepoids kontar apathie. Dafay natt sa engagement ci résilience mbooloo ak Bennoo Réew.",
    },
  },
  {
    id: 11,
    section: 'ethics',
    duty: {
      fr: "Règle Anti-Oppression",
      en: "Anti-Oppression Rule",
      wo: "Àtte bu Kontar Oppression",
    },
    question: {
      fr: "Évaluation de la Compassion : Ai-je consciemment réfléchi à l'impact de mes décisions (ou des décisions publiques) sur les plus vulnérables de la société (femmes isolées, artisans précaires, pauvres) ?",
      en: "Evaluation of Compassion: Have I consciously reflected on the impact of my decisions (or public decisions) on the most vulnerable in society (isolated women, precarious artisans, the poor)?",
      wo: "Nattalu Yërmënde: Ndax xalaat naa ci anam gu xam impact samay décision (wala décision mbooloo) ci ñu gën a ñàkk doole ci société bi (jigéen ñu isolé, artisan yu précaire, ñu ñàkk)?",
    },
    principle: {
      fr: "Cette règle d'or évalue votre adhésion à l'Unité Nationale en mesurant votre Compassion et votre engagement pour la Justice.",
      en: "This golden rule assesses your adherence to National Unity by measuring your Compassion and your commitment to Justice.",
      wo: "Àttey wuruss bii dafay natt sa dëppoo ak Bennoo Réew ci natt sa Yërmënde ak sa engagement ci Njull.",
    },
  },
  {
    id: 12,
    section: 'ethics',
    duty: {
      fr: "Article 1 : L'Unité Nationale",
      en: "Article 1: National Unity",
      wo: "Article 1: Bennoo Réew",
    },
    question: {
      fr: "Rejet du Favoritisme : Ai-je rejeté toute tentation (ou pression) d'utiliser le favoritisme, le népotisme ou l'affiliation régionale au détriment de la compétence ou du bien de la communauté entière ?",
      en: "Rejection of Favoritism: Have I rejected any temptation (or pressure) to use favoritism, nepotism, or regional affiliation to the detriment of competence or the good of the entire community?",
      wo: "Bañ Favoritisme: Ndax bañ naa bépp tentation (wala pression) ngir jëfandikoo favoritisme, népotisme, wala affiliation régionale ci détriment compétence wala njariñu communauté bi yépp?",
    },
    principle: {
      fr: "Ce principe est la Conviction Fondamentale. Il évalue si votre loyauté est dirigée uniquement vers le bien commun (rejet du factionnalisme).",
      en: "This principle is the Foundational Conviction. It assesses if your loyalty is directed solely towards the common good (rejection of factionalism).",
      wo: "Principe bii mooy Ngëm gu fondamental. Dafay natt ndax sa loyauté jëm na rekk ci njariñu mbooloo (bañ factionnalisme).",
    },
  },
];

export const assessmentInterpretations: AssessmentInterpretation[] = [
    {
        scoreRange: [1.0, 2.0],
        level: { fr: "Faible", en: "Low", wo: "Suufe" },
        alignment: "20% à 40%",
        interpretation: {
            fr: "<b>Domination des Difficultés.</b> Votre Impact Civique est largement <b>négatif.</b> L'apathie et l'ignorance dominent. Une <b>purification rigoureuse</b> et immédiate de votre Conduite et de votre Discipline est nécessaire.",
            en: "<b>Domination of Hardship.</b> Your Civic Impact is largely <b>negative.</b> Apathy and ignorance dominate. A <b>rigorous and immediate purification</b> of your Conduct and Discipline is necessary.",
            wo: "<b>Domination des Difficultés.</b> Sa Impact Siw dafa <b>négatif</b> bu baax. Apathie ak réeraange ñoo domine. War nga def <b>setal bu rigoureux</b> te immédiat ci sa Jikko ak sa Discipline.",
        },
    },
    {
        scoreRange: [2.1, 3.5],
        level: { fr: "Modéré", en: "Moderate", wo: "Diggu" },
        alignment: "41% à 70%",
        interpretation: {
            fr: "<b>Lutte pour la Causalité.</b> Votre Impact Civique est <b>mixte.</b> Vous faites des efforts, mais vous êtes encore influencé par les rumeurs et les biais. Concentrez-vous sur la <b>Discipline</b> (Devoirs 4 et 7) pour atteindre la Clarté Imperturbable.",
            en: "<b>Struggle for Causality.</b> Your Civic Impact is <b>mixed.</b> You are making efforts, but you are still influenced by rumors and biases. Focus on <b>Discipline</b> (Duties 4 and 7) to achieve Unperturbed Clarity.",
            wo: "<b>Xeex ngir Causalité.</b> Sa Impact Siw dafa <b>mixte.</b> Yàngi def ay effort, waaye rumeur yi ak biais yi dañu lay influencer. Jëmël sa xel ci <b>Discipline</b> (Wareef 4 ak 7) ngir am Leer gu Dal.",
        },
    },
    {
        scoreRange: [3.6, 4.5],
        level: { fr: "Fort", en: "Strong", wo: "Am doole" },
        alignment: "71% à 90%",
        interpretation: {
            fr: "<b>Vers l'Excellence.</b> Votre Impact Civique est <b>majoritairement positif.</b> Vous incarnez l'Exemplarité et contribuez activement à la prospérité collective. Concentrez-vous sur l'<b>Évaluation de la Compassion</b> (Règle 6) et la <b>Contribution</b> (Devoir 3) pour affiner votre action.",
            en: "<b>Towards Excellence.</b> Your Civic Impact is <b>mostly positive.</b> You embody Exemplariness and actively contribute to collective prosperity. Focus on the <b>Evaluation of Compassion</b> (Rule 6) and <b>Contribution</b> (Duty 3) to refine your action.",
            wo: "<b>Jëm ci Excellence.</b> Sa Impact Siw dafa <b>positif</b> bu bare. Yàngi wone Royukaay te di contribuer ci tawfeexu mbooloo. Jëmël sa xel ci <b>Nattalu Yërmënde</b> (Règle 6) ak <b>Kontribusiyoŋ bi</b> (Wareef 3) ngir gën a affiner sa jëf.",
        },
    },
    {
        scoreRange: [4.6, 5.0],
        level: { fr: "Profond", en: "Profound", wo: "Xóot" },
        alignment: "91% à 100%",
        interpretation: {
            fr: "<b>Excellence Civique.</b> Votre Impact Civique est <b>sain et durable.</b> Vous êtes un véritable <b>Modèle Moral</b>. Votre rôle est désormais de renforcer la <b>Vie Communautaire</b> (Devoir 8) pour maintenir la résilience collective de la nation.",
            en: "<b>Civic Excellence.</b> Your Civic Impact is <b>healthy and sustainable.</b> You are a true <b>Moral Model</b>. Your role is now to strengthen <b>Community Life</b> (Duty 8) to maintain the collective resilience of the nation.",
            wo: "<b>Mënéef Siw.</b> Sa Impact Siw dafa <b>wér te sax.</b> Yow ab <b>Modèle Moral</b> bu wóor nga. Sa role leegi mooy dëgëral <b>Dëkku Mbooloo</b> (Wareef 8) ngir maintenir résilience mbooloo réew mi.",
        },
    },
];