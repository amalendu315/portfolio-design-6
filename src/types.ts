export interface NavLink {
  href: string;
  label: string;
}

export interface TechnicalSkill {
  name: string;
  icon: string;
  category?: 'frontend' | 'backend' | 'database' | 'three' | 'tools';
  level?: number; // 0 - 100
  description?: string;
}

export interface Project {
  id: number;
  title: string;
  type: string;
  tech: string[];
  description: string;
  longDescription?: string;
  architecture?: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  keyFeatures?: string[];
  metrics?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  points: string[];
  badge: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  gpa: string;
  coursework: string[];
  honors?: string[];
}

export interface HeroData {
  greeting: string;
  name: string;
  role: string;
  typedPrefix: string;
  typedStrings: string[];
  cta: string;
  secondaryCta?: string;
  statusBadge?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  email?: string;
}

export interface AboutData {
  text1: string;
  text2: string;
  highlights?: { label: string; value: string; icon: string }[];
}

export interface SkillsData {
  technical: TechnicalSkill[];
  tools: string[];
}

export interface PortfolioData {
  hero: HeroData;
  about: AboutData;
  skills: SkillsData;
  projects: Project[];
  experience?: ExperienceItem[];
  education?: EducationItem;
}
