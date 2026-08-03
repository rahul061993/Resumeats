export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  website: string;
  summary: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  highlights: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  honors?: string;
}

export interface SkillCategory {
  technical: string[];
  soft: string[];
  tools: string[];
  languages: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  highlights: string[];
  link?: string;
  techStack: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
}

export interface CustomSection {
  id: string;
  title: string;
  items: string[];
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  workExperience: WorkExperience[];
  education: Education[];
  skills: SkillCategory;
  projects: Project[];
  certifications: Certification[];
  customSections: CustomSection[];
}

export type TemplateStyle = 'modern' | 'executive' | 'minimalist' | 'tech' | 'classic';
export type FontFamily = 'sans' | 'serif' | 'mono';
export type FontSize = 'compact' | 'normal' | 'spacious';

export interface ResumeSettings {
  template: TemplateStyle;
  primaryColor: string;
  fontFamily: FontFamily;
  fontSize: FontSize;
  lineSpacing: 'tight' | 'normal' | 'relaxed';
}

export interface ATSCheckScores {
  formatting: number;
  keywords: number;
  actionVerbs: number;
  metrics: number;
  completeness: number;
  readability: number;
}

export interface ATSCheckItem {
  title: string;
  detail: string;
  recommendation?: string;
}

export interface ATSAnalysisResult {
  overallScore: number;
  scores: ATSCheckScores;
  passedChecks: ATSCheckItem[];
  warnings: ATSCheckItem[];
  criticalIssues: ATSCheckItem[];
  keyMetricsCount: number;
  actionVerbsCount: number;
  suggestedActionVerbs: string[];
  topFoundKeywords: string[];
  missingCommonKeywords: string[];
  summaryFeedback: string;
}

export interface BulletRewrite {
  original: string;
  suggested: string;
  reason: string;
}

export interface KeywordComparison {
  keyword: string;
  countInJD: number;
  countInResume: number;
  importance: 'high' | 'medium' | 'low';
}

export interface JDMatchResult {
  matchScore: number;
  summary: string;
  matchingHardSkills: string[];
  missingHardSkills: string[];
  matchingSoftSkills: string[];
  missingSoftSkills: string[];
  experienceLevelMatch: string;
  bulletRewriteSuggestions: BulletRewrite[];
  keywordFrequency: KeywordComparison[];
  actionableTips: string[];
}
