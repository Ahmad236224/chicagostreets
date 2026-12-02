import Image from "next/image";
import { ArrowUpRight, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { branches, directionsUrl, flagship, mapEmbedUrl, site } from "@/lib/site";
import { InstagramIcon } from "./ui";

const nav = [
  { href: "#top", label: "Home" },
  { href: "#signatures", label: "Signatures" },
  { href: "#burgers", label: "Burgers" },
  { href: "#menu", label: "Menu" },
  { href: "#reviews", label: "Reviews" },
  { href: "#location", label: "Our Location" },
];

export default function Footer() {
  return (
    <footer id="location" aria-labelledby="footer-title" className="relative bg-ink pb-28 text-white md:pb-0">
      <div className="mx-auto grid max-w-[1700px] grid-cols-1 lg:grid-cols-2">
        {/* Info */}
        <div className="px-5 py-20 md:px-10 lg:py-24">
          <Image src="/images/logo.png" alt="Chicago Street" width={924} height={269} className="h-16 w-auto md:h-20" />
          <p className="mt-4 text-paper/60">{site.tagline}</p>

          <h2 id="footer-title" className="display mt-14 text-6xl md:text-7xl">
            Find us <span className="text-teal">in DHA.</span>
          </h2>

          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            <div className="space-y-5">
              <p className="flex gap-3">
                <MapPin className="mt-1 size-5 shrink-0 text-teal" />
                <span>{flagship.address}</span>
              </p>
              <p className="flex gap-3">
                <Phone className="mt-1 size-5 shrink-0 text-teal" />
                <a href={`tel:${flagship.tel}`} className="underline-offset-4 hover:text-teal hover:underline">
                  {flagship.phone}
                </a>
              </p>
              <p className="flex gap-3">
                <Clock className="mt-1 size-5 shrink-0 text-teal" />
                <span>
                  Open daily, {site.hours}
                  <span className="block text-sm text-paper/50">{site.hoursNote}</span>
                </span>
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <a href={directionsUrl(flagship)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-ink transition hover:bg-paper">
                  <Navigation className="size-4" /> Get Directions
                </a>
                <a href={site.orderUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] ring-1 ring-inset ring-paper/30 transition hover:ring-teal hover:text-teal">
                  Order Online <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>

            <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-6 gap-y-3 sm:grid-cols-1">
              {nav.map((l) => (
                <a key={l.href} href={l.href} className="display text-2xl text-paper/80 transition hover:translate-x-1 hover:text-teal">
                  {l.label}
                </a>
              ))}
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 text-paper/80 hover:text-teal">
                <InstagramIcon /> {site.instagramHandle}
              </a>
            </nav>
          </div>

          <div className="mt-14 border-t border-paper/10 pt-8">
            <h3 className="sign text-paper/55">All branches</h3>
            <ul className="mt-4 grid gap-6 sm:grid-cols-3">
              {branches.map((b) => (
                <li key={b.name}>
                  <p className="display text-2xl">{b.name}</p>
                  <p className="mt-1 text-sm text-paper/60">{b.address.replace(", Pakistan", "")}</p>
                  <div className="mt-2 flex flex-col gap-1 text-sm">
                    <a href={`tel:${b.tel}`} className="text-teal hover:underline">{b.phone}</a>
                    <a href={directionsUrl(b)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-paper/70 hover:text-paper">
                      Directions <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Live map */}
        <div className="relative min-h-[420px] border-t border-paper/10 lg:min-h-full lg:border-l lg:border-t-0">
          <iframe
            title="Map showing Chicago Street, 32/2 Street 14, Sector A Commercial, DHA Phase 1, Lahore"
            src={mapEmbedUrl}
            className="absolute inset-0 size-full grayscale-[35%] contrast-[1.05]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a
            href={directionsUrl(flagship)}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-teal shadow-xl transition hover:bg-teal hover:text-ink"
          >
            <Navigation className="size-4" /> Directions
          </a>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-[1700px] flex-col gap-2 px-5 py-6 text-xs text-paper/45 md:flex-row md:justify-between md:px-10">
          <p>© 2026 Chicago Street, Lahore. Prices as listed on the Chicago Street ordering site.</p>
          <p>Concept website by Quishub.</p>
        </div>
      </div>
    </footer>
  );
}
