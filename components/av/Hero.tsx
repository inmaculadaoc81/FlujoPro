"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, HelpCircle, PackageSearch, Phone, Play, Star, UserRound, X } from "lucide-react";
import FormularioPortada from "@/components/FormularioPortada";

const RESENAS = "https://maps.app.goo.gl/NbdVhk4eLpygfeV88";

// Conversaciones de EJEMPLO que se van mostrando sobre la tarjeta grande.
const ESCENAS = [
  { id: "citas", icono: CalendarCheck, titulo: "Reservar una cita", tono: "av-g-cielo", frases: ["Hola, quería pedir cita para el jueves.", "Claro. Tengo libre a las 10:00 o a las 17:30.", "A las 17:30 me viene bien."] },
  { id: "consultas", icono: HelpCircle, titulo: "Preguntas de siempre", tono: "av-g-atardecer", frases: ["¿Abrís los sábados?", "Los sábados estamos cerrados. De lunes a viernes, de 9:30 a 18:00.", "Perfecto, gracias."] },
  { id: "estado", icono: PackageSearch, titulo: "¿Cómo va lo mío?", tono: "av-g-oliva", frases: ["Llamo por mi reparación.", "La encuentro: el presupuesto está pendiente de su respuesta.", "¿Me lo pueden reenviar?"] },
  { id: "persona", icono: UserRound, titulo: "Pasar con una persona", tono: "av-g-arcilla", frases: ["Prefiero hablarlo con alguien.", "Sin problema. Le paso con el equipo y les cuento lo que me ha dicho.", "Muchas gracias."] },
];

export default function Hero() {
  const [i, setI] = useState(0);
  const [fijo, setFijo] = useState(false);
  const dialogo = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (fijo) return;
    const t = setInterval(() => setI((v) => (v + 1) % ESCENAS.length), 6500);
    return () => clearInterval(t);
  }, [fijo]);
  const e = ESCENAS[i];

  return (
    <section id="inicio" className="av-caja grid items-center gap-10 pt-[136px] pb-6 lg:grid-cols-[0.86fr_1.14fr] lg:pt-[150px]">
      <div>
        <a href={RESENAS} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[13px] text-[#565d6d] hover:text-[#0e121b]">
          <span className="flex text-[#f5a623]" aria-hidden>{[0, 1, 2, 3, 4].map((k) => <Star key={k} size={14} fill="currentColor" />)}</span>
          Ver nuestras reseñas en Google
        </a>
        <h1 className="av-titular mt-5">Agentes de voz con IA que atienden el teléfono de tu empresa</h1>
        <p className="mt-6 max-w-[460px] text-[16px] leading-relaxed text-[#565d6d]">
          Implantamos en tu negocio un agente que contesta las llamadas, resuelve dudas, reserva citas y pasa con una persona cuando hace falta.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="#agendar" className="av-btn av-btn-negro">Agendar demo</Link>
          <button type="button" className="av-btn av-btn-linea" onClick={() => dialogo.current?.showModal()}>Haz una pregunta</button>
        </div>
        <p className="mt-6 flex items-center gap-2 text-[14px] text-[#565d6d]"><Phone size={15} /> <a href="tel:+34623201011" className="font-medium text-[#0e121b]">+34 623 201 011</a> · 24 h, 365 días</p>
      </div>

      <div className={`av-escena ${e.tono}`}>
        <div className="flex gap-2" role="tablist" aria-label="Ejemplos de llamadas">
          {ESCENAS.map((s, k) => {
            const Icono = s.icono;
            return (
              <button key={s.id} type="button" role="tab" aria-selected={k === i} aria-label={s.titulo} title={s.titulo} onClick={() => { setI(k); setFijo(true); }} className={`av-ficha ${k === i ? "av-ficha-on" : ""}`}>
                <Icono size={18} />
              </button>
            );
          })}
        </div>

        <div className="flex flex-1 flex-col justify-center gap-3 py-6">
          <AnimatePresence mode="wait">
            <motion.div key={e.id} className="flex flex-col gap-3" exit={{ opacity: 0, transition: { duration: 0.2 } }}>
              {e.frases.map((f, k) => (
                <motion.p key={f} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + k * 1.1, duration: 0.45 }} className={`av-globo ${k === 1 ? "av-globo-ia" : ""}`}>
                  <small>{k === 1 ? "Agente" : "Cliente"}</small>{f}
                </motion.p>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="av-voz" aria-hidden>{[0, 1, 2, 3, 4].map((k) => <i key={k} style={{ animationDelay: `${k * -0.18}s` }} />)}</span>
            <p className="text-white"><b className="block text-[15px] font-semibold">{e.titulo}</b><span className="text-[13px] text-white/75">Conversación de ejemplo</span></p>
          </div>
          <Link href="#ejemplos" className="av-btn av-btn-blanco"><Play size={14} fill="currentColor" /> Ver ejemplos</Link>
        </div>
      </div>

      <dialog ref={dialogo} className="av-dialogo" onClick={(ev) => { if (ev.target === dialogo.current) dialogo.current?.close(); }}>
        <button type="button" aria-label="Cerrar" className="av-cerrar" onClick={() => dialogo.current?.close()}><X size={18} /></button>
        <FormularioPortada cita="#agendar" privacidad="/politica-de-privacidad" />
      </dialog>
    </section>
  );
}
