
import { Service, Project, BlogPost, Lead } from './types';

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'SEO Strategy',
    description: 'Data-driven search engine optimization to dominate your market rankings.',
    slug: 'seo-strategy',
    icon: 'Search',
    price: 'From $1,500/mo'
  },
  {
    id: 's2',
    title: 'Social Media Growth',
    description: 'Elevate your brand presence across all social channels with high-engagement content.',
    slug: 'social-growth',
    icon: 'Share2',
    price: 'From $1,200/mo'
  },
  {
    id: 's3',
    title: 'PPC & Ad Management',
    description: 'Precision targeting and high-conversion ad campaigns that maximize ROI.',
    slug: 'ppc-management',
    icon: 'TrendingUp',
    price: 'From $2,000/mo'
  },
  {
    id: 's4',
    title: 'Brand Identity',
    description: 'Crafting unique and memorable visual identities that resonate with your audience.',
    slug: 'brand-identity',
    icon: 'Feather',
    price: 'Custom'
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Nexus Fintech Rebrand',
    client: 'Nexus Global',
    category: 'Branding',
    result: '+140% Lead Growth',
    image: 'https://picsum.photos/seed/nexus/800/600',
    featured: true
  },
  {
    id: 'p2',
    title: 'Pulse E-Commerce Campaign',
    client: 'Pulse Retail',
    category: 'PPC Management',
    result: '4.8x ROAS',
    image: 'https://picsum.photos/seed/pulse/800/600',
    featured: true
  },
  {
    id: 'p3',
    title: 'SaaS Platform SEO',
    client: 'CloudFlow',
    category: 'SEO',
    result: 'Top 3 for 50+ Keywords',
    image: 'https://picsum.photos/seed/cloud/800/600',
    featured: true
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'l1',
    name: 'John Smith',
    email: 'john@example.com',
    phone: '+1 234 567 890',
    service: 'SEO Strategy',
    budget: '$5,000 - $10,000',
    message: 'We are looking to expand our organic reach in the European market.',
    status: 'QUALIFIED',
    createdAt: '2024-03-20T10:00:00Z',
    aiInsights: 'High intent lead. Focus on international SEO case studies.'
  },
  {
    id: 'l2',
    name: 'Sarah Chen',
    email: 'sarah@techcorp.io',
    phone: '+1 987 654 321',
    service: 'PPC Management',
    budget: '$10,000+',
    message: 'Need help optimizing our LinkedIn and Google Ads spend.',
    status: 'NEW',
    createdAt: '2024-03-22T14:30:00Z'
  }
];

export const NAVIGATION = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' }
];
