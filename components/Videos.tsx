import { Play } from "lucide-react";
import { Reveal } from "@/components/anim/Reveal";
import { VIDEOS, type VideoEjemplo } from "@/lib/videos";

const TONOS = ["av-g-cielo", "av-g-atardecer", "av-g-oliva", "av-g-arcilla"];

function Pantalla({ v, tono }: { v: VideoEjemplo; tono: string }) {
  if (v.youtube) {
    return (
      <iframe
        className="h-full w-full border-0" loading="lazy" title={v.titulo} allowFullScreen
        allow="accelerometer; encrypted-media; picture-in-picture; web-share"
        src={`https://www.youtube-nocookie.com/embed/${v.youtube}?rel=0`}
      />
    );
  }
  if (v.archivo) {
    return <video className="h-full w-full bg-black object-contain" controls playsInline preload="metadata" poster={v.poster} src={v.archivo} aria-label={v.titulo} />;
  }
  return (
    <div className={`flex h-full w-full flex-col items-center justify-center gap-3 text-[13px] text-white ${tono}`}>
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/25 backdrop-blur"><Play size={24} fill="currentColor" /></span>
      <span>Vídeo en preparación</span>
    </div>
  );
}

export default function Videos() {
  return (
    <div className="grid gap-x-5 gap-y-9 md:grid-cols-2">
      {VIDEOS.map((v, i) => (
        <Reveal as="article" key={v.id} delay={(i % 2) * 0.12} y={30}>
          <div className="aspect-video overflow-hidden rounded-3xl"><Pantalla v={v} tono={TONOS[i % TONOS.length]} /></div>
          <h3 className="mt-4 text-[19px] font-semibold tracking-tight">{v.titulo}</h3>
          <p className="mt-1.5 text-[14.5px] leading-snug text-[#565d6d]">{v.texto}</p>
        </Reveal>
      ))}
    </div>
  );
}
