import type { Field } from "../styles/tokens"
import { assetPath } from "../lib/assetPath"

export type Template = "cover" | "index" | "statement" | "detail" | "gallery"

export interface SlideStat {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  label: string
  source: string
}

export interface SlideImage {
  src: string
  alt: string
  caption: string
}

export interface RoleCopy {
  role: string
  copy: string
}

export interface TimelineItem {
  month: string
  short: string
  quarter: string
  title: string
  copy: string
}

export interface Slide {
  id: string
  route: string
  number: string
  section: string
  template: Template
  field: Field
  ink: Field
  accent: Field
  headline: string[]
  body?: string
  contentsLabel?: string
  trend?: number
  trendStart?: boolean
  trendLabel?: string
  stat?: SlideStat
  image?: SlideImage
  before?: SlideImage
  gallery?: SlideImage[]
  roles?: RoleCopy[]
  timeline?: TimelineItem[]
}

export const deck = {
  title: "Calle Bogotá — Fotografía de calle",
  audience: "Nostalgia, laboratorio y efectos vintage",
  dateIntro: "Hoy es el",
  date: "23 de septiembre de 2026",
  presenterIntro: "Presentación de",
  presenter: "Laboratorio Calle 26",
}

const IMG = {
  plazaToros: assetPath("mercury-attachments/plaza-toros.png"),
  escultura: assetPath("mercury-attachments/escultura-ladrillo.png"),
  reflejo: assetPath("mercury-attachments/reflejo-agua.png"),
  mural: assetPath("mercury-attachments/mural-garzon.png"),
  negativo: assetPath("mercury-attachments/negativo-lector.png"),
  estadio: assetPath("mercury-attachments/estadio-sepia.png"),
  guitarra: assetPath("mercury-attachments/guitarra-hard-rock.png"),
  bancas: assetPath("mercury-attachments/bancas-lluvia.png"),
  cafe: assetPath("mercury-attachments/cafe-contraste.png"),
  golosa: assetPath("mercury-attachments/golosa-tiza.png"),
  fxMovimiento: assetPath("mercury-attachments/fx-movimiento.png"),
  fxAnillo: assetPath("mercury-attachments/fx-anillo-texto.png"),
  fxOcho: assetPath("mercury-attachments/fx-numero-ocho.png"),
  fxLetraS: assetPath("mercury-attachments/fx-letra-s.png"),
  fxVertical: assetPath("mercury-attachments/fx-tipografia-vertical.png"),
  fxRecorte: assetPath("mercury-attachments/fx-recorte-2025.png"),
  iaHojasAzul: assetPath("mercury-attachments/ia-hojas-azul-rosa.png"),
  iaHojasCrema: assetPath("mercury-attachments/ia-hojas-crema.png"),
  iaModaEiffel: assetPath("mercury-attachments/ia-moda-eiffel.png"),
  iaRetrato: assetPath("mercury-attachments/ia-retrato-terraza.png"),
  iaDanzaBlanco: assetPath("mercury-attachments/ia-danza-blanco.png"),
  iaDanzaNegro: assetPath("mercury-attachments/ia-danza-negro.png"),
  iaDanzaTelas: assetPath("mercury-attachments/ia-danza-telas.png"),
  iaBranding: assetPath("mercury-attachments/ia-branding-cordilleras.png"),
  iaStand: assetPath("mercury-attachments/ia-stand-dracula.png"),
  iaFashionJardin: assetPath("mercury-attachments/ia-fashion-jardin.png"),
  iaFashionPlaza: assetPath("mercury-attachments/ia-fashion-plaza.png"),
  iaFashionRosa: assetPath("mercury-attachments/ia-fashion-rosa.png"),
  iaFashionNoche: assetPath("mercury-attachments/ia-fashion-noche.png"),
  iaFashionCastillo: assetPath("mercury-attachments/ia-fashion-castillo.png"),
  iaPjCapibara: assetPath("mercury-attachments/ia-pj-capibara.png"),
  iaPjPajaro: assetPath("mercury-attachments/ia-pj-pajaro.png"),
  iaPjBuho: assetPath("mercury-attachments/ia-pj-buho.png"),
  iaPjEquipo: assetPath("mercury-attachments/ia-pj-equipo.png"),
  iaBrandingArgentina: assetPath("mercury-attachments/ia-branding-argentina.png"),
  socialManto: assetPath("mercury-attachments/social-marcha-manto.png"),
  socialAbrigo: assetPath("mercury-attachments/social-calle-abrigo.png"),
  socialCuerno: assetPath("mercury-attachments/social-cuerno-marcha.png"),
  socialGuitarra: assetPath("mercury-attachments/social-guitarra.png"),
  socialPalomas: assetPath("mercury-attachments/social-palomas.png"),
  socialBurbujas: assetPath("mercury-attachments/social-burbujas.png"),
  socialTambor: assetPath("mercury-attachments/social-tambor.png"),
  caballo: assetPath("mercury-attachments/caballo-luz.png"),
  ajedrez: assetPath("mercury-attachments/ajedrez-silueta.png"),
  retrato: assetPath("mercury-attachments/retrato-rayado.png"),
  escaparate: assetPath("mercury-attachments/escaparate-maniquies.png"),
  taza: assetPath("mercury-attachments/taza-london.png"),
  breakdance: assetPath("mercury-attachments/breakdance-adoquin.png"),
  paloma: assetPath("mercury-attachments/paloma-hdr.png"),
  columpio: assetPath("mercury-attachments/columpio-reflejo.png"),
}

/**
 * The deck, in order. Reorder or add slides here — routes, the contents page,
 * the overview grid and the footer counter all read this list.
 */
export const slides: Slide[] = [
  {
    id: "01-cover",
    route: "/01-cover",
    number: "01",
    section: "Portada",
    template: "cover",
    field: "black",
    ink: "yellow",
    accent: "white",
    headline: ["BOGOTÁ"],
    body: "Fotografía de calle, nostalgia vintage y efectos de laboratorio en la capital.",
    image: {
      src: IMG.plazaToros,
      alt: "Plaza de toros de ladrillo en Bogotá con una torre roja detrás, con virado vintage y fuga de luz",
      caption: "Plaza de Santamaría — fuga de luz vintage",
    },
  },
  {
    id: "02-contents",
    route: "/02-contents",
    number: "02",
    section: "Contenido",
    template: "index",
    field: "white",
    ink: "black",
    accent: "orange",
    headline: ["CONTENIDO"],
    image: {
      src: IMG.reflejo,
      alt: "Reflejo de un edificio con torres en un charco de agua turquesa, con saturación extrema",
      caption: "Reflejos — saturación al límite",
    },
  },
  {
    id: "03-opening",
    route: "/03-opening",
    number: "03",
    section: "Apertura",
    template: "statement",
    field: "black",
    ink: "white",
    accent: "yellow",
    headline: ["LA CALLE", "ES NUESTRO", "LABORATORIO"],
    contentsLabel: "LA CALLE",
    image: {
      src: IMG.golosa,
      alt: "Golosa dibujada con tiza sobre el asfalto de un parque de barrio, en tono verde",
      caption: "La golosa — nostalgia de barrio",
    },
  },
  {
    id: "04-trend-1",
    route: "/04-trend-1",
    number: "04",
    section: "Tendencia 01 — Nostalgia vintage",
    template: "statement",
    field: "yellow",
    ink: "black",
    accent: "black",
    headline: ["NOSTALGIA", "EN VIRADO", "SEPIA"],
    contentsLabel: "NOSTALGIA",
    trend: 1,
    trendStart: true,
    image: {
      src: IMG.guitarra,
      alt: "Guitarra gigante del Hard Rock Café Bogotá en tono sepia con viñeta antigua",
      caption: "Hard Rock Café — postal antigua",
    },
  },
  {
    id: "05-trend-1-detail",
    route: "/05-trend-1-detail",
    number: "05",
    section: "Tendencia 01 — Detalle",
    template: "detail",
    field: "white",
    ink: "black",
    accent: "orange",
    headline: ["GRANO, POLVO", "Y LUZ VIEJA"],
    trend: 1,
    trendLabel: "Tendencia 01 / Nostalgia vintage",
    body: "En Bogotá la fotografía de calle mira hacia atrás: virados sepia, viñetas, fugas de luz y grano de película convierten estadios, plazas y avenidas en recuerdos. El efecto vintage no es un filtro, es una forma de leer la ciudad con nostalgia.",
    stat: {
      value: 72,
      suffix: "%",
      label: "de las fotos de calle compartidas en Bogotá usan un acabado vintage o de película.",
      source: "Proyección ilustrativa · Laboratorio Calle 26, 2026",
    },
    before: {
      src: IMG.bancas,
      alt: "Bancas de concreto sobre ladrillo mojado por la lluvia, con color digital saturado",
      caption: "Antes — color digital",
    },
    image: {
      src: IMG.estadio,
      alt: "Estadio El Campín en ángulo inclinado, con virado sepia y cielo dramático",
      caption: "Después — virado sepia",
    },
  },
  {
    id: "06-trend-2",
    route: "/06-trend-2",
    number: "06",
    section: "Tendencia 02 — Laboratorio Photoshop",
    template: "statement",
    field: "black",
    ink: "white",
    accent: "yellow",
    headline: ["PHOTOSHOP", "ES EL NUEVO", "CUARTO OSCURO"],
    contentsLabel: "LABORATORIO",
    trend: 2,
    trendStart: true,
    image: {
      src: IMG.negativo,
      alt: "Silueta de una persona leyendo en un sofá, con efecto de negativo invertido y cuadros de colores",
      caption: "Negativo invertido — efecto de laboratorio",
    },
  },
  {
    id: "07-trend-2-detail",
    route: "/07-trend-2-detail",
    number: "07",
    section: "Tendencia 02 — Detalle",
    template: "detail",
    field: "white",
    ink: "black",
    accent: "orange",
    headline: ["EFECTOS", "SIN MIEDO"],
    trend: 2,
    trendLabel: "Tendencia 02 / Laboratorio Photoshop",
    stat: {
      value: 3.5,
      decimals: 1,
      suffix: "×",
      label: "más capas de ajuste por fotografía de calle que hace cinco años.",
      source: "Proyección ilustrativa · encuesta a 40 fotógrafos bogotanos",
    },
    image: {
      src: IMG.mural,
      alt: "Mural de Jaime Garzón en Bogotá con colores neón saturados y salpicaduras de pintura",
      caption: "Mural de Jaime Garzón — color llevado al límite",
    },
    roles: [
      {
        role: "Fotógrafo",
        copy: "Disparas pensando en el revelado: sabes que el muro, el grafiti y la luz dura de la tarde van a pasar por curvas, capas y máscaras. La toma es solo el primer paso del laboratorio.",
      },
      {
        role: "Editor",
        copy: "Photoshop reemplaza al cuarto oscuro: negativos invertidos, saturación extrema y virados de color se vuelven el sello de una serie. Los efectos cuentan la historia tanto como el encuadre.",
      },
      {
        role: "Curador",
        copy: "Una misma calle puede verse vintage, psicodélica o en blanco y negro. Tu trabajo es elegir el tratamiento que mejor guarda la memoria de Bogotá y mantenerlo coherente en toda la exposición.",
      },
    ],
  },
  {
    id: "08-trend-3",
    route: "/08-trend-3",
    number: "08",
    section: "Tendencia 03 — Calle sin prisa",
    template: "statement",
    field: "yellow",
    ink: "black",
    accent: "black",
    headline: ["CAMINAR", "BOGOTÁ", "SIN PRISA"],
    contentsLabel: "CAMINATAS",
    trend: 3,
    trendStart: true,
    image: {
      src: IMG.escultura,
      alt: "Escultura de una figura humana recostada sobre ladrillo, en blanco y negro de alto contraste",
      caption: "Piedra sobre ladrillo — alto contraste",
    },
  },
  {
    id: "09-trend-3-detail",
    route: "/09-trend-3-detail",
    number: "09",
    section: "Tendencia 03 — Detalle",
    template: "detail",
    field: "white",
    ink: "black",
    accent: "orange",
    headline: ["ENERO", "2027"],
    trend: 3,
    trendLabel: "Tendencia 03 / Calle sin prisa",
    body: "Un año de salidas de fotografía de calle por Bogotá, mes a mes. Arrastra por la línea de tiempo para recorrer los barrios, los efectos y el revelado de cada serie.",
    stat: {
      value: 140,
      suffix: " km",
      label: "recorridos a pie por la ciudad en un año de salidas fotográficas.",
      source: "Proyección ilustrativa · bitácora del laboratorio, 2026",
    },
    timeline: [
      { month: "ENERO", short: "Ene", quarter: "T1", title: "La Candelaria", copy: "Muros coloniales, faroles y grafiti. Primer rollo del año a pie de calle." },
      { month: "FEBRERO", short: "Feb", quarter: "T1", title: "Calle 26", copy: "Murales como el de Jaime Garzón: color saturado para probar curvas en Photoshop." },
      { month: "MARZO", short: "Mar", quarter: "T1", title: "Santamaría", copy: "Ladrillo, torres y cielos lavados con fuga de luz y virado cálido." },
      { month: "ABRIL", short: "Abr", quarter: "T2", title: "Lluvia", copy: "Ladrillo mojado y reflejos: la temporada de lluvias es puro contraste." },
      { month: "MAYO", short: "May", quarter: "T2", title: "El Campín", copy: "Estadios vacíos, cámara inclinada y cielos dramáticos en sepia." },
      { month: "JUNIO", short: "Jun", quarter: "T2", title: "La golosa", copy: "Tiza sobre asfalto en los parques de barrio: nostalgia de infancia en verde ácido." },
      { month: "JULIO", short: "Jul", quarter: "T3", title: "Zona Rosa", copy: "Íconos comerciales convertidos en postal antigua con viñeta y grano." },
      { month: "AGOSTO", short: "Ago", quarter: "T3", title: "Reflejos", copy: "Charcos que invierten la ciudad; saturación llevada al límite en el laboratorio." },
      { month: "SEPTIEMBRE", short: "Sep", quarter: "T3", title: "Cafés", copy: "Toldos de café vistos desde arriba: sombras duras y blanco y negro profundo." },
      { month: "OCTUBRE", short: "Oct", quarter: "T4", title: "Esculturas", copy: "Cuerpos de piedra sobre ladrillo, revelados con negros cerrados." },
      { month: "NOVIEMBRE", short: "Nov", quarter: "T4", title: "Revelado", copy: "Escaneo, negativos invertidos y efectos finales para la serie completa." },
      { month: "DICIEMBRE", short: "Dic", quarter: "T4", title: "Exposición", copy: "La ciudad impresa: un año de fotografía de calle colgado en la pared." },
    ],
  },
  {
    id: "10-galeria-bn",
    route: "/10-galeria-bn",
    number: "10",
    section: "Galería — Blanco y negro",
    template: "gallery",
    field: "white",
    ink: "black",
    accent: "orange",
    headline: ["LUZ DURA,", "NEGRO", "CERRADO"],
    contentsLabel: "BLANCO Y NEGRO",
    trendLabel: "Galería 01 / Blanco y negro",
    body: "Siluetas, rayones de negativo y alto contraste: la calle reducida a luz y sombra.",
    gallery: [
      {
        src: IMG.breakdance,
        alt: "Bailarín de breakdance apoyado en una mano sobre el adoquín, en blanco y negro",
        caption: "Breakdance sobre adoquín",
      },
      {
        src: IMG.ajedrez,
        alt: "Siluetas de dos hombres jugando ajedrez en la calle, en blanco y negro quemado",
        caption: "Ajedrez en el parque",
      },
      {
        src: IMG.retrato,
        alt: "Retrato de perfil de un hombre con gafas sobre fondo negro con rayones de película",
        caption: "Retrato — negativo rayado",
      },
      {
        src: IMG.escaparate,
        alt: "Maniquíes de un hombre cargando a una mujer en un escaparate, en blanco y negro dramático",
        caption: "Escaparate — drama en vitrina",
      },
    ],
  },
  {
    id: "11-galeria-color",
    route: "/11-galeria-color",
    number: "11",
    section: "Galería — Color y efectos",
    template: "gallery",
    field: "black",
    ink: "white",
    accent: "yellow",
    headline: ["COLOR,", "BARRIDO", "Y HDR"],
    contentsLabel: "COLOR Y EFECTOS",
    trendLabel: "Galería 02 / Color y efectos",
    body: "Barridos de luz, HDR y saturación: el laboratorio digital convierte lo cotidiano en postal.",
    gallery: [
      {
        src: IMG.columpio,
        alt: "Columpio vacío reflejado en un charco sobre tierra y hojas secas, en tonos cálidos",
        caption: "Columpio — reflejo en el charco",
      },
      {
        src: IMG.caballo,
        alt: "Escultura de caballo con alas sobre un barrido de luces de la ciudad de noche",
        caption: "Caballo — barrido de luz",
      },
      {
        src: IMG.paloma,
        alt: "Paloma comiendo pan sobre el andén, con efecto HDR y colores saturados",
        caption: "Paloma — HDR",
      },
      {
        src: IMG.taza,
        alt: "Taza con dibujos de Londres y bus rojo junto a una mantecada sobre un mantel",
        caption: "Onces — bodegón de café",
      },
    ],
  },
  {
    id: "12-efectos-photoshop",
    route: "/12-efectos-photoshop",
    number: "12",
    section: "Efectos avanzados Photoshop",
    template: "gallery",
    field: "white",
    ink: "black",
    accent: "orange",
    headline: ["EFECTOS AVANZADOS", "PHOTOSHOP"],
    contentsLabel: "EFECTOS AVANZADOS PHOTOSHOP",
    trendLabel: "Galería 03 / Efectos avanzados Photoshop",
    body: "Máscaras tipográficas, rastros de movimiento y texto en 3D: la foto deja de ser registro y se vuelve cartel.",
    gallery: [
      {
        src: IMG.fxMovimiento,
        alt: "Mujer con abrigo de peluche azul saltando con rastro de movimiento de colores sobre fondo azul",
        caption: "Rastro de movimiento",
      },
      {
        src: IMG.fxAnillo,
        alt: "Mujer sonriente con un anillo de texto translúcido que gira alrededor de su cabeza",
        caption: "Anillo de texto 3D",
      },
      {
        src: IMG.fxOcho,
        alt: "Retrato de mujer de cabello rosa dentro de un número ocho partido a la mitad",
        caption: "Máscara numérica",
      },
      {
        src: IMG.fxLetraS,
        alt: "Mujer con sombrero y vestido de lunares saliendo de una letra S blanca",
        caption: "Recorte en letra",
      },
      {
        src: IMG.fxVertical,
        alt: "Retrato en blanco y negro con tipografía vertical y una franja magenta sobre el ojo",
        caption: "Tipografía vertical",
      },
      {
        src: IMG.fxRecorte,
        alt: "Pareja de novios vista a través de las cifras alargadas de 2025 sobre fondo rosado",
        caption: "Foto en tipografía",
      },
    ],
  },
  {
    id: "13-proyectos-ia",
    route: "/13-proyectos-ia",
    number: "13",
    section: "Proyectos profesionales IA",
    template: "gallery",
    field: "black",
    ink: "white",
    accent: "yellow",
    headline: ["PROYECTOS", "PROFESIONALES IA"],
    contentsLabel: "PROYECTOS IA",
    trendLabel: "Portafolio / IA aplicada",
    body: "Fashion, creación de personajes, fotografía, branding e ingeniería industrial para eventos: la IA como herramienta de producción profesional, de la idea al montaje.",
    gallery: [
      {
        src: IMG.iaStand,
        alt: "Render de un stand de feria para la marca Drácula con luces neón, pantallas, consolas de videojuego y mostradores de producto",
        caption: "Stand Drácula — montaje ferial",
      },
      {
        src: IMG.iaBranding,
        alt: "Piezas de marca 3 Cordilleras rosé: bolígrafos cobrizos, gorra rosada, maleta y tarjeta de presentación al atardecer",
        caption: "3 Cordilleras — merch",
      },
      {
        src: IMG.iaHojasAzul,
        alt: "Composición abstracta de hojas de papel en azul profundo, blanco y rosa",
        caption: "Textura — hojas azul y rosa",
      },
      {
        src: IMG.iaModaEiffel,
        alt: "Modelo con abrigo negro, camisa crema y botas altas frente a la Torre Eiffel",
        caption: "Moda — París",
      },
      {
        src: IMG.iaDanzaNegro,
        alt: "Bailarina envuelta en una tela negra plisada en forma de abanico",
        caption: "Danza — plisado negro",
      },
      {
        src: IMG.iaRetrato,
        alt: "Retrato de mujer sonriente de cabello rubio ondulado en una terraza con árboles y edificio de fondo",
        caption: "Retrato — terraza",
      },
      {
        src: IMG.iaDanzaBlanco,
        alt: "Bailarín saltando envuelto en telas blancas plisadas sobre fondo gris claro",
        caption: "Danza — vuelo blanco",
      },
      {
        src: IMG.iaDanzaTelas,
        alt: "Bailarina girando envuelta en telas de colores mostaza, verde y terracota",
        caption: "Danza — telas tierra",
      },
      {
        src: IMG.iaHojasCrema,
        alt: "Composición abstracta de hojas en crema, azul y toques naranja",
        caption: "Textura — hojas crema",
      },
      {
        src: IMG.iaFashionJardin,
        alt: "Modelo con gafas rosadas, guantes negros y bolso con estampado de mariposas monarca en un jardín",
        caption: "Fashion — Monarca jardín",
      },
      {
        src: IMG.iaFashionPlaza,
        alt: "Modelo con camisa azul, tacones rojos y bolso azul de mariposas frente a una plaza de toros de ladrillo",
        caption: "Fashion — Plaza",
      },
      {
        src: IMG.iaFashionRosa,
        alt: "Modelo con gafas fucsia sosteniendo un bolso rosado acolchado junto a orquídeas sobre fondo rosa",
        caption: "Fashion — Orquídea",
      },
      {
        src: IMG.iaFashionNoche,
        alt: "Modelo recostada entre flores fucsia de noche con gafas redondas y cartera roja con mariposas",
        caption: "Fashion — Nocturno",
      },
      {
        src: IMG.iaFashionCastillo,
        alt: "Mujer mayor de cabello blanco con gafas de corazón, perlas y bolso fucsia de mariposa entre humo violeta frente a un castillo",
        caption: "Fashion — Castillo",
      },
      {
        src: IMG.iaPjEquipo,
        alt: "Equipo de personajes 3D en uniforme médico turquesa: vaca, hámster, caballo y pelícano en un consultorio pediátrico",
        caption: "Personajes — equipo pediátrico",
      },
      {
        src: IMG.iaPjCapibara,
        alt: "Capibara con bata médica, corbata azul a rayas y estetoscopio sobre fondo azul claro",
        caption: "Personajes — Dr. Capibara",
      },
      {
        src: IMG.iaPjBuho,
        alt: "Búho con gafas redondas, bata celeste y portapapeles en una sala de fisioterapia",
        caption: "Personajes — Búho terapeuta",
      },
      {
        src: IMG.iaPjPajaro,
        alt: "Pájaro fucsia con gorro de enfermera y estetoscopio volando con las alas abiertas",
        caption: "Personajes — Enfermera",
      },
      {
        src: IMG.iaBrandingArgentina,
        alt: "Póster de campaña: futbolista con la camiseta argentina 10 celebrando frente a una gran letra A celeste y blanca con el sol de mayo, edificios, árboles y la bandera argentina bajo luces de estadio",
        caption: "Branding — Argentina",
      },
    ],
  },
  {
    id: "14-tematica-social",
    route: "/14-tematica-social",
    number: "14",
    section: "Temática social",
    template: "gallery",
    field: "white",
    ink: "black",
    accent: "orange",
    headline: ["TEMÁTICA", "SOCIAL"],
    contentsLabel: "TEMÁTICA SOCIAL",
    trendLabel: "Ensayo / Calle y memoria",
    body: "La fotografía de calle como testimonio: marchas, mingas y oficios del andén. Retratos de quienes resisten la guerra, la injusticia y el desplazamiento, y de quienes se ganan la vida con el rebusque.",
    gallery: [
      {
        src: IMG.socialManto,
        alt: "Joven envuelta en un manto oscuro sostiene un retrato dibujado durante una marcha, en blanco y negro",
        caption: "Marcha — memoria",
      },
      {
        src: IMG.socialCuerno,
        alt: "Líder indígena con collares de semillas y tocado de plumas sopla un cuerno durante una marcha, junto a una mujer y un tambor",
        caption: "Minga — el cuerno",
      },
      {
        src: IMG.socialAbrigo,
        alt: "Persona encapuchada con abrigo de cuero arrodillada en el andén junto a una puerta de madera, con un vaso y una paloma",
        caption: "Andén — sin techo",
      },
      {
        src: IMG.socialGuitarra,
        alt: "Mujer invidente toca la guitarra sentada en la calle con un vaso para monedas",
        caption: "El rebusque — guitarra",
      },
      {
        src: IMG.socialPalomas,
        alt: "Palomas caminando hacia la cámara sobre una plaza de concreto con grafitis de fondo",
        caption: "Plaza — palomas y grafiti",
      },
      {
        src: IMG.socialBurbujas,
        alt: "Vendedor soplando burbujas de jabón en la plaza mientras un niño mira entre la multitud",
        caption: "El rebusque — burbujas",
      },
      {
        src: IMG.socialTambor,
        alt: "Músico con gafas y saco a rayas toca un tambor frente a un muro con grafiti",
        caption: "El rebusque — tambor",
      },
    ],
  },
  {
    id: "10-close",
    route: "/15-cierre",
    number: "15",
    section: "Cierre",
    template: "statement",
    field: "yellow",
    ink: "black",
    accent: "black",
    headline: ["SAL A LA CALLE,", "REVELA LA", "NOSTALGIA"],
    contentsLabel: "REVELADO",
    image: {
      src: IMG.cafe,
      alt: "Toldo de un café visto desde arriba en blanco y negro de alto contraste con sombras de ventana",
      caption: "Café en el centro — luz dura",
    },
  },
]

export const overviewRoute = "/overview"

export function getSlide(id: string): Slide {
  const slide = slides.find((s) => s.id === id)
  if (!slide) throw new Error(`Unknown slide: ${id}`)
  return slide
}

export function slideIndexByPath(pathname: string): number {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname
  if (clean === "/" || clean === "") return 0
  return slides.findIndex((s) => s.route === clean)
}
