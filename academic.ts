export type MajorId =
  | 'common'
  | 'korean'
  | 'english'
  | 'history'
  | 'philosophy'
  | 'french'
  | 'chinese';

export interface CoreCourse {
  code: string;
  name: string;
  semester: string;
  note: string;
}

export interface CreditSummary {
  totalGraduation: number;
  singleMajorMin: number;
  majorRequired: number;
  majorElective: number;
  doubleMajorMin: number;
  minorMin: number;
}

export interface MajorCurriculum {
  id: MajorId;
  name: string;
  englishName: string;
  shortDesc: string;
  officeLocation: string;
  officePhone: string;
  officeHours: string;
  creditSummary: CreditSummary;
  coreCourses: CoreCourse[];
  graduationRequirement: string;
  doubleMajorNote: string;
  teachingCertNote: string;
  suggestedQuestions: string[];
}

export interface AdviceCriterion {
  label: string;
  detail: string;
}

export interface AdviceCard {
  id: string;
  majorId: MajorId;
  majorName: string;
  question: string;
  category: string;
  title: string;
  summary: string;
  criteria: AdviceCriterion[];
  cautions: string[];
  contact: string;
  followUpQuestions: string[];
  createdAt: string;
}

export interface AdviseResponsePayload {
  category: string;
  title: string;
  summary: string;
  criteria: AdviceCriterion[];
  cautions: string[];
  contact: string;
  followUpQuestions: string[];
}
