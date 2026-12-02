import { Lang } from '../i18n/dictionary.types';

export interface ProjectRoleContent {
  role: string;
  responsibilities: string[];
  skills: string[];
  impact: string;
  objectives: string[];
}

export const PROJECT_ROLES: Record<string, Record<Lang, ProjectRoleContent>> = {
  'kafe-reloaded': {
    es: {
      role: 'Coautor del ecosistema KAFE y responsable de la arquitectura del lenguaje, el runtime y las herramientas de desarrollo.',
      responsibilities: [
        'Diseñar la gramática ANTLR4, el lexer/parser y el intérprete del DSL.',
        'Integrar las bibliotecas NUMK, MACHINE, GESHA, PARDOS y los conectores de datos.',
        'Construir la extensión de VS Code con los flujos KAFE Tutor y KAFE Code.',
        'Documentar el lenguaje, publicar el sitio técnico y preparar la suite de pruebas.',
      ],
      skills: [
        'ANTLR4',
        'Python',
        'Diseño de lenguajes',
        'Machine Learning',
        'Deep Learning',
        'VS Code API',
      ],
      impact:
        'Convirtió un conjunto de prototipos de IA en un ecosistema coherente y usable desde un DSL propio, con documentación y extensión publicada.',
      objectives: [
        'Enseñar ML/DL y programación funcional sin depender de frameworks pesados.',
        'Ofrecer un lenguaje formal con compilador, runtime y bibliotecas integradas.',
        'Facilitar el aprendizaje y la experimentación con una extensión y documentación unificadas.',
      ],
    },
    en: {
      role: 'Co-author of the KAFE ecosystem, responsible for the language architecture, runtime and developer tooling.',
      responsibilities: [
        'Designed the ANTLR4 grammar, lexer/parser and DSL interpreter.',
        'Integrated the NUMK, MACHINE, GESHA and PARDOS libraries plus the data connectors.',
        'Built the VS Code extension with the KAFE Tutor and KAFE Code workflows.',
        'Documented the language, published the technical site and prepared the test suite.',
      ],
      skills: [
        'ANTLR4',
        'Python',
        'Language design',
        'Machine Learning',
        'Deep Learning',
        'VS Code API',
      ],
      impact:
        'Turned a set of AI prototypes into a coherent ecosystem usable through its own DSL, with documentation and a published extension.',
      objectives: [
        'Teach ML/DL and functional programming without relying on heavy frameworks.',
        'Provide a formal language with a compiler, runtime and integrated libraries.',
        'Make learning and experimentation easier through one extension and one documentation hub.',
      ],
    },
  },
  laundrox: {
    es: {
      role: 'Ingeniero de software y hardware a cargo de la integración full-stack y del control físico de las máquinas.',
      responsibilities: [
        'Desarrollar el kiosco React, el panel administrativo y los flujos de pago con Bold.',
        'Implementar el backend FastAPI, las sesiones, los webhooks y el scheduler de apagado.',
        'Programar el firmware ESP32, la lectura de corriente y la adaptación de sensores y relés.',
      ],
      skills: ['React', 'FastAPI', 'MongoDB', 'ESP32', 'C++', 'Integración de pagos'],
      impact:
        'Unificó pagos, sesiones y telemetría para que una máquina real solo se active cuando la orden fue pagada y validada, evitando dobles cobros.',
      objectives: [
        'Operar y cobrar lavanderías de autoservicio de forma confiable.',
        'Distinguir una orden pagada de una máquina realmente en funcionamiento.',
        'Dar visibilidad y control remoto a cada equipo desde el panel administrativo.',
      ],
    },
    en: {
      role: 'Software and hardware engineer responsible for the full-stack integration and the physical control of the machines.',
      responsibilities: [
        'Built the React kiosk, the admin panel and the Bold payment flows.',
        'Implemented the FastAPI backend, sessions, webhooks and shutdown scheduler.',
        'Programmed the ESP32 firmware, current sensing and the sensor/relay adaptation.',
      ],
      skills: ['React', 'FastAPI', 'MongoDB', 'ESP32', 'C++', 'Payment integration'],
      impact:
        'Unified payments, sessions and telemetry so a real machine only starts after a paid and validated order, preventing double charges.',
      objectives: [
        'Operate and charge self-service laundries reliably.',
        'Distinguish a paid order from a machine that is actually running.',
        'Give every machine visibility and remote control from the admin panel.',
      ],
    },
  },
  activebreak: {
    es: {
      role: 'Coautor de la aplicación y responsable de la visión por computador, la persistencia local y la experiencia de escritorio.',
      responsibilities: [
        'Integrar Electron con TensorFlow.js y MoveNet para inferencia local.',
        'Implementar la clasificación postural y las pausas activas guiadas.',
        'Gestionar SQLite3, bcrypt, IPC y las visualizaciones con Chart.js.',
      ],
      skills: ['Electron', 'TensorFlow.js', 'MoveNet', 'Computer Vision', 'SQLite3', 'bcrypt'],
      impact:
        'Logró análisis postural en tiempo real sin enviar video a la nube, priorizando privacidad y bajo consumo.',
      objectives: [
        'Analizar la postura con la webcam sin comprometer la privacidad.',
        'Promover pausas activas y hábitos saludables durante la jornada.',
        'Ofrecer historial, estadísticas y exportación local de sesiones.',
      ],
    },
    en: {
      role: 'Co-author of the application, responsible for computer vision, local persistence and the desktop experience.',
      responsibilities: [
        'Integrated Electron with TensorFlow.js and MoveNet for local inference.',
        'Implemented posture classification and guided active breaks.',
        'Managed SQLite3, bcrypt, IPC and the Chart.js visualizations.',
      ],
      skills: ['Electron', 'TensorFlow.js', 'MoveNet', 'Computer Vision', 'SQLite3', 'bcrypt'],
      impact:
        'Delivered real-time posture analysis without sending video to the cloud, prioritizing privacy and low resource usage.',
      objectives: [
        'Analyze posture through the webcam without compromising privacy.',
        'Promote active breaks and healthier habits during the workday.',
        'Provide local history, statistics and session export.',
      ],
    },
  },
  'chess-online': {
    es: {
      role: 'Coautor de la plataforma y responsable de la sincronización en tiempo real, el matchmaking y la autenticación.',
      responsibilities: [
        'Construir el frontend React con Context API y el backend FastAPI con SQLModel.',
        'Sincronizar movimientos y reconexiones mediante WebSockets.',
        'Implementar JWT, amistades, historial y validación de movimientos.',
      ],
      skills: ['React', 'FastAPI', 'WebSockets', 'PostgreSQL', 'JWT', 'Matchmaking'],
      impact:
        'Permitió partidas multijugador estables con reconexión y estado consistente entre dos clientes.',
      objectives: [
        'Sincronizar partidas y movimientos entre jugadores en tiempo real.',
        'Gestionar reconexiones sin perder el estado de la partida.',
        'Ofrecer modos Bullet, Blitz, Rapid y Classical con historial y estadísticas.',
      ],
    },
    en: {
      role: 'Co-author of the platform, responsible for real-time synchronization, matchmaking and authentication.',
      responsibilities: [
        'Built the React frontend with Context API and the FastAPI backend with SQLModel.',
        'Synchronized moves and reconnections through WebSockets.',
        'Implemented JWT, friends, match history and move validation.',
      ],
      skills: ['React', 'FastAPI', 'WebSockets', 'PostgreSQL', 'JWT', 'Matchmaking'],
      impact:
        'Enabled stable multiplayer games with reconnection and a consistent state across both clients.',
      objectives: [
        'Synchronize games and moves between players in real time.',
        'Handle reconnections without losing the game state.',
        'Provide Bullet, Blitz, Rapid and Classical modes with history and statistics.',
      ],
    },
  },
  smartwallet: {
    es: {
      role: 'Responsable integral del producto: firmware BLE, diseño de PCB, app Android y diseño mecánico.',
      responsibilities: [
        'Programar el firmware nRF51822 y la comunicación BLE.',
        'Diseñar la PCB en Altium y la carcasa en Fusion 360.',
        'Desarrollar la app Android y la persistencia en MongoDB Atlas.',
      ],
      skills: ['nRF51822', 'BLE', 'Altium Designer', 'Fusion 360', 'Android', 'MongoDB Atlas'],
      impact:
        'Integró hardware, firmware y app en un dispositivo compacto con alertas de apertura, caídas y desconexión.',
      objectives: [
        'Detectar apertura, cierre, caídas y movimientos anormales.',
        'Alertar por desconexión Bluetooth y estado de batería.',
        'Validar un producto completo desde el circuito hasta la app.',
      ],
    },
    en: {
      role: 'End-to-end product owner: BLE firmware, PCB design, Android app and mechanical design.',
      responsibilities: [
        'Programmed the nRF51822 firmware and the BLE communication.',
        'Designed the PCB in Altium and the enclosure in Fusion 360.',
        'Built the Android app and the MongoDB Atlas persistence layer.',
      ],
      skills: ['nRF51822', 'BLE', 'Altium Designer', 'Fusion 360', 'Android', 'MongoDB Atlas'],
      impact:
        'Integrated hardware, firmware and app into a compact device with opening, fall and disconnection alerts.',
      objectives: [
        'Detect opening, closing, falls and abnormal movement.',
        'Alert on Bluetooth disconnection and battery status.',
        'Validate a complete product from circuit design to the app.',
      ],
    },
  },
  coindetector: {
    es: {
      role: 'Responsable de la app Android y del pipeline de visión por computador para detectar y contar monedas.',
      responsibilities: [
        'Capturar video en tiempo real con Kotlin y Android SDK.',
        'Aplicar grises, Gaussian Blur y Hough Circle Transform con OpenCV.',
        'Clasificar denominaciones por proporción de radios usando la moneda de 50 como referencia.',
      ],
      skills: ['Kotlin', 'Android SDK', 'OpenCV', 'Hough Circles', 'Computer Vision'],
      impact:
        'Consiguió conteo en tiempo real en el dispositivo, sin modelos entrenados ni conexión a la nube.',
      objectives: [
        'Detectar monedas colombianas de 50, 100 y 200 pesos.',
        'Clasificar y sumar denominaciones en tiempo real.',
        'Funcionar con iluminación variable y directamente en el móvil.',
      ],
    },
    en: {
      role: 'Owner of the Android app and the computer-vision pipeline for detecting and counting coins.',
      responsibilities: [
        'Captured real-time video with Kotlin and the Android SDK.',
        'Applied grayscale, Gaussian Blur and Hough Circle Transform with OpenCV.',
        'Classified denominations by radius ratio using the 50-peso coin as reference.',
      ],
      skills: ['Kotlin', 'Android SDK', 'OpenCV', 'Hough Circles', 'Computer Vision'],
      impact: 'Achieved on-device real-time counting without trained models or a cloud connection.',
      objectives: [
        'Detect Colombian 50, 100 and 200-peso coins.',
        'Classify and total denominations in real time.',
        'Work under variable lighting directly on the phone.',
      ],
    },
  },
  safekitchen: {
    es: {
      role: 'Responsable del sistema IoT, desde la adquisición de sensores hasta el dashboard y las alertas SMS.',
      responsibilities: [
        'Configurar el ESP32 y la publicación MQTT hacia Raspberry Pi.',
        'Construir el dashboard local en Node-RED y la persistencia SQLite.',
        'Integrar Ubidots y Vonage para monitoreo y notificaciones SMS.',
      ],
      skills: ['ESP32', 'MQTT', 'Node-RED', 'SQLite', 'Ubidots', 'Vonage'],
      impact:
        'Creó un sistema de bajo costo que detecta gas, llama y temperatura y alerta local y remotamente.',
      objectives: [
        'Detectar fugas de gas e incendios en entornos domésticos.',
        'Monitorear sensores en tiempo real con dashboard local y nube.',
        'Notificar por SMS y conservar historial exportable.',
      ],
    },
    en: {
      role: 'Owner of the IoT system, from sensor acquisition to the dashboard and SMS alerts.',
      responsibilities: [
        'Configured the ESP32 and MQTT publishing to the Raspberry Pi.',
        'Built the local Node-RED dashboard and SQLite persistence.',
        'Integrated Ubidots and Vonage for monitoring and SMS notifications.',
      ],
      skills: ['ESP32', 'MQTT', 'Node-RED', 'SQLite', 'Ubidots', 'Vonage'],
      impact:
        'Created a low-cost system that detects gas, flame and temperature and alerts locally and remotely.',
      objectives: [
        'Detect gas leaks and fires in home environments.',
        'Monitor sensors in real time through local and cloud dashboards.',
        'Notify by SMS and keep an exportable history.',
      ],
    },
  },
  'line-following-robot': {
    es: {
      role: 'Coautor del firmware y responsable de la calibración de sensores, el control PWM y la telemetría.',
      responsibilities: [
        'Leer sensores reflectivos por ADC y calibrar mínimos y máximos.',
        'Calcular el error de línea y controlar los motores por PWM.',
        'Diseñar el protocolo serial con checksum y la app Qt de monitoreo.',
      ],
      skills: ['STM32', 'C/C++', 'ADC', 'PWM', 'Protocolo serial', 'Qt'],
      impact:
        'Permitió calibrar y seguir una línea con telemetría en tiempo real; el PID quedó documentado como trabajo futuro.',
      objectives: [
        'Mantener un seguimiento de línea estable con sensores analógicos.',
        'Calibrar y monitorear el robot desde Qt.',
        'Dejar una base clara para incorporar PID como siguiente paso.',
      ],
    },
    en: {
      role: 'Co-author of the firmware, responsible for sensor calibration, PWM control and telemetry.',
      responsibilities: [
        'Read reflective sensors through ADC and calibrated minimum/maximum values.',
        'Calculated the line error and controlled the motors through PWM.',
        'Designed the serial protocol with checksum and the Qt monitoring app.',
      ],
      skills: ['STM32', 'C/C++', 'ADC', 'PWM', 'Serial protocol', 'Qt'],
      impact:
        'Enabled calibrated line following with real-time telemetry; PID was documented as future work.',
      objectives: [
        'Maintain stable line following with analog sensors.',
        'Calibrate and monitor the robot from Qt.',
        'Leave a clear foundation for adding PID as the next step.',
      ],
    },
  },
  'self-balancing-robot': {
    es: {
      role: 'Responsable del firmware de control y de la sintonización del lazo PID.',
      responsibilities: [
        'Leer la inclinación con el DMP del MPU6050.',
        'Sintonizar PID (Kp 70, Ki 250, Kd 3) en un ciclo de 10 ms.',
        'Controlar L298N por PWM y comandos Bluetooth.',
      ],
      skills: ['Arduino UNO', 'PID', 'MPU6050', 'PWM', 'Bluetooth', 'Control en tiempo real'],
      impact:
        'Estabilizó un sistema inherentemente inestable con sensores ruidosos y motores DC, con parámetros ajustables.',
      objectives: [
        'Estabilizar el robot en tiempo real.',
        'Permitir desplazamiento y ajuste de setpoint.',
        'Documentar y hacer configurables los parámetros PID.',
      ],
    },
    en: {
      role: 'Owner of the control firmware and PID loop tuning.',
      responsibilities: [
        'Read tilt through the MPU6050 DMP.',
        'Tuned PID (Kp 70, Ki 250, Kd 3) on a 10 ms loop.',
        'Controlled the L298N through PWM and Bluetooth commands.',
      ],
      skills: ['Arduino UNO', 'PID', 'MPU6050', 'PWM', 'Bluetooth', 'Real-time control'],
      impact:
        'Stabilized an inherently unstable system with noisy sensors and DC motors, using adjustable parameters.',
      objectives: [
        'Stabilize the robot in real time.',
        'Enable movement and setpoint adjustment.',
        'Document and expose the PID parameters as configurable values.',
      ],
    },
  },
  rover: {
    es: {
      role: 'Coautor del firmware y responsable del control Wi-Fi, la navegación ultrasónica y la telemetría.',
      responsibilities: [
        'Implementar control manual por HTTP y telemetría por WebSockets.',
        'Integrar servo, HC-SR04, L298N y cuatro motores.',
        'Probar el PID con MPU6050 y el algoritmo de laberinto.',
      ],
      skills: ['ESP32', 'Wi-Fi', 'HTTP', 'WebSockets', 'HC-SR04', 'PID'],
      impact:
        'Integró control remoto, sensado y navegación autónoma en un ESP32; el PID funcionó y el laberinto quedó documentado como parcial.',
      objectives: [
        'Controlar el rover manualmente por Wi-Fi.',
        'Explorar con sensado ultrasónico y reglas de decisión.',
        'Estabilizar el movimiento y documentar los límites del algoritmo de laberinto.',
      ],
    },
    en: {
      role: 'Co-author of the firmware, responsible for Wi-Fi control, ultrasonic navigation and telemetry.',
      responsibilities: [
        'Implemented manual HTTP control and WebSocket telemetry.',
        'Integrated the servo, HC-SR04, L298N and four motors.',
        'Tested PID with the MPU6050 and the maze algorithm.',
      ],
      skills: ['ESP32', 'Wi-Fi', 'HTTP', 'WebSockets', 'HC-SR04', 'PID'],
      impact:
        'Integrated remote control, sensing and autonomous navigation on one ESP32; PID worked and the maze was documented as partial.',
      objectives: [
        'Control the rover manually over Wi-Fi.',
        'Explore using ultrasonic sensing and decision rules.',
        'Stabilize movement and document the limits of the maze algorithm.',
      ],
    },
  },
  micromouse: {
    es: {
      role: 'Responsable del firmware de exploración, mapeo y reducción de rutas.',
      responsibilities: [
        'Implementar DFS, matriz del laberinto y orientación N/E/S/W.',
        'Gestionar backtracking y reducción de cadenas.',
        'Controlar motores por PWM y comunicación Bluetooth.',
      ],
      skills: ['Arduino', 'C++', 'DFS', 'Maze mapping', 'Path reduction', 'Bluetooth'],
      impact:
        'Construyó una base funcional de exploración y mapeo; Flood Fill quedó presente pero no activo.',
      objectives: [
        'Explorar un laberinto desconocido sin perder el rumbo.',
        'Mantener un mapa coherente y simplificar la ruta.',
        'Dejar preparada la transición hacia Flood Fill.',
      ],
    },
    en: {
      role: 'Owner of the exploration, mapping and path-reduction firmware.',
      responsibilities: [
        'Implemented DFS, the maze matrix and N/E/S/W orientation.',
        'Handled backtracking and path-string reduction.',
        'Controlled motors through PWM and Bluetooth communication.',
      ],
      skills: ['Arduino', 'C++', 'DFS', 'Maze mapping', 'Path reduction', 'Bluetooth'],
      impact:
        'Built a functional exploration and mapping foundation; Flood Fill exists in the code but is not active.',
      objectives: [
        'Explore an unknown maze without losing orientation.',
        'Keep a coherent map and simplify the route.',
        'Prepare the transition toward Flood Fill.',
      ],
    },
  },
  minisumo: {
    es: {
      role: 'Responsable del firmware de competición, la FSM y las estrategias de combate.',
      responsibilities: [
        'Implementar la FSM de búsqueda, ataque y evasión.',
        'Calibrar sensores de piso y leer sensores IR Sharp.',
        'Controlar motores por PWM y seleccionar cuatro estrategias por switches.',
      ],
      skills: ['C', 'FSM', 'PWM', 'Sensores IR', 'Calibración', 'Robótica de competición'],
      impact:
        'Obtuvo tercer lugar en la competencia de la Universidad Militar y participación en SOFA 2023.',
      objectives: [
        'Decidir rápido dentro del ring y detectar al oponente.',
        'Evitar salir del dohyo con calibración automática.',
        'Ofrecer estrategias seleccionables para distintos rivales.',
      ],
    },
    en: {
      role: 'Owner of the competition firmware, FSM and combat strategies.',
      responsibilities: [
        'Implemented the search, attack and evasion FSM.',
        'Calibrated floor sensors and read Sharp IR sensors.',
        'Controlled motors through PWM and selected four strategies with switches.',
      ],
      skills: ['C', 'FSM', 'PWM', 'IR sensors', 'Calibration', 'Competition robotics'],
      impact: 'Placed third at the Universidad Militar competition and participated in SOFA 2023.',
      objectives: [
        'Decide quickly inside the ring and detect the opponent.',
        'Avoid leaving the dohyo with automatic calibration.',
        'Provide selectable strategies for different opponents.',
      ],
    },
  },
  'kuro-obi': {
    es: {
      role: 'Coautor del videojuego y responsable de los sistemas de gameplay, combate e IA de enemigos.',
      responsibilities: [
        'Implementar movimiento, salto, plataformas y combate cuerpo a cuerpo.',
        'Construir la FSM de enemigos y el cambio de personajes.',
        'Gestionar salud, daño, knockback, checkpoints y transiciones.',
      ],
      skills: ['Unity', 'C#', 'FSM', 'Física 2D', 'Animator', 'Diseño de gameplay'],
      impact:
        'Integró combate, progresión y jefe en una experiencia 2D coherente con identidad de artes marciales.',
      objectives: [
        'Construir sistemas de gameplay interconectados.',
        'Dar a los enemigos comportamiento legible con FSM.',
        'Ofrecer una experiencia de acción y plataformas completa.',
      ],
    },
    en: {
      role: 'Co-author of the game, responsible for gameplay systems, combat and enemy AI.',
      responsibilities: [
        'Implemented movement, jumping, platforming and melee combat.',
        'Built the enemy FSM and character switching.',
        'Managed health, damage, knockback, checkpoints and scene transitions.',
      ],
      skills: ['Unity', 'C#', 'FSM', '2D physics', 'Animator', 'Gameplay design'],
      impact:
        'Integrated combat, progression and a boss into a coherent 2D experience with a martial-arts identity.',
      objectives: [
        'Build interconnected gameplay systems.',
        'Give enemies readable behavior through an FSM.',
        'Deliver a complete action-platformer experience.',
      ],
    },
  },
  'rallys-motos': {
    es: {
      role: 'Desarrollador frontend, administración y despliegue del e-commerce.',
      responsibilities: [
        'Construir el frontend SSR con React 19, React Router 8 y Tailwind 4.',
        'Integrar el backend Django/DRF, JWT, catálogo, filtros y checkout por WhatsApp.',
        'Documentar y ejecutar el despliegue en VPS con Caddy, Gunicorn y systemd.',
      ],
      skills: [
        'React 19',
        'TypeScript',
        'React Router 8',
        'Django REST',
        'SSR',
        'Despliegue en VPS',
      ],
      impact:
        'Entregó una tienda rápida y administrable con SEO, filtros por marca/modelo y un flujo de compra directo por WhatsApp.',
      objectives: [
        'Ofrecer una tienda rápida, indexable y fácil de administrar.',
        'Permitir filtrar por categoría, marca, modelo y precio.',
        'Simplificar la compra con carrito y checkout por WhatsApp.',
      ],
    },
    en: {
      role: 'Frontend developer, administrator and deployment owner for the e-commerce store.',
      responsibilities: [
        'Built the SSR frontend with React 19, React Router 8 and Tailwind 4.',
        'Integrated the Django/DRF backend, JWT, catalog, filters and WhatsApp checkout.',
        'Documented and executed the VPS deployment with Caddy, Gunicorn and systemd.',
      ],
      skills: ['React 19', 'TypeScript', 'React Router 8', 'Django REST', 'SSR', 'VPS deployment'],
      impact:
        'Delivered a fast, manageable store with SEO, brand/model filters and a direct WhatsApp purchase flow.',
      objectives: [
        'Provide a fast, indexable and easy-to-manage store.',
        'Allow filtering by category, brand, model and price.',
        'Simplify purchasing with a cart and WhatsApp checkout.',
      ],
    },
  },
  'cb-colombia': {
    es: {
      role: 'Desarrollador frontend y responsable de la arquitectura SSR, el SEO técnico y la identidad visual.',
      responsibilities: [
        'Construir las rutas y componentes con React 19, Vite 8 y React Router 7.',
        'Implementar formularios con React Hook Form y Zod.',
        'Configurar SSR, prerender, sitemap, robots.txt y JSON-LD.',
      ],
      skills: ['React 19', 'TypeScript', 'SSR', 'SEO técnico', 'Tailwind CSS', 'Framer Motion'],
      impact:
        'Convirtió la presencia corporativa en un sitio multipágina rápido, indexable y consistente en todos los dispositivos.',
      objectives: [
        'Comunicar soluciones, equipos, servicios y clientes.',
        'Mejorar indexación y rendimiento con SSR y SEO técnico.',
        'Mantener una experiencia responsive y accesible.',
      ],
    },
    en: {
      role: 'Frontend developer responsible for the SSR architecture, technical SEO and visual identity.',
      responsibilities: [
        'Built the routes and components with React 19, Vite 8 and React Router 7.',
        'Implemented forms with React Hook Form and Zod.',
        'Configured SSR, prerendering, sitemap, robots.txt and JSON-LD.',
      ],
      skills: ['React 19', 'TypeScript', 'SSR', 'Technical SEO', 'Tailwind CSS', 'Framer Motion'],
      impact:
        'Turned the corporate presence into a fast, indexable multipage site that stays consistent across devices.',
      objectives: [
        'Communicate solutions, equipment, services and clients.',
        'Improve indexing and performance with SSR and technical SEO.',
        'Maintain a responsive and accessible experience.',
      ],
    },
  },
  'salsas-wings': {
    es: {
      role: 'Desarrollador full-stack y responsable de la operación, inventario, caja y comunicación con clientes.',
      responsibilities: [
        'Construir el backend FastAPI con routers, servicios y repositorios.',
        'Desarrollar el frontend React con monitor Kanban, reportes y analítica.',
        'Integrar WhatsApp Business API, Docker y auditoría de acciones.',
      ],
      skills: ['FastAPI', 'SQLModel', 'PostgreSQL', 'React 19', 'WhatsApp API', 'Docker'],
      impact:
        'Unificó pedidos, cocina, inventario, caja y WhatsApp en una plataforma con roles y trazabilidad.',
      objectives: [
        'Centralizar la operación diaria del restaurante.',
        'Vincular inventario y recetas para descontar existencias.',
        'Facilitar cierres de caja, reportes y atención por WhatsApp.',
      ],
    },
    en: {
      role: 'Full-stack developer responsible for operations, inventory, cash management and customer communication.',
      responsibilities: [
        'Built the FastAPI backend with routers, services and repositories.',
        'Developed the React frontend with a Kanban monitor, reports and analytics.',
        'Integrated the WhatsApp Business API, Docker and action auditing.',
      ],
      skills: ['FastAPI', 'SQLModel', 'PostgreSQL', 'React 19', 'WhatsApp API', 'Docker'],
      impact:
        'Unified orders, kitchen, inventory, cash and WhatsApp into one platform with roles and traceability.',
      objectives: [
        'Centralize the restaurant daily operation.',
        'Link inventory and recipes to deduct stock automatically.',
        'Make cash closing, reporting and WhatsApp support easier.',
      ],
    },
  },
  'app-predicciones-mundial': {
    es: {
      role: 'Desarrollador frontend y backend modular, con foco en predicciones, puntuación y administración.',
      responsibilities: [
        'Construir el frontend React y los módulos de autenticación, predicciones y ranking.',
        'Implementar el backend FastAPI con Gateway y servicios separados.',
        'Modelar fases, terceros, eliminatorias y recálculo automático de puntajes.',
      ],
      skills: ['React', 'FastAPI', 'SQLModel', 'JWT', 'Arquitectura modular', 'Modelado de datos'],
      impact:
        'Resolvió la consistencia de puntajes entre cientos de combinaciones de terceros con una arquitectura modular.',
      objectives: [
        'Permitir predicciones de grupos, terceros y eliminatorias.',
        'Calcular puntajes de forma consistente y automática.',
        'Ofrecer ranking, estadísticas y panel administrativo.',
      ],
    },
    en: {
      role: 'Frontend and modular backend developer focused on predictions, scoring and administration.',
      responsibilities: [
        'Built the React frontend and the authentication, predictions and ranking modules.',
        'Implemented the FastAPI backend with a gateway and separate services.',
        'Modeled group stages, third-place teams, knockout rounds and automatic score recalculation.',
      ],
      skills: ['React', 'FastAPI', 'SQLModel', 'JWT', 'Modular architecture', 'Data modeling'],
      impact:
        'Solved score consistency across hundreds of third-place combinations through a modular architecture.',
      objectives: [
        'Enable group, third-place and knockout predictions.',
        'Calculate scores consistently and automatically.',
        'Provide rankings, statistics and an admin panel.',
      ],
    },
  },
};
