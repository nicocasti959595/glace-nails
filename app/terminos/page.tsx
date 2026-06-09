import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: `Términos y condiciones de uso del sitio de ${site.brandFull}.`,
  robots: { index: false, follow: true },
};

export default function Terminos() {
  return (
    <LegalLayout title="Términos y condiciones" updated="Junio 2026">
      <p>
        Al utilizar este sitio web y/o reservar servicios en {site.brandFull},
        aceptás los siguientes términos y condiciones.
      </p>

      <h2>Servicios</h2>
      <p>
        {site.brandFull} ofrece servicios de manicura, pedicura, esmaltado
        semipermanente, uñas esculpidas, kapping y nail art en {site.region}. Los
        servicios tienen una finalidad estética y de cuidado personal. Ante
        cualquier afección en uñas o piel, te recomendamos consultar previamente
        con un profesional de la salud.
      </p>

      <h2>Turnos, precios y gift cards</h2>
      <p>
        La atención es con turno previo. Los precios publicados son orientativos y
        pueden variar según el largo, el diseño y los materiales; el valor final
        se confirma al momento de reservar. Las gift cards tienen una validez de 6
        meses desde su emisión y pueden utilizarse para los servicios vigentes. Te
        pedimos avisar con anticipación ante cualquier cancelación o
        reprogramación.
      </p>

      <h2>Cuidados y recomendaciones</h2>
      <p>
        Antes de cada turno realizamos una breve consulta. Es tu responsabilidad
        informarnos sobre alergias, sensibilidades o condiciones en uñas o piel,
        para poder adaptar o, de ser necesario, desaconsejar un servicio. Seguir
        nuestras recomendaciones de cuidado posterior ayuda a prolongar la
        duración del trabajo.
      </p>

      <h2>Responsabilidad</h2>
      <p>
        La información de este sitio es de carácter general y orientativo. Este es
        un sitio de demostración: la marca, los datos de contacto y las reseñas
        son ilustrativos y no corresponden a un establecimiento real habilitado.
      </p>

      <h2>Contacto</h2>
      <p>
        Por consultas sobre estos términos, escribinos a{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalLayout>
  );
}
