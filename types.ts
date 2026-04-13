
// Fix: Import React to provide the React namespace for React.ReactNode
import React from 'react';

export interface Project {
  id: string;
  title: string;
  role: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
  github?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
  location?: string;
  tags?: string[];
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  icon?: React.ReactNode;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}