export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Language' | 'Data Science' | 'Backend' | 'Frontend' | 'Cloud' | 'AI/ML' | 'Soft Skills' | 'Tools';
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  link?: string;
  type: 'Professional' | 'Academic' | 'Personal';
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export interface Certificate {
  name: string;
  issuer?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface Interest {
  name: string;
  icon: string;
}