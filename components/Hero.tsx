import { site, waLink, WA_RESERVA_MSG } from "@/lib/site";
import {
  LotusLogo,
  IconWhatsApp,
  IconCheck,
  IconStar,
  IconSparkle,
  IconGift,
  IconClock,
} from "./Icons";

const trust = [
  "Esterilización en autoclave",
  "Materiales premium",
  "Reserva fácil por WhatsApp",
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Fondos */}
      <div className="absolute inset-0 -z-10 grid-bg" />
      <div className="absolute -top-40 -right-32 -z-10 h-[36rem] w-[36rem] rounded-full bg-gold/20 blur-[120px]" />
      <div className="absolute -bottom-48 -left-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-sage/15 blur-[120px]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-12 items-center">
        {/* Columna texto */}
        <div className="reveal">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold text-gold-bright">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-gold-bright animate-ping opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-bright" />
            </span>
            {site.tagline}
          </div>

          <h1 className="mt-6 font-display font-bold leading-[1.04] text-5xl sm:text-6xl lg:text-7xl text-white">
            Uñas de revista,{" "}
            <span className="text-gradient-gold">cada día.</span>
          </h1>

          <p className="mt-5 text-lg text-mist max-w-xl">
            {site.claim}
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm text-white/90">
                <IconCheck className="h-5 w-5 text-sage-bright" />
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href={waLink(WA_RESERVA_MSG)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gold px-7 py-4 text-base font-semibold text-[#23091a] shadow-xl shadow-gold/30 hover:bg-gold-bright transition"
            >
              <IconWhatsApp className="h-5 w-5" />
              Reservar por WhatsApp
            </a>
            <a
              href="#tratamientos"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-line bg-white/5 px-7 py-4 text-base font-semibold text-white hover:bg-white/10 hover:border-gold/40 transition"
            >
              <IconSparkle className="h-5 w-5 text-gold-bright" />
              Ver servicios
            </a>
          </div>

          <div className="mt-7 flex items-center gap-3 text-sm text-mist">
            <div className="flex -space-x-2">
              {["BR", "CM", "SD", "JP"].map((i) => (
                <span
                  key={i}
                  className="grid place-items-center h-8 w-8 rounded-full border-2 border-night bg-steel-2 text-[10px] font-bold text-gold-bright"
                >
                  {i}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="flex text-gold-bright">
                {Array.from({ length: 5 }).map((_, i) => (
                  <IconStar key={i} className="h-4 w-4" />
                ))}
              </span>
              <span className="font-semibold text-white">4,9</span>
              <span>· +500 reseñas reales</span>
            </div>
          </div>
        </div>

        {/* Columna visual */}
        <div className="relative reveal" style={{ animationDelay: "120ms" }}>
          <div className="relative mx-auto max-w-md">
            {/* Logo glow de fondo */}
            <div className="pointer-events-none absolute -top-12 right-0 text-gold/20">
              <LotusLogo className="h-44 w-44 animate-pulse-soft" />
            </div>

            {/* Tarjeta principal */}
            <div className="glass rounded-[2rem] p-7 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="grid place-items-center h-16 w-16 rounded-full bg-gradient-to-br from-gold-bright to-gold-deep text-[#23091a] animate-float gold-glow">
                  <LotusLogo className="h-9 w-9" />
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-sage/15 px-3 py-1 text-xs font-bold text-sage-bright">
                  <span className="h-2 w-2 rounded-full bg-sage-bright animate-blink" />
                  MÁS ELEGIDO
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-white">
                Esmaltado semipermanente
              </h3>
              <p className="mt-1 text-sm text-mist">
                Color de brillo espejo que dura impecable, con más de 80 tonos
                para elegir.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-line bg-night/60 p-4">
                  <p className="flex items-center gap-1.5 text-2xl font-display font-bold text-gold-bright">
                    <IconClock className="h-5 w-5" /> 3 sem
                  </p>
                  <p className="text-xs text-mist">de duración</p>
                </div>
                <div className="rounded-2xl border border-line bg-night/60 p-4">
                  <p className="text-2xl font-display font-bold text-gold-bright">
                    80+
                  </p>
                  <p className="text-xs text-mist">colores y diseños</p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-2xl border border-gold/20 bg-gold/5 p-3 text-sm text-white/90">
                <IconGift className="h-5 w-5 text-gold-bright shrink-0" />
                También disponible como gift card para regalar
              </div>
            </div>

            {/* Badge flotante */}
            <div className="absolute -bottom-5 -left-5 hidden sm:flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-[#23091a] shadow-xl animate-float" style={{ animationDelay: "1.5s" }}>
              <IconStar className="h-6 w-6 text-gold-deep" />
              <div className="leading-tight">
                <p className="text-xs text-stone-500">Valoración</p>
                <p className="text-sm font-extrabold">4,9 / 5</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
