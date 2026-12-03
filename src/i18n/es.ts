/**
 * Fuente de verdad del contenido en español.
 *
 * Los textos marcados con TODO(datos) son deliberadamente genéricos porque el
 * negocio todavía no confirmó esos datos. No se inventan precios, direcciones,
 * teléfonos, reseñas ni métricas.
 */
export const es = {
  locale: "es-MX",
  meta: {
    title: "Floristería de barrio en Aguascalientes · Taller floral",
    description:
      "Ramos y arreglos florales hechos a mano en nuestro taller de Aguascalientes. Entrega local el mismo día para cumpleaños, aniversarios y condolencias.",
    ogAlt: "Ramo de flores secas en tonos crema y terracota sobre un fondo cálido.",
  },
  common: {
    skipToContent: "Saltar al contenido",
    brandTagline: "Taller floral · Aguascalientes",
    primaryCta: "Pedir por WhatsApp",
    secondaryCta: "Ver ramos",
    orderItem: "Pedir por WhatsApp",
    ask: "Preguntar",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    demoLabel: "Sitio de demostración",
    demoNotice:
      "Este es un sitio de demostración. No representa a un negocio real y los datos comerciales están pendientes de confirmación.",
    photoCredits: "Créditos de fotografía",
    photoCreditsNote: "Fotografías de Pexels, bajo la licencia de Pexels.",
    pending: "Por confirmar",
    availabilityNote: "Las variedades cambian según la temporada.",
    whatsappMessage: (subject: string) =>
      `Hola, me interesa ${subject}. Vengo de la landing de la floristería. ¿Me ayudan con la disponibilidad y la entrega?`,
  },
  nav: {
    label: "Navegación principal",
    occasions: "Ocasiones",
    bouquets: "Ramos",
    process: "Cómo funciona",
    subscription: "Suscripción",
    workshop: "Taller y eventos",
    delivery: "Entregas",
    faq: "Preguntas",
    contact: "Contacto",
  },
  header: {
    openMenu: "Abrir menú de navegación",
    closeMenu: "Cerrar menú de navegación",
    menuTitle: "Menú",
    ctaShort: "Pedir por WhatsApp",
  },
  hero: {
    index: "01",
    eyebrow: "Aguascalientes · Taller propio",
    titleStart: "Flores de taller,",
    titleAccent: "armadas para el momento.",
    lead: "Ramos y arreglos por encargo. Tú cuentas la ocasión; en el taller elegimos flor, color y papel, y lo entregamos el mismo día.",
    note: "Pedidos para entrega el mismo día, antes de las 14:00.",
    stats: [
      { value: "14:00", label: "Corte para entrega el mismo día" },
      { value: "Local", label: "Entrega en la ciudad de Aguascalientes" },
      { value: "Taller", label: "Ramos armados por encargo" },
    ],
    imageAlt: "Ramo de flores secas en tonos crema, coral y terracota frente a un fondo cálido.",
    cardKicker: "Selección de temporada",
    cardTitle: "Lo que está pasando por el taller",
    cardText: "Una mezcla que cambia con lo que llega fresco cada semana.",
    cardTag: "Armado a mano",
    scrollLabel: "Baja para ver más",
  },
  occasions: {
    index: "02",
    eyebrow: "Ocasiones",
    title: "Una flor para cada motivo.",
    lead: "No necesitas saber el nombre del arreglo. Dinos qué pasó y para cuándo; nosotros proponemos.",
    items: [
      {
        id: "cumpleanos",
        subject: "un ramo de cumpleaños",
        title: "Cumpleaños",
        description:
          "Un ramo que se sienta como la persona: luminoso, sencillo o fuera de lo común.",
        action: "Preguntar por cumpleaños",
      },
      {
        id: "aniversario",
        subject: "un arreglo de aniversario",
        title: "Aniversario",
        description: "Composiciones en tonos cálidos, con detalle y sin caer en lo obvio.",
        action: "Preguntar por aniversario",
      },
      {
        id: "condolencias",
        subject: "un arreglo de condolencias",
        title: "Condolencias",
        description: "Arreglos serenos, discretos y entregados con cuidado.",
        action: "Preguntar por condolencias",
      },
      {
        id: "bodas",
        subject: "flores para una boda",
        title: "Bodas",
        description: "Ramos y piezas para ceremonia, mesa o despedida, coordinados con tu plan.",
        action: "Preguntar por bodas",
      },
    ],
  },
  bouquets: {
    index: "03",
    eyebrow: "Ramos destacados",
    title: "Seis formas de empezar.",
    lead: "Cada ramo se arma con lo que llega fresco. Si una variedad no está, proponemos un cambio que funcione igual de bien.",
    filterLabel: "Filtrar ramos",
    filters: {
      all: "Todos",
      fresh: "Frescos",
      dry: "Secos",
    },
    results: (count: number) => `${String(count)} ramos visibles`,
    items: [
      {
        id: "ramo-de-casa",
        image: "ramoCrema",
        name: "Ramo de casa",
        tag: "Fresco",
        filter: "fresh",
        summary: "Rosas crema y verdor suave, atadas a mano para un gesto sereno.",
        includes: ["Rosas de tono crema", "Follaje de temporada", "Papel y listón del taller"],
        alt: "Ramo de rosas crema sobre una tela clara con textura.",
        action: "Pedir el ramo de casa",
      },
      {
        id: "media-luz",
        image: "ramoPapel",
        name: "Media luz",
        tag: "Temporada",
        filter: "fresh",
        summary: "Rosas melocotón en papel kraft, para un gesto cálido y directo.",
        includes: ["Rosas melocotón", "Papel kraft", "Listón de algodón"],
        alt: "Rosas color melocotón envueltas en papel kraft claro.",
        action: "Pedir el ramo media luz",
      },
      {
        id: "nube",
        image: "ramoNube",
        name: "Nube",
        tag: "Fresco",
        filter: "fresh",
        summary: "Una nube de flores blancas, ligera y silenciosa.",
        includes: ["Gypsophila blanca", "Papel artesanal", "Atado a mano"],
        alt: "Ramo de flores blancas pequeñas envuelto en papel marrón claro.",
        action: "Pedir el ramo nube",
      },
      {
        id: "campo-seco",
        image: "ramoSilvestre",
        name: "Campo seco",
        tag: "Seco",
        filter: "dry",
        summary: "Achillea y flores silvestres en un arreglo de tono miel.",
        includes: ["Flores secas de temporada", "Jarra de barro", "Textura natural"],
        alt: "Flores secas amarillas en una jarra de barro contra una pared oscura.",
        action: "Pedir el ramo campo seco",
      },
      {
        id: "ventana",
        image: "ramoVentana",
        name: "Ventana",
        tag: "Seco",
        filter: "dry",
        summary: "Una mezcla de texturas y color que dura más allá de la semana.",
        includes: ["Flores y pastos secos", "Paleta mixta", "Listón de seda"],
        alt: "Arreglo de flores secas junto a una ventana luminosa.",
        action: "Pedir el ramo ventana",
      },
      {
        id: "taller",
        image: "ramoTaller",
        name: "Taller",
        tag: "Blanco",
        filter: "fresh",
        summary: "Ramo blanco armado en el momento, con follaje y listón de seda.",
        includes: ["Rosas blancas", "Follaje verde", "Listón de seda"],
        alt: "Manos de florista atando un listón a un ramo de rosas blancas.",
        action: "Pedir el ramo taller",
      },
    ],
    note: "Las fotos muestran estilo y paleta. La selección final depende de la temporada y de lo que esté disponible en el taller.",
  },
  process: {
    index: "04",
    eyebrow: "Cómo funciona",
    title: "Así de simple.",
    lead: "Sin formularios largos ni varias vueltas. Todo se resuelve en una conversación.",
    steps: [
      {
        number: "01",
        title: "Eliges o preguntas",
        description:
          "Escríbenos por WhatsApp con la ocasión, la fecha y un rango de presupuesto. Si no sabes qué pedir, te guiamos.",
      },
      {
        number: "02",
        title: "Confirmamos",
        description:
          "Te enviamos una propuesta con variedades disponibles, precio y horario de entrega. Al confirmar, apartamos la fecha.",
      },
      {
        number: "03",
        title: "Entregamos",
        description:
          "Armamos el día de la entrega y lo llevamos a la zona acordada. Para mismo día, el pedido debe quedar antes de las 14:00.",
      },
    ],
    cta: "Empezar por WhatsApp",
    ctaSubject: "un ramo",
  },
  subscription: {
    index: "05",
    eyebrow: "Suscripción mensual",
    title: "Una flor distinta cada semana.",
    lead: "Una selección pequeña, pensada para que la casa nunca se sienta igual. Cambia con la temporada y con lo que llega al taller.",
    points: [
      {
        title: "Selección de temporada",
        description: "Lo que esté en su mejor momento esa semana.",
      },
      {
        title: "Entrega semanal",
        description: "Coordinamos día y horario al iniciar el mes.",
      },
      {
        title: "Pausas a revisar",
        description: "Si viajas o quieres saltar una semana, lo vemos caso por caso.",
      },
    ],
    cta: "Preguntar por la suscripción",
    ctaSubject: "la suscripción mensual",
    note: "Precio, frecuencia exacta y condiciones: por confirmar en el taller.",
    imageAlt: "Flores secas en tonos rosados junto a una cortina de lino iluminada por el sol.",
    caption: "Suscripción en definición",
    captionEyebrow: "Una flor distinta",
  },
  workshop: {
    index: "06",
    eyebrow: "Taller y eventos",
    title: "El taller también trabaja contigo.",
    lead: "Bodas, eventos de empresa y fechas que necesitan algo hecho a medida.",
    imageAlt: "Dos floristas trabajando con flores y follaje dentro del taller.",
    tag: "Taller propio",
    cards: [
      {
        id: "bodas",
        title: "Bodas",
        description:
          "Ramo de novia, piezas de ceremonia y centros de mesa. Revisamos paleta, escala y tiempos juntos.",
        cta: "Cotizar una boda",
      },
      {
        id: "empresas",
        title: "Empresas",
        description:
          "Arreglos de recepción, regalos para equipo y montajes para eventos. La logística se ajusta al espacio.",
        cta: "Cotizar un evento de empresa",
      },
    ],
    cta: "Cotizar un evento",
    ctaSubject: "un evento",
    note: "Cuéntanos fecha, lugar y número aproximado de piezas para preparar una propuesta.",
  },
  delivery: {
    index: "07",
    eyebrow: "Zona de entrega y horarios",
    title: "Entrega local, con horario claro.",
    lead: "Trabajamos en la ciudad de Aguascalientes. Si tu entrega es para hoy, escríbenos antes del corte.",
    facts: [
      {
        id: "cutoff",
        label: "Corte mismo día",
        value: "14:00",
        description: "Los pedidos confirmados antes de esta hora salen el mismo día.",
      },
      {
        id: "zone",
        label: "Zona",
        value: "Aguascalientes",
        description:
          "Entrega local en la ciudad. Colonias y costo exacto se confirman por WhatsApp.",
      },
      {
        id: "hours",
        label: "Horarios",
        value: "Por confirmar",
        description: "El horario de atención y de recolección está pendiente de definir.",
      },
      {
        id: "today",
        label: "Entregas de hoy",
        value: "Sujeto a ruta",
        description: "La disponibilidad depende de la zona y de la carga del día.",
      },
    ],
    note: "Para entregas fuera de la ciudad, pregúntanos antes de apartar la fecha.",
    cta: "Consultar una entrega",
    ctaSubject: "una entrega",
  },
  faq: {
    index: "08",
    eyebrow: "Preguntas frecuentes",
    title: "Lo que conviene saber.",
    lead: "Si tu duda no está aquí, escríbenos. Respondemos con lo que sí podemos confirmar.",
    helpTitle: "¿No encuentras tu respuesta?",
    helpText: "Escríbenos y revisamos tu caso con la información que tengas a mano.",
    helpCta: "Preguntar por WhatsApp",
    helpSubject: "una duda sobre un pedido",
    items: [
      {
        id: "mismo-dia",
        question: "¿Hacen entregas el mismo día?",
        answer:
          "Sí, en la ciudad de Aguascalientes, si el pedido queda confirmado antes de las 14:00 y hay disponibilidad para la zona y la hora.",
      },
      {
        id: "sin-experiencia",
        question: "¿Puedo pedir un ramo sin saber de flores?",
        answer:
          "Sí. Cuéntanos la ocasión, el tono que buscas y tu presupuesto; el taller propone combinaciones con lo que está fresco.",
      },
      {
        id: "fotos",
        question: "¿Las flores de las fotos son exactamente las que voy a recibir?",
        answer:
          "Las fotos muestran el estilo y la paleta. Cada ramo cambia con la temporada; si una variedad no está, proponemos un reemplazo equivalente.",
      },
      {
        id: "tarjeta",
        question: "¿Puedo incluir una tarjeta?",
        answer:
          "Sí. Escríbenos el texto exacto al confirmar el pedido. Revisamos el formato y lo agregamos al arreglo.",
      },
      {
        id: "eventos",
        question: "¿Cómo cotizan un evento o una boda?",
        answer:
          "Escríbenos con fecha, lugar, número de piezas y referencias visuales. Con eso preparamos una propuesta.",
      },
      {
        id: "confirmar",
        question: "¿Qué necesito para confirmar?",
        answer:
          "La ocasión, la fecha, la zona de entrega, el nombre de quien recibe y el texto de la tarjeta. Te decimos el total antes de cerrar el pedido.",
      },
    ],
  },
  contact: {
    index: "09",
    eyebrow: "Contacto",
    title: "Hablemos de tu entrega.",
    lead: "La vía más rápida es WhatsApp. También puedes consultar teléfono, taller y horarios; los datos pendientes están marcados con claridad.",
    channels: {
      whatsapp: {
        label: "WhatsApp",
        value: "Mensaje directo",
        note: "Abre la conversación con el mensaje ya escrito.",
        action: "Iniciar conversación",
        subject: "un ramo",
      },
      phone: {
        label: "Teléfono",
        value: "Por confirmar",
        note: "El número local está pendiente de confirmación.",
      },
      address: {
        label: "Taller",
        value: "Por confirmar",
        note: "La dirección exacta está pendiente de confirmación.",
      },
      hours: {
        label: "Horarios",
        value: "Por confirmar",
        note: "Los horarios de atención están pendientes de confirmación.",
      },
    },
    mapTitle: "Mapa ilustrativo de Aguascalientes",
    mapNote: "Mapa de referencia. La ubicación exacta del taller está pendiente de confirmación.",
    mapMarker: "Ubicación por confirmar",
    directions: "Pedir indicaciones",
  },
  footer: {
    tagline: "Flores de taller, armadas por encargo en Aguascalientes.",
    navLabel: "Secciones del sitio",
    contactLabel: "Contacto",
    hoursLabel: "Horario",
    pending: "Por confirmar",
    disclaimerTitle: "Aviso de demostración",
    disclaimer:
      "Este sitio fue creado como demostración de diseño. No es la página oficial de un negocio real. Nombre, contacto, ubicación, precios y disponibilidad deben confirmarse antes de publicarse.",
    missingDataLabel: "Datos por completar",
    copyright: "Todos los derechos reservados.",
    backToTop: "Volver arriba",
    credits: "Fotografías de Pexels",
  },
};

export type Dictionary = typeof es;
