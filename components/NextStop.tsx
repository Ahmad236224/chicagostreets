"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { directionsUrl, flagship, site } from "@/lib/site";

const rows = [
  { label: "Order online", note: "Delivery & pickup on Chicago Street’s own site", href: site.orderUrl },
  { label: "Call Chicago Street", note: flagship.phone, href: `tel:${flagship.tel}` },
  { label: "Get directions", note: "32/2, Street 14, Sector A, DHA Phase 1", href: directionsUrl(flagship) },
  { label: "Follow on Instagram", note: site.instagramHandle, href: site.instagram },
  { label: "All branches", note: "DHA Phase 1 · DHA Phase 6 · Shalimar Bagh", href: "#location" },
];

export default function NextStop() {
  return (
    <section id="order" aria-labelledby="next-title" className="relative bg-white pb-20 pt-16 text-ink md:pb-28 md:pt-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-teal">Open daily · {site.hours}</p>
            <h2 id="next-title" className="display mt-3 text-[14vw] md:text-[7vw]">
              Craving something <span className="text-teal">big?</span>
            </h2>
          </div>
          <p className="font-script -rotate-3 whitespace-nowrap text-2xl text-teal md:text-3xl">pick your next stop</p>
        </div>

        <ul className="mt-8 border-t-2 border-ink">
          {rows.map((r, n) => {
            const external = r.href.startsWith("http");
            return (
              <motion.li
                key={r.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: n * 0.06, duration: 0.5 }}
                className="border-b border-ink/10"
              >
                <a
                  href={r.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-5 py-4 transition md:gap-10 md:py-5"
                >
                  <span className="display w-8 text-xl text-teal">0{n + 1}</span>
                  <span className="display flex-1 text-[9vw] leading-none transition group-hover:translate-x-2 group-hover:text-teal md:text-6xl">{r.label}</span>
                  <span className="hidden text-right text-sm text-ink/55 md:block">{r.note}</span>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full ring-1 ring-ink/25 transition group-hover:rotate-45 group-hover:bg-teal group-hover:text-white group-hover:ring-teal">
                    <ArrowUpRight className="size-5" />
                  </span>
                </a>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
