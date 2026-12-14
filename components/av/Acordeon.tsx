"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Punto = { titulo: string; texto: string };

/** Lista que despliega un punto a la vez; el dibujo de al lado cambia con él. */
function Lista({ puntos, activo, elegir, numeros }: { puntos: Punto[]; activo: number; elegir: (n: number) => void; numeros?: boolean }) {
  return (
    <ul>
      {puntos.map((p, k) => (
        <li key={p.titulo} className="border-b border-[#e6e8ec]">
          <button type="button" aria-expanded={k === activo} onClick={() => elegir(k)} className={`flex w-full gap-3 py-4 text-left text-[17px] ${k === activo ? "font-semibold text-[#0e121b]" : "text-[#565d6d]"}`}>
            {numeros ? <span className="text-[#9aa0ad]">{k + 1}</span> : null}{p.titulo}
          </button>
          <AnimatePresence initial={false}>
            {k === activo && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <p className="pb-4 text-[14.5px] leading-relaxed text-[#565d6d]">{p.texto}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </li>
      ))}
    </ul>
  );
}

const PASOS: Punto[] = [
  { titulo: "Escucha", texto: "Convierte la voz en texto mientras la persona habla y sabe esperar a que termine antes de contestar." },
  { titulo: "Entiende y decide", texto: "Un modelo de inteligencia artificial interpreta lo que se pide, consulta vuestros datos y elige el siguiente paso." },
  { titulo: "Contesta", texto: "Responde con una voz natural, en español, y sigue la conversación hasta resolver o pasar la llamada." },
];

export function Inteligencia() {
  const [n, setN] = useState(0);
  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <div className="av-orbe-caja">
        <span className="av-chip av-chip-claro absolute top-5 left-5">{PASOS[n].titulo}…</span>
        <div className={`av-orbe av-orbe-${n}`} aria-hidden />
        <div className="av-anillos" aria-hidden>{[0, 1, 2, 3].map((k) => <i key={k} style={{ animationDelay: `${k * -1}s` }} />)}</div>
      </div>
      <div className="self-center"><Lista puntos={PASOS} activo={n} elegir={setN} numeros /></div>
    </div>
  );
}

const PLATAFORMA: (Punto & { filas: [string, string][] })[] = [
  { titulo: "Llamadas que entran", texto: "Contesta a la primera, también fuera de horario o cuando todas las líneas están ocupadas.", filas: [["09:02", "Pide cita · Reservada"], ["09:14", "Pregunta horario · Respondida"], ["20:31", "Fuera de horario · Aviso dejado"]] },
  { titulo: "Llamadas que salen", texto: "Recordatorios, confirmaciones y seguimiento a quien ya te ha pedido información.", filas: [["Cita de mañana", "Confirmada"], ["Presupuesto enviado", "Quiere que le llamen"], ["Recogida pendiente", "Avisado"]] },
  { titulo: "Resumen de cada conversación", texto: "Quién llamó, qué quería, qué se le dijo y qué queda por hacer.", filas: [["Motivo", "Cambiar la hora de la cita"], ["Resultado", "Movida al viernes"], ["Pendiente", "Nada"]] },
  { titulo: "Conectado a tus herramientas", texto: "Agenda, CRM, hojas de cálculo, correo y WhatsApp: cada dato acaba donde lo usáis.", filas: [["Agenda", "Cita creada"], ["CRM", "Ficha actualizada"], ["WhatsApp", "Aviso al equipo"]] },
];

export function Plataforma() {
  const [n, setN] = useState(0);
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.35fr]">
      <Lista puntos={PLATAFORMA} activo={n} elegir={setN} />
      <div className="av-marco av-g-cielo">
        <div className="w-full max-w-[470px] rounded-2xl bg-white p-5 shadow-2xl">
          <p className="mb-3 flex items-center justify-between gap-3 text-[13px] text-[#565d6d]"><b className="text-[15px] text-[#0e121b]">{PLATAFORMA[n].titulo}</b><span className="rounded-full bg-[#eff0f3] px-3 py-1">Ejemplo</span></p>
          {PLATAFORMA[n].filas.map(([a, b], k) => (
            <motion.p key={`${n}-${a}`} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: k * 0.12 }} className="flex justify-between gap-4 border-t border-[#eef0f3] py-3 text-[14px]">
              <span className="text-[#565d6d]">{a}</span><span className="text-right font-medium text-[#0e121b]">{b}</span>
            </motion.p>
          ))}
        </div>
      </div>
    </div>
  );
}
