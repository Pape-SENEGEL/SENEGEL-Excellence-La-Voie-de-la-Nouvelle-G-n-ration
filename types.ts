// FIX: Removed unnecessary import causing circular dependency errors.
// The types LSEGEntity, COYAOpportunity, and VEPNominee are defined within this file.

export type Language = 'fr' | 'en' | 'wo';

export type MultilingualString = { [key in Language]: string };
export type MultilingualRecord = { [key in Language]: { positive: string[], negative: string[] } };

export interface PublicRecordLink {
  text: MultilingualString;
  recordId: string | null;
}

export interface Leader {
  id: number;
  name: string;
  title: MultilingualString;
  score: number;
  category: 'Exemplary' | 'Neutral' | 'Concerning';
  avatarUrl: string;
  record: {
      positive: PublicRecordLink[];
      negative: PublicRecordLink[];
  };
}

export interface QuizQuestion {
  id: number;
  question: MultilingualString;
  options: MultilingualString[];
  correctAnswerIndex: number;
}

export interface LearningModule {
  id: number;
  title: MultilingualString;
  description: MultilingualString;
  detailedDescription: MultilingualString;
  icon: string;
  quiz?: QuizQuestion[];
}

export interface PublicRecord {
  id: string;
  title: MultilingualString;
  content: MultilingualString;
}

export type NewPublicRecord = Omit<PublicRecord, 'id'>;

export interface DistortionAnalysisResult {
    summary: string;
    isDistorted: boolean;
    distortionIndex: number;
    keyPoints: string[];
}

export interface AnalysisHistoryItem {
    id: number;
    statement: string;
    sourceTitle: MultilingualString;
    result: DistortionAnalysisResult;
    timestamp: Date;
}

export type SearchResult = 
  | { type: 'leader'; item: Leader }
  | { type: 'module'; item: LearningModule }
  | { type: 'record'; item: PublicRecord };

export const ALL_MODULES = [
    'dashboard', 'transparency', 'competence', 'citizenship', 
    'conviction', 'formation', 'civic_education', 'fruits', 
    'assessment', 'manifesto', 'lseg', 'coya', 'vep'
] as const;
export type Module = typeof ALL_MODULES[number];

export interface UserProfile {
    id: string;
    email: string;
    username: string;
    avatarUrl: string;
}

export type BadgeId = 'TRUTH_SEEKER' | 'DILIGENT_CITIZEN' | 'KNOWLEDGE_CULTIVATOR' | 'CIVIC_SPEAKER' | 'QUIZ_MASTER';

export interface Badge {
  id: BadgeId;
  icon: string;
}

export type ActivityType = 'ANALYZE_DISTORTION' | 'RATE_LEADER' | 'COMPLETE_MODULE' | 'SIMULATOR_RESPONSE' | 'FORUM_POST' | 'COMPLETE_DUTY' | 'SUBMIT_TESTIMONIAL' | 'COMPLETE_QUIZ';

export interface UserActivity {
  id: number;
  type: ActivityType;
  description: string;
  timestamp: Date;
  points: number;
}

export interface ConvictionArticle {
  id: number;
  title: MultilingualString;
  principle: MultilingualString;
  belief: MultilingualString;
}

export interface PillarOfAction {
  id: number;
  category: 'ethics' | 'wisdom' | 'discipline';
  title: MultilingualString;
  value: MultilingualString;
  duty: MultilingualString;
}

export interface Commandment {
  id: number;
  title: MultilingualString;
  principle: MultilingualString;
  implication: MultilingualString;
}

export interface FruitOfAdherence {
    id: number;
    icon: string;
    title: MultilingualString;
    subtitle: MultilingualString;
    description: MultilingualString;
}

export interface AssessmentQuestion {
    id: number;
    section: 'wisdom' | 'discipline' | 'ethics';
    duty: MultilingualString;
    question: MultilingualString;
    principle: MultilingualString;
}

export interface AssessmentInterpretation {
    scoreRange: [number, number];
    level: MultilingualString;
    alignment: string;
    interpretation: MultilingualString;
}

export type CivicDutyPeriod = 'daily' | 'weekly' | 'monthly';

export interface CivicDuty {
    id: string;
    period: CivicDutyPeriod;
    title: MultilingualString;
    points: number;
    linkedModule: Module;
}

export interface LeaderboardUser {
    id: string;
    username: string;
    avatarUrl: string;
    civicScore: number;
}

export interface LSEGEntity {
  id: string;
  name: MultilingualString;
  type: MultilingualString;
  status: 'Awarded' | 'Candidate';
  score?: number;
  awardDate?: string;
  achievements?: { [key in Language]: string[] };
  userScore?: number;
  nominationCount?: number;
  justification?: MultilingualString;
}

export interface COYAOpportunity {
  id: string;
  title: MultilingualString;
  type: 'Training' | 'Funding' | 'Job';
  typeLabel: MultilingualString;
  organization: string;
  description: MultilingualString;
  targetAudience: MultilingualString;
  applicationLink: string;
}

export interface VEPNominee {
    id: string;
    name: string;
    avatarUrl: string;
    story: MultilingualString;
    category: MultilingualString;
    status: 'Winner' | 'Nominee';
    userScore?: number;
    ratingCount?: number;
}

export interface ManifestoListItem {
  id: number;
  icon: string;
  title: MultilingualString;
  summary: MultilingualString;
  implication: MultilingualString;
}

export interface Testimonial {
    id: number;
    author: string;
    text: string;
    timestamp: string; // use string for localStorage serialization
}


// New Types for Detail Views (Sub-pages)
export type DetailViewItem = Leader | LearningModule | LSEGEntity | COYAOpportunity | VEPNominee | PublicRecord;
export type DetailViewType = 'leader' | 'learningModule' | 'lseg' | 'coya' | 'vep' | 'publicRecord';

export interface DetailView {
    type: DetailViewType;
    item: DetailViewItem;
}