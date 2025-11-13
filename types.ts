import type { ReactNode } from 'react';

export interface PricingPackage {
  icon: ReactNode;
  title: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  featured?: boolean;
  id: string;
  minPrice: number;
  maxPrice: number;
}

export interface PortfolioSnippet {
  title: string;
  service: string;
  challenge: string;
  result: string;
}

// FIX: Add missing type definitions for Service, Project, and Post to resolve import errors.
export interface Service {
  icon: ReactNode;
  title: string;
  description: string;
}

export interface Project {
  imageUrl: string;
  title: string;
  description: string;
  category: string;
}

export interface Author {
  name: string;
  imageUrl: string;
}

export interface Post {
  imageUrl: string;
  title: string;
  date: string;
  excerpt: string;
  author: Author;
}
