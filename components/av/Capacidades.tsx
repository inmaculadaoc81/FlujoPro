import { ArrowRightLeft, BellRing, Check, Clock, MessageCircle, Phone, ShieldCheck, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/anim/Reveal";

function Tarjeta({ tono = "", titulo, texto, children, delay }: { tono?: string; titulo: string; texto: string; children: ReactNode; delay: number }) {
  return (
    <Reveal as="article" delay={delay} y={30} className={`av-tarjeta ${tono}`}>
      <div className="flex min-h-[210px] flex-1 flex-col items-center justify-center gap-2.5" aria-hidden>{children}</div>
      <h3 className="text-[18px] font-semibold tracking-tight">{titulo}</h3>
      <p className="mt-2 text-[14px] leading-snug opacity-75">{texto}</p>
    </Reveal>
  );
}

export default function Capacidades() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Tarjeta delay={0} tono="av-g-cielo text-white" titulo="Pasa con una persona" texto="Cuando la conversación lo pide, avisa a tu equipo y les cuenta lo hablado para que nadie tenga que repetirlo.">
        <span className="av-chip"><Phone size={14} /> Llamada en curso</span>
        <span className="av-chip"><ArrowRightLeft size={14} /> Pasando con el equipo</span>
        <span className="av-chip"><Check size={14} /> Resumen enviado</span>
      </Tarjeta>
      <Tarjeta delay={0.1} titulo="Reserva citas" texto="Mira los huecos libres de tu agenda y deja la cita anotada durante la misma llamada.">
        <span className="text-[12px] text-[#565d6d]">Jueves</span>
        <div className="grid grid-cols-3 gap-2 text-[13px] text-[#0e121b]">
          {["09:30", "10:00", "11:00", "16:00", "17:30", "18:00"].map((h) => <span key={h} className={`rounded-full px-4 py-2 text-center ${h === "17:30" ? "bg-[#0e121b] text-white" : "bg-white"}`}>{h}</span>)}
        </div>
      </Tarjeta>
      <Tarjeta delay={0.2} tono="av-g-arcilla text-white" titulo="Responde con tus reglas" texto="Dice lo que tú quieres que diga sobre precios, horarios y condiciones. Lo que no sabe, no se lo inventa.">
        <div className="w-full max-w-[270px] rounded-2xl bg-black/25 p-4 text-[13px] leading-relaxed backdrop-blur">
          <b className="block">Si preguntan un precio que no está</b>
          <span className="opacity-80">→ Tomar los datos y avisar al equipo</span>
          <b className="mt-3 block">Si es una urgencia</b>
          <span className="opacity-80">→ Pasar la llamada</span>
        </div>
      </Tarjeta>
      <Tarjeta delay={0} titulo="Consulta tus datos" texto="Se conecta a tu CRM, tus hojas de cálculo o tu programa para contestar con información real.">
        <div className="w-full max-w-[260px] space-y-2 rounded-2xl bg-white p-4 text-[13px] text-[#0e121b] shadow-sm">
          {["Buscar cliente por teléfono", "Ver el estado del pedido", "Anotar la respuesta"].map((t) => <p key={t} className="flex items-center gap-2.5"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2f66e8] text-white"><Check size={12} /></span>{t}</p>)}
        </div>
      </Tarjeta>
      <Tarjeta delay={0.1} tono="av-g-oliva text-white" titulo="Recuerda y confirma" texto="Llama para recordar una cita y deja anotado quién ha llamado, cuándo y qué pidió.">
        <div className="flex gap-2 text-center text-[12px]">
          <span className="flex w-[82px] flex-col items-center gap-1.5 rounded-2xl bg-white/12 p-3"><Phone size={18} /><b>Llamada</b>Lunes</span>
          <span className="flex w-[82px] flex-col items-center gap-1.5 rounded-2xl bg-white/12 p-3"><MessageCircle size={18} /><b>Mensaje</b>Miércoles</span>
          <span className="flex w-[82px] flex-col items-center gap-1.5 rounded-2xl bg-white/30 p-3"><BellRing size={18} /><b>Aviso</b>Hoy</span>
        </div>
      </Tarjeta>
      <Tarjeta delay={0.2} titulo="Y a tu medida" texto="Cada negocio atiende distinto. Ajustamos la voz, el saludo y los pasos a vuestra forma de trabajar.">
        <span className="av-chip av-chip-claro"><Clock size={14} /> Fuera de horario</span>
        <span className="av-chip av-chip-claro"><Sparkles size={14} /> Voz y saludo propios</span>
        <span className="av-chip av-chip-claro"><ShieldCheck size={14} /> Aviso de que es una IA</span>
        <span className="av-chip av-chip-claro"><MessageCircle size={14} /> Aviso por WhatsApp</span>
      </Tarjeta>
    </div>
  );
}
