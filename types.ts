export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  tech: string[];
  link: string;
  github: string;
}

export interface Skill {
  name: string;
  level: number;
  icon: string; // Placeholder for lucide icon name or simple text
}

export interface NavItem {
  label: string;
  href: string;
}