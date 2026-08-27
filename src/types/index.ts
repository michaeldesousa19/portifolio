export interface SocialLink {
  id: string;
  label: string;
  href: string;
  handle: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  technologies: string[];
  image: string;
  screenshots: string[];
  github?: string;
  liveDemo?: string;
  placeholder: boolean;
}

export interface Skill {
  name: string;
  description: string;
  icon: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: Skill[];
}

export interface Experience {
  id: string;
  year: string;
  title: string;
  description: string;
  placeholder: boolean;
}

export interface Certification {
  id: string;
  name: string;
  institution: string;
  date: string;
  url?: string;
  placeholder: boolean;
}

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export interface SiteConfig {
  name: string;
  age: number;
  email: string;
  socials: SocialLink[];
}
