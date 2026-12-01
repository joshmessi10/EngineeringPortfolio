import { Dictionary } from './dictionary.types';

export const EN: Dictionary = {
  meta: {
    title: 'Josh López — Engineering Portfolio',
    description:
      'Engineering portfolio of Josh López: software, artificial intelligence, real-time systems, embedded systems and IoT.',
  },
  nav: {
    home: 'Home',
    projects: 'Projects',
    experience: 'Experience',
    skills: 'Skills',
    contact: 'Contact',
    menu: 'Menu',
    language: 'Language',
    skip: 'Skip to content',
  },
  hero: {
    eyebrow: 'Electronic Engineering · Software · AI',
    title: 'I build technology that connects software,',
    titleAccent: 'intelligence and the real world.',
    description:
      'I am Josh López, an Electronic Engineer and software developer. I design and build solutions spanning applications and software architecture, artificial intelligence, connected systems and engineering tools.',
    meta: {
      location: 'Bogotá, Colombia',
      degree: 'Electronic Engineering — Cum Laude',
      focus: 'Computer Science & Artificial Intelligence',
      status: 'Open to Opportunities',
    },
    ctaProjects: 'Explore projects',
    ctaContact: 'Contact me',
    profileAlt: 'Professional photograph of Josh López',
    profileCaption: 'Josh Sebastián López Murcia',
    imagePlaceholder: 'ADD PHOTO',
    imageHint: 'Drop your photo at public/images/profile/josh-lopez.webp',
    note: 'My background lets me approach problems from different perspectives: software, algorithms, data and hardware. I enjoy projects that integrate disciplines to turn ideas into working systems.',
  },
  focus: {
    eyebrow: 'Engineering areas',
    title: 'A profile that crosses disciplines.',
    description:
      'I work across different layers of engineering. Pick an area to explore the related projects.',
    cta: 'View projects',
    areas: {
      software: {
        title: 'Software Engineering',
        description: 'Architecture, backend, applications and system design.',
      },
      ai: {
        title: 'AI & Machine Learning',
        description: 'Computer vision, models, deep learning and agents.',
      },
      web: {
        title: 'Web Applications & Real-Time',
        description: 'Interfaces, APIs and systems that sync state in real time.',
      },
      embedded: {
        title: 'Embedded Systems & IoT',
        description: 'Firmware, sensors, control and connected hardware.',
      },
      cloud: {
        title: 'Cloud & Data Engineering',
        description: 'Pipelines, deployment and data infrastructure.',
      },
      devtools: {
        title: 'Developer Tools & Languages',
        description: 'Compilers, DSLs, assistants and programming tools.',
      },
    },
  },
  projects: {
    eyebrow: 'Interactive catalog',
    title: 'Projects & Engineering Work.',
    description:
      'Explore projects built across different engineering areas, from intelligent applications and developer tools to embedded systems and hardware integration.',
    allProjects: 'All projects',
    filters: {
      all: 'All projects',
      software: 'Software Engineering',
      ai: 'AI & Machine Learning',
      web: 'Web & Real-Time',
      embedded: 'Embedded & IoT',
      cloud: 'Cloud & Data',
      devtools: 'Developer Tools',
    },
    showingPrefix: 'Showing',
    projectSingular: 'project',
    projectPlural: 'projects',
    viewDetails: 'View details',
    collapse: 'Collapse details',
    typeLabels: {
      personal: 'Personal',
      academic: 'Academic',
      professional: 'Professional',
    },
    statusLabels: {
      complete: 'Complete',
      prototype: 'Prototype',
      partial: 'Partial',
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
      repo: 'Repository',
      demo: 'Live demo',
      docs: 'Documentation',
      marketplace: 'VS Code Extension',
      paper: 'Publication',
    },
    contributionCollaborative: 'Collaborative project with',
    contributionSolo: 'Individual work',
    teamLabel: 'Team',
    addScreenshot: 'ADD SCREENSHOT',
    expectedFile: 'Expected file',
    noProjects: 'There are no projects in this area yet.',
    close: 'Close',
    prev: 'Previous',
    next: 'Next',
    lightboxLabel: 'Enlarged image view',
    techGroupLabels: {
      frontend: 'Frontend',
      backend: 'Backend',
      data: 'Data',
      ai: 'AI / ML',
      embedded: 'Embedded',
      hardware: 'Hardware',
      integration: 'Integration',
      tooling: 'Tooling',
      testing: 'Testing',
      deploy: 'Deployment',
      control: 'Control & Algorithms',
      security: 'Security',
      ui: 'UI / UX',
    },
    flowLabel: 'System flow',
    emptyAreaHint: 'Pick another area to see more projects.',
  },
  projectContent: {
    'kafe-reloaded': {
      short:
        'A language, Machine Learning and Deep Learning ecosystem built from scratch with ANTLR and Python.',
      overview:
        'KAFE Reloaded is the evolution of KAFE, an academic DSL created to learn and build artificial intelligence solutions. It integrates its own compiler, numeric libraries, Machine Learning, Deep Learning and an assistant inside VS Code.',
      challenge:
        'Teach AI and functional programming concepts without relying on heavy frameworks, while keeping a formal language, a real compiler and a coherent library ecosystem.',
      solution:
        'A grammar was designed with ANTLR4, along with a lexer/parser, an interpreter and specialized libraries: NUMK, PARDOS, MACHINE, GESHA, MATH, PLOT, FILES, KAGGLE and HF. A VS Code extension with Tutor and Code was added, plus published technical documentation.',
      features: [
        'DSL with formal grammar, lexer, parser, compiler and interpreter.',
        'NUMK for linear algebra and numeric operations.',
        'MACHINE with ML models and evaluation metrics.',
        'GESHA: Deep Learning built from scratch on NUMK.',
        'PARDOS for DataFrames/CSV; KAGGLE and HF for datasets.',
        'KAFE Tutor: Propose → Review → Apply → Execute cycle.',
        'KAFE Code: control and structuring of development agents.',
        'Extension integrated and published on the VS Code Marketplace.',
      ],
      architecture:
        'The web playground compiles and runs KAFE programs; the Python core resolves grammar and interpretation; libraries encapsulate numeric computation, ML and DL; the VS Code extension exposes Tutor and Code.',
      contribution:
        'Collaborative project developed with Karen Castañeda and Franklin González. This entry documents the whole ecosystem without attributing individual modules.',
      highlights: [
        { value: '2.0', label: 'DSL version' },
        { value: '9', label: 'libraries' },
        { value: 'VS Code', label: 'published extension' },
      ],
      gallery: {
        playground: {
          alt: 'KAFE web compiler',
          caption: 'Web playground to compile and run KAFE programs.',
        },
        machine: {
          alt: 'Machine Learning models',
          caption: 'MACHINE model catalog with evaluation metrics.',
        },
        gesha: {
          alt: 'GESHA Deep Learning',
          caption: 'Sequential and Functional architectures built on NUMK.',
        },
        tutor: {
          alt: 'KAFE Tutor in VS Code',
          caption: 'Assistant with human review and controlled change application.',
        },
        extension: {
          alt: 'Published extension',
          caption: 'KAFE extension on the VS Code Marketplace.',
        },
      },
    },
    laundrox: {
      short: 'A full-stack and IoT system to operate, monitor and charge self-service laundries.',
      overview:
        'Laundrox connects a self-service kiosk, a management backend and ESP32 devices installed in washers and dryers. The user pays, the machine activates and the system verifies real operation through a current sensor.',
      challenge:
        'Coordinate payments, sessions and physical control of real machines, avoiding double charges and distinguishing a sent command from a machine that is actually running.',
      solution:
        'FastAPI backend with sessions, Bold payments, commands and a scheduler; ESP32 firmware with a relay and ZMCT103C sensor computing RMS and reporting status; React kiosk and admin panel to configure devices.',
      features: [
        'Self-service kiosk with machine selection and payment.',
        'Bold payment with webhook and atomic payment claim.',
        'Relay control on GPIO 33 and current sensing on GPIO 32.',
        'RMS computation with hysteresis to detect real operation.',
        'Automatic shutdown scheduler with 60 and 90 minute limits.',
        'Admin panel to discover, configure and activate machines.',
        'Unified firmware for washers and dryers with Preferences/NVS.',
      ],
      architecture:
        'React (kiosk + admin) → REST/JSON → FastAPI (sessions, payments, commands, scheduler) → MongoDB → ESP32 (relay, sensor and telemetry) → physical machines.',
      contribution:
        'Software/Hardware Engineer role: frontend, backend, ESP32 integration, sensors, relays and signal adaptation for laundry equipment.',
      highlights: [
        { value: '5', label: 'MongoDB collections' },
        { value: '13', label: 'REST endpoints' },
        { value: '60 s', label: 'scheduler cycle' },
      ],
      gallery: {
        kiosk: {
          alt: 'Self-service kiosk',
          caption: 'Machine selection and payment from the kiosk.',
        },
        admin: { alt: 'Admin panel', caption: 'Discovery and configuration of ESP32 devices.' },
        live: {
          alt: 'Live status',
          caption: 'Machine cards: available, activated, in use or offline.',
        },
        esp32: { alt: 'ESP32 assembly', caption: 'Relay, current sensor and device wiring.' },
        pcb: {
          alt: 'Adapter PCB',
          caption: 'Optocoupler interface for the laundry machine signal.',
        },
        sensor: {
          alt: 'Current sensor',
          caption: 'ZMCT103C measuring real equipment consumption.',
        },
      },
    },
    activebreak: {
      short:
        'A desktop app that analyzes your posture with computer vision and encourages active breaks.',
      overview:
        'ActiveBreak uses the webcam and MoveNet Lightning to detect 17 keypoints, classify posture and remind you to take active breaks. It records habits, statistics and rewards locally.',
      challenge:
        'Provide real-time posture analysis without sending video to the cloud, keeping privacy, low resource usage and local persistence.',
      solution:
        'Electron with TensorFlow.js and MoveNet runs local inference; SQLite3 stores sessions; bcrypt protects passwords; Chart.js visualizes statistics; IPC protects inter-process communication.',
      features: [
        'Real-time posture detection with webcam.',
        'MoveNet Lightning with 17 keypoints.',
        'Geometric posture classification.',
        'Active break reminders and guided exercises.',
        'Statistics, history and interactive charts.',
        'CSV export and reward system.',
        'Local persistence with SQLite3 and bcrypt passwords.',
      ],
      architecture:
        'Electron (renderer) → TensorFlow.js/MoveNet (local inference) → geometric classification → SQLite3; Chart.js for visualization.',
      contribution: 'Collaborative project with Franklin González.',
      highlights: [
        { value: '17', label: 'keypoints' },
        { value: 'Local', label: 'inference' },
        { value: 'CSV', label: 'export' },
      ],
      gallery: {
        login: { alt: 'Login screen', caption: 'Local authentication for the application.' },
        correct: {
          alt: 'Correct posture detected',
          caption: 'Visual feedback when posture is correct.',
        },
        incorrect: {
          alt: 'Incorrect posture detected',
          caption: 'Alert when poor posture is detected.',
        },
        breaks: { alt: 'Active breaks', caption: 'Guided exercises and break reminders.' },
        stats: { alt: 'Statistics', caption: 'Posture history and charts.' },
        rewards: { alt: 'Rewards', caption: 'User progression and challenges.' },
      },
    },
    'chess-online': {
      short: 'A real-time multiplayer chess platform with matchmaking, friends and WebSockets.',
      overview:
        'Chess Game Online lets players compete in real time with authentication, a matchmaking queue, a friends system and move synchronization between players.',
      challenge:
        'Synchronize games between two clients, handle reconnections and validate moves without losing game state.',
      solution:
        'React frontend with Context API and FastAPI backend with SQLModel; WebSockets for moves and state; PostgreSQL for users, friends and history; JWT for authentication.',
      features: [
        'Registration and login with JWT.',
        'Profiles and friends system.',
        'Matchmaking and player queue.',
        'Move synchronization over WebSockets.',
        'Player reconnection and move validation.',
        'Check, checkmate and draw detection.',
        'History, statistics and Bullet, Blitz, Rapid and Classical modes.',
      ],
      architecture:
        'React + Vite → HTTP/WebSocket → FastAPI (auth, matchmaking, games) → PostgreSQL. Game state stays synchronized through WebSockets.',
      contribution: 'Collaborative project with Karen Castañeda.',
      highlights: [
        { value: '4', label: 'game modes' },
        { value: 'WS', label: 'real time' },
        { value: 'JWT', label: 'authentication' },
      ],
      gallery: {
        lobby: { alt: 'Chess lobby', caption: 'Main lobby with game access.' },
        matchmaking: { alt: 'Matchmaking', caption: 'Player queue and automatic matchmaking.' },
        game: { alt: 'Game in progress', caption: 'Board synchronized in real time.' },
        stats: { alt: 'Statistics', caption: 'Player history and statistics.' },
      },
    },
    smartwallet: {
      short: 'A smart wallet with BLE, an Android app, a custom PCB and security sensors.',
      overview:
        'SmartWallet integrates firmware, electronics and a mobile app to detect opening, falls and Bluetooth disconnections, and to read battery and buzzer status.',
      challenge:
        'Integrate firmware, PCB design and an Android app into a compact device with BLE connectivity and security alerts.',
      solution:
        'nRF51822 firmware with BLE; PCB designed in Altium; Android app in Java/Kotlin; MongoDB Atlas for persistence; mechanical design in Fusion 360.',
      features: [
        'Open/close detection.',
        'Fall or abnormal movement detection.',
        'Bluetooth disconnection alert.',
        'Battery and buzzer status readings.',
        'Android app connected over BLE.',
        'PCB and mechanical design.',
      ],
      architecture:
        'nRF51822 (firmware + BLE) → Android app → MongoDB Atlas. The PCB integrates power, sensors and connectivity; the mechanical design was modeled in Fusion 360.',
      contribution: 'Individual work.',
      highlights: [
        { value: 'BLE', label: 'connectivity' },
        { value: 'PCB', label: 'Altium' },
        { value: 'Fusion 360', label: 'mechanical design' },
      ],
      gallery: {
        pcb3d: { alt: 'PCB in 3D', caption: '3D render of the SmartWallet PCB.' },
        assembled: { alt: 'Assembled PCB', caption: 'Assembled electronics prototype.' },
        android: { alt: 'Android app', caption: 'Mobile interface connected over BLE.' },
        tests: { alt: 'Firmware tests', caption: 'Firmware and sensor validation.' },
      },
    },
    fromzero: {
      short: 'A web claw machine simulator modeled as a finite state machine.',
      overview:
        'FromZero simulates a claw machine with five zones, an attempt system, WASD controls and toy capture. All logic is modeled as an FSM and organized with MVC.',
      challenge:
        'Model a claw machine’s behavior as a clear FSM, separating model, view and controller.',
      solution:
        'JavaScript with object-oriented programming and MVC; the FSM controls zones, attempts, claw animation, capture and automatic reload.',
      features: [
        'Finite state machine.',
        'Five zones: four playable and one delivery zone.',
        'Attempt system and automatic reload.',
        'WASD controls.',
        'Claw animation and toy capture.',
        'Model–view–controller separation.',
      ],
      architecture:
        'WASD input → FSM → machine model → view (animation) → delivery zone. MVC separates logic from representation.',
      contribution: 'Individual work.',
      highlights: [
        { value: '5', label: 'zones' },
        { value: 'FSM', label: 'logic' },
        { value: 'MVC', label: 'architecture' },
      ],
      gallery: {
        game: { alt: 'FromZero game', caption: 'Overview of the claw machine.' },
        claw: { alt: 'Claw animation', caption: 'Claw movement and toy capture.' },
        zones: { alt: 'Play zones', caption: 'Four playable zones and the delivery zone.' },
      },
    },
    coindetector: {
      short:
        'An Android app that detects and counts Colombian 50, 100 and 200 peso coins in real time.',
      overview:
        'CoinDetector uses the device camera and OpenCV to detect Colombian coins, classify them by radius ratio and compute the total value.',
      challenge:
        'Detect and classify coins in real time under variable lighting, without trained models and directly on the device.',
      solution:
        'Kotlin + Android SDK + OpenCV: grayscale conversion, Gaussian Blur, Hough Circle Transform and radius-ratio classification using the 50 peso coin as reference.',
      features: [
        'Real-time video capture.',
        'Circle detection with Hough Circle Transform.',
        'Radius-ratio classification.',
        'Counting by 50, 100 and 200 peso denomination.',
        'Subtotal and total value calculation.',
      ],
      architecture:
        'Camera → grayscale → Gaussian Blur → Hough Circles → radius classification → count and total.',
      contribution: 'Individual work.',
      highlights: [
        { value: '3', label: 'denominations' },
        { value: 'OpenCV', label: 'vision' },
        { value: 'Real-time', label: 'camera' },
      ],
      gallery: {
        detection: { alt: 'Coin detection', caption: 'Circle detection over the camera image.' },
        counting: {
          alt: 'Counting by denomination',
          caption: 'Counting 50, 100 and 200 peso coins.',
        },
        total: { alt: 'Total value', caption: 'Computation of the detected total value.' },
      },
    },
    safekitchen: {
      short: 'An IoT system to detect gas leaks and fire risks in home environments.',
      overview:
        'SafeKitchen monitors gas, flame and temperature with ESP32, processes data on a Raspberry Pi, publishes over MQTT and sends SMS alerts and cloud notifications.',
      challenge:
        'Integrate risk sensors, MQTT communication, a local dashboard and SMS alerts into a reliable, low-cost system.',
      solution:
        'ESP32 acquires data and publishes over MQTT; Raspberry Pi runs Node-RED and SQLite; Ubidots for cloud monitoring; Vonage for SMS.',
      features: [
        'Gas, flame and temperature sensors.',
        'MQTT communication between ESP32 and Raspberry Pi.',
        'Local Node-RED dashboard.',
        'Cloud monitoring with Ubidots.',
        'SQLite persistence and CSV export.',
        'SMS notifications with Vonage.',
      ],
      architecture:
        'Sensors → ESP32 → MQTT → Raspberry Pi (Node-RED + SQLite) → Ubidots; Vonage sends SMS alerts on risk events.',
      contribution: 'Individual academic project.',
      highlights: [
        { value: '3', label: 'sensors' },
        { value: 'MQTT', label: 'communication' },
        { value: 'SMS', label: 'alerts' },
      ],
      gallery: {
        block: { alt: 'Block diagram', caption: 'Overall IoT system architecture.' },
        nodered: { alt: 'Node-RED dashboard', caption: 'Local Node-RED monitoring panel.' },
        ubidots: { alt: 'Ubidots dashboard', caption: 'Cloud monitoring with Ubidots.' },
        sqlite: { alt: 'SQLite database', caption: 'Local record of readings and events.' },
        sms: { alt: 'SMS alert', caption: 'SMS notification sent on a risk event.' },
        prototype: { alt: 'Physical prototype', caption: 'Prototype assembly with sensors.' },
      },
    },
    'dijkstra-web': {
      short: 'An interactive web app to build graphs and visualize pathfinding algorithms.',
      overview:
        'Dijkstra Web lets you create and edit graphs, run Dijkstra and critical path, inspect matrices and export the result as JSON or PNG.',
      challenge: 'Provide a visual, interactive tool to teach and explore graph algorithms.',
      solution:
        'JavaScript with Cytoscape.js for the graph, node and edge editing, random generation and exports.',
      features: [
        'Create and edit nodes and edges.',
        'Dijkstra visualization.',
        'Critical path analysis.',
        'Adjacency and incidence matrices.',
        'Random graph generation.',
        'JSON import/export and PNG export.',
      ],
      architecture:
        'Interactive editor → Cytoscape.js → graph algorithms → matrices and results; JSON/PNG export.',
      contribution: 'Individual work.',
      highlights: [
        { value: '2', label: 'algorithms' },
        { value: '2', label: 'matrices' },
        { value: 'PNG/JSON', label: 'export' },
      ],
      gallery: {
        editor: { alt: 'Graph editor', caption: 'Interactive node and edge editing.' },
        dijkstra: { alt: 'Dijkstra path', caption: 'Dijkstra algorithm result on the graph.' },
        matrices: { alt: 'Matrices', caption: 'Adjacency and incidence matrices.' },
        critical: { alt: 'Critical path', caption: 'Critical path analysis.' },
      },
    },
    'line-following-robot': {
      short: 'An STM32 line-following robot with calibration and Qt monitoring.',
      overview:
        'The robot reads reflective sensors through ADC, computes the line error and drives motors with PWM. A Qt app enables calibration and monitoring.',
      challenge:
        'Calibrate analog sensors and keep stable line-following control with real-time telemetry.',
      solution:
        'STM32 firmware with ADC reading, min/max calibration, error computation and PWM; serial protocol with checksum; Qt application for monitoring.',
      features: [
        'Reflective sensor reading through ADC.',
        'Minimum and maximum value calibration.',
        'Line error computation.',
        'PWM motor control.',
        'Structured serial communication with checksum.',
        'Qt application for calibration and monitoring.',
      ],
      architecture:
        'Reflective sensors → STM32 (ADC + control + PWM) → motors; serial link → Qt monitoring application.',
      contribution:
        'Collaborative project with Julián Lozada. PID is planned as future work, not a completed feature.',
      highlights: [
        { value: 'STM32', label: 'control' },
        { value: 'ADC', label: 'sensing' },
        { value: 'Qt', label: 'monitoring' },
      ],
      gallery: {
        robot: { alt: 'Line-following robot', caption: 'Physical robot assembly.' },
        qt: { alt: 'Qt interface', caption: 'Calibration and monitoring application.' },
        track: { alt: 'Test track', caption: 'Track used for testing.' },
      },
    },
    'self-balancing-robot': {
      short: 'A two-wheeled self-balancing robot with an MPU6050 and PID control on Arduino.',
      overview:
        'An inverted-pendulum robot that maintains balance by reading MPU6050 tilt and adjusting motors with a PID loop every 10 ms.',
      challenge:
        'Stabilize an inherently unstable system in real time with noisy sensors and DC motors.',
      solution:
        'Arduino UNO with the MPU6050 DMP, PID (Kp 70, Ki 250, Kd 3), L298N and PWM control; Bluetooth commands for movement.',
      features: [
        'Tilt estimation with the MPU6050 DMP.',
        'PID control in a 10 ms loop.',
        'PWM speed control.',
        'Configurable PID parameters.',
        'Dynamic setpoint for movement.',
        'Bluetooth forward/backward commands.',
      ],
      architecture: 'MPU6050 (DMP + angle) → PID → L298N → DC motors. The loop runs every 10 ms.',
      contribution: 'Individual work.',
      highlights: [
        { value: '10 ms', label: 'control loop' },
        { value: 'PID', label: 'stabilization' },
        { value: '6-axis', label: 'IMU' },
      ],
      gallery: {
        robot: { alt: 'Self-balancing robot', caption: 'Physical robot assembly.' },
        loop: { alt: 'Control loop', caption: 'PID loop diagram.' },
      },
    },
    rover: {
      short: 'A four-wheel ESP32 rover with Wi-Fi control and ultrasonic navigation.',
      overview:
        'Rover combines manual Wi-Fi driving and autonomous exploration with an HC-SR04 mounted on a servo. It includes PID stabilization and a maze algorithm.',
      challenge:
        'Integrate remote control, ultrasonic sensing and autonomous navigation on a single ESP32.',
      solution:
        'ESP32 with HTTP/WebSocket for manual and automatic modes; servo and HC-SR04 for scanning; L298N for four motors; PID with MPU6050.',
      features: [
        'Manual Wi-Fi control (HTTP).',
        'Forward, backward, turn and stop commands.',
        'Autonomous mode with ultrasonic scanning.',
        'Decision rules for navigation.',
        'WebSockets for telemetry.',
        'PID stabilization with MPU6050.',
      ],
      architecture:
        'Web client → HTTP/WebSocket → ESP32 → L298N → 4 motors; HC-SR04 + servo for environment scanning.',
      contribution:
        'Collaborative project with Julián Lozada. PID worked; the maze algorithm was implemented but did not work correctly.',
      highlights: [
        { value: '4', label: 'motors' },
        { value: 'PID', label: 'working' },
        { value: 'Maze', label: 'implemented, not working' },
      ],
      gallery: {
        rover: { alt: 'Physical rover', caption: 'Rover assembly with ESP32.' },
        manual: { alt: 'Manual control', caption: 'Wi-Fi control interface.' },
        autonomous: { alt: 'Autonomous mode', caption: 'Ultrasonic scanning and navigation.' },
      },
    },
    micromouse: {
      short: 'A micromouse with DFS exploration, maze mapping and path reduction.',
      overview:
        'The robot explores a maze with DFS, stores a map and records movements to simplify the path. It is controlled and monitored over Bluetooth.',
      challenge:
        'Explore an unknown maze, keep a coherent map and simplify the path without losing orientation.',
      solution:
        'Arduino with DFS, maze matrix, N/E/S/W orientation, backtracking and string reduction; PWM control and Bluetooth communication.',
      features: [
        'DFS exploration.',
        'Wall and open-path detection.',
        'Maze mapping into a matrix.',
        'Orientation tracking and backtracking.',
        'Path simplification through string reduction.',
        'PWM control and Bluetooth communication.',
      ],
      architecture:
        'Wall sensors → Arduino (DFS + map) → path reduction → PWM motors; Bluetooth app for monitoring.',
      contribution:
        'Individual work. The Flood Fill structure exists in the code but is not fully implemented or active.',
      highlights: [
        { value: '5×5', label: 'exploration grid' },
        { value: 'DFS', label: 'algorithm' },
        { value: 'Bluetooth', label: 'control' },
      ],
      gallery: {
        robot: { alt: 'Physical micromouse', caption: 'Micromouse assembly.' },
        maze: { alt: 'Maze map', caption: 'Representation of the explored maze.' },
        bluetooth: { alt: 'Bluetooth control', caption: 'Exploration start and monitoring.' },
      },
    },
    minisumo: {
      short: 'A Minisumo competition robot with an FSM, IR sensors and four strategies.',
      overview:
        'MiniSumo searches, attacks and evades using infrared sensors and a state machine. Four strategies are selected with physical switches.',
      challenge:
        'Make fast decisions in the ring, detect the opponent and avoid leaving the combat area.',
      solution:
        'C with FSM (search, attack, evade), automatic floor sensor calibration, Sharp proximity sensors and PWM control.',
      features: [
        'State machine: search, attack and evade.',
        'Four strategies selectable by switches.',
        'Opponent detection with Sharp IR sensors.',
        'Dohyo edge detection.',
        'Automatic floor sensor calibration.',
        'PWM motor control.',
      ],
      architecture:
        'IR + line sensors → FSM → strategy selection → PWM motors. Calibration runs at startup.',
      contribution:
        'Individual work. Third place at the Universidad Militar competition and participation in SOFA 2023.',
      highlights: [
        { value: '3rd', label: 'Universidad Militar' },
        { value: 'SOFA', label: '2023' },
        { value: '4', label: 'strategies' },
      ],
      gallery: {
        robot: { alt: 'MiniSumo robot', caption: 'Physical MiniSumo assembly.' },
        competition: { alt: 'Competition', caption: 'Competition participation.' },
        strategy: { alt: 'Strategies', caption: 'Strategy selection with switches.' },
      },
    },
    'kuro-obi': {
      short: 'A 2D action-platformer video game with a martial arts theme.',
      overview:
        'Kuro Obi combines platforming and melee combat with state-based enemies, character switching and a boss sequence. Built in Unity 2022.3 with C#.',
      challenge:
        'Build interconnected gameplay systems: combat, enemy AI, progression and game states.',
      solution:
        'Unity with the Input System, 2D physics, Animator and Tilemaps; enemy FSM; melee combat with punches, kicks and blocking; lives and checkpoints.',
      features: [
        'Side-scrolling movement, jumping and platforms.',
        'Melee combat: punches, kicks and blocking.',
        'Health, damage, knockback and death.',
        'Enemies with FSM: patrol, chase, attack and recover.',
        'Playable character switching.',
        'Boss, lives, checkpoints and scene transitions.',
      ],
      architecture:
        'Input System → player controller → combat and animations → enemy FSM → scenes and boss.',
      contribution: 'Collaborative project with Karen Castañeda.',
      highlights: [
        { value: 'Unity', label: '2022.3' },
        { value: 'FSM', label: 'enemy AI' },
        { value: '2D', label: 'action-platformer' },
      ],
      gallery: {
        menu: { alt: 'Game menu', caption: 'Kuro Obi main menu.' },
        combat: { alt: 'Combat', caption: 'Melee combat system.' },
        platforming: { alt: 'Platforming', caption: 'Exploration and movement levels.' },
        boss: { alt: 'Boss', caption: 'Boss combat sequence.' },
      },
    },
    'rallys-motos': {
      short:
        'A motorcycle accessories e-commerce with SSR frontend, Django backend and WhatsApp checkout.',
      overview:
        "Rally's Motos is a motorcycle accessories store with a relational catalog, JWT authentication, profiles, addresses and an admin panel with import/export.",
      challenge:
        'Build a fast, manageable store with brand/model filters, SEO and a simple purchase flow.',
      solution:
        'React 19 + React Router 8 in framework mode with SSR and Tailwind 4; Django 5.2 + DRF with SimpleJWT; PostgreSQL/SQLite; VPS deployment with Caddy and Gunicorn.',
      features: [
        'Catalog with category, brand, model and price filters.',
        'Cart and WhatsApp checkout.',
        'Registration, JWT login, profile and addresses.',
        'Management of products, categories, brands and users.',
        'CSV and XLSX import/export.',
        'Soft delete and bulk description editing.',
        'VPS deployment documented with Caddy, Gunicorn and systemd.',
      ],
      architecture:
        'React Router 8 SSR → Django REST Framework → PostgreSQL; custom admin; the order closes via WhatsApp (no persistent orders model).',
      contribution:
        'Frontend, administration and deployment. Collaborative project with Franklin González.',
      highlights: [
        { value: 'SSR', label: 'React Router 8' },
        { value: 'Django', label: 'REST API' },
        { value: 'WhatsApp', label: 'checkout' },
      ],
      gallery: {
        home: { alt: 'Home page', caption: 'Store home.' },
        catalog: { alt: 'Catalog', caption: 'Catalog with brand and model filters.' },
        product: { alt: 'Product detail', caption: 'Product page with colors and specs.' },
        admin: { alt: 'Admin', caption: 'Product management panel.' },
        import: { alt: 'CSV/Excel import', caption: 'Bulk catalog upload.' },
      },
    },
    'cb-colombia': {
      short: 'A corporate site for an industrial laundry company, with SSR and technical SEO.',
      overview:
        'CB Colombia SAS presents industrial laundry solutions, equipment and services. The site uses React 19 with SSR/prerender, per-page SEO and a corporate visual system.',
      challenge:
        'Build a fast, indexable multi-page corporate site with a consistent visual identity.',
      solution:
        'React 19 + TypeScript + Vite 8 + React Router 7; Tailwind 4 and Framer Motion; React Hook Form + Zod; React Helmet Async, sitemap and prerender.',
      features: [
        'Home, About, Solutions, Equipment, Services, Clients and Contact.',
        'Layout with navbar, footer, breadcrumbs and WhatsApp button.',
        'Forms with React Hook Form and Zod.',
        'Per-page SEO, canonical, sitemap and robots.txt.',
        'SSR and route prerendering.',
        'Responsive design with animations and reduced-motion.',
      ],
      architecture:
        'React 19 + Vite → React Router 7 → SEO/Helmet → static prerender → indexable HTML on Render. No custom backend.',
      contribution: 'Frontend development. Collaborative project with Karen Castañeda.',
      highlights: [
        { value: 'SSR', label: 'prerender' },
        { value: 'SEO', label: 'sitemap + JSON-LD' },
        { value: '8', label: 'routes' },
      ],
      gallery: {
        home: { alt: 'Home page', caption: 'CB Colombia corporate home.' },
        solutions: { alt: 'Solutions', caption: 'Industrial laundry solutions.' },
        equipment: { alt: 'Equipment', caption: 'Equipment catalog.' },
        contact: { alt: 'Contact', caption: 'Contact form and channels.' },
      },
    },
    'salsas-wings': {
      short:
        'A full-stack system to manage orders, kitchen, inventory, cash and WhatsApp for a restaurant.',
      overview:
        'Salsas Wings centralizes a wing restaurant operation: orders, kitchen monitor, recipe-based inventory, cash closings, analytics and WhatsApp conversations.',
      challenge:
        'Unify operations, inventory and customer communication in a single platform with roles and traceability.',
      solution:
        'FastAPI backend with routers, services and repositories; SQLModel + PostgreSQL; React 19 frontend with CSS Modules and Recharts; WhatsApp Business API integration; Docker.',
      features: [
        'Manual orders with states and a Kanban kitchen monitor.',
        'Recipe-linked inventory and stock deduction.',
        'Cash closings, expenses and payment reconciliation.',
        'PDF reports, CSV export and sales analytics.',
        'Admin, cashier and kitchen roles.',
        'WhatsApp webhook message intake and automatic replies.',
        'User action auditing.',
      ],
      architecture:
        'React 19 → FastAPI (routers → services → repositories → entities) → PostgreSQL; conversational bot and WhatsApp webhooks; Docker/Nginx for deployment.',
      contribution:
        'Full-stack development. Collaborative project with Karen Castañeda. The monitor polls every 15 s (not WebSockets) and the bot does not yet create orders automatically.',
      highlights: [
        { value: '3', label: 'roles' },
        { value: '15 s', label: 'kitchen polling' },
        { value: 'WhatsApp', label: 'webhooks' },
      ],
      gallery: {
        kitchen: { alt: 'Kitchen monitor', caption: 'Kanban board for preparation and delivery.' },
        order: { alt: 'Order form', caption: 'Order creation and editing.' },
        inventory: { alt: 'Inventory', caption: 'Supplies, recipes and stock alerts.' },
        cash: { alt: 'Cash closing', caption: 'Cash and electronic payment reconciliation.' },
        analytics: { alt: 'Analytics', caption: 'Sales, average ticket and best sellers.' },
        whatsapp: { alt: 'WhatsApp', caption: 'Conversations and automatic replies.' },
      },
    },
    'app-predicciones-mundial': {
      short:
        'A 2026 World Cup predictions platform with modular architecture and automatic scoring.',
      overview:
        'AppPrediccionesMundial lets users submit match and stage predictions, compete in a ranking and manage official results with score recalculation.',
      challenge:
        'Model stages, third-placed teams and knockout rounds, and compute scores consistently across hundreds of possible combinations.',
      solution:
        'React 18 + Vite frontend; FastAPI backend with a Gateway and modular services; SQLModel; JWT, roles and prediction locking; SQLite/PostgreSQL; handling of the 495 third-place combinations.',
      features: [
        'Registration, login and profiles with JWT.',
        'Group-stage, third-place and knockout predictions.',
        'Ranking and national team statistics.',
        'Admin panel for official results.',
        'Automatic score recalculation.',
        'Scoring for matches, group positions and knockouts.',
        'Modular architecture with a Gateway and separate services.',
      ],
      architecture:
        'React 18 → Gateway → auth, registration, predictions and admin services → SQLite/PostgreSQL. Modules run as Uvicorn processes; deployment starts them in the same environment.',
      contribution:
        'Frontend and modular backend development (complete modules). Personal collaborative project with Karen Castañeda.',
      highlights: [
        { value: '495', label: 'third-place combinations' },
        { value: 'Gateway', label: 'architecture' },
        { value: '2026', label: 'World Cup' },
      ],
      gallery: {
        lobby: { alt: 'Lobby', caption: 'Main access and navigation.' },
        groups: { alt: 'Group predictions', caption: 'Group-stage predictions.' },
        ranking: { alt: 'Ranking', caption: 'Participant leaderboard.' },
        admin: { alt: 'Official results', caption: 'Results administration panel.' },
        stats: { alt: 'Statistics', caption: 'National team statistics.' },
      },
    },
  },
  experience: {
    eyebrow: 'Career',
    title: 'Experience & Background.',
    description:
      'Research, professional development, publications and education. Each stage brought a different perspective on how to build systems.',
    kindLabels: {
      work: 'Experience',
      research: 'Research',
      publication: 'Publication',
      leadership: 'Leadership',
      education: 'Education',
      award: 'Award',
    },
    entries: {
      laundrox: {
        period: 'March 2025 — Present',
        title: 'Software/Hardware Engineer',
        org: 'Laundrox Technology',
        description:
          'Development of a smart laundry management solution integrating software, backend and physical devices.',
        bullets: [
          'Frontend and backend development with FastAPI.',
          'MongoDB and device API integration.',
          'Communication between ESP32 and backend services.',
          'Integration of sensors, relays and laundry equipment.',
          'Hardware-software solution design.',
        ],
      },
      rallys: {
        period: 'June 2026 — December 2026',
        title: 'Frontend, Administration & Deployment',
        org: "Rally's Motos",
        description:
          'Motorcycle accessories e-commerce platform with React Router 8, Django REST and PostgreSQL.',
        bullets: [
          'SSR frontend with React 19 and React Router 8.',
          'Catalog administration panel.',
          'VPS deployment with Caddy, Gunicorn and systemd.',
        ],
        note: 'Collaborative project with Franklin González.',
      },
      'cb-colombia': {
        period: 'September 2026 — November 2026',
        title: 'Frontend Developer',
        org: 'CB Colombia SAS',
        description:
          'Corporate site for an industrial and commercial laundry company, with SSR and technical SEO.',
        bullets: [
          'Frontend development with React 19 and TypeScript.',
          'Prerendering and per-page SEO metadata.',
        ],
        note: 'Collaborative project with Karen Castañeda.',
      },
      kafe: {
        period: 'February 2026 — November 2026',
        title: 'Research & Development',
        org: 'KAFE Reloaded · Universidad Sergio Arboleda',
        description:
          'Language, Machine Learning, Deep Learning and developer tools ecosystem built with ANTLR and Python.',
        bullets: [
          'DSL, grammar and compiler design.',
          'ML and Deep Learning libraries.',
          'Developer tools and agents.',
        ],
        note: 'Collaborative project with Karen Castañeda and Franklin González.',
      },
      'salsas-wings': {
        period: 'January 2026 — May 2026',
        title: 'Full-Stack Developer',
        org: 'Salsas Wings',
        description:
          'Restaurant operations management system: orders, kitchen, inventory, cash and WhatsApp.',
        bullets: [
          'Modular backend with FastAPI, SQLModel and PostgreSQL.',
          'React panel with roles and kitchen monitor.',
          'WhatsApp Business API integration.',
        ],
        note: 'Collaborative project with Karen Castañeda.',
      },
      'ieee-colcom': {
        period: '2023',
        title: 'Co-author — IEEE Publication',
        org: 'IEEE COLCOM 2023',
        description: 'An IoT System for Telemedicine Utilizing Electrocardiogram Technology.',
        bullets: [
          'Authors: Josh López, Julián Lozada, Marco Terán, Ana Cediel and Maria Camila Tole.',
          'Publication on an IoT telemedicine system with ECG.',
        ],
      },
      leadership: {
        period: '—',
        title: 'Student Representative',
        org: 'Board of Directors · Universidad Sergio Arboleda',
        description: 'Student representation before the university Board of Directors.',
        bullets: [],
      },
      'education-electronics': {
        period: 'Cum Laude',
        title: 'Electronic Engineering',
        org: 'Universidad Sergio Arboleda',
        description: 'Degree with Cum Laude distinction.',
        bullets: [],
      },
      'education-cs-ai': {
        period: 'In progress',
        title: 'Computer Science & Artificial Intelligence',
        org: 'Universidad Sergio Arboleda',
        description: 'Studies in computer science and artificial intelligence.',
        bullets: [],
      },
      award: {
        period: '2023 — 2024',
        title: 'Best Electronic Engineering Student',
        org: 'Universidad Sergio Arboleda',
        description:
          'Recognition during the last four semesters of 2023–2024, with an average above 4.6.',
        bullets: [],
      },
    },
  },
  skills: {
    eyebrow: 'Capabilities',
    title: 'Technical Skills.',
    description:
      'Technologies, tools and foundations I use to design, build and integrate technology solutions.',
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
    relatedTo: 'Related projects',
    usedIn: 'Used in',
    noProjects: 'Cross-cutting foundation',
    hint: 'Each technology links to the projects where it was used.',
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's build something meaningful.",
    description:
      'I am open to professional opportunities, collaborations and projects related to software engineering, artificial intelligence and technology development.',
    email: 'joshlopezmurcia@gmail.com',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    cta: 'Send an email',
    availability: 'Open to Opportunities',
    location: 'Bogotá, Colombia',
    responseNote: 'I usually reply within 24–48 hours.',
  },
  footer: {
    tagline: 'I build technology that connects software, intelligence and the real world.',
    sections: 'Sections',
    connect: 'Connect',
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
    builtWith: 'Built with Angular and TypeScript.',
  },
};
