import Resenas from "@/components/Resenas";
import Link from "next/link";
import type { Metadata } from "next";
import { Plus, MapPin, Clock, Phone, MessageCircle, Star, UserRound, ListChecks, CalendarClock, ShieldCheck } from "lucide-react";
import Reserva from "@/components/Reserva";
import FormularioContacto from "@/components/FormularioContacto";
import Videos from "@/components/Videos";
import { Reveal } from "@/components/anim/Reveal";
import Hero from "@/components/av/Hero";
import Capacidades from "@/components/av/Capacidades";
import { Inteligencia, Plataforma } from "@/components/av/Acordeon";

const WA = "https://api.whatsapp.com/send?phone=34696660598&text=Hola%2C%20FlujoPro.%20Quiero%20un%20agente%20de%20llamadas%20para%20mi%20empresa.";
const RESENAS = "https://maps.app.goo.gl/NbdVhk4eLpygfeV88";
const MAPA = "https://maps.google.com/?q=Calle+Blasco+de+Garay+63+Chamberí+Madrid";

const HERRAMIENTAS = ["Google Calendar", "Google Sheets", "Gmail", "WhatsApp", "Tu CRM", "Tu línea de teléfono", "n8n"];

const CONTROL = [
  { icono: UserRound, t: "Cuándo entra una persona", d: "Tú marcas en qué casos se pasa la llamada o se deja aviso al equipo." },
  { icono: ListChecks, t: "Qué puede y qué no", d: "El agente hace solo las acciones que le hayamos autorizado." },
  { icono: CalendarClock, t: "Cuándo contesta", d: "Siempre, fuera de horario o solo cuando vosotros no podéis." },
  { icono: ShieldCheck, t: "Los datos de quien llama", d: "Preparamos contigo el aviso de que habla con una IA y cómo se tratan sus datos según el RGPD." },
];

const PASOS = [
  ["Preparar", "Nos cuentas quién llama y qué pide. Definimos voz, respuestas y límites."],
  ["Probar", "Hacemos llamadas de prueba contigo antes de que lo oiga un cliente."],
  ["Revisar", "Miramos las llamadas reales y dónde se queda corto."],
  ["Ajustar", "Cambiamos respuestas y pasos cuando cambia tu negocio."],
];

const FAQ = [
  { q: "¿Qué es un agente de voz con IA?", a: "Un asistente con inteligencia artificial que contesta el teléfono de tu empresa, conversa con quien llama y hace lo que le hayamos encargado: responder, tomar datos, reservar una cita o avisar a tu equipo." },
  { q: "¿En qué se diferencia del típico «pulse 1, pulse 2»?", a: "No hay menús de opciones. La persona explica lo que quiere con sus palabras y el agente la entiende y contesta." },
  { q: "¿Tengo que cambiar de número de teléfono?", a: "No necesariamente. Se puede desviar tu número actual al agente, siempre o solo cuando no contestáis. Lo vemos según tu operador." },
  { q: "¿Y si el agente no sabe responder?", a: "No se inventa la respuesta: toma los datos y deja el aviso a tu equipo, o transfiere la llamada, según como lo configuremos." },
  { q: "¿Puede reservar citas y consultar datos durante la llamada?", a: "Sí, conectándolo a tu agenda, tu CRM o tus hojas de cálculo." },
  { q: "¿Cuánto tarda en ponerse en marcha?", a: "Depende de lo que deba saber y de las herramientas que haya que conectar. Te damos un plazo concreto después de la primera reunión, y antes de atender a tus clientes hacemos llamadas de prueba contigo." },
  { q: "¿Incluye soporte y mantenimiento?", a: "Sí. Revisamos cómo van las llamadas y ajustamos el agente cuando cambian vuestros horarios, servicios o preguntas." },
  { q: "¿Cuánto cuesta?", a: "Depende del volumen de llamadas y de las conexiones que necesites. En la primera reunión, que es gratuita, lo vemos y te preparamos una propuesta." },
];

function Cabeza({ antetitulo, titulo, texto }: { antetitulo: string; titulo: string; texto?: string }) {
  return (
    <Reveal className="grid items-end gap-5 pb-11 lg:grid-cols-[1.15fr_0.85fr]">
      <div>
        <p className="text-[13px] text-[#8a909e]">{antetitulo}</p>
        <h2 className="av-h2 mt-4">{titulo}</h2>
      </div>
      {texto ? <p className="max-w-[440px] text-[15.5px] leading-relaxed text-[#565d6d] lg:justify-self-end">{texto}</p> : null}
    </Reveal>
  );
}

// La canónica «./» del layout salía como /index en la portada de esta web: aquí se fija la de la portada.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Hero />

      <section className="border-b border-[#eceef1] py-10">
        <p className="text-center text-[13px] text-[#8a909e]">Se conecta con las herramientas que ya usáis</p>
        <ul className="av-caja mt-6 flex flex-wrap justify-center gap-x-12 gap-y-4 text-[19px] font-semibold tracking-tight text-[#9aa0ad]">
          {HERRAMIENTAS.map((h) => <li key={h}>{h}</li>)}
        </ul>
      </section>

      <section id="ejemplos" className="av-caja pt-24">
        <Cabeza antetitulo="Ejemplos en vídeo" titulo="Míralo funcionando antes de decidir" texto="Ejemplos de lo que un agente puede hacer en el teléfono de tu empresa." />
        <Videos />
      </section>

      <section id="funciones" className="av-caja pt-28">
        <Cabeza antetitulo="Lo que hace en una llamada" titulo="Agentes preparados para las llamadas de un negocio de verdad" texto="Contestar con un guion es fácil. Lo útil es que sepa consultar, anotar, avisar y pasar la llamada cuando toca." />
        <Capacidades />
      </section>

      <section id="como-funciona" className="av-caja pt-28">
        <Cabeza antetitulo="Cómo funciona" titulo="Lo que pasa detrás de cada conversación" texto="En cada turno de la llamada el agente hace tres cosas, una detrás de otra." />
        <Inteligencia />
      </section>

      <section className="av-caja pt-32 text-center">
        <Reveal>
          <p className="av-frase">
            Tu equipo atiende <span className="av-burbuja av-g-atardecer"><UserRound size="0.5em" /></span> a las personas.
            El agente, <span className="av-burbuja av-g-cielo"><Phone size="0.45em" /></span> el teléfono.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="#agendar" className="av-btn av-btn-negro">Agendar demo</Link>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="av-btn av-btn-linea">Escribir por WhatsApp</a>
          </div>
        </Reveal>
      </section>

      <section className="av-caja pt-28">
        <Reveal className="av-ciclo av-g-ciclo">
          <p className="text-[13px] text-white/70">Acompañamiento</p>
          <h2 className="av-serif mx-auto mt-4 max-w-[760px] text-[clamp(32px,4vw,54px)] leading-[1.04]">No es instalarlo y olvidarse. Lo mejoramos contigo.</h2>
          <ol className="mx-auto mt-12 grid max-w-[980px] gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
            {PASOS.map(([t, d], k) => (
              <li key={t} className="rounded-2xl bg-white/15 p-5 backdrop-blur">
                <span className="text-[12px] text-white/65">0{k + 1}</span>
                <h3 className="mt-2 text-[18px] font-semibold">{t}</h3>
                <p className="mt-2 text-[13.5px] leading-snug text-white/80">{d}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="av-caja pt-28">
        <Cabeza antetitulo="Más que contestar" titulo="Todo lo que rodea a la llamada, en el mismo sitio" />
        <Plataforma />
      </section>

      <section className="av-caja pt-28">
        <div className="av-noche">
          <div>
            <h2 className="av-h2 text-white">Tú decides lo que hace</h2>
            <p className="mt-5 max-w-[380px] text-[15px] leading-relaxed text-white/65">El agente trabaja con tus normas. Las dejamos escritas contigo y se pueden cambiar cuando quieras.</p>
            <Link href="#agendar" className="av-btn av-btn-blanco mt-8">Cuéntanos tu caso</Link>
          </div>
          <ul className="space-y-7">
            {CONTROL.map(({ icono: I, t, d }) => (
              <li key={t} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10"><I size={19} /></span>
                <div><h3 className="text-[15.5px] font-semibold text-white">{t}</h3><p className="mt-1 text-[13.5px] leading-snug text-white/60">{d}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-28"><Resenas /></div>

      <section id="preguntas" className="mx-auto max-w-[780px] px-5 pt-28">
        <h2 className="av-h2 mx-auto text-center">Preguntas frecuentes</h2>
        <div className="mt-10">
          {FAQ.map((f) => (
            <details key={f.q} className="group border-b border-[#e6e8ec] py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16.5px]">
                {f.q}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eff0f3] transition group-open:rotate-45"><Plus size={16} /></span>
              </summary>
              <p className="mt-3 pr-12 text-[14.5px] leading-relaxed text-[#565d6d]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="agendar" className="av-caja pt-28 pb-10">
        <Cabeza antetitulo="Demo gratuita" titulo="Hablemos de las llamadas que se te escapan" texto="Reserva 30 minutos y te enseñamos cómo atendería un agente en tu empresa." />
        <div className="grid gap-4 lg:grid-cols-[0.75fr_1.25fr]">
          <div id="ubicacion" className="flex flex-col gap-4">
            <div className="av-panel p-7">
              <ul className="space-y-4 text-[14.5px] font-medium">
                <li><a href={WA} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:underline"><MessageCircle size={18} />WhatsApp · +34 696 66 05 98</a></li>
                <li><a href="tel:+34623201011" className="flex items-center gap-3 hover:underline"><Phone size={18} />+34 623 201 011 · 24 h, 365 días</a></li>
                <li className="flex items-center gap-3"><Clock size={18} />Lunes a viernes · 09:30–18:00</li>
                <li><a href={MAPA} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:underline"><MapPin size={18} className="shrink-0" />C/ Blasco de Garay 63, Local 2 · Chamberí · 28015 Madrid</a></li>
                <li><a href={RESENAS} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:underline"><Star size={18} />Ver nuestras reseñas en Google</a></li>
              </ul>
              <p className="mt-4 text-[12.5px] text-[#8a909e]">Aparcamiento público cercano: C. Blasco de Garay, 61.</p>
            </div>
            <div className="av-panel min-h-[300px] flex-1 overflow-hidden p-2">
              <iframe title="Mapa de FlujoPro" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Calle+Blasco+de+Garay+63+Chamberí+Madrid&output=embed" className="h-full min-h-[285px] w-full rounded-2xl border-0" />
            </div>
          </div>
          <div className="av-panel overflow-hidden p-2"><Reserva /></div>
        </div>
        <div className="mt-4"><FormularioContacto /></div>
      </section>
    </main>
  );
}
