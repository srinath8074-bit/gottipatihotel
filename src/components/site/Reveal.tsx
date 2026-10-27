import { useEffect, useRef, type ReactNode, type ElementType } from "react";
import { cn } from "@/lib/utils";

export function Reveal({ children, className, delay = 0, as: Tag = "div" }: { children: ReactNode; className?: string | undefined; delay?: number; as?: ElementType }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

export function Seal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={cn("spin-slow text-brass", className)} aria-hidden="true">
      <defs>
        <path id="seal-c" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
      </defs>
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="0.6" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="0.6" />
      <text fill="currentColor" fontSize="9" letterSpacing="3.2" fontFamily="Manrope">
        <textPath href="#seal-c">ANDHRA FLAVOURS · HYDERABAD · ANDHRA FLAVOURS · </textPath>
      </text>
      <path d="M60 44 L64 56 L76 56 L66 63 L70 75 L60 68 L50 75 L54 63 L44 56 L56 56 Z" fill="currentColor" />
    </svg>
  );
}
