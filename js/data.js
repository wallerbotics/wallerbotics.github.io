// Every project shown on the page. Text is [en, es].
const GH = 'https://github.com/wallerbotics/';
const PAGES = 'https://wallerbotics.github.io/';

export const FILTERS = [
  { id: 'all', label: ['All', 'Todos'] },
  { id: 'web', label: ['Web', 'Web'] },
  { id: 'mobile', label: ['Mobile apps', 'Apps móviles'] },
  { id: 'social', label: ['Social media', 'Redes sociales'] },
  { id: 'ecommerce', label: ['E-commerce', 'E-commerce'] },
  { id: 'ai', label: ['AI', 'IA'] },
  { id: 'iot', label: ['IoT', 'IoT'] },
  { id: 'domotics', label: ['Domotics', 'Domótica'] },
  { id: 'hardware', label: ['Hardware & firmware', 'Hardware y firmware'] },
  { id: 'bio', label: ['Bioinformatics', 'Bioinformática'] },
  { id: 'health', label: ['Biotech', 'Biotecnología'] },
  { id: 'automation', label: ['Automation', 'Automatización'] },
  { id: 'robotics', label: ['Robotics', 'Robótica'] },
];

export const FEATURED = [
  {
    id: 'sensebell', year: '2025', cats: ['iot', 'domotics', 'ai', 'hardware', 'mobile'], carousel: true, img: 'img/sensebell.jpg?v=2', accent: '#2dd4bf',
    title: 'SenseBell',
    kicker: ['Smart-home doorbell + haptic wristband', 'Timbre domótico + pulsera háptica'],
    desc: [
      'A domotics doorbell for the smart home that recognizes who is at the door and tells you with a vibration on your wrist. The camera identifies the visitor by their face, the system assigns a priority and the wristband vibrates with a different pattern for each level, so the house can let you know even when you can\'t hear it.',
      'Un timbre domótico para la casa inteligente que reconoce quién está en la puerta y te avisa con una vibración en la muñeca. La cámara identifica a la visita por su cara, el sistema le asigna una prioridad y la pulsera vibra con un patrón distinto para cada nivel, así la casa te avisa aunque no la escuches.',
    ],
    tags: [['Domotics', 'Domótica'], 'ESP32', 'ESP8266', 'Python', 'OpenCV', 'Firebase', 'React Native'],
    site: PAGES + 'sense-bell-site/', code: GH + 'sense-bell',
    parts: [
      { name: ['Mobile app', 'App móvil'], repo: 'sense-bell' },
      { name: ['ESP firmware', 'Firmware ESP'], repo: 'Smart-IoT-with-ESP' },
      { name: ['Face recognition', 'Reconocimiento facial'], repo: 'Facial-Recognition-Python' },
      { name: ['Speech recognition', 'Reconocimiento de voz'], repo: 'Speech-Recognition-Python' },
      { name: ['Speech-to-text on ESP32', 'Voz a texto en ESP32'], repo: 'Speech_To_Text_ESP32' },
      { name: ['INMP441 microphone', 'Micrófono INMP441'], repo: 'INMP441' },
    ],
  },
  {
    id: 'crucible', year: '2026', cats: ['bio', 'ai', 'web'], carousel: true, img: 'img/crucible.jpg?v=2', accent: '#ff5a2a',
    title: 'Crucible',
    kicker: ['What a face can and can\'t tell', 'Lo que una cara puede y no puede decir'],
    desc: [
      'Selfie ancestry apps sell country-level percentages from a face. Crucible puts that machine on trial: models in your browser read your age, which a face does show, and your ancestry, which it mostly doesn\'t. Load your raw DNA file from 23andMe, AncestryDNA, MyHeritage or FamilyTreeDNA and it compares the face against your genes: admixture across broad regions plus paternal and maternal haplogroups. Nothing is uploaded or stored.',
      'Las apps de ascendencia por selfie venden porcentajes por país a partir de una cara. Crucible pone esa máquina a prueba: modelos en tu navegador leen tu edad, que la cara sí muestra, y tu ascendencia, que casi no muestra. Cargá tu archivo de ADN crudo de 23andMe, AncestryDNA, MyHeritage o FamilyTreeDNA y compara la cara con tus genes: admixture por grandes regiones y haplogrupos paterno y materno. No se sube ni se guarda nada.',
    ],
    tags: ['Python', 'PyTorch', 'Computer vision', ['Raw DNA', 'ADN crudo'], 'Admixture', 'ONNX'],
    site: PAGES + 'crucible-site/', code: null,
  },
  {
    id: 'transmaxx', year: '2026', cats: ['mobile', 'social', 'ai', 'health'], img: 'img/transmaxx.jpg?v=2', accent: '#5ee0c8', carousel: true, soon: true,
    title: 'Transmaxx',
    kicker: ['Transgender health and lookmaxxing, tracked privately', 'Salud trans y lookmaxxing, registrados en privado'],
    desc: [
      'A community app for transgender health and transition tracking, built with Kotlin Multiplatform for Android and iOS. Follow hormone therapy, make sense of lab results, train your voice and track body changes with on-device body scans: pose estimation, plus prototype LiDAR and TrueDepth 3D measurements on iPhone. There\'s also a safety mode with a quick exit and a duress PIN. It\'s local-first: health data stays encrypted on the phone.',
      'Una app comunitaria de salud trans y seguimiento de la transición, hecha con Kotlin Multiplatform para Android e iOS. Seguí la terapia hormonal, entendé tus análisis, entrená la voz y registrá los cambios del cuerpo con escaneos corporales en el dispositivo: estimación de pose y, en iPhone, mediciones 3D con LiDAR y TrueDepth en fase de prototipo. También tiene un modo seguro con salida rápida y PIN de coacción. Funciona sin conexión: los datos de salud quedan cifrados en el teléfono.',
    ],
    tags: ['Kotlin Multiplatform', 'Android', 'iOS', ['Body scanning', 'Escaneo corporal'], 'LiDAR', 'TensorFlow Lite', ['On-device AI', 'IA en el dispositivo']],
    site: 'https://transmaxx-ec1a8.web.app/', code: null,
  },
  {
    id: 'labs', year: '2023–2024', cats: ['automation'], accent: '#ffb200', wide: true,
    title: ['Automation simulators', 'Simuladores de automatización'],
    kicker: ['PLC ladder and PIC Assembly, running live', 'Ladder de PLC y Assembly de PIC, en vivo'],
    subs: [
      {
        id: 'plc', year: '2024', img: 'img/plc.jpg?v=2', accent: '#ffb200',
        title: 'PLC Lab',
        kicker: ['IDEC and Siemens simulator', 'Simulador IDEC y Siemens'],
        desc: [
          'My IDEC WindLDR and Siemens STEP 7 programs running live in the browser, each one wired to an animated machine. Call the elevator to any floor, carry a load across with the crane\'s electromagnet or watch the bottling line fill and count bottles, while the ladder diagram lights up.',
          'Mis programas de IDEC WindLDR y Siemens STEP 7 corriendo en vivo en el navegador, cada uno conectado a una máquina animada. Llamá al ascensor a cualquier piso, mové una carga con el electroimán de la grúa o mirá cómo la línea de envasado llena y cuenta botellas, mientras se ilumina el diagrama ladder.',
        ],
        tags: ['Ladder', 'IDEC', 'Siemens S7', 'JavaScript', 'SVG'],
        site: PAGES + 'plc-lab/', code: GH + 'plc-lab',
        parts: [
          { name: ['IDEC programs', 'Programas IDEC'], repo: 'plc-ladder' },
          { name: ['STEP 7 project', 'Proyecto STEP 7'], repo: 'siemensSTEP7' },
        ],
      },
      {
        id: 'pic16', year: '2023', img: 'img/pic16.jpg?v=2', accent: '#2ee6a8',
        title: 'PIC16 Lab',
        kicker: ['PIC16F84A assembler and simulator', 'Ensamblador y simulador del PIC16F84A'],
        desc: [
          'Write, assemble and run PIC Assembly in the browser. It encodes the real 14-bit opcodes, runs cycle by cycle at 4 MHz and shows registers, the stack, RAM and the LEDs on PORTB, with breakpoints and step-by-step execution.',
          'Escribí, ensamblá y corré Assembly de PIC en el navegador. Codifica los opcodes reales de 14 bits, ejecuta ciclo a ciclo a 4 MHz y muestra los registros, la pila, la RAM y los LEDs del PORTB, con breakpoints y ejecución paso a paso.',
        ],
        tags: ['Assembly', 'PIC16F84A', 'JavaScript'],
        site: PAGES + 'pic16-lab/', code: GH + 'pic16-lab',
        parts: [{ name: ['Original .asm programs', 'Programas .asm originales'], repo: 'microcontroladores' }],
      },
    ],
  },
  {
    id: 'minerva', year: '2021', cats: ['web', 'mobile', 'social'], img: 'img/minerva.jpg?v=2', accent: '#8b5cf6',
    title: 'Minerva',
    kicker: ['PDF library and reading club', 'Biblioteca de PDF y club de lectura'],
    desc: [
      'A personal PDF library with a real-time reading club: private chats, groups and a room for every book, plus a floating chat bubble that follows you around the app. One codebase for iOS, Android and the web.',
      'Una biblioteca personal de PDF con un club de lectura en tiempo real: chats privados, grupos y una sala por cada libro, más una burbuja de chat flotante que te acompaña por toda la app. Un solo código para iOS, Android y web.',
    ],
    tags: ['React Native', 'Expo', 'Firebase'],
    site: PAGES + 'Minerva/', code: GH + 'Minerva',
  },
  {
    id: 'biohackers', year: '2021', cats: ['web', 'ecommerce'], img: 'img/biohackers.jpg?v=2', accent: '#e040fb',
    title: 'Biohackers',
    kicker: ['Transhumanist e-commerce', 'E-commerce transhumanista'],
    desc: [
      'The first biotech store of Argentina in 2045: implants, immortal DNA and digital oxytocin, with an 8-bit cyberpunk look. A full shop with categories, product pages, a cart and orders saved to Firebase.',
      'La primera tienda biotecnológica de la Argentina de 2045: implantes, ADN inmortal y oxitocina digital, con estética cyberpunk 8-bit. Una tienda completa con categorías, fichas de producto, carrito y órdenes guardadas en Firebase.',
    ],
    tags: ['React', 'Firebase', 'Pixel art'],
    site: PAGES + 'biohackers-waller/', code: GH + 'biohackers-waller',
  },
  {
    id: 'algoritmos', year: '2021', cats: ['web'], img: 'img/algoritmos.jpg?v=3', accent: '#f7df1e',
    title: ['Math algorithms with JS', 'Algoritmos matemáticos con JS'],
    kicker: ['Zeller, Bayes and dates', 'Zeller, Bayes y fechas'],
    desc: [
      'Zeller\'s congruence for the day of the week, Bayes\' theorem with a worked example and the distance between two dates, each explained and calculated live as you type.',
      'La congruencia de Zeller para el día de la semana, el teorema de Bayes con un ejemplo y la distancia entre dos fechas, cada uno explicado y calculado en vivo mientras escribís.',
    ],
    tags: ['JavaScript', 'HTML', 'CSS'],
    site: PAGES + 'algoritmosmatematicosconjs/', siteEs: PAGES + 'algoritmosmatematicosconjs/es/', code: GH + 'algoritmosmatematicosconjs',
  },
  {
    id: 'aritmetica', year: '2021', cats: ['web'], img: 'img/aritmetica.jpg?v=3', accent: '#f7df1e',
    title: ['Arithmetic with JS', 'Aritmética con JavaScript'],
    kicker: ['Sums, products and Fibonacci', 'Sumatorio, productorio y Fibonacci'],
    desc: [
      'Sigma and product notation and the Fibonacci sequence translated into code with nothing but loops. Each section explains the notation and has a calculator that answers as you type.',
      'La notación sigma, el productorio y la sucesión de Fibonacci traducidos a código, solo con bucles. Cada sección explica la notación y tiene una calculadora que responde mientras escribís.',
    ],
    tags: ['JavaScript', 'HTML', 'CSS'],
    site: PAGES + 'aritmeticaconjavascript/', siteEs: PAGES + 'aritmeticaconjavascript/es/', code: GH + 'aritmeticaconjavascript',
  },
];

// Hardware work without a site: shown as compact cards.
export const BENCH = [
  {
    id: 'robodk', year: '2024', cats: ['robotics'], icon: 'arm', accent: '#60a5fa',
    title: 'RoboDK',
    desc: [
      'Industrial robot stations simulated in RoboDK for my lab assignments, TP 1 through TP 10.',
      'Estaciones de robots industriales simuladas en RoboDK para mis trabajos prácticos, del TP 1 al TP 10.',
    ],
    tags: ['RoboDK', ['Robot simulation', 'Simulación de robots']],
    code: GH + 'roboDK',
  },
  {
    id: 'motors', year: '2023', cats: ['robotics', 'hardware'], icon: 'stepper', accent: '#f472b6',
    title: ['Stepper motor control', 'Control de motores paso a paso'],
    desc: [
      'Arduino sketches for bipolar steppers: a full-turn test, linear motion measured in centimeters and an axis driven from an Arduino Mega with end-stop pins.',
      'Sketches de Arduino para motores paso a paso bipolares: una prueba de vuelta completa, movimiento lineal medido en centímetros y un eje manejado desde un Arduino Mega con fines de carrera.',
    ],
    tags: ['Arduino', 'C++', ['Steppers', 'Paso a paso']],
    code: GH + 'arduino-motors',
  },
  {
    id: 'robotica1', year: '2023', cats: ['robotics', 'hardware'], icon: 'sonar', accent: '#fbbf24',
    title: ['Robotics prototype', 'Prototipo de robótica'],
    desc: [
      'An ultrasonic sensor watches the path and stops a PWM-driven DC motor, lighting a warning LED, when something comes within 10 cm.',
      'Un sensor ultrasónico vigila el camino y frena un motor de continua manejado por PWM, encendiendo un LED de aviso, cuando algo se acerca a menos de 10 cm.',
    ],
    tags: ['Arduino', 'HC-SR04', 'PWM'],
    code: GH + 'proyecto-robotica-1',
  },
  {
    id: 'neopixel', year: '2023', cats: ['hardware', 'iot'], icon: 'rgb', accent: '#a78bfa',
    title: ['RGB LED controller', 'Controlador de LED RGB'],
    desc: [
      'NeoPixel colors driven by a joystick, by proximity through an ultrasonic sensor or by Bluetooth commands, with smooth 100-step color transitions.',
      'Colores de NeoPixel manejados con un joystick, por proximidad con un sensor ultrasónico o por comandos Bluetooth, con transiciones suaves de 100 pasos.',
    ],
    tags: ['Arduino', 'NeoPixel', 'Bluetooth'],
    code: GH + 'Adafruit-Neopixel-RGB',
  },
];

export const GH_PROFILE = 'https://github.com/wallerbotics';
export const GH_BASE = GH;
