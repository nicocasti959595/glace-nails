// =============================================================
//  CONTENIDO DE LA WEB — servicios, combos, FAQ, etc.
//  Todo editable para adaptar el sitio a cada cliente.
// =============================================================

export type ServiceIcon =
  | "mani"
  | "pedi"
  | "semi"
  | "sculpt"
  | "kapping"
  | "art"
  | "spa"
  | "repair";

// Servicios (grilla "Nuestros servicios")
export const services: {
  icon: ServiceIcon;
  title: string;
  desc: string;
  duration: string;
  price: string;
  tags: string[];
}[] = [
  {
    icon: "semi",
    title: "Esmaltado semipermanente",
    desc: "Color que dura impecable hasta 3 semanas, con brillo de espejo y secado instantáneo. Más de 80 tonos para elegir.",
    duration: "60 min",
    price: "$14.000",
    tags: ["+80 colores", "Dura 3 semanas"],
  },
  {
    icon: "sculpt",
    title: "Uñas esculpidas",
    desc: "Extensión en gel o acrílico a medida de tu mano. Forma, largo y curvatura a elección para un acabado natural y resistente.",
    duration: "90 / 120 min",
    price: "$22.000",
    tags: ["Gel o acrílico", "A medida"],
  },
  {
    icon: "kapping",
    title: "Kapping en gel",
    desc: "Refuerzo de tu uña natural con una capa de gel. Ideal para fortalecer, emparejar y lograr durabilidad sin agregar largo.",
    duration: "75 min",
    price: "$16.500",
    tags: ["Refuerzo", "Uña natural"],
  },
  {
    icon: "mani",
    title: "Manicura rusa",
    desc: "Técnica de precisión con torno para una cutícula prolija y un esmaltado al ras que dura más y se ve perfecto.",
    duration: "70 min",
    price: "$15.000",
    tags: ["Con torno", "Acabado pro"],
  },
  {
    icon: "pedi",
    title: "Pedicura spa",
    desc: "Baño relajante, exfoliación, trabajo de cutículas, masaje hidratante y esmaltado. Pies suaves y prolijos al instante.",
    duration: "60 min",
    price: "$16.000",
    tags: ["Exfoliación", "Masaje"],
  },
  {
    icon: "art",
    title: "Nail art de autor",
    desc: "Diseños únicos: francesita, ojo de gato, encapsulados, pedrería, cromados y efectos. Creamos el arte que imaginás.",
    duration: "+30 min",
    price: "desde $3.500",
    tags: ["Diseños únicos", "Pedrería"],
  },
  {
    icon: "spa",
    title: "Spa de manos",
    desc: "Tratamiento de hidratación profunda con parafina, exfoliación y masaje. Manos suaves, descansadas y listas para lucir.",
    duration: "45 min",
    price: "$12.000",
    tags: ["Parafina", "Hidratación"],
  },
  {
    icon: "repair",
    title: "Retiro & reparación",
    desc: "Removemos esmaltado o esculpido anterior cuidando tu uña natural, y reparamos roturas para que vuelvas a empezar sano.",
    duration: "30 / 45 min",
    price: "desde $6.000",
    tags: ["Sin dañar", "Cuidado real"],
  },
];

// Por qué elegirnos (beneficios)
export const whyUs: {
  icon: "steril" | "premium" | "artist" | "lasting" | "booking" | "gift";
  title: string;
  desc: string;
}[] = [
  { icon: "steril", title: "Esterilización real", desc: "Material esterilizado en autoclave, descartables por persona y protocolos de bioseguridad en cada turno. Tu salud, primero." },
  { icon: "premium", title: "Materiales premium", desc: "Trabajamos con geles y esmaltes de primeras marcas profesionales, libres de los químicos más agresivos y de larga duración." },
  { icon: "artist", title: "Nail artists certificadas", desc: "Un equipo de manicuras con formación continua en las últimas técnicas y tendencias. Cada mano queda en expertas." },
  { icon: "lasting", title: "Diseños que duran", desc: "Aplicación de precisión para que tu esmaltado o esculpido se mantenga impecable hasta 3 semanas, sin saltarse ni levantarse." },
  { icon: "booking", title: "Reservá en segundos", desc: "Elegís día y horario por WhatsApp, sin vueltas. Te confirmamos al toque y te enviamos un recordatorio antes del turno." },
  { icon: "gift", title: "Gift cards & promos", desc: "Regalá uñas de revista con una gift card personalizada, y aprovechá nuestras promos y combos de manos y pies." },
];

// Combos & experiencias
export const experiences: {
  icon: "combo" | "party" | "bride" | "giftcard" | "membership" | "course";
  title: string;
  desc: string;
  badge: string;
}[] = [
  { icon: "combo", title: "Combo Manos + Pies", desc: "Semipermanente en manos y pies en una sola visita, coordinados y con precio especial. El clásico que nunca falla.", badge: "Más elegido" },
  { icon: "party", title: "Nails Party", desc: "Festejá entre amigas: reservamos el estudio para tu grupo con manicura, bebidas y mucho diseño. Ideal cumpleaños.", badge: "Grupos" },
  { icon: "bride", title: "Novias & eventos", desc: "Diseño a medida para tu gran día, prueba previa incluida. También 15, egresadas y producciones de fotos.", badge: "Eventos" },
  { icon: "giftcard", title: "Gift card de regalo", desc: "Regalá un servicio o un monto a elección. La personalizamos con un mensaje y la enviamos lista para sorprender.", badge: "Para regalar" },
  { icon: "membership", title: "Membresía mensual", desc: "Plan de mantenimiento cada 3 semanas con tarifa preferencial y prioridad de turnos. Uñas siempre impecables.", badge: "Plan" },
  { icon: "course", title: "Cursos & capacitaciones", desc: "Formate con nosotras: cursos de manicura, semipermanente y esculpidas con certificado y kit inicial.", badge: "Academia" },
];

// Cómo reservar (pasos)
export const steps: { n: string; title: string; desc: string }[] = [
  { n: "01", title: "Nos escribís", desc: "Por WhatsApp nos contás qué servicio querés o nos mandás la foto del diseño que te enamoró. Te asesoramos sin compromiso." },
  { n: "02", title: "Elegís día y hora", desc: "Te pasamos la disponibilidad y reservás el horario que mejor te quede. Te llega la confirmación al instante." },
  { n: "03", title: "Disfrutás tu turno", desc: "Llegás, te recibimos con algo rico para tomar y elegís tu color. Vos relajás mientras nosotras hacemos magia." },
  { n: "04", title: "Te vas con uñas de revista", desc: "Salís con un diseño impecable y, si querés, dejás agendado tu próximo mantenimiento con beneficio." },
];

export const stats: { value: number; suffix: string; label: string; decimals?: number }[] = [
  { value: 9, suffix: "+", label: "años de experiencia" },
  { value: 18000, suffix: "+", label: "manos transformadas" },
  { value: 80, suffix: "+", label: "colores y diseños" },
  { value: 4.9, suffix: " ★", label: "valoración media", decimals: 1 },
];

// Servicios para el marquee
export const servicesMarquee = [
  "Semipermanente", "Uñas esculpidas", "Kapping en gel", "Manicura rusa",
  "Pedicura spa", "Nail art", "Francesita", "Ojo de gato",
  "Encapsulados", "Spa de manos", "Gift cards",
];

// Lo que incluye cada visita (banda de amenities)
export const amenities = [
  "Café, té o un espumante", "Asesoría de color", "Wi-Fi libre",
  "Música y buena onda", "Diseños a elección", "Material esterilizado",
  "Carta de tendencias", "Ambiente climatizado",
];

export const testimonials: { name: string; area: string; text: string }[] = [
  {
    name: "Brenda R.",
    area: "Palermo",
    text: "Mis uñas nunca duraron tanto. Me hice esculpidas con un ojo de gato divino y a las 3 semanas seguían intactas. El lugar es precioso y súper higiénico. Ya soy clienta fija.",
  },
  {
    name: "Caro M.",
    area: "Villa Crespo",
    text: "Reservar por WhatsApp es facilísimo, me mandé la foto de un diseño de Pinterest y lo clavaron igual. Las chicas son unas genias y el trato divino. La recomiendo mil.",
  },
  {
    name: "Sofi D.",
    area: "Belgrano",
    text: "Hice el combo manos y pies para un casamiento y quedé chocha. Atención re profesional, te explican todo y cuidan un montón la uña natural. Volví y ya no me cambio más.",
  },
  {
    name: "Juli P.",
    area: "Recoleta",
    text: "Festejé mi cumple con la Nails Party y fue lo más: cada una eligió su diseño, había bebidas y nos reímos un montón. Salimos todas con las uñas espectaculares.",
  },
  {
    name: "Mica G.",
    area: "Caballito",
    text: "Soy de comerme las uñas y con el kapping las recuperé por completo. Se nota el laburo de calidad y los materiales buenos. El semipermanente no se me saltó ni una vez.",
  },
  {
    name: "Flor S.",
    area: "Palermo Hollywood",
    text: "La manicura rusa es otro nivel, la cutícula queda perfecta y el color al ras impecable. Ambiente lindísimo, puntuales y prolijas. Es mi lugar fijo cada 3 semanas.",
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "¿Cómo reservo un turno?",
    a: "La forma más rápida es por WhatsApp: nos escribís, nos contás qué servicio querés (o nos mandás la foto del diseño que te gusta) y te pasamos los horarios disponibles. Reservás en el momento y te enviamos la confirmación junto con un recordatorio antes de tu turno. Trabajamos siempre con turno previo para dedicarte el tiempo que merecés.",
  },
  {
    q: "¿Cuánto dura el esmaltado semipermanente y las esculpidas?",
    a: "El esmaltado semipermanente se mantiene impecable entre 2 y 3 semanas según el crecimiento de tu uña. Las uñas esculpidas duran más: recomendamos un mantenimiento cada 3 semanas para rellenar el crecimiento y conservar la forma. En la primera visita te explicamos cómo cuidarlas para que te duren al máximo.",
  },
  {
    q: "¿Cómo cuidan la higiene y la esterilización?",
    a: "Es nuestra prioridad. Todo el instrumental metálico se esteriliza en autoclave entre cliente y cliente, usamos limas y descartables individuales por persona y desinfectamos cada estación de trabajo. Seguimos protocolos de bioseguridad para que disfrutes tu turno con total tranquilidad.",
  },
  {
    q: "¿Puedo llevar una foto del diseño que quiero?",
    a: "¡Obvio! Nos encanta. Podés mandarnos por WhatsApp la foto del diseño, color o efecto que viste en Instagram o Pinterest y lo recreamos, o lo adaptamos a tu estilo y al largo de tus uñas. También tenemos una carta de tendencias en el estudio por si querés inspirarte en el momento.",
  },
  {
    q: "¿Hacen uñas para novias, 15 o eventos?",
    a: "Sí. Armamos diseños a medida para novias, cumpleaños de 15, egresadas, producciones de fotos y eventos, con prueba previa para llegar tranquila al gran día. Para grupos (como nuestra Nails Party) te pedimos reservar con algunos días de anticipación así coordinamos las manicuras y el horario.",
  },
  {
    q: "¿Qué medios de pago aceptan?",
    a: "Aceptamos efectivo, transferencia, débito y crédito (consultá por promociones y combos vigentes). Para las gift cards y los servicios para eventos podés abonar de forma anticipada para dejar todo reservado. Te confirmamos el valor final antes de tu turno, sin sorpresas.",
  },
  {
    q: "¿Dónde están y cómo llego?",
    a: "Estamos en Thames 1845, Palermo, CABA, a pocas cuadras del subte y con varias líneas de colectivo cerca. Hay estacionamiento por la zona. Apenas reservás te pasamos la ubicación exacta y las indicaciones para llegar sin perderte.",
  },
];

// Barrios cercanos (sección de ubicación)
export const nearby = [
  "Palermo Soho", "Palermo Hollywood", "Villa Crespo", "Chacarita",
  "Colegiales", "Belgrano", "Recoleta", "Las Cañitas",
];
