import { services } from "@/lib/content";
import { iconMap, IconClock, IconArrow } from "./Icons";
import { waLink, WA_RESERVA_MSG } from "@/lib/site";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="tratamientos" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.22em] text-gold-bright">
            Nuestros servicios
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-white">
            Un servicio para cada estilo
          </h2>
          <p className="mt-4 text-mist">
            Desde un semipermanente clásico hasta esculpidas con nail art de
            autor. Adaptamos forma, largo y diseño a vos. Los valores son
            orientativos; confirmamos todo al reservar.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon];
            return (
              <Reveal
                as="article"
                key={s.title}
                delay={i * 60}
                className="card-glow glass rounded-[1.5rem] p-6 flex flex-col"
              >
                <span className="grid place-items-center h-14 w-14 rounded-2xl bg-gold/10 text-gold-bright ring-1 ring-gold/20 p-3.5">
                  <Icon className="h-full w-full" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-mist flex-1">{s.desc}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/70 ring-1 ring-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-end justify-between border-t border-line pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-mist">
                    <IconClock className="h-4 w-4 text-sage-bright" />
                    {s.duration}
                  </span>
                  <span className="text-right leading-tight">
                    <span className="block text-[10px] uppercase tracking-wide text-mist">desde</span>
                    <span className="font-display text-lg font-bold text-gold-bright">{s.price}</span>
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 rounded-[1.5rem] border border-line bg-steel/40 px-6 py-5 text-center sm:text-left">
          <p className="text-white font-medium">
            ¿No sabés cuál elegir? Te ayudamos a encontrar el servicio ideal para vos.
          </p>
          <a
            href={waLink(WA_RESERVA_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-[#23091a] hover:bg-gold-bright transition"
          >
            Pedir asesoramiento <IconArrow className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
