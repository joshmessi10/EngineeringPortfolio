import { ExperienceEntry } from '../models/experience.model';

export const EXPERIENCE: ExperienceEntry[] = [
  { id: 'laundrox', kind: 'work' },
  { id: 'rallys', kind: 'work' },
  { id: 'cb-colombia', kind: 'work' },
  { id: 'kafe', kind: 'research' },
  { id: 'salsas-wings', kind: 'work' },
  {
    id: 'ieee-colcom',
    kind: 'publication',
    link: { label: 'IEEE Xplore', url: 'https://ieeexplore.ieee.org/document/10334255' },
  },
  { id: 'leadership', kind: 'leadership' },
  { id: 'education-electronics', kind: 'education' },
  { id: 'education-cs-ai', kind: 'education' },
  { id: 'award', kind: 'award' },
];

export const EXPERIENCE_ORDER: ExperienceEntry[] = EXPERIENCE;
