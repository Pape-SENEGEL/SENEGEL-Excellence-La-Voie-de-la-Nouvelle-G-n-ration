
import { Language } from '../types';

export interface ConvictionArticle {
  id: number;
  title: { [key in Language]: string };
  principle: { [key in Language]: string };
  belief: { [key in Language]: string };
}

export const articlesOfConviction: ConvictionArticle[] = [
  {
    id: 1,
    title: {
      fr: "1. Unité du Corps Citoyen",
      en: "1. Oneness of the Citizen Body",
      wo: "1. Bennoo gu Mbooleem Siw",
    },
    principle: {
      fr: "Unité Fondamentale",
      en: "Fundamental Unity",
      wo: "Benn gu Cëslaay",
    },
    belief: {
      fr: "Croyance que la nation est une entité unique et indivisible. Tous les citoyens sont égaux devant la loi et ont une responsabilité partagée dans la gouvernance. La discrimination basée sur le statut ou l'ethnie est rejetée. Ce principe exige que l'allégeance et le service soient dirigés uniquement vers le bien collectif national, rejetant toutes les formes de tribalisme, de régionalisme ou de favoritisme. Ces loyautés fractionnées sont considérées comme une fragmentation active du corps politique. La responsabilité d'un dirigeant est due à l'ensemble du corps citoyen, et non seulement à une faction ou à un patron spécifique. Implication : La poursuite des intérêts sectoriels doit toujours céder le pas aux données vérifiables prouvant le bénéfice national collectif.",
      en: "Belief that the nation is a single, indivisible entity. All citizens are equal before the Law and have a shared responsibility for governance. Discrimination based on status or ethnicity is rejected. This principle demands that allegiance and service be directed solely toward the collective national good, rejecting all forms of tribalism, regionalism, or cronyism. These fractional loyalties are seen as an active fragmentation of the body politic. The accountability of a leader is owed to the entire citizen body, not just to a specific faction or patron. Implication: The pursuit of sectional interests must always yield to verifiable data proving the collective national benefit.",
      wo: "Ngëm ne réew mépp benn la, kenn mënukoo séddale. Siwik yépp yam ci kanamu yoon te bokk ndiamul ci nguur gi. Duñu nangu ñu gënale kenn ndax turam walla askanam. Ponku bii dafa laaj ñu jox sunu bopp ak sunu liggéey njariñu réew mi rekk, te bañ bépp xeet, diiwaan, walla xaritoo. Loolu yépp dees koo jàppe ni luy tas mbootaayu politig bi. Kilifa dafa war a mottali waa réew mépp, du rekk benn pàcc walla ay nitam. Liy waral: Njariñu pàcc-pàcc war na genn kanamu xibaar yu wóor tey firndeel njariñu réew mépp.",
    },
  },
  {
    id: 2,
    title: {
      fr: "2. Causalité et Responsabilité (Impact Civique)",
      en: "2. Causality and Responsibility (Civic Impact)",
      wo: "2. Sabab ak Responsabilité (Impact Siwik)",
    },
    principle: {
      fr: "Origine Dépendante des Résultats",
      en: "Dependent Origination of Outcomes",
      wo: "Li jëf jur",
    },
    belief: {
      fr: "Conviction que le succès national (ou les difficultés collectives, manifestées par la pauvreté, l'instabilité ou de mauvaises infrastructures) n'est pas arbitraire mais découle directement de causes et conditions spécifiques et observables. L'ignorance et l'Apathie sont les principales causes de la mauvaise gouvernance. Chaque choix civique est une action (constructive ou destructive) ; une action politique destructive (par exemple, accepter des pots-de-vin, voter sur la base de manipulations émotionnelles) conduit inévitablement à des difficultés collectives. Une action constructive (par exemple, investir dans la compétence objective, exiger la transparence) produit une prospérité collective. Implication : Le citoyen doit constamment analyser la relation de cause à effet entre la politique et les résultats publics.",
      en: "Conviction that national success (or collective hardship, manifested as poverty, instability, or poor infrastructure) is not arbitrary but arises directly from specific, observable causes and conditions. Ignorance and Apathy are the primary causes of poor governance. Every civic choice is an action (constructive or destructive); destructive political action (e.g., accepting bribes, voting based on emotional manipulation) inevitably leads to collective hardship. Constructive action (e.g., investing in objective competence, demanding transparency) yields collective prosperity. Implication: The citizen must constantly analyze the cause-and-effect relationship between policy and public outcome.",
      wo: "Ngëm ne ndam lu réew (walla naqar, li feeñ ci ñàkk, ñàkk-dëgër) du lu ñëw rekk, waaye dafa jógé ci ay sabab ak ay nekkin yu leer te ñu mën koo gis. Réeraange ak ñàkk-fàggu ñoo gën a sabab nguur gu bon. Tànnéefu siwik bu nekk ab jëf la (lu tabax walla lu yàq); jëf politig bu yàq (nangu xaalisu but, tànn ci biir jaaxaan) dafay indi naqaru mbooloo. Jëf gu tabax (investir ci mën-mën gu wóor, laaj leer) dafay jur tawfeex gu mbooloo. Liy waral: Siwik bi dafa war a seet sax diggante sabab ak li mu jur ci politig ak ci mbooloo.",
    },
  },
  {
    id: 3,
    title: {
      fr: "3. La Primauté des Faits (Données de Vérité)",
      en: "3. The Primacy of Facts (Data of Truth)",
      wo: "3. Njariñu Firnde yi (Xibaari Dëggu)",
    },
    principle: {
      fr: "Croyance en les Données Ouvertes et la Vérité",
      en: "Belief in Open Data and Truth",
      wo: "Ngëm ci Xibaar yu Ubbeeku ak Dëggu",
    },
    belief: {
      fr: "Acceptation que les données publiques (législation, économie, diplomatie) sont le texte de référence de l'État moderne. La vérité n'est confirmée que par la Transparence et l'information accessible, qui est supérieure à la rumeur et à la propagande (distorsion). La plateforme SENEGEL agit comme le dépositaire de la vérité publique. Le devoir du citoyen est de traiter ces données avec rigueur, en les utilisant comme source principale pour une Vision Objective afin d'éviter d'agir sur la base de l'illusion. Implication : La croyance personnelle ou la rhétorique politique, lorsqu'elle est contredite par les données vérifiables, doit être immédiatement rejetée.",
      en: "Acceptance that public data (legislation, economy, diplomacy) is the reference text of the modern state. The truth is confirmed only by Transparency and accessible information, which is superior to rumor and propaganda (distortion). The SENEGEL platform acts as the repository of public truth. The citizen's duty is to treat this data with rigor, using it as the primary source for an Objective View to prevent operating based on delusion. Implication: Personal belief or political rhetoric, when contradicted by verifiable data, must be discarded immediately.",
      wo: "Nangu ne xibaari mbooloo (yoon, koom-koom, diplomatie) ñoo di mbind mu teggu ci réew mu bees mi. Dëggu dafa leer ci Leer ak xibaar yu jàppandi, te mooy gën rumeur ak propaganda (jaaxaan). Platformu SENEGEL mooy dencukaay bu dëggu mbooloo. Wareefu siwik bi mooy jëfandikoo xibaar yii ak fulla, di ko def cëslaay ngir Gis-gis gu Objectif ngir bañ a jëf ci biir nax. Liy waral: Ngëm gu bopp walla kàddug politig, su juuyoo ak xibaar yu wóor, fàww ñu bàyyi ko ci saa si.",
    },
  },
  {
    id: 4,
    title: {
      fr: "4. Le Modèle d'Intégrité (Leadership Éthique)",
      en: "4. The Model of Integrity (Ethical Leadership)",
      wo: "4. Royukaayu Teggin (Kilifteefu Teggin)",
    },
    principle: {
      fr: "Croyance en la Prochaine Génération de Dirigeants",
      en: "Belief in the Next Generation of Leaders",
      wo: "Ngëm ci G Génération Kilifa yu ñëw",
    },
    belief: {
      fr: "Honorer ceux qui incarnent les valeurs de Compétence, Transparence et Citoyenneté, et les traiter comme des Exemples Moraux. Cet Article impose l'élévation systématique des personnes capables. Chaque citoyen, quel que soit son statut, a le potentiel d'être un leader éclairé, établissant la norme pour la Prochaine Génération. L'accent est mis sur la fonction de leadership éthique — un modèle transférable d'Excellence — plutôt que sur la personne, reconnaissant la nature changeante de tout dirigeant unique. Implication : Les dirigeants sont des vecteurs temporaires de valeurs éthiques éternelles, et leur autorité repose uniquement sur leur adhésion au Credo Fondamental.",
      en: "Honor those who embody the values of Competence, Transparency, and Citizenship, and treat them as Moral Exemplars. This Article mandates the systematic elevation of the capable. Every citizen, regardless of status, has the potential to be a guiding leader, setting the standard for the Next Generation. The focus is on the function of ethical leadership—a transferable model of Excellence—rather than the person, recognizing the changing nature of any single leader. Implication: Leaders are temporary conduits for eternal ethical values, and their authority rests solely on their adherence to the Foundational Creed.",
      wo: "Wormaal ñi wone teggini Mën-mën, Leer ak Siw, te jàppe leen ni Royukaay yu teggin. Ponk bii dafa sant yékkati ñi mën. Siwik bu nekk, fu mu mën a nekk, am na potentiel nekk kilifa gu leeral, di tek standard ngir G Génération bi. Fàggu gi ci jëfu kilifa gu teggin la nekk — ab model bu ñu mën a roy ci Mënéef — du ci nit ki, ndaxte xam nañu ne kenn du fi sax. Liy waral: Kilifa yi ay yooni teggin yu sax lañu yor ci diir bu gàtt, te seen kàttan ci topp Pàkk bu Njëkk bi rekk la tegu.",
    },
  },
  {
    id: 5,
    title: {
      fr: "5. La Reddition de Comptes (Héritage Civique)",
      en: "5. Accountability (Civic Legacy)",
      wo: "5. Nattalug Jëf (Donu Siwik)",
    },
    principle: {
      fr: "Croyance en la Responsabilité Systémique",
      en: "Belief in Systemic Accountability",
      wo: "Ngëm ci Responsabilité gu sistem bi",
    },
    belief: {
      fr: "Conviction que chaque action d'un dirigeant ou d'une institution fera face à une reddition de comptes — non seulement spirituelle, mais civique — via un suivi public et des systèmes de notation objectifs. Cela instille l'exigence éthique de Compétence et de Justice. Le bilan d'un dirigeant est son Dossier Public, qui détermine son héritage : une réputation d'honneur (via des scores élevés et vérifiables), ou de discrédit (via de faibles notations objectives). Cette doctrine encourage un travail proactif et éthique, sachant que son héritage est continuellement écrit et soumis au jugement public. Implication : Toute gouvernance doit être menée avec la conscience d'être perpétuellement examinée.",
      en: "Conviction that every action of a leader or institution will face a reckoning—not merely spiritual, but civic—via public monitoring and objective rating systems. This instills the ethical requirement for Competence and Justice. The leader's record is their Public Record, which determines their legacy: a reputation of honor (via high, verifiable scores), or discredit (via low, objective ratings). This doctrine encourages proactive, ethical work, knowing that one's legacy is continuously being written and subject to public judgment. Implication: All governance must be conducted with the awareness of being perpetually reviewed.",
      wo: "Ngëm ne jëf ju nekk ju ab kilifa walla ab institusiyoŋ def dina am nattalug jëf — du spirituel rekk, waaye siwik — jaare ko ci topp gu mbooloo ak sistem nattal yu objectif. Lii dafay indi wareefu teggin ci Mën-mën ak Njull. Bilanu kilifa bi mooy Dosiyeem bu Mbooloo, te mooy tekki donam: turu teddunga (jaare ko ci ay score yu kawe te wóor), walla gàcce (jaare ko ci ay nattal yu suufe). Lii dafay təral liggéey bu jëm kanam te teggin, ci xam ne sa don mi ngi bindu sax te nekk ci biir àtte mbooloo. Liy waral: Nguur gu nekk war nañu ko doxal ci biir xam ne ñu ngi koy seet sax.",
    },
  },
  {
    id: 6,
    title: {
      fr: "6. La Nature Changeante des Systèmes",
      en: "6. The Changing Nature of Systems",
      wo: "6. Melokaanu Sistem yi di Soppi",
    },
    principle: {
      fr: "Adaptabilité et Résilience",
      en: "Adaptability and Resilience",
      wo: "Mën a Jikko ak Mën a Dëgër",
    },
    belief: {
      fr: "Compréhension que le pouvoir politique, les conditions économiques et les structures sociales ne sont pas statiques mais sujets à un changement constant. Cette perspective empêche l'attachement rigide aux systèmes actuels, à des leaders spécifiques ou à des succès temporaires, favorisant une adaptation calme et des réponses rationnelles aux nouveaux défis. Cette vision déplace l'attention de la préservation du pouvoir personnel vers la construction de systèmes résilients et adaptables qui peuvent perdurer au-delà du mandat d'un seul individu. Implication : Le citoyen doit toujours se préparer au changement inévitable et au renouvellement du leadership en se concentrant sur la stabilité et le progrès à long terme, plutôt que sur un attachement émotionnel au statu quo.",
      en: "Understanding that political power, economic conditions, and societal structures are not static but are subject to constant change. This perspective prevents rigid attachment to current systems, specific leaders, or temporary successes, fostering calm adaptation and rational responses to new challenges. This view shifts the focus from preserving personal power to building resilient, adaptable systems that can endure beyond any single individual's tenure. Implication: The citizen should always prepare for inevitable change and the renewal of leadership with a focus on long-term stability and progress, rather than emotional attachment to the status quo.",
      wo: "Nànd ne kàttanu politig, nekkinu koom-koom, ak nataali mbooloo, du lu taxaw, waaye lu nekk ci biir soppi gu sax la. Gis-gis bii dafay tere jàpp gu dëgër ci sistem yu teew, ci kilifa yu wóor, walla ci ndam yu diir bu gàtt, di maye adaptasiyoŋ bu dal ak tontu gu xel ci jafe-jafe yu bees. Lii dafay soppi fàggu gi, jële ko ci sàmm kàttanu bopp jëme ko ci tabax sistem yu mën a dëgër te mën a jikko, yu mën a sax ginnaaw benn nit rekk. Liy waral: Siwik bi war na waajal sax soppi gu mënul ñàkk ak wuuteg kilifteef, di konsantre ci taxawaay bu sax ak jëm-kanam gu yàgg, ci lieu wu mu jàpp ci li am teew.",
    },
  },
];