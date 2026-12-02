"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useId, useRef, type ReactNode, type ComponentProps } from "react";

/** Button/link that leans toward the cursor. */
export function Magnetic({ children, strength = 0.3, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className={`inline-block ${className}`}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

type BtnProps = ComponentProps<"a"> & { variant?: "teal" | "ink" | "ghost" | "paper"; icon?: ReactNode };

const variants = {
  teal: "bg-teal text-ink hover:bg-paper",
  ink: "bg-ink text-paper hover:bg-paper hover:text-ink",
  paper: "bg-paper text-ink hover:bg-teal",
  ghost: "text-paper ring-1 ring-inset ring-paper/30 hover:ring-teal hover:text-teal",
};

/** Pill CTA with a sliding arrow. External links open in a new tab. */
export function Cta({ variant = "teal", icon, children, className = "", href = "#", ...rest }: BtnProps) {
  const external = href.startsWith("http");
  return (
    <Magnetic>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
        className={`group inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-xs sm:gap-3 sm:px-6 sm:text-sm font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${variants[variant]} ${className}`}
      >
        <span>{children}</span>
        {icon && <span className="inline-flex transition-transform duration-300 group-hover:translate-x-1">{icon}</span>}
      </a>
    </Magnetic>
  );
}

/** Line-by-line masked text reveal on scroll. */
export function RevealLines({ lines, className = "", lineClassName = "", delay = 0 }: { lines: ReactNode[]; className?: string; lineClassName?: string; delay?: number }) {
  return (
    <span className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className={`block ${lineClassName}`}
            initial={{ y: "105%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.9, delay: delay + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function FadeUp({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionTag({ n, children, className = "" }: { n: string; children: ReactNode; className?: string }) {
  return (
    <p className={`sign flex items-center gap-3 text-teal ${className}`}>
      <span className="inline-flex h-6 items-center bg-teal px-2 text-ink">{n}</span>
      {children}
    </p>
  );
}

export function InstagramIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Rotating circular badge text. */
export function RoundBadge({ text, center, className = "" }: { text: string; center: ReactNode; className?: string }) {
  const id = `badge-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <div className={`relative grid place-items-center ${className}`}>
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 size-full" aria-hidden>
        <defs>
          <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current" style={{ fontFamily: "var(--font-mono)", fontSize: 13, letterSpacing: 3.2 }}>
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <div className="relative text-center">{center}</div>
    </div>
  );
}
