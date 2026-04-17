
import React from 'react';
import { Project, Experience, Skill, NavItem } from '../types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#' },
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
    role: 'Full-stack Web Developer (2026)',
    description: 'Billion is an integrated billing and transaction management system connected with SAP, supporting Shipment, Purchase Orders (PO), and Goods Receipt (GR) processes to ensure accurate and efficient transactions.',
    image: '/assets/Billion-Dashboard.png',
    tags: ['Angular', 'TypeScript', 'Node.js', 'Prisma'],
    link: '#',
  },
  {
    id: '2',
    title: 'Digital Lending',
    role: 'Full-stack Web Developer (2024)',
    description: 'A digital lending website for Bank DKI, designed with a simple and user-friendly interface to support easy credit application processes for both internal staff and the public.',
    image: '/assets/Digilend.jpg',
    tags: ['Laravel', 'My SQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    link: '#',
  },
  {
    id: '3',
    title: 'SNI Awards',
    role: 'UI/UX Designer (2024)',
    description:
      'A website for recording and registering organizations that use SNI products at the Badan Standardisasi Nasional.',
    image: '/assets/SNI-Award.jpg',
    tags: ['Figma', 'Wireframe', 'Prototype', 'Design System'],
    link: '#',
  },
    {
    id: '5',
    title: 'Dysass App Interface',
    role: 'UI/UX Designer (2023)',
    description:
      'This project is an innovation aimed at supporting individuals with dyslexia. The mobile application, Dysass, acts as a virtual assistant to screen for potential dyslexia and provide intelligent guidance for those identified with the condition.',
    image: '/assets/Dysass.jpg',
    tags: ['Figma', 'Wireframe', 'Prototype', 'Design System'],
    link: '#',
  },
  {
    id: '4',
    title: 'Agriverse',
    role: 'UI/UX Designer (2023)',
    description:
      'Agriverse is a website that supports food security through hydroponic farming solutions. It offers educational content and essential tools for hydroponic cultivation. The platform promotes eco-friendly practices.',
    image: '/assets/agriverse.jpg',
    tags: [ 'Website', 'Prototype', 'Analyst', 'Responsive Web', 'Landing Page & Admin'],
    link: '#',
  },

  {
    id: '6',
    title: 'GSI Rec',
    role: 'UI/UX Designer (2022)',
    description:
      'GSI REC is a digital recruitment system for PT Glostar Indonesia in Sukabumi. It replaces manual hiring processes by providing a more transparent, secure, and efficient solution.',
    image: '/assets/GSIRec.jpg',
    tags: [ 'User Journey', 'App UI Design', 'Analyst'],
    link: '#',
  },
];

// Category for graphic design / UI work
export const DESIGN_PROJECTS: Project[] = [
  //   {
  //   id: 'dg-7',
  //   title: 'E-Book Bumiharjo',
  //   role: '2022',
  //   description:
  //     'An e-book for Bumiharjo Tourism that highlights the village’s natural beauty and cultural potential as a medium for promotion and branding.',
  //   image: '/assets/Ebook.jpg',
  //   tags: ['Adobe Illustrator', 'Typography', 'Layout Design'],
  //   link: '#',
  // },
   {
    id: 'dg-1',
    title: 'E-Book Bumiharjo',
    role: '2022',
    description:
      'An e-book for Bumiharjo Tourism that highlights the village’s natural beauty and cultural potential as a medium for promotion and branding.',
    image: '/assets/Ebook.jpg',
    tags: ['Adobe Illustrator', 'Typography', 'Layout Design'],
    link: '#',
  },
 
  {
    id: 'dg-2',
    title: 'Wanurejo Logo',
    role: '2022',
    description:
      'The Bumiharjo Village logo incorporates pottery as a local craft, combined with traditional art elements, representing creativity, culture, and artistic heritage.',
    image: '/assets/logo-wanurejo.jpg',
    tags: ['Dashboard UI', 'Figma', 'Responsive Web'],
    link: '#',
  },
  {
    id: 'dg-3',
    title: 'Madiun Logo',
    role: '2023',
    description:
      'Designed for Madiun City’s 105th anniversary, this logo highlights pencak silat as a symbol of change, unity, and cultural strength.',
    image: '/assets/logo-madiun.jpg',
    tags: ['Wireframe', 'Prototype', 'User Flow'],
    link: '#',
  },
  {
    id: 'dg-4',
    title: 'Attention 4.0 Logo',
    role: '2022',
    description:
      'The ATTENTION IKAMASI logo reflects Sukabumi’s identity, symbolizing the spirit, intellect, and unity of IPB students.', image: '/assets/logo-attention.jpg',
    tags: ['Branding', 'Visual Hierarchy', 'Landing Page'],
    link: '#',
  },
  {
    id: 'dg-5',
    title: 'Agriverse Logo',
    role: '2023',
    description:
      'An innovative logo design for the Agriverse hydroponic website.',
    image: '/assets/logo-agriverse.jpg',
    tags: ['UI Layout', 'Component Design', 'Design System'],
    link: '#',
  },
  {
    id: 'dg-6',
    title: 'Brievenbus Logo',
    role: '2023',
    description:
      'Basketball club logo project',
    image: '/assets/logo-brievenbus.jpg',
    tags: ['Poster Design', 'Color Grading', 'Composition'],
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
  { name: 'Angular', icon: 'https://cdn.worldvectorlogo.com/logos/angular-icon-1.svg', level: 'Intermediate' },
  { name: 'Bootstrap', icon: 'https://cdn.worldvectorlogo.com/logos/bootstrap-5-1.svg', level: 'Advanced' },
  { name: 'Prisma ORM', icon: 'https://cdn.worldvectorlogo.com/logos/prisma-3.svg', level: 'Intermediate' },
  { name: 'MySQL', icon: '/assets/mysql.png', level: 'Advanced' },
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
