
export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'EDITOR';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export type LeadStatus = 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'CLOSED' | 'LOST';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
  status: LeadStatus;
  createdAt: string;
  aiInsights?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  slug: string;
  icon: string;
  price?: string;
}

export interface Project {
  id: string;
  title: string;
  client: string;
  category: string;
  result: string;
  image: string;
  featured: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  image: string;
  author: string;
  createdAt: string;
  tags: string[];
}

export interface Stats {
  totalLeads: number;
  conversionRate: number;
  activeProjects: number;
  monthlyTraffic: number;
}
