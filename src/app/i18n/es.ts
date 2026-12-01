import { Dictionary } from './dictionary.types';

export const ES: Dictionary = {
  meta: {
    title: 'Josh López — Engineering Portfolio',
    description:
      'Portafolio de ingeniería de Josh López: software, inteligencia artificial, sistemas en tiempo real, embebidos e IoT.',
  },
  nav: {
    home: 'Inicio',
    projects: 'Proyectos',
    experience: 'Experiencia',
    skills: 'Habilidades',
    contact: 'Contacto',
    menu: 'Menú',
    language: 'Idioma',
    skip: 'Saltar al contenido',
  },
  hero: {
    eyebrow: 'Ingeniería Electrónica · Software · IA',
    title: 'Construyo tecnología que conecta software,',
    titleAccent: 'inteligencia y el mundo real.',
    description:
      'Soy Josh López, Ingeniero Electrónico y desarrollador de software. Diseño y construyo soluciones que abarcan desde aplicaciones y arquitecturas de software hasta inteligencia artificial, sistemas conectados y herramientas de ingeniería.',
    meta: {
      location: 'Bogotá, Colombia',
      degree: 'Ingeniería Electrónica — Cum Laude',
      focus: 'Computer Science & Artificial Intelligence',
      status: 'Open to Opportunities',
    },
    ctaProjects: 'Explorar proyectos',
    ctaContact: 'Contactarme',
    profileAlt: 'Fotografía profesional de Josh López',
    profileCaption: 'Josh Sebastián López Murcia',
    imagePlaceholder: 'ADD PHOTO',
    imageHint: 'Coloca tu foto en public/images/profile/josh-lopez.webp',
    note: 'Mi formación me permite abordar problemas desde distintas perspectivas: software, algoritmos, datos y hardware. Disfruto los proyectos que integran disciplinas para convertir ideas en sistemas funcionales.',
  },
  focus: {
    eyebrow: 'Áreas de ingeniería',
    title: 'Un perfil que cruza disciplinas.',
    description:
      'Trabajo en distintas capas de la ingeniería. Elige un área para explorar los proyectos relacionados.',
    cta: 'Ver proyectos',
    areas: {
      software: {
        title: 'Software Engineering',
        description: 'Arquitectura, backend, aplicaciones y diseño de sistemas.',
      },
      ai: {
        title: 'AI & Machine Learning',
        description: 'Visión por computador, modelos, deep learning y agentes.',
      },
      web: {
        title: 'Web Applications & Real-Time',
        description: 'Interfaces, APIs y sistemas que sincronizan estado en tiempo real.',
      },
      embedded: {
        title: 'Embedded Systems & IoT',
        description: 'Firmware, sensores, control y hardware conectado.',
      },
      cloud: {
        title: 'Cloud & Data Engineering',
        description: 'Pipelines, despliegue e infraestructura de datos.',
      },
      devtools: {
        title: 'Developer Tools & Languages',
        description: 'Compiladores, DSLs, asistentes y herramientas de programación.',
      },
    },
  },
  projects: {
    eyebrow: 'Catálogo interactivo',
    title: 'Projects & Engineering Work.',
    description:
      'Explora proyectos construidos en diferentes áreas de la ingeniería, desde aplicaciones inteligentes y herramientas de software hasta sistemas embebidos e integración de hardware.',
    allProjects: 'Todos los proyectos',
    filters: {
      all: 'Todos los proyectos',
      software: 'Software Engineering',
      ai: 'AI & Machine Learning',
      web: 'Web & Tiempo Real',
      embedded: 'Embebidos & IoT',
      cloud: 'Cloud & Data',
      devtools: 'Developer Tools',
    },
    showingPrefix: 'Mostrando',
    projectSingular: 'proyecto',
    projectPlural: 'proyectos',
    viewDetails: 'Ver detalles',
    collapse: 'Cerrar detalles',
    typeLabels: {
      personal: 'Personal',
      academic: 'Académico',
      professional: 'Profesional',
    },
    statusLabels: {
      complete: 'Completo',
      prototype: 'Prototipo',
      partial: 'Parcial',
    },
    sections: {
      overview: 'Overview',
      challenge: 'Challenge',
      solution: 'Solution & Implementation',
      features: 'Key Features',
      architecture: 'Architecture',
      contribution: 'My Contribution',
      technologies: 'Technologies',
      gallery: 'Screenshots & Gallery',
      resources: 'Resources',
      highlights: 'Highlights',
    },
    linkLabels: {
      repo: 'Repositorio',
      demo: 'Demo',
      docs: 'Documentación',
      marketplace: 'Extensión VS Code',
      paper: 'Publicación',
    },
    contributionCollaborative: 'Proyecto colaborativo con',
    contributionSolo: 'Trabajo individual',
    teamLabel: 'Equipo',
    addScreenshot: 'AGREGAR CAPTURA',
    expectedFile: 'Archivo esperado',
    noProjects: 'No hay proyectos en esta área todavía.',
    close: 'Cerrar',
    prev: 'Anterior',
    next: 'Siguiente',
    lightboxLabel: 'Vista ampliada de la imagen',
    techGroupLabels: {
      frontend: 'Frontend',
      backend: 'Backend',
      data: 'Datos',
      ai: 'IA / ML',
      embedded: 'Embebidos',
      hardware: 'Hardware',
      integration: 'Integración',
      tooling: 'Herramientas',
      testing: 'Testing',
      deploy: 'Despliegue',
      control: 'Control & Algoritmos',
      security: 'Seguridad',
      ui: 'UI / UX',
    },
    flowLabel: 'Flujo del sistema',
    emptyAreaHint: 'Elige otra área para ver más proyectos.',
  },
  projectContent: {
    'kafe-reloaded': {
      short:
        'Ecosistema de lenguaje, Machine Learning y Deep Learning construido desde cero con ANTLR y Python.',
      overview:
        'KAFE Reloaded es la evolución de KAFE, un DSL académico creado para aprender y construir soluciones de inteligencia artificial. Integra un compilador propio, bibliotecas numéricas, Machine Learning, Deep Learning y un asistente dentro de VS Code.',
      challenge:
        'Enseñar conceptos de IA y programación funcional sin depender de frameworks pesados, manteniendo un lenguaje formal, un compilador real y un ecosistema coherente de bibliotecas.',
      solution:
        'Se diseñó una gramática con ANTLR4, un lexer/parser, un intérprete y bibliotecas especializadas: NUMK, PARDOS, MACHINE, GESHA, MATH, PLOT, FILES, KAGGLE y HF. Se añadió una extensión de VS Code con Tutor y Code, además de documentación técnica publicada.',
      features: [
        'DSL con gramática formal, lexer, parser, compilador e intérprete.',
        'NUMK para álgebra lineal y operaciones numéricas.',
        'MACHINE con modelos de ML y métricas de evaluación.',
        'GESHA: Deep Learning desde cero sobre NUMK.',
        'PARDOS para DataFrames/CSV; KAGGLE y HF para datasets.',
        'KAFE Tutor: ciclo Propose → Review → Apply → Execute.',
        'KAFE Code: control y estructuración de agentes de desarrollo.',
        'Extensión integrada y publicada en VS Code Marketplace.',
      ],
      architecture:
        'El playground web compila y ejecuta programas KAFE; el core en Python resuelve gramática e interpretación; las bibliotecas encapsulan cálculo numérico, ML y DL; la extensión de VS Code expone Tutor y Code.',
      contribution:
        'Proyecto colaborativo desarrollado con Karen Castañeda y Franklin González. La ficha documenta el ecosistema completo sin atribuir módulos individuales.',
      highlights: [
        { value: '2.0', label: 'versión del DSL' },
        { value: '9', label: 'bibliotecas' },
        { value: 'VS Code', label: 'extensión publicada' },
      ],
      gallery: {
        playground: {
          alt: 'Compilador web de KAFE',
          caption: 'Playground web para compilar y ejecutar programas KAFE.',
        },
        machine: {
          alt: 'Modelos de Machine Learning',
          caption: 'Catálogo de modelos de MACHINE y métricas de evaluación.',
        },
        gesha: {
          alt: 'GESHA Deep Learning',
          caption: 'Arquitecturas Sequential y Functional construidas sobre NUMK.',
        },
        tutor: {
          alt: 'KAFE Tutor en VS Code',
          caption: 'Asistente con revisión humana y aplicación controlada de cambios.',
        },
        extension: {
          alt: 'Extensión publicada',
          caption: 'Extensión de KAFE en el VS Code Marketplace.',
        },
      },
    },
    laundrox: {
      short:
        'Sistema full-stack e IoT para operar, monitorear y cobrar lavanderías de autoservicio.',
      overview:
        'Laundrox conecta un kiosco de autoservicio, un backend de gestión y dispositivos ESP32 instalados en lavadoras y secadoras. El usuario paga, la máquina se activa y el sistema verifica la operación real mediante un sensor de corriente.',
      challenge:
        'Coordinar pagos, sesiones y control físico de equipos reales, evitando dobles cobros y distinguiendo entre una orden enviada y una máquina que realmente está funcionando.',
      solution:
        'Backend FastAPI con sesiones, pagos Bold, comandos y un scheduler; firmware ESP32 con relé y sensor ZMCT103C que calcula RMS y reporta estado; kiosco React y panel admin para configurar dispositivos.',
      features: [
        'Kiosco de autoservicio con selección de máquina y pago.',
        'Pago Bold con webhook y reclamación atómica de pagos.',
        'Control de relé por GPIO 33 y lectura de corriente en GPIO 32.',
        'Cálculo RMS con histéresis para detectar operación real.',
        'Scheduler de apagado automático con límites de 60 y 90 minutos.',
        'Panel administrativo para descubrir, configurar y activar equipos.',
        'Firmware unificado para lavadoras y secadoras con Preferences/NVS.',
      ],
      architecture:
        'React (kiosco + admin) → REST/JSON → FastAPI (sesiones, pagos, comandos, scheduler) → MongoDB → ESP32 (relé, sensor y telemetría) → equipos físicos.',
      contribution:
        'Rol de Software/Hardware Engineer: frontend, backend, integración con ESP32, sensores, relés y adaptación de señal para equipos de lavandería.',
      highlights: [
        { value: '5', label: 'colecciones MongoDB' },
        { value: '13', label: 'endpoints REST' },
        { value: '60 s', label: 'ciclo del scheduler' },
      ],
      gallery: {
        kiosk: {
          alt: 'Kiosco de autoservicio',
          caption: 'Selección de máquina y pago desde el kiosco.',
        },
        admin: {
          alt: 'Panel administrativo',
          caption: 'Descubrimiento y configuración de dispositivos ESP32.',
        },
        live: {
          alt: 'Estado en vivo',
          caption: 'Tarjetas de máquinas: disponible, activada, en uso u offline.',
        },
        esp32: {
          alt: 'Montaje ESP32',
          caption: 'Relé, sensor de corriente y conexiones del dispositivo.',
        },
        pcb: {
          alt: 'PCB de adaptación',
          caption: 'Interfaz con optoacoplador para la señal de la lavadora.',
        },
        sensor: {
          alt: 'Sensor de corriente',
          caption: 'ZMCT103C midiendo el consumo real del equipo.',
        },
      },
    },
    activebreak: {
      short:
        'Aplicación de escritorio que analiza tu postura con visión por computador y promueve pausas activas.',
      overview:
        'ActiveBreak usa la webcam y MoveNet Lightning para detectar 17 puntos clave, clasificar la postura y recordarte pausas activas. Registra hábitos, estadísticas y recompensas de forma local.',
      challenge:
        'Ofrecer análisis postural en tiempo real sin enviar video a la nube, manteniendo privacidad, bajo consumo y persistencia local.',
      solution:
        'Electron con TensorFlow.js y MoveNet ejecuta inferencia local; SQLite3 guarda sesiones; bcrypt protege contraseñas; Chart.js visualiza estadísticas; IPC protege la comunicación entre procesos.',
      features: [
        'Detección postural en tiempo real con webcam.',
        'MoveNet Lightning con 17 puntos clave.',
        'Clasificación geométrica de la postura.',
        'Recordatorios y ejercicios guiados de pausas activas.',
        'Estadísticas, historial y gráficas interactivas.',
        'Exportación CSV y sistema de recompensas.',
        'Persistencia local con SQLite3 y contraseñas con bcrypt.',
      ],
      architecture:
        'Electron (renderer) → TensorFlow.js/MoveNet (inferencia local) → clasificación geométrica → SQLite3; Chart.js para visualización.',
      contribution: 'Proyecto colaborativo con Franklin González.',
      highlights: [
        { value: '17', label: 'puntos clave' },
        { value: 'Local', label: 'inferencia' },
        { value: 'CSV', label: 'exportación' },
      ],
      gallery: {
        login: {
          alt: 'Pantalla de inicio de sesión',
          caption: 'Autenticación local de la aplicación.',
        },
        correct: {
          alt: 'Postura correcta detectada',
          caption: 'Retroalimentación visual cuando la postura es correcta.',
        },
        incorrect: {
          alt: 'Postura incorrecta detectada',
          caption: 'Alerta cuando se detecta una postura inadecuada.',
        },
        breaks: {
          alt: 'Pausas activas',
          caption: 'Ejercicios guiados y recordatorios de descanso.',
        },
        stats: { alt: 'Estadísticas', caption: 'Historial y gráficas de postura.' },
        rewards: { alt: 'Recompensas', caption: 'Progresión y retos del usuario.' },
      },
    },
    'chess-online': {
      short:
        'Plataforma multijugador de ajedrez en tiempo real con matchmaking, amistades y WebSockets.',
      overview:
        'Chess Game Online permite jugar partidas en tiempo real con autenticación, cola de emparejamiento, sistema de amistades y sincronización de movimientos entre jugadores.',
      challenge:
        'Sincronizar partidas entre dos clientes, gestionar reconexiones y validar movimientos sin perder el estado de la partida.',
      solution:
        'Frontend en React con Context API y backend FastAPI con SQLModel; WebSockets para movimientos y estado; PostgreSQL para usuarios, amistades e historial; JWT para autenticación.',
      features: [
        'Registro e inicio de sesión con JWT.',
        'Perfiles y sistema de amistades.',
        'Matchmaking y cola de jugadores.',
        'Sincronización de movimientos por WebSockets.',
        'Reconexión de jugadores y validación de movimientos.',
        'Detección de jaque, jaque mate y tablas.',
        'Historial, estadísticas y modos Bullet, Blitz, Rapid y Classical.',
      ],
      architecture:
        'React + Vite → HTTP/WebSocket → FastAPI (auth, matchmaking, partidas) → PostgreSQL. El estado de la partida se mantiene sincronizado mediante WebSockets.',
      contribution: 'Proyecto colaborativo con Karen Castañeda.',
      highlights: [
        { value: '4', label: 'modos de juego' },
        { value: 'WS', label: 'tiempo real' },
        { value: 'JWT', label: 'autenticación' },
      ],
      gallery: {
        lobby: { alt: 'Lobby de ajedrez', caption: 'Lobby principal con acceso a partidas.' },
        matchmaking: {
          alt: 'Emparejamiento',
          caption: 'Cola de jugadores y matchmaking automático.',
        },
        game: { alt: 'Partida en curso', caption: 'Tablero sincronizado en tiempo real.' },
        stats: { alt: 'Estadísticas', caption: 'Historial y estadísticas del jugador.' },
      },
    },
    smartwallet: {
      short: 'Billetera inteligente con BLE, app Android, PCB propia y sensores de seguridad.',
      overview:
        'SmartWallet integra firmware, electrónica y aplicación móvil para detectar aperturas, caídas y desconexiones Bluetooth, además de consultar batería y estado del buzzer.',
      challenge:
        'Integrar firmware, diseño de PCB y app Android en un dispositivo compacto con conectividad BLE y alertas de seguridad.',
      solution:
        'Firmware sobre nRF51822 con BLE; PCB diseñada en Altium; app Android en Java/Kotlin; MongoDB Atlas para persistencia; diseño mecánico en Fusion 360.',
      features: [
        'Detección de apertura y cierre.',
        'Detección de caídas o movimientos anormales.',
        'Alerta por desconexión Bluetooth.',
        'Lectura de batería y estado del buzzer.',
        'Aplicación Android conectada por BLE.',
        'Diseño de PCB y diseño mecánico.',
      ],
      architecture:
        'nRF51822 (firmware + BLE) → app Android → MongoDB Atlas. La PCB integra alimentación, sensores y conectividad; el diseño mecánico se modeló en Fusion 360.',
      contribution: 'Trabajo individual.',
      highlights: [
        { value: 'BLE', label: 'conectividad' },
        { value: 'PCB', label: 'Altium' },
        { value: 'Fusion 360', label: 'diseño mecánico' },
      ],
      gallery: {
        pcb3d: { alt: 'PCB en 3D', caption: 'Render 3D de la PCB de SmartWallet.' },
        assembled: { alt: 'PCB ensamblada', caption: 'Prototipo electrónico ensamblado.' },
        android: { alt: 'Aplicación Android', caption: 'Interfaz móvil conectada por BLE.' },
        tests: { alt: 'Pruebas de firmware', caption: 'Validación de firmware y sensores.' },
      },
    },
    fromzero: {
      short: 'Simulador web de una máquina de garra modelada como máquina de estados finitos.',
      overview:
        'FromZero simula una máquina de garra con cinco zonas, sistema de intentos, controles WASD y captura de juguetes. Toda la lógica se modela como una FSM y se organiza con MVC.',
      challenge:
        'Modelar el comportamiento de una máquina de garra como una FSM clara, separando modelo, vista y controlador.',
      solution:
        'JavaScript con programación orientada a objetos y MVC; la FSM controla zonas, intentos, animación de la garra, captura y recarga automática.',
      features: [
        'Máquina de estados finitos.',
        'Cinco zonas: cuatro jugables y una de entrega.',
        'Sistema de intentos y recarga automática.',
        'Control mediante WASD.',
        'Animación de garra y captura de juguetes.',
        'Separación modelo–vista–controlador.',
      ],
      architecture:
        'Input WASD → FSM → modelo de la máquina → vista (animación) → zona de entrega. MVC separa la lógica de la representación.',
      contribution: 'Trabajo individual.',
      highlights: [
        { value: '5', label: 'zonas' },
        { value: 'FSM', label: 'lógica' },
        { value: 'MVC', label: 'arquitectura' },
      ],
      gallery: {
        game: { alt: 'Juego FromZero', caption: 'Vista general de la máquina de garra.' },
        claw: { alt: 'Animación de la garra', caption: 'Movimiento y captura de juguetes.' },
        zones: { alt: 'Zonas de juego', caption: 'Cuatro zonas jugables y zona de entrega.' },
      },
    },
    coindetector: {
      short:
        'App Android que detecta y cuenta monedas colombianas de 50, 100 y 200 pesos en tiempo real.',
      overview:
        'CoinDetector usa la cámara del dispositivo y OpenCV para detectar monedas colombianas, clasificarlas por proporción de radios y calcular el valor total.',
      challenge:
        'Detectar y clasificar monedas en tiempo real con iluminación variable, sin modelos entrenados y directamente en el dispositivo.',
      solution:
        'Kotlin + Android SDK + OpenCV: conversión a grises, Gaussian Blur, Hough Circle Transform y clasificación por proporción de radios tomando la moneda de 50 como referencia.',
      features: [
        'Captura de video en tiempo real.',
        'Detección de círculos con Hough Circle Transform.',
        'Clasificación por proporción de radios.',
        'Conteo por denominación de 50, 100 y 200 pesos.',
        'Cálculo de subtotales y valor total.',
      ],
      architecture:
        'Cámara → escala de grises → Gaussian Blur → Hough Circles → clasificación por radios → conteo y total.',
      contribution: 'Trabajo individual.',
      highlights: [
        { value: '3', label: 'denominaciones' },
        { value: 'OpenCV', label: 'visión' },
        { value: 'Real-time', label: 'cámara' },
      ],
      gallery: {
        detection: {
          alt: 'Detección de monedas',
          caption: 'Detección de círculos sobre la imagen de la cámara.',
        },
        counting: {
          alt: 'Conteo por denominación',
          caption: 'Conteo de monedas de 50, 100 y 200 pesos.',
        },
        total: { alt: 'Valor total', caption: 'Cálculo del valor total detectado.' },
      },
    },
    safekitchen: {
      short: 'Sistema IoT para detectar fugas de gas e incendios en entornos domésticos.',
      overview:
        'SafeKitchen monitorea gas, llama y temperatura con ESP32, procesa los datos en Raspberry Pi, publica en MQTT y envía alertas SMS y notificaciones en la nube.',
      challenge:
        'Integrar sensores de riesgo, comunicación MQTT, dashboard local y alertas SMS en un sistema confiable y de bajo costo.',
      solution:
        'ESP32 adquiere datos y publica por MQTT; Raspberry Pi ejecuta Node-RED y SQLite; Ubidots para monitoreo en la nube; Vonage para SMS.',
      features: [
        'Sensores de gas, llama y temperatura.',
        'Comunicación MQTT entre ESP32 y Raspberry Pi.',
        'Dashboard local en Node-RED.',
        'Monitoreo en la nube con Ubidots.',
        'Persistencia en SQLite y exportación CSV.',
        'Notificaciones SMS con Vonage.',
      ],
      architecture:
        'Sensores → ESP32 → MQTT → Raspberry Pi (Node-RED + SQLite) → Ubidots; Vonage envía alertas SMS ante eventos de riesgo.',
      contribution: 'Proyecto individual académico.',
      highlights: [
        { value: '3', label: 'sensores' },
        { value: 'MQTT', label: 'comunicación' },
        { value: 'SMS', label: 'alertas' },
      ],
      gallery: {
        block: { alt: 'Diagrama de bloques', caption: 'Arquitectura general del sistema IoT.' },
        nodered: { alt: 'Dashboard Node-RED', caption: 'Panel local de monitoreo en Node-RED.' },
        ubidots: { alt: 'Dashboard Ubidots', caption: 'Monitoreo en la nube con Ubidots.' },
        sqlite: { alt: 'Base de datos SQLite', caption: 'Registro local de lecturas y eventos.' },
        sms: { alt: 'Alerta SMS', caption: 'Notificación SMS enviada ante un riesgo.' },
        prototype: { alt: 'Prototipo físico', caption: 'Montaje del prototipo con sensores.' },
      },
    },
    'dijkstra-web': {
      short: 'Aplicación web interactiva para construir grafos y visualizar algoritmos de caminos.',
      overview:
        'Dijkstra Web permite crear y editar grafos, ejecutar Dijkstra y camino crítico, consultar matrices y exportar el resultado en JSON o PNG.',
      challenge:
        'Ofrecer una herramienta visual e interactiva para enseñar y explorar algoritmos de grafos.',
      solution:
        'JavaScript con Cytoscape.js para el grafo, edición de nodos y aristas, generación aleatoria y exportaciones.',
      features: [
        'Creación y edición de nodos y aristas.',
        'Visualización de Dijkstra.',
        'Análisis de camino crítico.',
        'Matrices de adyacencia e incidencia.',
        'Generación aleatoria de grafos.',
        'Importación/exportación JSON y exportación PNG.',
      ],
      architecture:
        'Editor interactivo → Cytoscape.js → algoritmos de grafos → matrices y resultados; exportación JSON/PNG.',
      contribution: 'Trabajo individual.',
      highlights: [
        { value: '2', label: 'algoritmos' },
        { value: '2', label: 'matrices' },
        { value: 'PNG/JSON', label: 'exportación' },
      ],
      gallery: {
        editor: { alt: 'Editor de grafos', caption: 'Edición interactiva de nodos y aristas.' },
        dijkstra: {
          alt: 'Camino de Dijkstra',
          caption: 'Resultado del algoritmo de Dijkstra sobre el grafo.',
        },
        matrices: { alt: 'Matrices', caption: 'Matrices de adyacencia e incidencia.' },
        critical: { alt: 'Camino crítico', caption: 'Análisis de camino crítico.' },
      },
    },
    'line-following-robot': {
      short: 'Robot seguidor de línea basado en STM32 con calibración y monitoreo desde Qt.',
      overview:
        'El robot lee sensores reflectivos por ADC, calcula el error respecto a la línea y controla motores por PWM. Una app Qt permite calibrar y monitorear el sistema.',
      challenge:
        'Calibrar sensores analógicos y mantener un control estable del seguimiento de línea con telemetría en tiempo real.',
      solution:
        'Firmware STM32 con lectura ADC, calibración min/max, cálculo de error y PWM; protocolo serial con checksum; aplicación Qt para monitoreo.',
      features: [
        'Lectura de sensores reflectivos por ADC.',
        'Calibración de valores mínimos y máximos.',
        'Cálculo del error respecto a la línea.',
        'Control de motores por PWM.',
        'Comunicación serial estructurada con checksum.',
        'Aplicación Qt para calibración y monitoreo.',
      ],
      architecture:
        'Sensores reflectivos → STM32 (ADC + control + PWM) → motores; enlace serial → aplicación Qt de monitoreo.',
      contribution:
        'Proyecto colaborativo con Julián Lozada. El PID se plantea como trabajo futuro, no como funcionalidad terminada.',
      highlights: [
        { value: 'STM32', label: 'control' },
        { value: 'ADC', label: 'sensado' },
        { value: 'Qt', label: 'monitoreo' },
      ],
      gallery: {
        robot: { alt: 'Robot seguidor de línea', caption: 'Montaje físico del robot.' },
        qt: { alt: 'Interfaz Qt', caption: 'Aplicación de calibración y monitoreo.' },
        track: { alt: 'Pista de prueba', caption: 'Pista utilizada para las pruebas.' },
      },
    },
    'self-balancing-robot': {
      short: 'Robot autoequilibrado de dos ruedas con MPU6050 y control PID en Arduino.',
      overview:
        'Robot tipo péndulo invertido que mantiene el equilibrio leyendo la inclinación del MPU6050 y ajustando los motores con un PID en un ciclo de 10 ms.',
      challenge:
        'Estabilizar un sistema inherentemente inestable en tiempo real con sensores ruidosos y motores DC.',
      solution:
        'Arduino UNO con DMP del MPU6050, PID (Kp 70, Ki 250, Kd 3), L298N y control PWM; comandos Bluetooth para desplazamiento.',
      features: [
        'Estimación de inclinación con MPU6050 DMP.',
        'Control PID en un ciclo de 10 ms.',
        'Ajuste de velocidad por PWM.',
        'Parámetros PID configurables.',
        'Setpoint dinámico para desplazamiento.',
        'Comandos Bluetooth para avanzar y retroceder.',
      ],
      architecture:
        'MPU6050 (DMP + ángulo) → PID → L298N → motores DC. El lazo se ejecuta cada 10 ms.',
      contribution: 'Trabajo individual.',
      highlights: [
        { value: '10 ms', label: 'lazo de control' },
        { value: 'PID', label: 'estabilización' },
        { value: '6 ejes', label: 'IMU' },
      ],
      gallery: {
        robot: { alt: 'Robot autoequilibrado', caption: 'Montaje físico del robot.' },
        loop: { alt: 'Lazo de control', caption: 'Esquema del lazo PID.' },
      },
    },
    rover: {
      short:
        'Rover de cuatro ruedas con ESP32, control por Wi-Fi y navegación con sensor ultrasónico.',
      overview:
        'Rover combina conducción manual por Wi-Fi y exploración autónoma con un HC-SR04 montado sobre un servo. Incluye PID de estabilización y un algoritmo de laberinto.',
      challenge:
        'Integrar control remoto, sensado ultrasónico y navegación autónoma en un solo ESP32.',
      solution:
        'ESP32 con HTTP/WebSocket para control manual y modo automático; servo y HC-SR04 para escanear; L298N para cuatro motores; PID con MPU6050.',
      features: [
        'Control manual por Wi-Fi (HTTP).',
        'Comandos de avance, retroceso, giro y parada.',
        'Modo autónomo con escaneo ultrasónico.',
        'Reglas de decisión para navegación.',
        'WebSockets para telemetría.',
        'PID de estabilización con MPU6050.',
      ],
      architecture:
        'Cliente web → HTTP/WebSocket → ESP32 → L298N → 4 motores; HC-SR04 + servo para el escaneo del entorno.',
      contribution:
        'Proyecto colaborativo con Julián Lozada. El PID funcionó; el algoritmo de laberinto se implementó pero no funcionó correctamente.',
      highlights: [
        { value: '4', label: 'motores' },
        { value: 'PID', label: 'funcional' },
        { value: 'Laberinto', label: 'implementado, no funcional' },
      ],
      gallery: {
        rover: { alt: 'Rover físico', caption: 'Montaje del rover con ESP32.' },
        manual: { alt: 'Control manual', caption: 'Interfaz de control por Wi-Fi.' },
        autonomous: { alt: 'Modo autónomo', caption: 'Escaneo ultrasónico y navegación.' },
      },
    },
    micromouse: {
      short: 'Micromouse con exploración DFS, mapeo de laberinto y reducción de rutas.',
      overview:
        'El robot explora un laberinto con DFS, guarda un mapa y registra movimientos para simplificar la ruta. Se controla y monitorea por Bluetooth.',
      challenge:
        'Explorar un laberinto desconocido, mantener un mapa coherente y simplificar la ruta sin perder el rumbo.',
      solution:
        'Arduino con DFS, matriz del laberinto, orientación N/E/S/W, backtracking y reducción de cadenas; control PWM y comunicación Bluetooth.',
      features: [
        'Exploración mediante DFS.',
        'Detección de paredes y caminos disponibles.',
        'Mapeo del laberinto en una matriz.',
        'Seguimiento de orientación y backtracking.',
        'Simplificación de rutas por reducción de cadenas.',
        'Control PWM y comunicación Bluetooth.',
      ],
      architecture:
        'Sensores de pared → Arduino (DFS + mapa) → reducción de ruta → PWM motores; app Bluetooth para monitoreo.',
      contribution:
        'Trabajo individual. La estructura de Flood Fill existe en el código, pero no está completamente implementada ni activa.',
      highlights: [
        { value: '5×5', label: 'grid de exploración' },
        { value: 'DFS', label: 'algoritmo' },
        { value: 'Bluetooth', label: 'control' },
      ],
      gallery: {
        robot: { alt: 'Micromouse físico', caption: 'Montaje del micromouse.' },
        maze: { alt: 'Mapa del laberinto', caption: 'Representación del laberinto explorado.' },
        bluetooth: { alt: 'Control Bluetooth', caption: 'Inicio de exploración y monitoreo.' },
      },
    },
    minisumo: {
      short: 'Robot de competición Minisumo con FSM, sensores IR y cuatro estrategias.',
      overview:
        'MiniSumo busca, ataca y evade usando sensores infrarrojos y una máquina de estados. Cuatro estrategias se seleccionan con switches físicos.',
      challenge:
        'Tomar decisiones rápidas en un ring, detectar al oponente y evitar salir del área de combate.',
      solution:
        'C con FSM (búsqueda, ataque, evasión), calibración automática de sensores de piso, sensores Sharp de proximidad y control PWM.',
      features: [
        'Máquina de estados: búsqueda, ataque y evasión.',
        'Cuatro estrategias seleccionables por switches.',
        'Detección de oponente con sensores IR Sharp.',
        'Detección de bordes del dohyo.',
        'Calibración automática de sensores de piso.',
        'Control de motores por PWM.',
      ],
      architecture:
        'Sensores IR + línea → FSM → selección de estrategia → PWM motores. La calibración se ejecuta al inicio.',
      contribution:
        'Trabajo individual. Tercer lugar en la competencia de la Universidad Militar y participación en SOFA 2023.',
      highlights: [
        { value: '3.º', label: 'Universidad Militar' },
        { value: 'SOFA', label: '2023' },
        { value: '4', label: 'estrategias' },
      ],
      gallery: {
        robot: { alt: 'Robot MiniSumo', caption: 'Montaje físico del MiniSumo.' },
        competition: { alt: 'Competencia', caption: 'Participación en competencia.' },
        strategy: { alt: 'Estrategias', caption: 'Selección de estrategias con switches.' },
      },
    },
    'kuro-obi': {
      short: 'Videojuego 2D de acción y plataformas con temática de artes marciales.',
      overview:
        'Kuro Obi combina plataformas y combate cuerpo a cuerpo con enemigos basados en estados, cambio de personajes y una secuencia de jefe. Desarrollado en Unity 2022.3 con C#.',
      challenge:
        'Construir sistemas de gameplay interconectados: combate, IA de enemigos, progresión y estados de juego.',
      solution:
        'Unity con Input System, física 2D, Animator y Tilemaps; FSM para enemigos; combate con puños, patadas y bloqueo; gestión de vidas y checkpoints.',
      features: [
        'Movimiento lateral, salto y plataformas.',
        'Combate cuerpo a cuerpo: puños, patadas y bloqueo.',
        'Salud, daño, knockback y muerte.',
        'Enemigos con FSM: patrulla, persecución, ataque y recuperación.',
        'Cambio entre personajes jugables.',
        'Jefe, vidas, checkpoints y transiciones de escena.',
      ],
      architecture:
        'Input System → control del jugador → combate y animaciones → FSM de enemigos → escenas y jefe.',
      contribution: 'Proyecto colaborativo con Karen Castañeda.',
      highlights: [
        { value: 'Unity', label: '2022.3' },
        { value: 'FSM', label: 'IA de enemigos' },
        { value: '2D', label: 'acción y plataformas' },
      ],
      gallery: {
        menu: { alt: 'Menú del juego', caption: 'Menú principal de Kuro Obi.' },
        combat: { alt: 'Combate', caption: 'Sistema de combate cuerpo a cuerpo.' },
        platforming: { alt: 'Plataformas', caption: 'Niveles de exploración y desplazamiento.' },
        boss: { alt: 'Jefe', caption: 'Secuencia de combate contra el jefe.' },
      },
    },
    'rallys-motos': {
      short:
        'E-commerce de accesorios para motos con frontend SSR, backend Django y checkout por WhatsApp.',
      overview:
        "Rally's Motos es una tienda de accesorios para motocicletas con catálogo relacional, autenticación JWT, perfiles, direcciones y panel administrativo con importación/exportación.",
      challenge:
        'Construir una tienda rápida y administrable, con filtros por marca/modelo, SEO y un flujo de compra simple.',
      solution:
        'React 19 + React Router 8 en modo framework con SSR y Tailwind 4; Django 5.2 + DRF con SimpleJWT; PostgreSQL/SQLite; despliegue en VPS con Caddy y Gunicorn.',
      features: [
        'Catálogo con filtros por categoría, marca, modelo y precio.',
        'Carrito y checkout mediante WhatsApp.',
        'Registro, login JWT, perfil y direcciones.',
        'Administración de productos, categorías, marcas y usuarios.',
        'Importación/exportación CSV y XLSX.',
        'Soft delete y edición masiva de descripciones.',
        'Despliegue documentado en VPS con Caddy, Gunicorn y systemd.',
      ],
      architecture:
        'React Router 8 SSR → Django REST Framework → PostgreSQL; administración propia; el pedido se cierra por WhatsApp (sin modelo persistente de órdenes).',
      contribution:
        'Desarrollo de frontend, administración y despliegue. Proyecto colaborativo con Franklin González.',
      highlights: [
        { value: 'SSR', label: 'React Router 8' },
        { value: 'Django', label: 'REST API' },
        { value: 'WhatsApp', label: 'checkout' },
      ],
      gallery: {
        home: { alt: 'Página principal', caption: 'Home de la tienda.' },
        catalog: { alt: 'Catálogo', caption: 'Catálogo con filtros por marca y modelo.' },
        product: {
          alt: 'Detalle de producto',
          caption: 'Ficha de producto con colores y especificaciones.',
        },
        admin: { alt: 'Administración', caption: 'Panel de gestión de productos.' },
        import: { alt: 'Importación CSV/Excel', caption: 'Carga masiva de catálogo.' },
      },
    },
    'cb-colombia': {
      short:
        'Sitio corporativo para una empresa de lavanderías industriales, con SSR y SEO técnico.',
      overview:
        'CB Colombia SAS presenta soluciones, equipos y servicios de lavandería industrial. El sitio usa React 19 con SSR/prerender, SEO por página y un sistema visual corporativo.',
      challenge:
        'Construir un sitio corporativo multipágina rápido, indexable y con una identidad visual consistente.',
      solution:
        'React 19 + TypeScript + Vite 8 + React Router 7; Tailwind 4 y Framer Motion; React Hook Form + Zod; React Helmet Async, sitemap y prerender.',
      features: [
        'Inicio, Nosotros, Soluciones, Equipos, Servicios, Clientes y Contacto.',
        'Layout con navbar, footer, breadcrumbs y botón de WhatsApp.',
        'Formularios con React Hook Form y Zod.',
        'SEO por página, canonical, sitemap y robots.txt.',
        'SSR y prerenderizado de rutas.',
        'Diseño responsive con animaciones y reduced-motion.',
      ],
      architecture:
        'React 19 + Vite → React Router 7 → SEO/Helmet → prerender estático → HTML indexable en Render. Sin backend propio.',
      contribution: 'Desarrollo de frontend. Proyecto colaborativo con Karen Castañeda.',
      highlights: [
        { value: 'SSR', label: 'prerender' },
        { value: 'SEO', label: 'sitemap + JSON-LD' },
        { value: '8', label: 'rutas' },
      ],
      gallery: {
        home: { alt: 'Página principal', caption: 'Home corporativo de CB Colombia.' },
        solutions: { alt: 'Soluciones', caption: 'Soluciones de lavandería industrial.' },
        equipment: { alt: 'Equipos', caption: 'Catálogo de equipos.' },
        contact: { alt: 'Contacto', caption: 'Formulario y canales de contacto.' },
      },
    },
    'salsas-wings': {
      short:
        'Sistema full-stack para gestionar pedidos, cocina, inventario, caja y WhatsApp de un restaurante.',
      overview:
        'Salsas Wings centraliza la operación de un restaurante de alitas: pedidos, monitor de cocina, inventario por recetas, cierres de caja, analítica y conversaciones de WhatsApp.',
      challenge:
        'Unificar operación, inventario y comunicación con clientes en una sola plataforma con roles y trazabilidad.',
      solution:
        'Backend FastAPI con routers, servicios y repositorios; SQLModel + PostgreSQL; frontend React 19 con CSS Modules y Recharts; integración con WhatsApp Business API; Docker.',
      features: [
        'Pedidos manuales con estados y monitor de cocina Kanban.',
        'Inventario vinculado a recetas y descuento de existencias.',
        'Cierres de caja, gastos y conciliación de pagos.',
        'Reportes PDF, exportación CSV y analítica de ventas.',
        'Roles de administrador, cajero y cocina.',
        'Recepción de mensajes por webhooks de WhatsApp y respuestas automáticas.',
        'Auditoría de acciones de usuarios.',
      ],
      architecture:
        'React 19 → FastAPI (routers → services → repositories → entities) → PostgreSQL; bot conversacional y webhooks de WhatsApp; Docker/Nginx para despliegue.',
      contribution:
        'Desarrollo full-stack. Proyecto colaborativo con Karen Castañeda. El monitor se actualiza por polling cada 15 s (no WebSockets) y el bot aún no crea pedidos automáticamente.',
      highlights: [
        { value: '3', label: 'roles' },
        { value: '15 s', label: 'polling de cocina' },
        { value: 'WhatsApp', label: 'webhooks' },
      ],
      gallery: {
        kitchen: { alt: 'Monitor de cocina', caption: 'Tablero Kanban de preparación y entrega.' },
        order: { alt: 'Formulario de pedido', caption: 'Creación y edición de pedidos.' },
        inventory: { alt: 'Inventario', caption: 'Insumos, recetas y alertas de stock.' },
        cash: { alt: 'Cierre de caja', caption: 'Conciliación de efectivo y pagos electrónicos.' },
        analytics: {
          alt: 'Analítica',
          caption: 'Ventas, ticket promedio y productos más vendidos.',
        },
        whatsapp: { alt: 'WhatsApp', caption: 'Conversaciones y respuestas automáticas.' },
      },
    },
    'app-predicciones-mundial': {
      short:
        'Plataforma de predicciones para el Mundial 2026 con arquitectura modular y puntuación automática.',
      overview:
        'AppPrediccionesMundial permite registrar pronósticos de partidos y fases, competir en un ranking y administrar resultados oficiales con recálculo de puntajes.',
      challenge:
        'Modelar fases, terceros y eliminatorias, y calcular puntajes de forma consistente entre cientos de combinaciones posibles.',
      solution:
        'Frontend React 18 + Vite; backend FastAPI con Gateway y servicios modulares; SQLModel; JWT, roles y bloqueo de predicciones; SQLite/PostgreSQL; tratamiento de las 495 combinaciones de terceros.',
      features: [
        'Registro, login y perfiles con JWT.',
        'Predicciones de fase de grupos, terceros y eliminatorias.',
        'Ranking y estadísticas de selecciones.',
        'Panel administrativo de resultados oficiales.',
        'Recálculo automático de puntuaciones.',
        'Sistema de puntuación por partidos, posiciones y eliminatorias.',
        'Arquitectura modular con Gateway y servicios separados.',
      ],
      architecture:
        'React 18 → Gateway → servicios de auth, registro, predicciones y admin → SQLite/PostgreSQL. Los módulos corren en procesos Uvicorn; el despliegue los inicia en un mismo entorno.',
      contribution:
        'Desarrollo de frontend y backend modular (módulos completos). Proyecto personal colaborativo con Karen Castañeda.',
      highlights: [
        { value: '495', label: 'combinaciones de terceros' },
        { value: 'Gateway', label: 'arquitectura' },
        { value: '2026', label: 'Mundial' },
      ],
      gallery: {
        lobby: { alt: 'Lobby', caption: 'Acceso y navegación principal.' },
        groups: { alt: 'Predicciones de grupos', caption: 'Pronósticos de fase de grupos.' },
        ranking: { alt: 'Ranking', caption: 'Clasificación de participantes.' },
        admin: { alt: 'Resultados oficiales', caption: 'Panel de administración de resultados.' },
        stats: { alt: 'Estadísticas', caption: 'Estadísticas de selecciones.' },
      },
    },
  },
  experience: {
    eyebrow: 'Trayectoria',
    title: 'Experience & Background.',
    description:
      'Investigación, desarrollo profesional, publicaciones y formación. Cada etapa aportó una perspectiva distinta sobre cómo construir sistemas.',
    kindLabels: {
      work: 'Experiencia',
      research: 'Investigación',
      publication: 'Publicación',
      leadership: 'Liderazgo',
      education: 'Educación',
      award: 'Reconocimiento',
    },
    entries: {
      laundrox: {
        period: 'Marzo 2025 — Actualidad',
        title: 'Software/Hardware Engineer',
        org: 'Laundrox Technology',
        description:
          'Desarrollo de una solución inteligente de gestión de lavanderías que integra software, backend y dispositivos físicos.',
        bullets: [
          'Desarrollo frontend y backend con FastAPI.',
          'Integración con MongoDB y API de dispositivos.',
          'Comunicación entre ESP32 y servicios backend.',
          'Integración de sensores, relés y equipos de lavandería.',
          'Diseño de soluciones hardware-software.',
        ],
      },
      rallys: {
        period: 'Junio 2026 — Diciembre 2026',
        title: 'Frontend, Administración & Despliegue',
        org: "Rally's Motos",
        description:
          'Plataforma de comercio electrónico para accesorios de motocicletas con React Router 8, Django REST y PostgreSQL.',
        bullets: [
          'Frontend SSR con React 19 y React Router 8.',
          'Panel de administración de catálogo.',
          'Despliegue en VPS con Caddy, Gunicorn y systemd.',
        ],
        note: 'Proyecto colaborativo con Franklin González.',
      },
      'cb-colombia': {
        period: 'Septiembre 2026 — Noviembre 2026',
        title: 'Frontend Developer',
        org: 'CB Colombia SAS',
        description:
          'Sitio corporativo para una empresa de lavanderías industriales y comerciales, con SSR y SEO técnico.',
        bullets: [
          'Desarrollo frontend con React 19 y TypeScript.',
          'Prerenderizado y metadatos SEO por página.',
        ],
        note: 'Proyecto colaborativo con Karen Castañeda.',
      },
      kafe: {
        period: 'Febrero 2026 — Noviembre 2026',
        title: 'Investigación y Desarrollo',
        org: 'KAFE Reloaded · Universidad Sergio Arboleda',
        description:
          'Ecosistema de lenguaje, Machine Learning, Deep Learning y herramientas de desarrollo construido con ANTLR y Python.',
        bullets: [
          'Diseño de DSL, gramática y compilador.',
          'Bibliotecas de ML y Deep Learning.',
          'Herramientas de programación y agentes.',
        ],
        note: 'Proyecto colaborativo con Karen Castañeda y Franklin González.',
      },
      'salsas-wings': {
        period: 'Enero 2026 — Mayo 2026',
        title: 'Full-Stack Developer',
        org: 'Salsas Wings',
        description:
          'Sistema de gestión operativa para un restaurante: pedidos, cocina, inventario, caja y WhatsApp.',
        bullets: [
          'Backend modular con FastAPI, SQLModel y PostgreSQL.',
          'Panel React con roles y monitor de cocina.',
          'Integración con WhatsApp Business API.',
        ],
        note: 'Proyecto colaborativo con Karen Castañeda.',
      },
      'ieee-colcom': {
        period: '2023',
        title: 'Coautor — Publicación IEEE',
        org: 'IEEE COLCOM 2023',
        description: 'An IoT System for Telemedicine Utilizing Electrocardiogram Technology.',
        bullets: [
          'Autores: Josh López, Julián Lozada, Marco Terán, Ana Cediel y Maria Camila Tole.',
          'Publicación sobre un sistema IoT para telemedicina con ECG.',
        ],
      },
      leadership: {
        period: '—',
        title: 'Representante estudiantil',
        org: 'Consejo Directivo · Universidad Sergio Arboleda',
        description: 'Representación estudiantil ante el Consejo Directivo de la universidad.',
        bullets: [],
      },
      'education-electronics': {
        period: 'Cum Laude',
        title: 'Ingeniería Electrónica',
        org: 'Universidad Sergio Arboleda',
        description: 'Titulación con distinción Cum Laude.',
        bullets: [],
      },
      'education-cs-ai': {
        period: 'En formación',
        title: 'Ciencias de la Computación e Inteligencia Artificial',
        org: 'Universidad Sergio Arboleda',
        description: 'Formación en ciencias de la computación e inteligencia artificial.',
        bullets: [],
      },
      award: {
        period: '2023 — 2024',
        title: 'Mejor estudiante de Ingeniería Electrónica',
        org: 'Universidad Sergio Arboleda',
        description:
          'Reconocimiento durante los últimos cuatro semestres de 2023–2024, con promedio superior a 4.6.',
        bullets: [],
      },
    },
  },
  skills: {
    eyebrow: 'Capacidades',
    title: 'Technical Skills.',
    description:
      'Tecnologías, herramientas y fundamentos que utilizo para diseñar, desarrollar e integrar soluciones tecnológicas.',
    titles: {
      languages: 'Programming Languages',
      frontend: 'Frontend Development',
      backend: 'Backend Development',
      ai: 'AI & Machine Learning',
      compilers: 'Languages & Compilers',
      cloud: 'Cloud & Data',
      databases: 'Databases',
      embedded: 'Embedded Systems & IoT',
      tools: 'Engineering Tools',
      'software-engineering': 'Software Engineering',
    },
    relatedTo: 'Proyectos relacionados',
    usedIn: 'Usado en',
    noProjects: 'Fundamento transversal',
    hint: 'Cada tecnología enlaza con los proyectos donde se usó.',
  },
  contact: {
    eyebrow: 'Contacto',
    title: "Let's build something meaningful.",
    description:
      'Estoy abierto a oportunidades profesionales, colaboraciones y proyectos relacionados con ingeniería de software, inteligencia artificial y desarrollo tecnológico.',
    email: 'joshlopezmurcia@gmail.com',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    cta: 'Enviar un correo',
    availability: 'Open to Opportunities',
    location: 'Bogotá, Colombia',
    responseNote: 'Respondo normalmente en 24–48 horas.',
  },
  footer: {
    tagline: 'Construyo tecnología que conecta software, inteligencia y el mundo real.',
    sections: 'Secciones',
    connect: 'Conectar',
    rights: 'Todos los derechos reservados.',
    backToTop: 'Volver arriba',
    builtWith: 'Construido con Angular y TypeScript.',
  },
};
