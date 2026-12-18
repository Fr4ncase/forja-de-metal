/**
 * ============================================================================
 * CONFIGURACIÓN DEL REGALO PERSONALIZADO — FORJA DE METAL
 * ============================================================================
 * Cambia fácilmente los marcadores [NOMBRE] y [MI NOMBRE] aquí abajo
 * antes de compartir la aplicación con tu compañero de clase.
 */
export const GIFT_CONFIG = {
  destinatario: 'Carlos',
  remitente: 'Franco',
  get mensajeBienvenida(): string {
    return `Esta forja es para ti, ${this.destinatario}. De parte de ${this.remitente}.`;
  },
  subtituloBienvenida:
    'Un santuario portátil forjado en hierro oscuro: jefes imposibles, pesadillas de cine y riffs listos para hacer rugir el amplificador.',
  dedicatoriaPie:
    'Forjado entre apuntes, café cargado y escalas pentatónicas. Que nunca te falten frascos de Estus ni púas de repuesto.',
};

/**
 * Rutas de las ilustraciones principales generadas para cada categoría.
 */
export const FORGE_ASSETS = {
  heroBanner: './src/assets/images/hero_forja_metal_1797594791191.jpg',
  soulsCover: './src/assets/images/cat_souls_cover_1797594789975.jpg',
  soulsBossCover: './src/assets/images/cover_souls_boss_1797595221468.jpg',
  terrorCover: './src/assets/images/cat_terror_cover_1797594790784.jpg',
  scifiHorrorCover: './src/assets/images/cover_scifi_horror_1797595221065.jpg',
  horrorActionCover: './src/assets/images/cover_horror_action_1797595221835.jpg',
  actionFuryCover: './src/assets/images/cover_action_fury_1797595219988.jpg',
  zeldaCover: './src/assets/images/cat_zelda_cover_1797594791548.jpg',
  guitarCover: './src/assets/images/cat_guitar_cover_1797594792836.jpg',
  metalThrashCover: './src/assets/images/cover_metal_thrash_1797595221461.jpg',
  doomSlayerCover: './src/assets/images/cover_doom_slayer_1797595221324.jpg',
} as const;
