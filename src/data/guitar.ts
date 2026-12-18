import { FORGE_ASSETS } from '../config/gift';

export type GuitarLevel = 'Principiante' | 'Intermedio' | 'Avanzado';

export interface FirstStepGuide {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  diagram: string;
}

export interface GuitarTutorial {
  id: string;
  title: string;
  song: string;
  band: string;
  relatedTo: string;
  level: GuitarLevel;
  tuning: string;
  techniques: string[];
  steps: string[];
  tab: string;
  youtubeQuery: string;
  coverImage: string;
}

/**
 * Guía básica de "Primeros pasos" para arrancar con la guitarra eléctrica.
 */
export const FIRST_STEPS: FirstStepGuide[] = [
  {
    id: 'tuning',
    title: 'Afinación estándar (E-A-D-G-B-e)',
    subtitle: 'De la cuerda más gruesa a la más fina',
    summary:
      'Antes de tocar cualquier riff, afina desde la 6ª cuerda (grave) hasta la 1ª (aguda): Mi (E), La (A), Re (D), Sol (G), Si (B), Mi (e). Para temas más oscuros tipo Doom o Slayer se suele bajar la 6ª a Re (Drop D).',
    diagram: `6ª (gruesa) ── E (Mi)
5ª          ── A (La)
4ª          ── D (Re)
3ª          ── G (Sol)
2ª          ── B (Si)
1ª (fina)   ── e (Mi)`,
  },
  {
    id: 'power-chord',
    title: 'Cómo hacer un Power Chord (Quinta)',
    subtitle: 'La piedra angular del heavy metal',
    summary:
      'Coloca el dedo índice en la 6ª o 5ª cuerda y el anular (o meñique) dos trastes más arriba en la cuerda siguiente. Toca solo esas 2 o 3 cuerdas con distorsión para un sonido sólido y demoledor.',
    diagram: `Ejemplo: E5 y G5 (6ª y 5ª cuerda)
e|---------|---------|
B|---------|---------|
G|---------|---------|
D|----2----|----5----|  <- Opcional (octava)
A|----2----|----5----|  <- Dedo anular
E|----0----|----3----|  <- Dedo índice`,
  },
  {
    id: 'palm-muting',
    title: 'Cómo practicar el Palm Muting (P.M.)',
    subtitle: 'El golpe seco que da peso al riff',
    summary:
      'Apoya suavemente el canto de la palma derecha justo donde las cuerdas salen del puente. Si aprietas demasiado suena muerto; si sueltas suena abierto. Alterna golpes muteados (0-0-0) con acordes abiertos.',
    diagram: `   P.M.─────────|  Abierto!
E|--0--0--0--0--|--3--5--|
   (canto en el puente, púa firme abajo-abajo)`,
  },
];

/**
 * Tutoriales ordenados de menor a mayor dificultad (Principiante -> Intermedio -> Avanzado).
 * Para añadir un tutorial nuevo, insértalo en la posición correspondiente a su nivel.
 */
export const GUITAR_TUTORIALS: GuitarTutorial[] = [
  {
    id: 'iron-man',
    title: 'Riff titánico de apertura',
    song: 'Iron Man',
    band: 'Black Sabbath',
    relatedTo: 'Heavy Metal fundacional / Cine de acción',
    level: 'Principiante',
    tuning: 'Estándar (E A D G B e)',
    techniques: ['Power chords', 'Slides', 'Ritmo pesado'],
    steps: [
      'Forma un power chord de Si (traste 7 en la 6ª cuerda y traste 9 en la 5ª).',
      'Desliza todo el bloque hacia el traste 10 y luego al 12 sin levantar los dedos.',
      'Mantén el pulso lento y pesado; en el tramo rápido alterna trastes 15 y 14 con decisión.',
    ],
    tab: `A|--9---12--12--14-14--17-16-17-16-17-12--12-14-14--|
E|--7---10--10--12-12--15-14-15-14-15-10--10-12-12--|`,
    youtubeQuery: 'Black Sabbath Iron Man guitar tutorial lesson',
    coverImage: FORGE_ASSETS.guitarCover,
  },
  {
    id: 'breaking-the-law',
    title: 'Riff directo de acero británico',
    song: 'Breaking the Law',
    band: 'Judas Priest',
    relatedTo: 'Dredd / Acción ochentera',
    level: 'Principiante',
    tuning: 'Estándar (E A D G B e)',
    techniques: ['Alternate picking', 'Notas simples', 'Palm muting ligero'],
    steps: [
      'Empieza en la 5ª cuerda al aire (0) y sube por los trastes 2 y 3 con púa alterna.',
      'Repite el patrón tres veces antes de rematar en la 6ª cuerda (trastes 1, 3 y 0).',
      'Cuida que todas las notas suenen limpias y a volumen uniforme antes de subir la velocidad.',
    ],
    tab: `A|--0-2-3--0-2-3--0-2-3------------|
E|-----------------------1-3-0-3-0-|`,
    youtubeQuery: 'Judas Priest Breaking the Law guitar tutorial lesson',
    coverImage: FORGE_ASSETS.metalThrashCover,
  },
  {
    id: 'song-of-storms-metal',
    title: 'Melodía de tormenta en distorsión',
    song: 'Song of Storms (Metal Cover)',
    band: 'Koji Kondo (adaptación Metal)',
    relatedTo: "The Legend of Zelda: Majora's Mask / Ocarina",
    level: 'Principiante',
    tuning: 'Estándar (E A D G B e)',
    techniques: ['Power chords', 'Cambio rápido de posición', 'Arpegio en púa'],
    steps: [
      'Sigue el compás ternario (1-2-3) del tema original, marcando fuerte el primer tiempo.',
      'Toca la melodía principal en la 3ª y 2ª cuerda con vibrato al final de cada frase.',
      'Repite la vuelta acompañando la nota grave con su power chord en la 5ª cuerda.',
    ],
    tab: `e|---------10---------10--12-13-12-13-12-8--5--|
B|---6-8-------6-8------------------------------|
G|-7---------7----------------------------------|`,
    youtubeQuery: 'Song of Storms Zelda metal guitar cover lesson tab',
    coverImage: FORGE_ASSETS.zeldaCover,
  },
  {
    id: 'seek-and-destroy',
    title: 'Acometida thrash de la vieja escuela',
    song: 'Seek & Destroy',
    band: 'Metallica',
    relatedTo: 'Doom / Acción frenética',
    level: 'Intermedio',
    tuning: 'Estándar (E A D G B e)',
    techniques: ['Palm muting', 'Hammer-on', 'Escala pentatónica menor'],
    steps: [
      'Silencia ligeramente la 5ª cuerda al aire entre cada nota de la melodía en la 4ª cuerda.',
      'Usa ligados (hammer-on) del traste 7 al 8 en el giro rápido del riff.',
      'Remata con power chords bien marcados en los trastes 7, 5 y 3 de la 5ª cuerda.',
    ],
    tab: `D|---------7h8-7---------5h7-5------------------|
A|--0-0-0---------0-0-0---------7-5---7--5--3---|
    P.M..         P.M..`,
    youtubeQuery: 'Metallica Seek and Destroy guitar tutorial lesson',
    coverImage: FORGE_ASSETS.metalThrashCover,
  },
  {
    id: 'halloween-metal',
    title: 'Motivo de terror en clave metal',
    song: 'Halloween Theme (Metal Cover)',
    band: 'John Carpenter (adaptación Metal)',
    relatedTo: 'Cine de terror clásico',
    level: 'Intermedio',
    tuning: 'Estándar (E A D G B e)',
    techniques: ['Alternate picking', 'Compás irregular 5/4', 'Palm muting'],
    steps: [
      'Cuenta en grupos de 5 pulsos constantes para no perder el tempo hipnótico original.',
      'Mantén las cuerdas agudas con púa alterna estricta (abajo-arriba) y añade palm muting suave.',
      'Al repetir la secuencia, baja todo un semitono para recrear la tensión cinematográfica.',
    ],
    tab: `e|--8-------8-------8---9---8-------8-------8---9---|
B|----4-4-----4-4-----4-------4-4-----4-4-----4-----|`,
    youtubeQuery: 'Halloween theme metal guitar tutorial tab',
    coverImage: FORGE_ASSETS.terrorCover,
  },
  {
    id: 'symphony-of-destruction',
    title: 'Riff marchoso con mordida',
    song: 'Symphony of Destruction',
    band: 'Megadeth',
    relatedTo: 'Mad Max: Fury Road / John Wick',
    level: 'Intermedio',
    tuning: 'Estándar (E A D G B e)',
    techniques: ['Power chords', 'Palm muting', 'Pausas rítmicas (staccato)'],
    steps: [
      'Corta el sonido inmediatamente después de cada acorde apoyando la mano izquierda sobre las cuerdas.',
      'Alterna el traste 1 (Fa) con la 6ª cuerda al aire (Mi) creando un groove pesado.',
      'En el silencio entre compases, controla el ruido del ampli muteando todas las cuerdas.',
    ],
    tab: `A|--3-2--3-2--3-2-----2-------------------------|
E|--1-0--1-0--1-0--3--0---0-0-0-0-0-0-----------|
                          P.M........`,
    youtubeQuery: 'Megadeth Symphony of Destruction guitar tutorial lesson',
    coverImage: FORGE_ASSETS.actionFuryCover,
  },
  {
    id: 'gerudo-valley-metal',
    title: 'Galope épico del desierto',
    song: 'Gerudo Valley (Metal Cover)',
    band: 'Koji Kondo (adaptación Metal)',
    relatedTo: 'The Legend of Zelda',
    level: 'Intermedio',
    tuning: 'Estándar (E A D G B e)',
    techniques: ['Alternate picking', 'Escala frigia dominante', 'Sincopado'],
    steps: [
      'Ataca la línea principal en la 4ª y 3ª cuerda acentuando el toque flamenco/metal.',
      'Combina notas rápidas ligadas con un rasgueo agresivo de power chord en F#5 y D5.',
      'Practícalo primero a 90 BPM con metrónomo hasta dominar el cambio entre frases.',
    ],
    tab: `G|-------6-7-6----------------6-7-9-7-6---------|
D|--4-7---------7-4-----4-7-------------7-4-----|`,
    youtubeQuery: 'Gerudo Valley metal guitar cover tutorial tab',
    coverImage: FORGE_ASSETS.zeldaCover,
  },
  {
    id: 'the-trooper',
    title: 'Galope heroico de doble guitarra',
    song: 'The Trooper',
    band: 'Iron Maiden',
    relatedTo: 'Dark Souls / Elden Ring',
    level: 'Intermedio',
    tuning: 'Estándar (E A D G B e)',
    techniques: ['Galope (gallop picking)', 'Pull-off', 'Armonías gemelas'],
    steps: [
      'Domina el ritmo de galope con la púa: abajo - abajo-arriba-abajo (tan, ta-ta-tan).',
      'Desciende por la 5ª y 4ª cuerda usando ligados descendentes limpios (7p5).',
      'Mantén la muñeca derecha relajada para sostener la resistencia durante todo el tema.',
    ],
    tab: `D|--9--9-9-9-7----------------------------------|
A|--7--7-7-7-5--7--7-7-7-5--5--5-5-5-3--2-3-2---|`,
    youtubeQuery: 'Iron Maiden The Trooper guitar tutorial lesson',
    coverImage: FORGE_ASSETS.soulsBossCover,
  },
  {
    id: 'rip-and-tear',
    title: 'Aplastamiento industrial en Drop',
    song: 'Rip & Tear',
    band: 'Mick Gordon',
    relatedTo: 'DOOM (2016)',
    level: 'Intermedio',
    tuning: 'Drop D (D A D G B e) o afinación grave',
    techniques: ['Palm muting agresivo', 'Pinch harmonics', 'Rítmica sincopada'],
    steps: [
      'Baja la 6ª cuerda a Re (Drop D) para tocar power chords con un solo dedo en los trastes graves.',
      'Golpea la cuerda al aire con palm muting muy pegado al puente para un ataque seco y mecánico.',
      'Inserta un armónico artificial (pinch harmonic) o bending brusco en el traste 3 para emular el sintetizador.',
    ],
    tab: `D|--0-0-0--3--0-0--1--0-0-0--3~-----------------|
A|--0-0-0--3--0-0--1--0-0-0--3~-----------------|
D|--0-0-0--3--0-0--1--0-0-0--3~-----------------|
    P.M..     P.M.    P.M..`,
    youtubeQuery: 'Doom Rip and Tear guitar tutorial lesson tab',
    coverImage: FORGE_ASSETS.doomSlayerCover,
  },
  {
    id: 'gwyn-metal',
    title: 'Lamento del Señor de la Ceniza en metal',
    song: 'Gwyn, Lord of Cinder (Metal Adapt.)',
    band: 'Motoi Sakuraba (adaptación Metal)',
    relatedTo: 'Dark Souls',
    level: 'Avanzado',
    tuning: 'Estándar (E A D G B e)',
    techniques: ['Sweep/arpegios limpios', 'Vibrato expresivo', 'Dinámica limpio a distorsión'],
    steps: [
      'Comienza arpegiando el motivo melancólico en canal limpio o crunch muy suave.',
      'A mitad del pasaje, pisa la distorsión manteniendo el compás de 3/4 con power chords sostenidos.',
      'Controla el vibrato en las notas agudas finales para transmitir el peso trágico del combate.',
    ],
    tab: `e|------7-------7-------8-------8---------------|
B|----8---8---8---8---8---8---8---8-------------|
G|--9-------9-------9-------9-------------------|`,
    youtubeQuery: 'Gwyn Lord of Cinder metal guitar cover tab',
    coverImage: FORGE_ASSETS.soulsCover,
  },
  {
    id: 'raining-blood',
    title: 'Tormenta thrash a velocidad extrema',
    song: 'Raining Blood',
    band: 'Slayer',
    relatedTo: 'Evil Dead / Terror extremo',
    level: 'Avanzado',
    tuning: 'Estándar (o Eb estándar)',
    techniques: ['Alternate picking veloz', 'Tremolo picking', 'Palm muting preciso'],
    steps: [
      'Practica el descenso cromático (8-7-6) lento hasta que el ataque de púa sea totalmente uniforme.',
      'En la sección rápida de galope en la 6ª cuerda al aire, mueve solo la muñeca sin tensar el antebrazo.',
      'Mantén los power chords finales de las estrofas bien pegados al click.',
    ],
    tab: `A|------7-8-7-------6-7-6-----------------------|
E|--0-0-------0-0-0-------0-0-0-8-7-6-5---------|
    P.M.      P.M..       P.M..`,
    youtubeQuery: 'Slayer Raining Blood guitar tutorial lesson',
    coverImage: FORGE_ASSETS.metalThrashCover,
  },
];
