/**
 * Datos de contacto y configuración del sitio.
 *
 * TODO(datos): reemplazar cada valor marcado con el dato real del negocio.
 * Mientras estén vacíos, la interfaz muestra un estado "Por confirmar" en lugar
 * de inventar información. El enlace de WhatsApp abre el selector de contacto
 * de WhatsApp con un mensaje prellenado.
 */
export const site = {
  /** TODO(datos): nombre comercial real. */
  name: "Floristería de barrio",
  /** TODO(datos): nombre corto para el logotipo si difiere del nombre comercial. */
  shortName: "Floristería de barrio",
  /** TODO(datos): dominio de producción. */
  url: "https://floristeria-demo.example",
  city: "Aguascalientes",
  state: "Aguascalientes",
  country: "México",
  countryCode: "MX",
  /** Dato confirmado en el brief. */
  cutoff: "14:00",
  /** TODO(datos): número de WhatsApp con lada internacional, solo dígitos. */
  whatsappNumber: "",
  /** TODO(datos): teléfono local con lada internacional. */
  phone: "",
  /** TODO(datos): correo de contacto. */
  email: "",
  /** TODO(datos): dirección exacta del taller. */
  address: "",
  /** TODO(datos): URL de Google Maps o similar. */
  mapsUrl: "",
  /** TODO(datos): horarios de atención. */
  hours: [] as string[],
  /** TODO(datos): redes sociales reales. */
  instagram: "",
  facebook: "",
  demo: true,
};

/** Datos que faltan y que deben sustituirse antes de publicar como negocio real. */
export const missingBusinessData = [
  "Nombre comercial definitivo",
  "Número de WhatsApp",
  "Teléfono",
  "Correo electrónico",
  "Dirección del taller",
  "Horarios de atención",
  "Colonias y costo de entrega",
  "Precios y disponibilidad de ramos",
  "Condiciones de la suscripción",
  "Redes sociales",
  "Dominio definitivo",
] as const;
