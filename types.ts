export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  date: string;
  location: string;
  description: string;
  technologies?: string[];
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  icon: any; // Using Lucide React icons
  description: string;
}

export interface GithubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
}

export interface ProjectFilter {
  label: string;
  value: string;
}