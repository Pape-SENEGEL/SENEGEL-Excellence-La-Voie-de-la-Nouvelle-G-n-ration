
import { articlesOfConviction } from './articlesOfConviction';
import { pillarsOfAction } from './pillarsOfAction';
import { commandments } from './commandments';
import { fruitsOfAdherence } from './fruitsOfAdherence';
import { ManifestoListItem } from '../types';

export const foundationsOfWisdom = articlesOfConviction;
export const eightPillarsOfAction = pillarsOfAction;

export const essenceAndMission = {
    essence: {
        fr: "Nous sommes les Acteurs Civiques de la Nouvelle Génération du Sénégal, unis par un Credo Fondamental : la croyance en l'Unité du Corps Citoyen, la Causalité des résultats, la Primauté des Faits, le Modèle d'Intégrité et la Reddition de Comptes.",
        en: "We are the Civic Actors of the New Generation of Senegal, united by a Foundational Creed: belief in the Oneness of the Citizen Body, the Causality of outcomes, the Primacy of Facts, the Model of Integrity, and Accountability.",
        wo: "Nun, Acteur Civique G Génération bu Senegaal, danuñu bennoo ci Pàkk bu Njëkk: ngëm ci Bennoo gu Mbooleem Siw, Sabab, Njariñu Firnde yi, Royukaayu Teggin, ak Nattalug Jëf.",
    },
    mission: {
        fr: "Notre mission est d'atteindre l'Excellence Civique Profonde — un état de clarté mentale, de conduite éthique et de discipline inébranlable — pour catalyser la Prospérité Collective et la Paix Profonde pour notre nation.",
        en: "Our mission is to achieve Profound Civic Excellence—a state of mental clarity, ethical conduct, and unwavering discipline—to catalyze Collective Prosperity and Profound Peace for our nation.",
        wo: "Sunu mission mooy àgg ci Mënéef gu Siw gu Xóot — ab nekkinu xel mu leer, jikko ju teggin, ak discipline bu dëgër — ngir jur Tawfeexu Mbooloo ak Jàmm ju Xóot ngir sunu réew.",
    }
};

export const prohibitions: ManifestoListItem[] = commandments.map(c => ({
    id: c.id,
    icon: { 1: 'eye-slash', 2: 'user-check', 3: 'chat-bubble-slash', 4: 'lock-closed', 5: 'scale-slash', 6: 'shield-exclamation' }[c.id] || 'exclamation',
    title: c.title,
    summary: {
        fr: {
            1: "Toute information publique doit être accessible. La rétention d'information est un vol civique.",
            2: "Chaque action publique doit être attribuée à une personne responsable. L'anonymat est interdit.",
            3: "La communication publique doit clarifier, non manipuler. Exploiter les préjugés est une malveillance civique.",
            4: "Le savoir-faire doit circuler. Monopoliser la compétence est une forme d'avarice civique.",
            5: "L'intérêt public prime sur l'enrichissement personnel. L'impact sur les vulnérables est le critère clé.",
            6: "L'État doit protéger, non nuire. La négligence des citoyens est une faillite morale.",
        }[c.id] || "",
        en: {
            1: "All public information must be accessible. Withholding information is a civic theft.",
            2: "Every public action must be attributed to a responsible individual. Anonymity is forbidden.",
            3: "Public communication must clarify, not manipulate. Exploiting biases is civic malevolence.",
            4: "Know-how must be circulated. Monopolizing competence is a form of civic greed.",
            5: "Public interest comes before personal enrichment. The impact on the vulnerable is the key criterion.",
            6: "The state must protect, not harm. Neglecting citizens is a moral failure.",
        }[c.id] || "",
        wo: {
            1: "Xibaaru mbooloo bu nekk war na feeñ. Nëbb xibaar mooy sàcc gu siwik.",
            2: "Jëfu mbooloo bu nekk war nañu ko man a takk ak nit ki ko def. Turuñul duñu ko nangu.",
            3: "Kommunikasiyoŋ bu mbooloo war na leeral, du manipule. Jëfandikoo gis-gis nit ñi, mooy bon gu siwik.",
            4: "Xam-xam bi war na weur. Monopoliser mën-mën mooy xeetu njàmme gu siwik.",
            5: "Njariñu mbooloo jiitu na njariñu bopp. Impak bi ci ñu ñàkk doole mooy kritèru nattal bi.",
            6: "Réew mi war na àar, du lor. Ñàkk fàggu siwik yi mooy échec moral.",
        }[c.id] || ""
    },
    implication: c.implication
}));

export const rewards: ManifestoListItem[] = fruitsOfAdherence.map(f => ({
    id: f.id,
    icon: { 1: 'peace', 2: 'chart-bar', 3: 'brain', 4: 'building-library' }[f.id] || 'star',
    title: f.title,
    summary: {
        fr: {
            1: "Une société de confiance où la peur de l'instabilité est remplacée par la sérénité institutionnelle.",
            2: "Une économie juste où la richesse circule, garantissant une croissance équitable et durable pour tous.",
            3: "La capacité de gérer les crises avec sagesse, en se basant sur les faits plutôt que sur la panique émotionnelle.",
            4: "La certitude d'avoir contribué à un avenir éthique et florissant pour la nation, inspirant les générations futures.",
        }[f.id] || "",
        en: {
            1: "A society of trust where the fear of instability is replaced by institutional serenity.",
            2: "A just economy where wealth circulates, ensuring equitable and sustainable growth for all.",
            3: "The ability to manage crises with wisdom, based on facts rather than emotional panic.",
            4: "The certainty of having contributed to an ethical and flourishing future for the nation, inspiring future generations.",
        }[f.id] || "",
        wo: {
            1: "Ab mbooloo mu wóolu fa tiitaange ñàkk te am jàmm gu institutionnel.",
            2: "Ab koom-koom bu jub fa alal di weur, di wóoral yokkute gu ànd ak maandute ngir ñépp.",
            3: "Mën a saytu jafe-jafe yi ak xel, ci sukkandiku ci ay firnde ci lieu wu tiitaange.",
            4: "Wóor ne bokk nga ci tabax ëlëg gu teggin te am tawfeex ngir réew mi, di royukaay ngir maas yi ñëw.",
        }[f.id] || "",
    },
    implication: f.description
}));
