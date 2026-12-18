import { FORGE_ASSETS } from '../config/gift';

export type MovieCategory = 'Terror' | 'Acción' | 'Terror + Acción';

export interface MovieDetails {
  director: string;
  runtime: string;
  cast: string;
  extendedSynopsis: string;
  whyWatch: string[];
  metalPairing: string;
}

export interface MovieEntry {
  id: string;
  title: string;
  year: number;
  category: MovieCategory;
  subgenre: string;
  synopsis: string;
  adrenaline: 1 | 2 | 3 | 4 | 5;
  fear: 1 | 2 | 3 | 4 | 5;
  coverImage: string;
  details: MovieDetails;
}

/**
 * Catálogo de películas de Forja de Metal.
 * Para añadir más recomendaciones nocturnas, agrega un elemento al array MOVIES_CATALOG.
 */
export const MOVIES_CATALOG: MovieEntry[] = [
  {
    id: 'alien',
    title: 'Alien, el octavo pasajero',
    year: 1979,
    category: 'Terror',
    subgenre: 'Terror espacial claustrofóbico',
    synopsis:
      'La tripulación de una nave carguera responde a una señal de auxilio en un planeta hostil y despierta a un depredador perfecto.',
    adrenaline: 3,
    fear: 5,
    coverImage: FORGE_ASSETS.scifiHorrorCover,
    details: {
      director: 'Ridley Scott',
      runtime: '117 min',
      cast: 'Sigourney Weaver, Tom Skerritt, John Hurt, Ian Holm',
      extendedSynopsis:
        'Lejos de las naves relucientes de la ciencia ficción clásica, la Nostromo es una fábrica industrial sucia y húmeda en el espacio profundo. La tensión crece plano a plano gracias a los diseños biomecánicos de H. R. Giger.',
      whyWatch: [
        'Atmósfera industrial insuperable que inspiró juegos como Dead Space o Alien: Isolation.',
        'Efectos prácticos y criatura que siguen imponiendo respeto hoy.',
        'Ritmo paciente que explota en un tramo final de puro pánico.',
      ],
      metalPairing: 'Sludge / Doom espacial oscuro',
    },
  },
  {
    id: 'the-thing',
    title: 'La Cosa (The Thing)',
    year: 1982,
    category: 'Terror',
    subgenre: 'Terror corporal y paranoia',
    synopsis:
      'En una base aislada de la Antártida, un organismo capaz de imitar cualquier forma de vida siembra la desconfianza total.',
    adrenaline: 3,
    fear: 5,
    coverImage: FORGE_ASSETS.terrorCover,
    details: {
      director: 'John Carpenter',
      runtime: '109 min',
      cast: 'Kurt Russell, Keith David, Wilford Brimley',
      extendedSynopsis:
        'Nadie sabe quién sigue siendo humano y quién es una réplica esperando su turno. John Carpenter firma un thriller helado con banda sonora minimalista de Ennio Morricone y los efectos prácticos más bestiales de los 80.',
      whyWatch: [
        'Efectos animatrónicos y transformaciones grotescas legendarias de Rob Bottin.',
        'Paranoia constante en un entorno completamente aislado por la nieve.',
        'MacReady con lanzallamas es historia viva del cine de género.',
      ],
      metalPairing: 'Thrash técnico / Death metal clásico',
    },
  },
  {
    id: 'event-horizon',
    title: 'Horizonte Final (Event Horizon)',
    year: 1997,
    category: 'Terror',
    subgenre: 'Horror cósmico en el espacio',
    synopsis:
      'Un equipo de rescate aborda una nave experimental desaparecida durante años que ha regresado de otra dimensión.',
    adrenaline: 3,
    fear: 5,
    coverImage: FORGE_ASSETS.scifiHorrorCover,
    details: {
      director: 'Paul W. S. Anderson',
      runtime: '96 min',
      cast: 'Laurence Fishburne, Sam Neill, Kathleen Quinlan',
      extendedSynopsis:
        'El motor gravitatorio de la nave abrió una puerta hacia un infierno cósmico y trajo algo de vuelta dentro de su casco gótico. Una pesadilla espacial oscura que sirvió de referencia directa a Dead Space.',
      whyWatch: [
        'Arquitectura de nave con estética de catedral metálica siniestra.',
        'Alucinaciones psicológicas y terror sobrenatural mezclado con sci-fi.',
        'Sam Neill desatado en uno de sus papeles más oscuros.',
      ],
      metalPairing: 'Metal industrial / Blackened death',
    },
  },
  {
    id: 'evil-dead-2013',
    title: 'Posesión Infernal (Evil Dead)',
    year: 2013,
    category: 'Terror',
    subgenre: 'Terror visceral y demoníaco',
    synopsis:
      'Cinco amigos en una cabaña aislada encuentran un libro encuadernado en piel humana que libera fuerzas despiadadas.',
    adrenaline: 4,
    fear: 5,
    coverImage: FORGE_ASSETS.doomSlayerCover,
    details: {
      director: 'Fede Álvarez',
      runtime: '91 min',
      cast: 'Jane Levy, Shiloh Fernandez, Jessica Lucas',
      extendedSynopsis:
        'Reinventa el clásico de Sam Raimi dejando atrás la comedia para abrazar una ferocidad implacable, lluvia de sangre real sin abuso de CGI y una escalada de brutalidad física sin tregua.',
      whyWatch: [
        'Maquillaje práctico brutal y diseño sonoro ensordecedor.',
        'Clímax bajo lluvia roja con motosierra digno de portada de Slayer.',
        'Ritmo directo al grano sin relleno.',
      ],
      metalPairing: 'Slayer / Deathcore agresivo',
    },
  },
  {
    id: 'blade',
    title: 'Blade',
    year: 1998,
    category: 'Terror + Acción',
    subgenre: 'Caza de vampiros y artes marciales',
    synopsis:
      'Un cazador mitad humano mitad vampiro recorre clubes clandestinos y guaridas subterráneas con espada y plata.',
    adrenaline: 5,
    fear: 3,
    coverImage: FORGE_ASSETS.horrorActionCover,
    details: {
      director: 'Stephen Norrington',
      runtime: '120 min',
      cast: 'Wesley Snipes, Stephen Dorff, Kris Kristofferson',
      extendedSynopsis:
        'Antes de que el cine de superhéroes se volviera familiar, Blade abrió camino con cuero negro, techno industrial, lluvia de sangre en discotecas y coreografías de katana sin piedad.',
      whyWatch: [
        'La escena inicial de la rave sangrienta es mítica.',
        'Wesley Snipes proyecta carisma frío en cada plano.',
        'Armas de plata, estacas y combate cuerpo a cuerpo contundente.',
      ],
      metalPairing: 'Industrial metal / Rammstein',
    },
  },
  {
    id: 'from-dusk-till-dawn',
    title: 'Abierto hasta el amanecer',
    year: 1996,
    category: 'Terror + Acción',
    subgenre: 'Road movie criminal y monstruos',
    synopsis:
      'Dos hermanos fugitivos cruzan la frontera y se refugian en un bar de carretera que esconde una trampa sangrienta.',
    adrenaline: 5,
    fear: 3,
    coverImage: FORGE_ASSETS.actionFuryCover,
    details: {
      director: 'Robert Rodriguez (Guion: Quentin Tarantino)',
      runtime: '108 min',
      cast: 'George Clooney, Quentin Tarantino, Harvey Keitel, Salma Hayek',
      extendedSynopsis:
        'Arranca como un thriller criminal seco en el desierto y, exactamente a mitad de metraje, pega un volantazo salvaje hacia el terror vampírico más gamberro y rockero de los 90.',
      whyWatch: [
        'Giro de género legendario en el bar Titty Twister.',
        'Banda sonora de rock sureño y guitarras abrasivas (Tito & Tarantula).',
        'Armas improvisadas y supervivencia hasta que salga el sol.',
      ],
      metalPairing: 'Stoner metal / ZZ Top & Pantera',
    },
  },
  {
    id: 'predator',
    title: 'Depredador (Predator)',
    year: 1987,
    category: 'Terror + Acción',
    subgenre: 'Acción militar y caza alienígena',
    synopsis:
      'Un comando de élite en la selva centroamericana descubre que ha pasado de cazador a presa de un guerrero invisible.',
    adrenaline: 5,
    fear: 4,
    coverImage: FORGE_ASSETS.terrorCover,
    details: {
      director: 'John McTiernan',
      runtime: '107 min',
      cast: 'Arnold Schwarzenegger, Carl Weathers, Jesse Ventura, Kevin Peter Hall',
      extendedSynopsis:
        'Empieza como cine bélico de testosterona pura y muta en un slasher de supervivencia en la jungla donde la tecnología avanzada cae ante barro, trampas primitivas y una hoguera nocturna.',
      whyWatch: [
        'Diseño icónico del Yautja y su visión térmica.',
        'Último acto silencioso donde Dutch usa ingenio y barro para sobrevivir.',
        'Ritmo impecable sin un solo minuto sobrante.',
      ],
      metalPairing: 'Heavy metal clásico / Judas Priest',
    },
  },
  {
    id: 'resident-evil-2002',
    title: 'Resident Evil',
    year: 2002,
    category: 'Terror + Acción',
    subgenre: 'Ciencia ficción zombi industrial',
    synopsis:
      'Una unidad táctica desciende a un laboratorio subterráneo sellado por una IA tras un brote biológico letal.',
    adrenaline: 4,
    fear: 3,
    coverImage: FORGE_ASSETS.scifiHorrorCover,
    details: {
      director: 'Paul W. S. Anderson',
      runtime: '100 min',
      cast: 'Milla Jovovich, Michelle Rodriguez, Eric Mabius',
      extendedSynopsis:
        'La Colmena bajo Raccoon City combina pasillos de acero, láseres mortales y hordas infectadas con una banda sonora electrónica e industrial firmada por Marilyn Manson y Marco Beltrami.',
      whyWatch: [
        'Estética industrial oscura de principio de los 2000.',
        'Secuencia del pasillo láser grabada a fuego en la cultura pop.',
        'Puro entretenimiento directo de acción y zombis.',
      ],
      metalPairing: 'Nu-Metal / Industrial (Slipknot, Fear Factory)',
    },
  },
  {
    id: 'underworld',
    title: 'Underworld',
    year: 2003,
    category: 'Terror + Acción',
    subgenre: 'Acción gótica nocturna',
    synopsis:
      'Una guerrera vampira descubre una conspiración en medio de la guerra secreta contra los licántropos bajo la ciudad.',
    adrenaline: 4,
    fear: 3,
    coverImage: FORGE_ASSETS.horrorActionCover,
    details: {
      director: 'Len Wiseman',
      runtime: '121 min',
      cast: 'Kate Beckinsale, Scott Speedman, Michael Sheen, Bill Nighy',
      extendedSynopsis:
        'Lluvia eterna, gabardinas, túneles de metro y balaceras con munición de nitrato de plata y radiación ultravioleta. Una mitología oscura que bebe directo del rol gótico nocturno.',
      whyWatch: [
        'Estética azul-carbón y gótica muy marcada.',
        'Hombres lobo con efectos prácticos imponentes.',
        'Tiroteos estilizados en mansiones y catacumbas.',
      ],
      metalPairing: 'Gothic metal / Lacuna Coil & Type O Negative',
    },
  },
  {
    id: 'doom-2005',
    title: 'Doom',
    year: 2005,
    category: 'Terror + Acción',
    subgenre: 'Acción militar sci-fi',
    synopsis:
      'Un escuadrón de marines espaciales investiga un incidente en Marte entre pasillos oscuros y criaturas mutadas.',
    adrenaline: 4,
    fear: 3,
    coverImage: FORGE_ASSETS.doomSlayerCover,
    details: {
      director: 'Andrzej Bartkowiak',
      runtime: '105 min',
      cast: 'Karl Urban, Dwayne Johnson, Rosamund Pike',
      extendedSynopsis:
        'Ciencia ficción sucia y directa en las instalaciones marcianas de la UAC. Pasillos oscuros, linternas acopladas al fusil y un homenaje final en primera persona que todo fan de los shooters recuerda.',
      whyWatch: [
        'La mítica secuencia en plano secuencia en primera persona con la BFG y motosierra.',
        'Karl Urban encarnando al marine clásico.',
        'Ideal para sesión nocturna sin pretensiones con volumen alto.',
      ],
      metalPairing: 'Djent / Groove metal (Mick Gordon, Meshuggah)',
    },
  },
  {
    id: 'mad-max-fury-road',
    title: 'Mad Max: Furia en la carretera',
    year: 2015,
    category: 'Acción',
    subgenre: 'Acción postapocalíptica y gasolina',
    synopsis:
      'Una persecución incesante por el desierto entre camiones blindados, guitarras lanzallamas y pura furia mecánica.',
    adrenaline: 5,
    fear: 1,
    coverImage: FORGE_ASSETS.actionFuryCover,
    details: {
      director: 'George Miller',
      runtime: '120 min',
      cast: 'Tom Hardy, Charlize Theron, Nicholas Hoult, Hugh Keays-Byrne',
      extendedSynopsis:
        'Dos horas de ópera heavy metal sobre ruedas. Casi todo lo que ves en pantalla son especialistas reales, explosiones reales y un guitarrista ciego colgado de un camión tocando riffs con lanzallamas.',
      whyWatch: [
        'El Doof Warrior con su guitarra lanzallamas es la esencia de esta app.',
        'Montaje y fotografía con ritmo endiablado de principio a fin.',
        'Construcción de mundo visual sin diálogos innecesarios.',
      ],
      metalPairing: 'Speed metal / Motörhead',
    },
  },
  {
    id: 'john-wick',
    title: 'John Wick',
    year: 2014,
    category: 'Acción',
    subgenre: 'Neo-noir y gun-fu implacable',
    synopsis:
      'Un legendario asesino retirado vuelve al submundo criminal tras perder lo único que le quedaba de su antigua vida.',
    adrenaline: 5,
    fear: 1,
    coverImage: FORGE_ASSETS.horrorActionCover,
    details: {
      director: 'Chad Stahelski',
      runtime: '101 min',
      cast: 'Keanu Reeves, Michael Nyqvist, Alfie Allen, Willem Dafoe',
      extendedSynopsis:
        'Planos largos y claros donde cada recarga, llave de judo y disparo táctico se siente brutal. El Hotel Continental introduce un submundo secreto con reglas de hierro y monedas de oro.',
      whyWatch: [
        'Tiroteo en el club Red Circle con música electrónica y metal de fondo.',
        'Coreografías limpias sin cámara temblorosa.',
        'Construcción del mito de Baba Yaga.',
      ],
      metalPairing: 'Industrial rock / Le Castle Vania & Marilyn Manson',
    },
  },
  {
    id: 'dredd',
    title: 'Dredd',
    year: 2012,
    category: 'Acción',
    subgenre: 'Acción distópica brutal',
    synopsis:
      'Dos jueces quedan encerrados en un rascacielos de doscientas plantas controlado por una banda armada hasta los dientes.',
    adrenaline: 5,
    fear: 2,
    coverImage: FORGE_ASSETS.actionFuryCover,
    details: {
      director: 'Pete Travis',
      runtime: '95 min',
      cast: 'Karl Urban, Olivia Thirlby, Lena Headey',
      extendedSynopsis:
        'Sin quitarse el casco ni un segundo, Dredd convierte la toma de un edificio en un asalto implacable planta por planta. Dura, seca, violenta y acompañada de sintetizadores industriales aplastantes.',
      whyWatch: [
        'Karl Urban respeta al personaje original al 100%.',
        'Ametralladoras pesadas, cámara lenta psicodélica y acción sin tregua.',
        'Dura 95 minutos puros, cero relleno.',
      ],
      metalPairing: 'Sludge / Industrial pesado (Godflesh, Ministry)',
    },
  },
];
