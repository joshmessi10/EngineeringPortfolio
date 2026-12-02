import { SkillGroup } from '../models/skill.model';

export const SKILLS: SkillGroup[] = [
  {
    id: 'languages',
    items: [
      {
        name: 'Python',
        projects: [
          'kafe-reloaded',
          'laundrox',
          'chess-online',
          'safekitchen',
          'salsas-wings',
          'app-predicciones-mundial',
        ],
      },
      {
        name: 'TypeScript',
        projects: ['rallys-motos', 'cb-colombia'],
      },
      {
        name: 'JavaScript',
        projects: ['activebreak', 'laundrox', 'kafe-reloaded', 'salsas-wings'],
      },
      {
        name: 'C++',
        projects: [
          'rover',
          'line-following-robot',
          'self-balancing-robot',
          'micromouse',
          'laundrox',
        ],
      },
      {
        name: 'Java',
        projects: ['kafe-reloaded', 'smartwallet'],
      },
      {
        name: 'SQL',
        projects: ['chess-online', 'rallys-motos', 'salsas-wings', 'app-predicciones-mundial'],
      },
    ],
  },
  {
    id: 'frameworks',
    items: [
      {
        name: 'React',
        projects: [
          'laundrox',
          'chess-online',
          'kafe-reloaded',
          'rallys-motos',
          'cb-colombia',
          'salsas-wings',
          'app-predicciones-mundial',
        ],
      },
      {
        name: 'FastAPI',
        projects: [
          'laundrox',
          'chess-online',
          'kafe-reloaded',
          'salsas-wings',
          'app-predicciones-mundial',
        ],
      },
      {
        name: 'Django / DRF',
        projects: ['rallys-motos'],
      },
      {
        name: 'React Router',
        projects: [
          'chess-online',
          'rallys-motos',
          'cb-colombia',
          'salsas-wings',
          'app-predicciones-mundial',
        ],
      },
      {
        name: 'Tailwind CSS',
        projects: ['rallys-motos', 'cb-colombia', 'app-predicciones-mundial'],
      },
      {
        name: 'Vite',
        projects: [
          'laundrox',
          'chess-online',
          'cb-colombia',
          'salsas-wings',
          'app-predicciones-mundial',
        ],
      },
    ],
  },
  {
    id: 'soft',
    items: [
      { name: 'Communication', projects: [] },
      { name: 'Teamwork', projects: [] },
      { name: 'Problem solving', projects: [] },
      { name: 'Ownership', projects: [] },
      { name: 'Adaptability', projects: [] },
      { name: 'Technical documentation', projects: [] },
    ],
  },
];
