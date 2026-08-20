export interface Project {
  id: string;
  title: string;
  year: string;
  description: string;
  tags: string[];
  category: string;
  link?: string;
  github?: string;
  demoUrl?: string;
  featured?: boolean;
  longDescription?: string;
  features?: string[];
  imagePlaceholderColor?: string;
}

export interface SkillItem {
  name: string;
  level: number; // percentage
  color: string;
  iconName?: string;
}

export interface ToolItem {
  name: string;
  category: 'tool' | 'framework' | 'workflow';
}

export interface StatItem {
  value: string;
  label: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  handle: string;
}
