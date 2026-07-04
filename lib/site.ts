// =============================================================
//  DATOS DEL NEGOCIO — editá todo acá para adaptar el sitio.
//  Marca, teléfono, dirección y reseñas son FICTICIOS (demo).
// =============================================================

export const site = {
  name: "Glacé",
  legalName: "Glacé Estudio de Uñas",
  brandFull: "Glacé · Estudio de Uñas",
  descriptor: "Estudio de Uñas",
  tagline: "El estudio de uñas más vistoso de Palermo",
  claim:
    "Manicura, esculpidas, semipermanente y nail art de autor en un espacio pensado para vos. Materiales premium, esterilización de grado quirúrgico y diseños que duran impecables hasta 3 semanas. Reservá tu turno por WhatsApp.",

  // Contacto (placeholders — reemplazar por los reales)
  phoneDisplay: "+54 9 11 5555-0142",
  phoneRaw: "+5491155550142",
  whatsappRaw: "5491155550142", // sin + ni espacios, para wa.me
  email: "hola@glacenails.com.ar",

  // Ubicación
  city: "Ciudad Autónoma de Buenos Aires",
  region: "Palermo, CABA",
  addressStreet: "Thames 1845",
  addressLocality: "Palermo, CABA",
  addressRegion: "Buenos Aires",
  postalCode: "C1414",
  country: "AR",
  geo: { lat: -34.5889, lng: -58.4306 },

  hours: "Mar a Sáb de 10 a 20 h · Lun con cita",
  bookingNote: "Atención con turno previo",
  giftNote: "Gift cards de regalo disponibles",

  // Redes (placeholders)
  instagram: "https://instagram.com/",
  facebook: "https://facebook.com/",

  // SEO
  url: "https://demo-nails-v1.ideawebx.com",
  locale: "es_AR",
};

export const waLink = (msg?: string) =>
  `https://wa.me/${site.whatsappRaw}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`;

export const telLink = `tel:${site.phoneRaw}`;

export const WA_DEFAULT_MSG =
  "Hola Glacé 💅 Quería hacer una consulta sobre los servicios. ¿Me ayudan?";

export const WA_RESERVA_MSG =
  "Hola Glacé 💅 Quiero reservar un turno. ¿Qué día y horario tienen disponible?";

export const WA_GIFT_MSG =
  "Hola Glacé 💅 Quiero regalar una gift card de uñas. ¿Cómo es el proceso? 🎁";
