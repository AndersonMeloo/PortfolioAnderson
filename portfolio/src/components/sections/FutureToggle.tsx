"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { Plus } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Acordeão "O futuro" animado com GSAP (altura + opacidade).
 * O gatilho é uma pílula, e não um rótulo igual aos de "Antes" e "Agora":
 * a borda, o fundo e o cursor deixam claro que ali se clica para abrir.
 */
export function FutureToggle({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const icon = useRef<SVGSVGElement>(null);
  const id = useId();

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const d = reduce ? 0 : 0.45;
      gsap.to(panel.current, { height: open ? "auto" : 0, opacity: open ? 1 : 0, duration: d, ease: "power3.inOut" });
      gsap.to(icon.current, { rotate: open ? 45 : 0, duration: d * 0.6, ease: "power2.out" });
    },
    { dependencies: [open] },
  );

  return (
    <div className="mt-10">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="flex cursor-pointer items-center gap-2 rounded-full border border-black/12 bg-black/[0.03] py-1.5 pr-2.5 pl-3.5 text-xs font-semibold tracking-[0.15em] text-black/50 uppercase transition-colors hover:border-black/25 hover:bg-black/[0.07] hover:text-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7CF6]"
      >
        O futuro
        <Plus ref={icon} className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden />
      </button>
      <div id={id} ref={panel} className="h-0 overflow-hidden opacity-0" aria-hidden={!open}>
        <p className="pt-3 text-sm leading-[1.65] text-black/60">{children}</p>
      </div>
    </div>
  );
}
