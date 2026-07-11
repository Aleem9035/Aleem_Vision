export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  keyFeatures: string[];
  architecture: string;
  category: 'agriculture' | 'cv' | 'llm' | 'forecasting' | 'nlp';
  links: {
    github?: string;
    demo?: string;
    caseStudy?: boolean;
  };
  caseStudyContent?: {
    problem: string;
    solution: string;
    architectureDetails: string[];
    results: string[];
  };
}

export interface SkillCategory {
  category: string;
  items: {
    name: string;
    level: number; // 0 to 100 for elegant progress bar indicator
  }[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  duration: string;
  description: string[];
  tech: string[];
}

export interface ServiceItem {
  title: string;
  description: string;
  iconName: string;
}

export interface BlogItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  content?: string;
}

export interface AchievementItem {
  id: string;
  value: string;
  numericVal: number;
  suffix: string;
  label: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
