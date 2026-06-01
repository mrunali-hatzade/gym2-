/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Program {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  intensity: 'Medium' | 'High' | 'Extreme';
  image: string;
  highlights: string[];
  features: string[];
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  specialties: string[];
  certifications: string[];
  social: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface Transformation {
  id: string;
  name: string;
  age: number;
  duration: string;
  metric: string;
  beforeMetric: string;
  afterMetric: string;
  beforeImage: string;
  afterImage: string;
  quote: string;
  programUsed: string;
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  billingPeriod: string;
  tagline: string;
  features: string[];
  highlighted: boolean;
  accentColor: 'blue' | 'orange' | 'silver';
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  caption: string;
  category: 'Facility' | 'Recovery' | 'Combat' | 'Lounge';
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  rating: number;
  feedback: string;
  avatarImage: string;
}
