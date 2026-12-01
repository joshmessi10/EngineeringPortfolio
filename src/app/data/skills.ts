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
        name: 'JavaScript',
        projects: [
          'fromzero',
          'activebreak',
          'dijkstra-web',
          'laundrox',
          'kafe-reloaded',
          'salsas-wings',
        ],
      },
      { name: 'TypeScript', projects: ['rallys-motos', 'cb-colombia'] },
      { name: 'Java', projects: ['kafe-reloaded', 'smartwallet'] },
      { name: 'C', projects: ['minisumo', 'line-following-robot'] },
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
      { name: 'Kotlin', projects: ['coindetector', 'smartwallet'] },
      { name: 'C#', projects: ['kuro-obi'] },
      {
        name: 'SQL',
        projects: ['chess-online', 'rallys-motos', 'salsas-wings', 'app-predicciones-mundial'],
      },
    ],
  },
  {
    id: 'frontend',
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
        name: 'Vite',
        projects: [
          'laundrox',
          'chess-online',
          'cb-colombia',
          'salsas-wings',
          'app-predicciones-mundial',
        ],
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
      { name: 'HTML5', projects: ['fromzero', 'dijkstra-web', 'activebreak'] },
      { name: 'CSS3', projects: ['fromzero', 'dijkstra-web', 'activebreak'] },
      { name: 'Context API', projects: ['chess-online'] },
    ],
  },
  {
    id: 'backend',
    items: [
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
      { name: 'Django', projects: ['rallys-motos'] },
      { name: 'Django REST Framework', projects: ['rallys-motos'] },
      {
        name: 'REST APIs',
        projects: [
          'laundrox',
          'chess-online',
          'rallys-motos',
          'salsas-wings',
          'app-predicciones-mundial',
        ],
      },
      { name: 'WebSockets', projects: ['chess-online', 'rover'] },
      {
        name: 'JWT',
        projects: ['chess-online', 'rallys-motos', 'salsas-wings', 'app-predicciones-mundial'],
      },
      {
        name: 'SQLModel / SQLAlchemy',
        projects: ['chess-online', 'salsas-wings', 'app-predicciones-mundial'],
      },
      {
        name: 'Pydantic',
        projects: ['laundrox', 'chess-online', 'salsas-wings', 'app-predicciones-mundial'],
      },
      { name: 'Node.js / Express', projects: [] },
    ],
  },
  {
    id: 'ai',
    items: [
      { name: 'TensorFlow', projects: ['activebreak'] },
      { name: 'TensorFlow.js', projects: ['activebreak'] },
      { name: 'MoveNet', projects: ['activebreak'] },
      { name: 'OpenCV', projects: ['coindetector'] },
      { name: 'Computer Vision', projects: ['activebreak', 'coindetector'] },
      { name: 'Machine Learning', projects: ['kafe-reloaded'] },
      { name: 'Deep Learning', projects: ['kafe-reloaded'] },
      { name: 'NumPy', projects: ['kafe-reloaded'] },
      { name: 'Scikit-learn', projects: [] },
      { name: 'Pandas', projects: [] },
    ],
  },
  {
    id: 'compilers',
    items: [
      { name: 'ANTLR', projects: ['kafe-reloaded'] },
      { name: 'DSL Design', projects: ['kafe-reloaded'] },
      { name: 'Lexer', projects: ['kafe-reloaded'] },
      { name: 'Parser', projects: ['kafe-reloaded'] },
      { name: 'Compiler Design', projects: ['kafe-reloaded'] },
      { name: 'Formal Grammars', projects: ['kafe-reloaded'] },
    ],
  },
  {
    id: 'cloud',
    items: [
      { name: 'AWS', projects: [] },
      { name: 'Kinesis', projects: [] },
      { name: 'Lambda', projects: [] },
      { name: 'Spark', projects: [] },
      { name: 'Glue', projects: [] },
      { name: 'Google Cloud', projects: [] },
      { name: 'Docker', projects: ['salsas-wings'] },
      { name: 'Render', projects: ['laundrox', 'chess-online', 'cb-colombia', 'salsas-wings'] },
    ],
  },
  {
    id: 'databases',
    items: [
      {
        name: 'PostgreSQL',
        projects: ['chess-online', 'rallys-motos', 'salsas-wings', 'app-predicciones-mundial'],
      },
      { name: 'MongoDB', projects: ['laundrox', 'smartwallet'] },
      {
        name: 'SQLite',
        projects: ['activebreak', 'safekitchen', 'salsas-wings', 'app-predicciones-mundial'],
      },
    ],
  },
  {
    id: 'embedded',
    items: [
      { name: 'ESP32', projects: ['laundrox', 'rover', 'safekitchen'] },
      { name: 'STM32', projects: ['line-following-robot'] },
      { name: 'Arduino', projects: ['self-balancing-robot', 'micromouse'] },
      { name: 'Raspberry Pi', projects: ['safekitchen'] },
      { name: 'nRF51822', projects: ['smartwallet'] },
      { name: 'BLE', projects: ['smartwallet', 'micromouse'] },
      { name: 'MQTT', projects: ['safekitchen'] },
      {
        name: 'GPIO / PWM',
        projects: ['laundrox', 'line-following-robot', 'self-balancing-robot', 'rover'],
      },
      { name: 'Sensors & firmware', projects: ['laundrox', 'safekitchen', 'rover', 'minisumo'] },
    ],
  },
  {
    id: 'tools',
    items: [
      { name: 'Altium Designer', projects: ['smartwallet'] },
      { name: 'KiCad', projects: [] },
      { name: 'MATLAB', projects: [] },
      { name: 'Android Studio', projects: ['smartwallet'] },
      { name: 'VS Code', projects: ['kafe-reloaded'] },
      {
        name: 'Git / GitHub',
        projects: ['kafe-reloaded', 'activebreak', 'chess-online', 'fromzero'],
      },
      { name: 'Linux', projects: ['rallys-motos'] },
      { name: 'Node-RED', projects: ['safekitchen'] },
      { name: 'Unity', projects: ['kuro-obi'] },
    ],
  },
  {
    id: 'software-engineering',
    items: [
      { name: 'OOP', projects: ['fromzero', 'kuro-obi'] },
      { name: 'MVC', projects: ['fromzero'] },
      {
        name: 'Layered Architecture',
        projects: ['laundrox', 'salsas-wings', 'app-predicciones-mundial'],
      },
      { name: 'Design Patterns', projects: ['kuro-obi'] },
      {
        name: 'Finite State Machines',
        projects: ['fromzero', 'minisumo', 'micromouse', 'kuro-obi'],
      },
      {
        name: 'API Design',
        projects: ['laundrox', 'chess-online', 'rallys-motos', 'app-predicciones-mundial'],
      },
      { name: 'Database Modeling', projects: ['laundrox', 'chess-online', 'salsas-wings'] },
      { name: 'System Integration', projects: ['laundrox', 'safekitchen', 'smartwallet'] },
    ],
  },
];
