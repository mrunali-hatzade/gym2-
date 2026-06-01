/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Program, Trainer, Transformation, Plan, GalleryItem, Testimonial } from './types';

export const PROGRAMS: Program[] = [
  {
    id: 'strength',
    title: 'Elite Strength & Conditioning',
    category: 'Athletic Performance',
    description: 'A scientifically backed power development curriculum utilizing compound movements, periodization, and advanced athletic analytics to maximize raw force output and neuromuscular adaptation.',
    duration: '12-Week Phase',
    intensity: 'High',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600',
    highlights: ['Barbell Mastery', 'Velocity-Based Training', 'CNS Conditioning'],
    features: ['Weekly Biometric Profiling', 'Olympic Weightlifting Platforms', 'Custom Strength Periodization Reports']
  },
  {
    id: 'bodybuilding',
    title: 'Hypertrophy & Aesthetics',
    category: 'Sculpting',
    description: 'Targeted muscular volume development combining modern mechanical tension theories, customized split protocols, and intense metabolic stress triggers designed for absolute visual proportion.',
    duration: 'Ongoing Club Access',
    intensity: 'Extreme',
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&q=80&w=600',
    highlights: ['Isolation Optimization', 'Time-Under-Tension Protocols', 'Proportional Mapping'],
    features: ['Volume Progression Monitors', 'Elite Dumbbell Bay (up to 150 lbs)', 'Muscle Recovery Massage Accents']
  },
  {
    id: 'functional',
    title: 'Functional Performance Rigs',
    category: 'Mobility & Force',
    description: 'Unlock multi-planar movement competence using Olympic gymnastic rings, custom kettlebells, calisthenics, and high-velocity medicine balls to optimize daily and combat sports output.',
    duration: '6-Week Core Block',
    intensity: 'Medium',
    image: 'https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?auto=format&fit=crop&q=80&w=600',
    highlights: ['Multi-Planar Strength', 'Core Energy Transfer', 'Kettlebell Mastery'],
    features: ['Athletic Turf Tracks (50m)', 'Custom Rig Suspension Systems', 'Explosive Power Radar Tracking']
  },
  {
    id: 'hiit',
    title: 'Metabolic Conditioning (HIIT)',
    category: 'Cardiovascular Burn',
    description: 'High-intensity interval protocols combining self-powered curved treadmills, air bikes, and rowing ergometers mapped to heart-rate zone monitors for premium lipid-oxidation results.',
    duration: '8-Week Target Blast',
    intensity: 'Extreme',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=600',
    highlights: ['Zone 5 Stamina Threshold', 'EPOC Calorimetric Burn', 'Heart-Rate Tracking Wearables'],
    features: ['Polar H10 Live Display HUD', 'Skillrun Curved Woodways', 'Infrared Thermographic Sweat Analyzers']
  },
  {
    id: 'recovery',
    title: 'Active Recovery & Bio-Optimization',
    category: 'Longevity & Health',
    description: 'Regenerate your nervous system inside our state-of-the-art cold plunge pools, infrared volcanic saunas, zero-gravity compression suites, and mobility alignment coaching.',
    duration: 'Weekly Refresh',
    intensity: 'Medium',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=600',
    highlights: ['Vagus Nerve Hydrothermal', 'Hyperbaric Oxygen Flow', 'Fascia Tool Scraping'],
    features: ['Sub-zero Plunge Baths (3°C / 37°F)', 'Full-Spectrum Custom infrared cabin', 'Compression boots lounge access']
  },
  {
    id: 'coaching',
    title: 'Bio-Individual Nutrition & Hormonal Alignment',
    category: 'Nutrition & Diagnostics',
    description: 'A comprehensive medical-grade metabolic profiling service matching micronutrient timing, gut health optimization, and hormonal data sets to your physical outputs.',
    duration: '6-Month Cohort',
    intensity: 'Medium',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=600',
    highlights: ['Custom Gut Microbe Profiling', 'Macro Cycling Frameworks', 'Cortisol Stress Diagnostics'],
    features: ['Blood-Biomarker Consultation', 'AERA Prepared Meal Box Deliveries', 'Continuous Glucose Tracker (CGM) Syncing']
  }
];

export const TRAINERS: Trainer[] = [
  {
    id: 'marcus',
    name: "Marcus 'Titan' Vance",
    role: "Director of Athletic Performance",
    bio: "Former Olympic weightlifting contender with 16+ years coaching professional combat athletes and national lifters. Marcus specializes in speed-force conversion and heavy strength diagnostics.",
    image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=500",
    specialties: ['Force Velocity Profiling', 'Olympic Weightlifting', 'CNS Restructuring'],
    certifications: ['USAW National Coach L2', 'CSCS *D', 'BS Exercise Science'],
    social: { instagram: '@titan_vance', linkedin: 'marcus-vance-cscs' }
  },
  {
    id: 'aria',
    name: "Dr. Aria Sterling",
    role: "Lead Physiotherapist & Biomechanics Engineer",
    bio: "Combining a doctorate in sports biomechanics with field-level corrective sports therapy, Aria designed AERA's signature joint longevity and structural symmetry standards.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=500",
    specialties: ['Corrective Exercise Biomechanics', 'Myofascial Dry Needling', 'Postural Restoration'],
    certifications: ['DPT (Doctor of Physical Therapy)', 'PRT Certified', 'FMS Level 2'],
    social: { instagram: '@dr_ariasterling', twitter: '@sterling_physio' }
  },
  {
    id: 'zackary',
    name: "Zackary 'Blade' Reynolds",
    role: "Elite Hypertrophy Catalyst & Physiologist",
    bio: "Zackary has coached over 30 IFBB professional athletes and physique models. He champions evidence-guided sarcoplasmic hypertrophy methods utilizing optimized mechanical stress angles.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=500",
    specialties: ['Contest Prep & Peak Optimization', 'Advanced Hypertrophy Splits', 'Metabolic Damage Rehab'],
    certifications: ['MSc Exercise Physiology', 'ISSA Elite Trainer', 'Certified Sports Nutritionist'],
    social: { instagram: '@blade_reynolds', twitter: '@reynolds_science' }
  },
  {
    id: 'sarah',
    name: "Sarah Lin",
    role: "Master Flow & Advanced Recovery Advisor",
    bio: "Sarah bridges the gap between intense central nervous system loading and longevity healing, helping busy executives find mental focus while unlocking elastic core joint mobility.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=500",
    specialties: ['Active Neural Stretching', 'Fascial Release Loops', 'Breathwork & Vagus Stimulation'],
    certifications: ['E-RYT 500 Yoga Alliance', 'FST Stretch Specialist', 'Oxygen Advantage Coach'],
    social: { instagram: '@sarahlin_flow', linkedin: 'sarah-lin-yoga' }
  }
];

export const TRANSFORMATIONS: Transformation[] = [
  {
    id: 'michael',
    name: 'Michael R.',
    age: 34,
    duration: '24 Weeks',
    metric: 'Body Reconfiguration',
    beforeMetric: '215 lbs @ 24% BF',
    afterMetric: '198 lbs @ 9.5% BF',
    beforeImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600', // Portraying athletic struggle/journey
    afterImage: 'https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?auto=format&fit=crop&q=80&w=600', // Realizing modern conditioning
    quote: 'At AERA, I did not just lose fat. Under their biomechanics team, my chronic lower back issues disappeared and I set a lifetime deadlift record of 500 lbs.',
    programUsed: 'Elite Strength & Conditioning'
  },
  {
    id: 'elena',
    name: 'Elena K.',
    age: 28,
    duration: '16 Weeks',
    metric: 'Athletic Conditioning & Tone',
    beforeMetric: '158 lbs @ 31% BF',
    afterMetric: '139 lbs @ 18% BF',
    beforeImage: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=600',
    afterImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=600',
    quote: 'The coaching is obsessive. The trainers do not look at their phone; they monitor my force output indicators in real-time. Unmatched elite luxury experience.',
    programUsed: 'Metabolic Conditioning (HIIT)'
  },
  {
    id: 'david',
    name: 'David L.',
    age: 42,
    duration: '32 Weeks',
    metric: 'Re-inventing Executive Performance',
    beforeMetric: '185 lbs (Weak Lift)',
    afterMetric: '195 lbs (High Muscle Density)',
    beforeImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600',
    afterImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600',
    quote: 'My business decisions became sharper within a month of using the active recovery saunas, custom bio-nutrition hacks, and high-intensity resistance models.',
    programUsed: 'Hypertrophy & Aesthetics'
  }
];

export const PLANS: Plan[] = [
  {
    id: 'basic',
    name: 'Onyx Access',
    price: '$149',
    billingPeriod: 'per month',
    tagline: 'Establish your foundation in elite physical training',
    features: [
      'Unrestricted 24/7 access to executive training floor',
      'Advanced Olympic weightlifting platforms',
      'Premium lock bays, steam shower & towel services',
      'Initial 3D Body Composition & Biometric analysis',
      'Complimentary smart locker setup'
    ],
    highlighted: false,
    accentColor: 'silver'
  },
  {
    id: 'pro',
    name: 'Apex Club',
    price: '$249',
    billingPeriod: 'per month',
    tagline: 'Our highly complete performance tier with wellness access',
    features: [
      'All Onyx Access tiers included',
      'Unlimited reservation of high-performance recovery block classes',
      'Full access to Cold Plunge pools and Volcanic Infrared Saunas',
      'Monthly physical biomechanical evaluation & feedback',
      'Up to 12 scheduled luxury sports drink credits at apex fuel lounge',
      '1 dedicated personalized consultation with our physiological team'
    ],
    highlighted: true,
    accentColor: 'orange'
  },
  {
    id: 'elite',
    name: 'AERA Signature',
    price: '$399',
    billingPeriod: 'per month',
    tagline: 'Engineered for dedicated athletes seeking precision coaching',
    features: [
      'All Apex Club amenities included',
      '3 dedicated 1-on-1 performance personal coaching sessions monthly',
      'Continuous metabolic advice & custom meal program guides',
      'Hyperbaric oxygen chamber & compression boot sessions (4x monthly)',
      'Free high-capacity sports locker with permanent priority booking',
      'Personalized biometric dashboard with wearable device data syncing'
    ],
    highlighted: false,
    accentColor: 'blue'
  },
  {
    id: 'vip',
    name: 'VIP Bioathlete Private',
    price: '$799',
    billingPeriod: 'per month',
    tagline: 'Absolute, unrestricted 1-on-1 human optimization program',
    features: [
      'Comprehensive 24/7 private physical access and coaching advisor team',
      'Unlimited 1-on-1 personal training with Director of Athletic Performance',
      'Weekly blood-biomarker assessments & stress hormone reviews',
      'Daily custom meal plan deliveries made at home or office',
      'Unrestricted VIP priority lounge access with direct physiotherapist care',
      'Complimentary access for up to 3 guests per workout'
    ],
    highlighted: false,
    accentColor: 'orange'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal1',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600',
    caption: 'The Onyx Rig & Free Weight Bay',
    category: 'Facility'
  },
  {
    id: 'gal2',
    imageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=600',
    caption: 'Volcanic Dry Infrared Sauna Rooms',
    category: 'Recovery'
  },
  {
    id: 'gal3',
    imageUrl: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&q=80&w=600',
    caption: 'Executive Conditioning Turf Track',
    category: 'Facility'
  },
  {
    id: 'gal4',
    imageUrl: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=600',
    caption: 'Cryotherapy and Subzero Plunge Pools',
    category: 'Recovery'
  },
  {
    id: 'gal5',
    imageUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=600',
    caption: 'Apex Fuel Lounge & Social Rig',
    category: 'Lounge'
  },
  {
    id: 'gal6',
    imageUrl: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80&w=600',
    caption: 'Elite Heavy Weight Rig and Boxing Decs',
    category: 'Combat'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    clientName: 'Adrian Thorne',
    role: 'Managing Partner, Thorne Capital Group',
    rating: 5,
    feedback: 'AERA is not simply a gym, it is an athletic sanctuary. The customized biometric profiling and cryogenic saunas have added a quantifiable level of endurance both on the gym floor and in the boardroom.',
    avatarImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 't2',
    clientName: 'Kassandra Vance',
    role: 'Elite Masters Triathlete & Biologist',
    rating: 5,
    feedback: 'The bio-recovery facilities alone are worth triple the fee. Immersible subzero pools, infrared cabins, and structural movement feedback from Dr. Sterling literally saved my shoulder preparation for national finals.',
    avatarImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 't3',
    clientName: 'Julian Hayes',
    role: 'Creative Director & Fashion Innovator',
    rating: 5,
    feedback: 'Sensory satisfaction meets sports-tech powerhouse. The custom lighting cues, precise heavy gear, clean architectural spacing, and incredible atmosphere make training feel like an immersive cinema experience.',
    avatarImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  }
];
