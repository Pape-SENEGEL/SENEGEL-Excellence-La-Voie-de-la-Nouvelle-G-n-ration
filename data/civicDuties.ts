import { CivicDuty } from '../types';

export const civicDuties: CivicDuty[] = [
  // Daily Duties
  {
    id: 'daily_1',
    period: 'daily',
    title: {
      fr: "Analyser une déclaration dans le Temple de la Vérité",
      en: "Analyze a statement in the Temple of Truth",
      wo: "Seetal benn kàddu ci Kër gu Dëggu",
    },
    points: 5,
    linkedModule: 'transparency',
  },
  {
    id: 'daily_2',
    period: 'daily',
    title: {
      fr: "Lire un nouveau post dans le Forum de la Communauté",
      en: "Read a new post in the Community Forum",
      wo: "Jàng benn post bu bees ci Péncum Mbooloo",
    },
    points: 2,
    linkedModule: 'formation',
  },
  // Weekly Duties
  {
    id: 'weekly_1',
    period: 'weekly',
    title: {
      fr: "Noter un acteur public (Contribution Civique)",
      en: "Rate a public actor (Civic Contribution)",
      wo: "Nattal benn kilifa (Contribution Siwik)",
    },
    points: 10,
    linkedModule: 'citizenship',
  },
  {
    id: 'weekly_2',
    period: 'weekly',
    title: {
      fr: "Compléter un module d'apprentissage",
      en: "Complete one learning module",
      wo: "Jéexal benn modul njàng",
    },
    points: 15,
    linkedModule: 'competence',
  },
   {
    id: 'weekly_3',
    period: 'weekly',
    title: {
      fr: "Participer au Simulateur de Crise Sociale",
      en: "Participate in the Social Crisis Simulator",
      wo: "Bokk ci Nattaluk Kris gu Sosiaal",
    },
    points: 8,
    linkedModule: 'formation',
  },
  // Monthly Duties
  {
    id: 'monthly_1',
    period: 'monthly',
    title: {
      fr: "Refaire le Test d'Alignement pour suivre vos progrès",
      en: "Retake the Alignment Test to track your progress",
      wo: "Defaat Nattukaayu Dëppoo ngir topp sa jëm-kanam",
    },
    points: 25,
    linkedModule: 'assessment',
  },
];