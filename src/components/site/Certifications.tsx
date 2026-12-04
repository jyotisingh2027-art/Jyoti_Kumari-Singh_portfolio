import { certifications } from "@/content/portfolio";
import certifiedStamp from "@/assets/certified-stamp.png";

export function Certifications() {
  return (
    <section id="certifications" className="bg-soft py-14 text-paper-foreground">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end gap-4 sm:gap-6">
          <div>
            <p className="eyebrow opacity-60">Credentials</p>
            <h2 className="display mt-2 text-4xl sm:text-5xl">
              Certifi<span className="text-outline-ink">cations</span>
            </h2>
          </div>
          <img
            src={certifiedStamp}
            alt="Certified stamp"
            className="size-16 shrink-0 -rotate-12 object-contain sm:size-20 lg:size-24"
          />
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {certifications.map((cert) => (
            <li
              key={cert.name}
              className={`flex flex-col items-center rounded-2xl border border-paper-foreground/15 bg-white p-5 text-center ${cert.list ? "col-span-2 sm:col-span-1" : ""} transition-transform duration-300 hover:-translate-y-1 hover:shadow-lift`}
            >
              {cert.logo ? (
                <img
                  src={cert.logo}
                  alt={`${cert.provider} logo`}
                  className="h-12 w-auto max-w-[8rem] object-contain"
                />
              ) : (
                <span
                  aria-label={cert.provider}
                  className="display grid size-14 place-items-center rounded-full bg-ink text-xl text-gold"
                >
                  {cert.mark}
                </span>
              )}
              <h3 className="mt-4 text-sm leading-snug font-semibold">{cert.name}</h3>
              {cert.list ? (
                <ul className="mt-2 w-full space-y-1.5">
                  {cert.list.map((c) => (
                    <li key={c.name} className="flex items-baseline justify-between gap-2 border-t border-paper-foreground/10 pt-1.5 text-left text-xs">
                      <span className="font-medium">{c.name}</span>
                      <span className="shrink-0 opacity-60">{c.date}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-xs opacity-60">
                  {cert.provider} · {cert.date}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
