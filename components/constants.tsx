
import React from 'react';
import { Project, Experience, Skill, NavItem } from '../types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Beranda', href: '#' },
  { label: 'Profil', href: '#about' },
  { label: 'Proyek', href: '#projects' },
  { label: 'Keahlian', href: '#languages' },
  { label: 'Pengalaman', href: '#experience' },
  { label: 'Sertifikat', href: '#certificates' },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Billion',
    description: 'Aplikasi backend kompleks menggunakan Laravel 11 untuk manajemen inventaris dan laporan keuangan real-time.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    tags: ['Laravel', 'PostgreSQL', 'HTML'],
    link: '#',
  },
  {
    id: '2',
    title: 'Digital Lending',
    description: 'Membangun arsitektur API yang aman dan efisien menggunakan Node.js dan TypeScript untuk platform ed-tech.',
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&q=80&w=800',
    tags: ['Node.js', 'TypeScript', 'Redis'],
    link: '#',
  },
  {
    id: '3',
    title: 'SNI Awards',
    description: 'Pengembangan fitur core shopping cart dan checkout yang scalable menggunakan PHP murni dan optimasi SQL.',
    image: 'https://images.unsplash.com/photo-1551288049-bbbda5366392?auto=format&fit=crop&q=80&w=800',
    tags: ['PHP', 'SQL', 'HTML'],
    link: '#',
  },
];

export const EXPERIENCES: Experience[] = [
  {
    company: 'PT Amerta Indah Otsuka (MagangHub)',
    role: 'Web Developer',
    period: 'December 2025 - May 2026',
    description: [
      'Developed and maintained the Billion application to manage shipment and PO GR (Goods Receipt) data, including feature enhancements and workflow optimization.',
      'Implemented SAP integration using Business Application Programming Interface (BAPI) Accounting for park and post journal processes.',
      'Performed data validation and field mapping to ensure accuracy and consistency between internal systems and SAP.'
    ],
  },
  {
    company: 'IPB University',
    role: 'Lecturer Assistant ',
    period: ' January 2025 - December 2025',
    description: [
      'Lecturer Assistant of the Software Engineering Technology Study Program, responsible for mentoring and delivering learning materials to over 120+ students in the User Experience Project course.',
      'Conducted practical sessions on UI/UX design implementation, including user flow development, wireframing, and prototyping, while guiding students to successfully design web and mobile applications according to user requirements.',
    ],
  },
];

export interface Education {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export const EDUCATION_HISTORY: Education[] = [
  {
    company: 'PT Intisoft Mitra Solusi',
    role: 'Web Developer Intern',
    period: 'July 2024 - December 2024',
    description: [
      'Completed system analysis for the development of PT Intisoft Mitra Solusi’s company profile website and Bank DKI’s loan credit website.',
      'Successfully designed over 127+ user interface pages and implemented them into fully functional websites using the Laravel framework.'
    ],
  },
  {
    company: 'Badan Standardisasi Nasional',
    role: 'UI/UX Designer Intern',
    period: 'February 2024 - May 2024',
    description: [
      'Conducted research on user needs and preferences in government systems and developed task flows, user flows, and business flows.',
      'Completed the design of over 155+ website interface pages for the SNI Awards website within three months and successfully reached the testing phase.',
      'Developed software specification, testing, and user guide documentation for the website.'
    ],
  },
];

export const CERTIFICATES = [
  {
    title: 'Laravel Advanced Backend Developer',
    issuer: 'Laravel Academy',
    year: '2023',
    link: '#'
  },
  {
    title: 'Professional Node.js & TypeScript',
    issuer: 'Udemy Certification',
    year: '2022',
    link: '#'
  },
  {
    title: 'Clean Code & SOLID Principles',
    issuer: 'HackerRank',
    year: '2021',
    link: '#'
  }
];

export const LANGUAGES = [
  { name: 'TypeScript', icon: 'https://cdn.worldvectorlogo.com/logos/typescript.svg', level: 'Expert' },
  { name: 'Laravel', icon: 'https://cdn.worldvectorlogo.com/logos/laravel-2.svg', level: 'Master' },
  { name: 'PHP', icon: '/assets/php.png', level: 'Expert' },
  { name: 'HTML5', icon: 'https://cdn.worldvectorlogo.com/logos/html-1.svg', level: 'Expert' },
  { name: 'Node.js', icon: 'https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg', level: 'Advanced' },
];

// Fix: Add HARD_SKILLS to resolve error in Skills.tsx
export const HARD_SKILLS: Skill[] = [
  { name: 'Laravel Framework', level: 95 },
  { name: 'PHP & Modern Scripting', level: 92 },
  { name: 'Node.js & Express', level: 88 },
  { name: 'TypeScript', level: 90 },
  { name: 'Database (SQL/PostgreSQL)', level: 85 },
];

// Fix: Add SOFT_SKILLS to resolve error in Skills.tsx
export const SOFT_SKILLS: string[] = [
  'Problem Solving',
  'Analytical Thinking',
  'Team Collaboration',
  'Technical Leadership',
  'Clean Code Culture',
  'Continuous Learning',
];
