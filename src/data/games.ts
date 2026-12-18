import { FORGE_ASSETS } from '../config/gift';

export type GameCategory = 'Souls-like' | 'Terror' | 'Zelda';

export interface GameDetails {
  developer: string;
  platforms: string;
  duration: string;
  extendedDescription: string;
  highlights: string[];
  metalPairing: string;
}

export interface GameEntry {
  id: string;
  title: string;
  year: number;
  category: GameCategory;
  subgenre: string;
  description: string;
  metricLabel: 'Dificultad' | 'Nivel de miedo';
  skulls: 1 | 2 | 3 | 4 | 5;
  coverImage: string;
  details: GameDetails;
}

/**
 * Catálogo de videojuegos de Forja de Metal.
 * Para añadir más títulos, agrega un nuevo objeto al array siguiendo la interfaz GameEntry.
 */
export const GAMES_CATALOG: GameEntry[] = [
  // --- SOULS-LIKE ---
  {
    id: 'dark-souls',
    title: 'Dark Souls: Remastered',
    year: 2011,
    category: 'Souls-like',
    subgenre: 'RPG de acción oscuro',
    description:
      'El origen del mito en Lordran. Hogueras escasas, atajos interconectados y combates donde cada error se paga con sangre.',
    metricLabel: 'Dificultad',
    skulls: 5,
    coverImage: FORGE_ASSETS.soulsCover,
    details: {
      developer: 'FromSoftware',
      platforms: 'PC · PS4 · PS5 · Xbox · Switch',
      duration: '45–65 horas',
      extendedDescription:
        'Un peregrinaje solitario por un reino en ruinas donde el mapa entero es un puzle vertical. Sin minimapas ni flechas que te lleven de la mano, aprendes leyendo el escenario, escuchando cada golpe de escudo y celebrando cada hoguera encendida como una victoria.',
      highlights: [
        'Diseño de niveles interconectado inolvidable desde el Santuario de Enlace.',
        'Jefes legendarios como Ornstein y Smough o Artorias del Abismo.',
        'Narrativa ambiental críptica oculta en descripciones de armas y armaduras.',
      ],
      metalPairing: 'Candlemass — Epicus Doomicus Metallicus',
    },
  },
  {
    id: 'bloodborne',
    title: 'Bloodborne',
    year: 2015,
    category: 'Souls-like',
    subgenre: 'Souls gótico lovecraftiano',
    description:
      'Cacería nocturna en Yharnam sin escudos en los que esconderse: agresividad pura, armas transformables y horror cósmico.',
    metricLabel: 'Dificultad',
    skulls: 5,
    coverImage: FORGE_ASSETS.horrorActionCover,
    details: {
      developer: 'FromSoftware',
      platforms: 'PS4 · PS5',
      duration: '35–50 horas',
      extendedDescription:
        'Cambia la paciencia defensiva por una danza sangrienta bajo la luna pálida. El sistema de recuperación de vida al contraatacar premia lanzarse hacia el peligro mientras la ciudad muta de pesadilla victoriana a horror cósmico.',
      highlights: [
        'Armas truco con dos formas y combos fluidos (Cuchilla Dentada, Espada de Ludwig).',
        'Parry con arma de fuego que castiga al enemigo al instante.',
        'Expansión Antiguos Cazadores con algunos de los mejores jefes del género.',
      ],
      metalPairing: 'Cradle of Filth / Opeth — Blackwater Park',
    },
  },
  {
    id: 'elden-ring',
    title: 'Elden Ring',
    year: 2022,
    category: 'Souls-like',
    subgenre: 'Souls mundo abierto',
    description:
      'Las Tierras Intermedias llevan la fórmula Souls a una escala colosal con builds infinitas y jefes legendarios.',
    metricLabel: 'Dificultad',
    skulls: 4,
    coverImage: FORGE_ASSETS.soulsBossCover,
    details: {
      developer: 'FromSoftware',
      platforms: 'PC · PS4 · PS5 · Xbox One · Xbox Series',
      duration: '80–130 horas',
      extendedDescription:
        'Si un jefe te aplasta, puedes cabalgar con Torrentera hacia otro horizonte, saquear catacumbas ocultas, forjar nuevas cenizas de guerra y regresar convertido en una fuerza imparable.',
      highlights: [
        'Libertad total de exploración con mazmorras legacy colosales.',
        'Cientos de hechizos, invocaciones y armas únicas para experimentar.',
        'Dirección artística de portada de disco de power/doom metal en cada zona.',
      ],
      metalPairing: 'Visigoth — Conqueror’s Oath',
    },
  },
  {
    id: 'sekiro',
    title: 'Sekiro: Shadows Die Twice',
    year: 2019,
    category: 'Souls-like',
    subgenre: 'Acción rítmica de katana',
    description:
      'Sin invocaciones ni escudos: puro duelo de acero, desvíos al milisegundo y postura mortal en el Japón Sengoku.',
    metricLabel: 'Dificultad',
    skulls: 5,
    coverImage: FORGE_ASSETS.soulsBossCover,
    details: {
      developer: 'FromSoftware',
      platforms: 'PC · PS4 · PS5 · Xbox One · Xbox Series',
      duration: '30–45 horas',
      extendedDescription:
        'Aquí no hay barras de energía que subir a base de farmear niveles: solo tu ritmo, el choque metálico de las hojas y el arte del desvío perfecto hasta romper la postura del rival.',
      highlights: [
        'Combate más afilado y satisfactorio basado en choques de espada.',
        'Gancho ninja y herramientas prostéticas para movilidad y contraataques.',
        'Duelos inolvidables como Genichiro Ashina o Isshin, Maestro Espadachín.',
      ],
      metalPairing: 'Whispered — Metsutan',
    },
  },
  {
    id: 'lies-of-p',
    title: 'Lies of P',
    year: 2023,
    category: 'Souls-like',
    subgenre: 'Souls belle époque',
    description:
      'Una reinterpretación oscura y mecánica de Pinocho en Krat, con parries exigentes, brazos legión y jefes memorables.',
    metricLabel: 'Dificultad',
    skulls: 4,
    coverImage: FORGE_ASSETS.soulsCover,
    details: {
      developer: 'NEOWIZ / Round8 Studio',
      platforms: 'PC · PS4 · PS5 · Xbox One · Xbox Series',
      duration: '30–40 horas',
      extendedDescription:
        'El heredero espiritual más sólido de Bloodborne. Combina bloqueo perfecto estilo Sekiro con un sistema modular donde intercambias hojas y empuñaduras para crear tu arma ideal.',
      highlights: [
        'Sistema de ensamblaje libre de armas y brazos mecánicos intercambiables.',
        'Estética steampunk gótica llena de marionetas desquiciadas y alquimia.',
        'Ritmo pulido con jefes de múltiples fases muy exigentes.',
      ],
      metalPairing: 'Avatar — Feathers & Flesh',
    },
  },
  {
    id: 'nioh-2',
    title: 'Nioh 2',
    year: 2020,
    category: 'Souls-like',
    subgenre: 'Souls técnico yokai',
    description:
      'Combate ultraprofundo con tres posturas, gestión de ki y transformaciones demoníacas contra hordas de yokai.',
    metricLabel: 'Dificultad',
    skulls: 5,
    coverImage: FORGE_ASSETS.doomSlayerCover,
    details: {
      developer: 'Team Ninja',
      platforms: 'PC · PS4 · PS5',
      duration: '50–90 horas',
      extendedDescription:
        'Mezcla la exigencia de un Souls con la velocidad técnica de Ninja Gaiden. Dominar el pulso de ki y encadenar habilidades yokai convierte cada pelea en una coreografía agresiva sin respiro.',
      highlights: [
        'Tres posturas (alta, media y baja) con movimientos y esquivas diferenciadas.',
        'Contraataque explosivo y transformación en demonio para girar la batalla.',
        'Variedad inmensa de armas: odachi, guadaña, tonfas, hachas y katanas.',
      ],
      metalPairing: 'Trivium — Shogun',
    },
  },

  // --- TERROR ---
  {
    id: 'resident-evil-2',
    title: 'Resident Evil 2 Remake',
    year: 2019,
    category: 'Terror',
    subgenre: 'Survival horror clásico',
    description:
      'Pasillos oscuros en la comisaría de Raccoon City, munición contada y los pasos implacables de Mr. X pisándote los talones.',
    metricLabel: 'Nivel de miedo',
    skulls: 4,
    coverImage: FORGE_ASSETS.terrorCover,
    details: {
      developer: 'Capcom',
      platforms: 'PC · PS4 · PS5 · Xbox One · Xbox Series',
      duration: '10–16 horas',
      extendedDescription:
        'Cada bala cuenta y los zombis aguantan más de lo que esperas. Explorar el ala este con solo una linterna mientras escuchas puertas abrirse cerca genera una tensión constante.',
      highlights: [
        'Dos campañas entrelazadas (Leon y Claire) con rutas y jefes distintos.',
        'Gestión clásica de inventario, baúles y puzles en la comisaría.',
        'Diseño sonoro brutal: los pasos pesados de Tyrant resuenan por todo el edificio.',
      ],
      metalPairing: 'Fear Factory — Demanufacture',
    },
  },
  {
    id: 'silent-hill-2',
    title: 'Silent Hill 2',
    year: 2001,
    category: 'Terror',
    subgenre: 'Terror psicológico',
    description:
      'Niebla asfixiante, radio con estática y culpa hecha monstruo. La obra cumbre del terror atmosférico y opresivo.',
    metricLabel: 'Nivel de miedo',
    skulls: 5,
    coverImage: FORGE_ASSETS.terrorCover,
    details: {
      developer: 'Team Silent (Konami)',
      platforms: 'PC · PS2 · PS5 (Remake 2024)',
      duration: '8–12 horas',
      extendedDescription:
        'Más allá de los sustos fáciles, construye un descenso psicológico inquietante donde cada criatura y cada pasillo oxidado del Otro Mundo reflejan la mente de James Sunderland.',
      highlights: [
        'Banda sonora hipnótica e industrial de Akira Yamaoka.',
        'La presencia imponente de Pyramid Head y escenarios opresivos.',
        'Una de las historias más maduras y perturbadoras del videojuego.',
      ],
      metalPairing: 'Katatonia / Nine Inch Nails — The Fragile',
    },
  },
  {
    id: 'dead-space',
    title: 'Dead Space',
    year: 2023,
    category: 'Terror',
    subgenre: 'Sci-fi survival horror',
    description:
      'Atrapado en la nave minera USG Ishimura con una cortadora de plasma y necromorfos saliendo de cada conducto.',
    metricLabel: 'Nivel de miedo',
    skulls: 4,
    coverImage: FORGE_ASSETS.scifiHorrorCover,
    details: {
      developer: 'Motive Studio / Visceral',
      platforms: 'PC · PS5 · Xbox Series',
      duration: '12–15 horas',
      extendedDescription:
        'Disparar a la cabeza no sirve: debes desmembrar estratégicamente con herramientas de ingeniería industrial mientras la nave entera cruje sin pausas de carga.',
      highlights: [
        'Interfaz diegética integrada en el traje RIG de Isaac Clarke.',
        'Desmembramiento táctico con cortadora de plasma, sierra y estasis.',
        'Secciones en gravedad cero e iluminación dinámica asfixiante.',
      ],
      metalPairing: 'Meshuggah — ObZen',
    },
  },
  {
    id: 'amnesia',
    title: 'Amnesia: The Dark Descent',
    year: 2010,
    category: 'Terror',
    subgenre: 'Terror en primera persona',
    description:
      'Sin armas para defenderte en el castillo Brennenburg: solo un farol con poco aceite, sombras vivas y cordura al límite.',
    metricLabel: 'Nivel de miedo',
    skulls: 5,
    coverImage: FORGE_ASSETS.soulsCover,
    details: {
      developer: 'Frictional Games',
      platforms: 'PC · PS4 · Xbox · Switch',
      duration: '8–10 horas',
      extendedDescription:
        'Redefinió el terror moderno quitando el combate por completo. Mirar a las criaturas nubla la visión y dispara el pánico; esconderte en un armario a oscuras tampoco es gratis.',
      highlights: [
        'Física interactiva para abrir puertas a mano, bloquear accesos y buscar yesca.',
        'Medidor de cordura que distorsiona sonido e imagen en la oscuridad.',
        'Secciones icónicas como la prisión y el sótano inundado.',
      ],
      metalPairing: 'My Dying Bride — The Angel and the Dark River',
    },
  },
  {
    id: 'alien-isolation',
    title: 'Alien: Isolation',
    year: 2014,
    category: 'Terror',
    subgenre: 'Sigilo y horror espacial',
    description:
      'Un único xenomorfo impredecible acechando la estación Sevastopol mientras el sensor de movimiento pita sin piedad.',
    metricLabel: 'Nivel de miedo',
    skulls: 5,
    coverImage: FORGE_ASSETS.scifiHorrorCover,
    details: {
      developer: 'Creative Assembly',
      platforms: 'PC · PS4 · Xbox One · Switch',
      duration: '16–20 horas',
      extendedDescription:
        'Fiel al terror analógico de 1979: monitores CRT, conductos metálicos y una inteligencia artificial dual que aprende de tus trucos. Cuando el pitido del rastreador se acelera, ya es tarde para correr.',
      highlights: [
        'IA impredecible del xenomorfo que patrulla por ruido y visión real.',
        'Fabricación improvisada de bengalas, emisores sonoros y cócteles molotov.',
        'Dirección artística retrofuturista idéntica a la película original.',
      ],
      metalPairing: 'Gojira — From Mars to Sirius',
    },
  },
  {
    id: 'outlast',
    title: 'Outlast',
    year: 2013,
    category: 'Terror',
    subgenre: 'Found footage survival',
    description:
      'Un manicomio abandonado, una cámara con visión nocturna y carreras desesperadas para no acabar hecho pedazos.',
    metricLabel: 'Nivel de miedo',
    skulls: 5,
    coverImage: FORGE_ASSETS.terrorCover,
    details: {
      developer: 'Red Barrels',
      platforms: 'PC · PS4 · Xbox One · Switch',
      duration: '5–8 horas',
      extendedDescription:
        'Terror directo y adrenalínico en Mount Massive Asylum. Tu único recurso es una videocámara que consume pilas rápido en visión nocturna mientras huyes a toda velocidad saltando obstáculos.',
      highlights: [
        'Persecuciones intensas y saltos de adrenalina constantes.',
        'Gestión angustiosa de baterías en la oscuridad total.',
        'El DLC Whistleblower eleva aún más la crudeza y el ritmo.',
      ],
      metalPairing: 'Slipknot — Iowa',
    },
  },

  // --- ZELDA ---
  {
    id: 'majoras-mask',
    title: "The Legend of Zelda: Majora's Mask",
    year: 2000,
    category: 'Zelda',
    subgenre: 'Aventura oscura y temporal',
    description:
      'Tres días antes de que la luna aplaste Términa. El Zelda más inquietante, melancólico y cercano al terror gótico.',
    metricLabel: 'Nivel de miedo',
    skulls: 3,
    coverImage: FORGE_ASSETS.zeldaCover,
    details: {
      developer: 'Nintendo EAD',
      platforms: 'N64 · 3DS · Switch Online',
      duration: '20–30 horas',
      extendedDescription:
        'Cada ciclo de 72 horas es una cuenta atrás frente a una luna grotesca que desciende sobre Ciudad Reloj. Sus máscaras encierran almas caídas y las misiones de sus habitantes transmiten una melancolía única en la saga.',
      highlights: [
        'Reloj de 3 días en tiempo real con rutinas únicas para cada personaje.',
        'Transformaciones mediante máscaras (Deku, Goron, Zora y Fiera Deidad).',
        'Atmósfera oscura, surrealista y cargada de simbolismo sobre el duelo.',
      ],
      metalPairing: 'Blind Guardian — Nightfall in Middle-Earth',
    },
  },
  {
    id: 'breath-of-the-wild',
    title: 'The Legend of Zelda: Breath of the Wild',
    year: 2017,
    category: 'Zelda',
    subgenre: 'Aventura de supervivencia',
    description:
      'Un Hyrule en ruinas donde la exploración libre, los centaleones y la libertad absoluta redefinieron los mundos abiertos.',
    metricLabel: 'Dificultad',
    skulls: 3,
    coverImage: FORGE_ASSETS.zeldaCover,
    details: {
      developer: 'Nintendo EPD',
      platforms: 'Switch · Wii U',
      duration: '50–100 horas',
      extendedDescription:
        'Desde el primer minuto puedes escalar cualquier montaña o ir directo al Castillo de Hyrule. El clima, el fuego y la física interactúan de forma orgánica mientras sobrevives con armas que se rompen en combate.',
      highlights: [
        'Exploración sin marcadores invasivos: el horizonte guía tu aventura.',
        'Combates épicos contra Guardianes y Centaleones plateados.',
        'Más de 120 santuarios de ingenio y física emergente.',
      ],
      metalPairing: 'Powerwolf / Rhapsody — Symphony of Enchanted Lands',
    },
  },
  {
    id: 'tears-of-the-kingdom',
    title: 'The Legend of Zelda: Tears of the Kingdom',
    year: 2023,
    category: 'Zelda',
    subgenre: 'Aventura épica e ingeniería',
    description:
      'Islas celestes, un subsuelo tenebroso lleno de aura maligna y fusión de armas para inventar máquinas imposibles.',
    metricLabel: 'Dificultad',
    skulls: 4,
    coverImage: FORGE_ASSETS.soulsBossCover,
    details: {
      developer: 'Nintendo EPD',
      platforms: 'Nintendo Switch',
      duration: '70–140 horas',
      extendedDescription:
        'Multiplica por tres el Hyrule conocido sumando los cielos luminosos y el Subsuelo en oscuridad absoluta. Con Ultramano y Combinación puedes fabricar desde mechas armados hasta espadas fusionadas con cuernos de dragón.',
      highlights: [
        'El Subsuelo ofrece exploración a ciegas iluminada con semillas luminosas.',
        'Construcción libre de vehículos, catapultas y trampas Zonnan.',
        'Clímax final apoteósico contra Ganondorf.',
      ],
      metalPairing: 'Symphony X — The Odyssey',
    },
  },
];
