export type AreaId = 'software' | 'ai' | 'web' | 'embedded' | 'cloud' | 'devtools';

export type ProjectType = 'personal' | 'academic' | 'professional';

export type ProjectStatus = 'complete' | 'prototype' | 'partial';

export type LinkKind = 'repo' | 'demo' | 'docs' | 'marketplace' | 'paper';

export type TechGroupKey =
  | 'frontend'
  | 'backend'
  | 'data'
  | 'ai'
  | 'embedded'
  | 'hardware'
  | 'integration'
  | 'tooling'
  | 'testing'
  | 'deploy'
  | 'control'
  | 'security'
  | 'ui';

export interface ProjectLink {
  kind: LinkKind;
  url: string;
}

export interface TechGroup {
  key: TechGroupKey;
  items: string[];
}

export interface GallerySlot {
  id: string;
  file: string;
  aspect: '16:10' | '16:9' | '4:3' | '1:1' | '9:16';
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  type: ProjectType;
  status: ProjectStatus;
  areas: AreaId[];
  collaborators: string[];
  tech: string[];
  techGroups: TechGroup[];
  links: ProjectLink[];
  flow: string[];
  gallery: GallerySlot[];
}

export const AREA_ORDER: AreaId[] = ['software', 'ai', 'web', 'embedded', 'cloud', 'devtools'];

export const ALL_FILTER = 'all' as const;
export type FilterId = typeof ALL_FILTER | AreaId;

export const PROJECT_IMAGES_BASE = 'images/projects';
