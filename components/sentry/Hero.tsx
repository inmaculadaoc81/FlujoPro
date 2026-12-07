import { MapPin, Clock, Phone, MessageCircle, Star } from "lucide-react";
import FormularioPortada from "@/components/FormularioPortada";
import HeroBloque from "./HeroBloque";

const HERRAMIENTAS = [
  { src: "WhatsApp", clase: "font-semibold" },
  { src: "Google Sheets", clase: "font-medium" },
  { src: "Drive", clase: "font-semibold" },
  { src: "Notion", clase: "font-bold" },
  { src: "n8n", clase: "font-bold" },
];

/** Escribe el texto letra a letra, cada una saliendo del desenfoque. Las palabras no se parten. */
function Escrito({ texto, inicio, paso }: { texto: string; inicio: number; paso: number }) {
  let n = 0;
  return (
    <span aria-hidden>
      {texto.split(" ").map((palabra, i, todas) => (
        <span key={i}>
          <span className="inline-block whitespace-nowrap">
            {[...palabra].map((letra, j) => (
              <span key={j} className="fx-letra" style={{ animationDelay: `${(inicio + paso * n++).toFixed(3)}s` }}>{letra}</span>
            ))}
          </span>
          {i < todas.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}

const WA = "https://api.whatsapp.com/send?phone=34696660598&text=Hola%2C%20FlujoPro.%20Quiero%20automatizar%20un%20proceso.";
const RESENAS = "https://maps.app.goo.gl/NbdVhk4eLpygfeV88";
const MAPA = "https://maps.google.com/?q=Calle+Blasco+de+Garay+63+Chamberí+Madrid";

type Dato = { icono: typeof Star; texto: string; href?: string; externo?: boolean; ancho?: boolean };
const CONTACTO: Dato[] = [
  { icono: MessageCircle, texto: "+34 696 66 05 98 (WhatsApp)", href: WA, externo: true },
  { icono: Phone, texto: "Atención 24 h · 365 días", href: "tel:+34623201011" },
  { icono: Phone, texto: "+34 623 201 011", href: "tel:+34623201011" },
  { icono: Clock, texto: "Lunes a viernes · 09:30–18:00" },
  { icono: MapPin, texto: "C/ Blasco de Garay 63, Local 2 · Chamberí · 28015 Madrid", href: MAPA, externo: true, ancho: true },
  { icono: Star, texto: "Ver nuestras reseñas en Google", href: RESENAS, externo: true, ancho: true },
];

export default function Hero() {
  return (
    <section id="inicio" className="fx-noche relative flex min-h-[max(100svh,720px)] flex-col overflow-hidden px-5 text-white md:px-[4.6%]">
      <div className="fx-aura" aria-hidden />

      {/* El bloque de cristal animado vuelve como fondo: se ve a través del calendario (cristal esmerilado). */}
      <div className="pointer-events-none absolute -top-[2%] right-[-14%] z-0 w-[120%] max-w-[1100px] opacity-90 sm:right-[-8%] sm:w-[80%] lg:top-[34%] lg:right-auto lg:left-[-6%] lg:w-[50%]" aria-hidden>
        <HeroBloque />
      </div>

      <div className="relative z-10 grid flex-1 items-start gap-10 pt-[104px] pb-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14 lg:pt-[110px]">
        <div>
          <div className="fx-entra flex flex-wrap items-center gap-2.5" style={{ animationDelay: "1s" }}>
            <span className="fx-sello fx-sello-lleno">Automatización de flujos de trabajo</span>
            <span className="fx-sello"><span className="text-white/45">WhatsApp:</span> <i className="fx-punto" /> Atención 24 h</span>
          </div>

          <h1 className="fx-titular mt-6" style={{ fontSize: "clamp(40px, 4.4vw, 74px)" }} aria-label="Automatización de flujos de trabajo para empresas. Menos tareas, más fluidez.">
            <span className="sr-only">Automatización de flujos de trabajo para empresas. </span>
            <span className="block text-white/55"><Escrito texto="Menos tareas," inicio={0.65} paso={0.031} /></span>
            <span className="block text-white"><Escrito texto="más fluidez." inicio={1.1} paso={0.034} /></span>
          </h1>

          <p className="fx-entra mt-5 max-w-[420px] text-[15.5px] leading-relaxed text-white/60" style={{ animationDelay: "1.4s" }}>
            Escríbenos o reserva una llamada gratuita de 30 minutos y vemos qué proceso puedes automatizar.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {CONTACTO.map((c, i) => {
              const Icono = c.icono;
              const fila = (<><span className="fp-icono"><Icono size={18} /></span><span className="leading-snug">{c.texto}</span></>);
              return (
                <li key={c.texto} className={`fx-entra ${c.ancho ? "sm:col-span-2" : ""}`} style={{ animationDelay: `${1.5 + i * 0.09}s` }}>
                  {c.href
                    ? <a href={c.href} {...(c.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="fx-tarjeta">{fila}</a>
                    : <span className="fx-tarjeta">{fila}</span>}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="fx-entra fx-cristal" style={{ animationDelay: "1.2s" }}>
          <FormularioPortada cita="#agendar" privacidad="/politica-de-privacidad" />
        </div>
      </div>

      <div className="fx-entra relative z-10 pt-6 pb-9" style={{ animationDelay: "1.55s" }}>
        <p className="text-[11px] tracking-[0.02em] text-white/55 uppercase">Conectamos las herramientas que ya usáis</p>
        <ul className="mt-4 flex flex-wrap items-center gap-x-10 gap-y-3 text-[19px] tracking-tight text-white md:gap-x-14 md:text-[22px]">
          {HERRAMIENTAS.map((h) => <li key={h.src} className={h.clase}>{h.src}</li>)}
        </ul>
      </div>
    </section>
  );
}
