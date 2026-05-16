export { CURRICULUM as TRACKS } from './curriculum';
export type { TrackKey, SubTopic, Section, Module, CurriculumTrack } from './curriculum';

export interface ModuleMastery {
  label: string;
  status: 'not-started' | 'in-progress' | 'mastered';
  confidence: number;
  completedSubtopics: string[];
  totalSubtopics: number;
  questionsAttempted: number;
  questionsCorrect: number;
  lastPracticed: string | null;
  weakPoints: string[];
  strongPoints: string[];
  nextReviewDate: string | null;
}

export type TrackMastery = Record<string, ModuleMastery>;
export type AllMastery = Record<string, TrackMastery>;
