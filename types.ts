import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  path: string;
}

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Stat {
  label: string;
  value: string;
  description: string;
}

export interface Article {
  id: number;
  title: string;
  category: string;
  date: string;
  image: string;
}

export interface OrganizationMember {
  role: string;
  name: string;
  description: string;
}