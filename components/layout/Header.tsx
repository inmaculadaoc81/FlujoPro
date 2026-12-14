"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Marca from "@/components/sentry/Marca";

// Los anclajes llevan "/" delante para que también funcionen desde /blog y las páginas legales
const base = [
  { label: "Ejemplos", href: "/#ejemplos" },
  { label: "Qué hace", href: "/#funciones" },
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Preguntas", href: "/#preguntas" },
  { label: "Contacto", href: "/#agendar" },
];

const WA = "https://api.whatsapp.com/send?phone=34696660598&text=Hola%2C%20FlujoPro.%20Quiero%20un%20agente%20de%20llamadas%20para%20mi%20empresa.";

// showBlog: el enlace al blog solo aparece cuando ya hay artículos publicados
export default function Header({ showBlog = false }: { showBlog?: boolean }) {
  const links = showBlog ? [...base, { label: "Blog", href: "/blog" }] : base;
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <Link href="/#ejemplos" className="av-anuncio">Mira cómo atiende una llamada nuestro agente <ArrowRight size={14} /></Link>
      <div className="av-caja relative pt-2.5">
        <div className="av-barra">
          <Link href="/" className="flex items-center gap-2.5" onClick={() => setAbierto(false)}>
            <Marca size={24} />
            <span className="text-[21px] font-semibold tracking-[-0.03em]">FlujoPro</span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) => <Link key={l.href} href={l.href} className="rounded-full px-3 py-2 text-[14px] whitespace-nowrap hover:bg-[#f1f2f5]">{l.label}</Link>)}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="av-btn av-btn-linea av-btn-s av-solo-ancho">WhatsApp</a>
            <Link href="/#agendar" className="av-btn av-btn-negro av-btn-s av-no-movil">Agendar demo</Link>
            <button type="button" className="flex h-10 w-10 items-center justify-center lg:hidden" aria-label="Menú" aria-expanded={abierto} onClick={() => setAbierto((v) => !v)}>
              {abierto ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {abierto && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="absolute inset-x-4 top-full mt-2 rounded-3xl border border-[#eceef1] bg-white p-5 shadow-2xl lg:hidden">
              {links.map((l) => <Link key={l.href} href={l.href} onClick={() => setAbierto(false)} className="block border-b border-[#eceef1] py-3.5 text-base">{l.label}</Link>)}
              <a href={WA} target="_blank" rel="noopener noreferrer" className="av-btn av-btn-linea mt-4 w-full">WhatsApp</a>
              <Link href="/#agendar" onClick={() => setAbierto(false)} className="av-btn av-btn-negro mt-2.5 w-full">Agendar demo</Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
