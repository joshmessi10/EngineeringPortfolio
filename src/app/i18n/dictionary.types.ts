import {
  AreaId,
  LinkKind,
  ProjectStatus,
  ProjectType,
  TechGroupKey,
} from '../models/project.model';
import { ExperienceKind } from '../models/experience.model';

export type Lang = 'es' | 'en';

export interface Highlight {
  value: string;
  label: string;
}

export interface GalleryText {
  alt: string;
  caption: string;
}

export interface ProjectContent {
  short: string;
  overview: string;
  challenge: string;
  solution: string;
  features: string[];
  architecture: string;
  contribution: string;
  highlights: Highlight[];
  gallery: Record<string, GalleryText>;
}

export interface ExperienceEntryText {
  period: string;
  title: string;
  org: string;
  description: string;
  bullets: string[];
  note?: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    projects: string;
    experience: string;
    skills: string;
    contact: string;
    menu: string;
    language: string;
    theme: string;
    skip: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    meta: {
      location: string;
      degree: string;
      focus: string;
      status: string;
    };
    ctaProjects: string;
    ctaContact: string;
    profileCaption: string;
  };
  focus: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
    areas: Record<AreaId, { title: string; description: string }>;
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    filters: Record<AreaId, string>;
    showingPrefix: string;
    projectSingular: string;
    projectPlural: string;
    viewDetails: string;
    collapse: string;
    typeLabels: Record<ProjectType, string>;
    statusLabels: Record<ProjectStatus, string>;
    sections: {
      overview: string;
      challenge: string;
      solution: string;
      features: string;
      architecture: string;
      contribution: string;
      technologies: string;
      gallery: string;
      resources: string;
      highlights: string;
      role: string;
      objectives: string;
    };
    linkLabels: Record<LinkKind, string>;
    linkShortLabels: Record<LinkKind, string>;
    contributionCollaborative: string;
    contributionSolo: string;
    teamLabel: string;
    roleLabel: string;
    responsibilitiesLabel: string;
    skillsAppliedLabel: string;
    impactLabel: string;
    addScreenshot: string;
    expectedFile: string;
    noProjects: string;
    close: string;
    prev: string;
    next: string;
    lightboxLabel: string;
    techGroupLabels: Record<TechGroupKey, string>;
    flowLabel: string;
    emptyAreaHint: string;
  };
  projectContent: Record<string, ProjectContent>;
  experience: {
    eyebrow: string;
    title: string;
    description: string;
    kindLabels: Record<ExperienceKind, string>;
    entries: Record<string, ExperienceEntryText>;
  };
  skills: {
    eyebrow: string;
    title: string;
    description: string;
    titles: Record<string, string>;
    softSkills: Record<string, string>;
    relatedTo: string;
    usedIn: string;
    noProjects: string;
    hint: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    email: string;
    github: string;
    linkedin: string;
    cta: string;
    availability: string;
    location: string;
    responseNote: string;
  };
  footer: {
    sections: string;
    connect: string;
    rights: string;
    backToTop: string;
    builtWith: string;
  };
}
