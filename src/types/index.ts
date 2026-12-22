export interface ArchitecturalModel {
  id: string;
  name: string;
  tagline: string;
  category: "Dwelling" | "Studio" | "Retreat";
  footprintM2: number;
  footprintSqFt: number;
  dimensions: string;
  bedrooms: number;
  bathrooms: number;
  ceilingHeight: string;
  uValue: string;
  fabricationWeeks: number;
  basePrice: string;
  description: string;
  heroImage: string;
  interiorImage: string;
  floorplanZones: {
    name: string;
    area: string;
    x: number;
    y: number;
    width: number;
    height: number;
    features: string[];
  }[];
  specifications: {
    label: string;
    value: string;
  }[];
}

export interface FinishOption {
  id: string;
  name: string;
  material: string;
  origin: string;
  tone: string;
  colorHex: string;
  textureNote: string;
  maintenanceYears: string;
  carbonScore: string;
}

export interface ProjectWork {
  id: string;
  title: string;
  category: "Dwellings" | "Studios" | "Retreats";
  location: string;
  coordinates: string;
  year: string;
  area: string;
  image: string;
  architectNote: string;
  materials: string[];
  highlights: string[];
}

export interface ProcessStage {
  step: string;
  title: string;
  subtitle: string;
  duration: string;
  description: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
}

export interface MaterialItem {
  id: string;
  name: string;
  grade: string;
  origin: string;
  thermalScore: string;
  sustainability: string;
  description: string;
  image: string;
  tactileProperties: string[];
}

export interface JournalArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  author: string;
  image: string;
}

export interface CommissionConfig {
  modelId: string;
  finishId: string;
  glazingType: "Triple Low-E Acoustic" | "Quadruple Alpine Passiv";
  foundationType: "Helical Ground Piles (Low Impact)" | "Recycled Concrete Slab";
  offGridEnergy: boolean;
  name: string;
  email: string;
  phone: string;
  siteLocation: string;
  targetTimeline: string;
  notes: string;
}

