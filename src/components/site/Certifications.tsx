import { certifications } from "@/content/portfolio";
import certifiedStamp from "@/assets/certified-stamp.png";

export function Certifications() {
  return (
    <section id="certifications" className="bg-soft pt-5 pb-10 text-paper-foreground">
      <div className="mx-auto max-w-[1680px] px-6 lg:px-10">
        <div className="flex items-end gap-3 sm:gap-4">
          <div>
            <p className="eyebrow opacity-60">Credentials</p>
            <h2 className="display mt-1 text-3xl sm:text-4xl">
              Certifi<span className="text-outline-ink">cations</span>
            </h2>
          </div>
          <img
            src={certifiedStamp}
            alt="Certified stamp"
            className="size-11 shrink-0 -rotate-12 object-contain sm:size-12 lg:size-14"
          />
        </div>

        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-[minmax(0,2.7fr)_repeat(4,minmax(0,1fr))]">
          {certifications.map((cert) =>
            cert.list ? (
              <li
                key={cert.name}
                className="col-span-2 flex items-center gap-6 rounded-2xl border border-paper-foreground/15 bg-white px-7 py-3 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lift sm:col-span-4 lg:col-span-1"
              >
                <div className="flex shrink-0 flex-col items-center text-center">
                  {cert.logo && <img src={cert.logo} alt={`${cert.provider} logo`} className="h-12 w-auto object-contain" />}
                  <h3 className="mt-2 text-base font-semibold">{cert.name}</h3>
                </div>
                <ul className="w-full space-y-1.5">
                  {cert.list.map((c, i) => (
                    <li
                      key={c.name}
                      className={`flex items-baseline justify-between gap-3 text-base ${i ? "border-t border-paper-foreground/10 pt-1.5" : ""}`}
                    >
                      <span className="font-medium">{c.name}</span>
                      <span className="shrink-0 opacity-60">{c.date}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li
                key={cert.name}
                className="flex flex-col items-center justify-center rounded-2xl border border-paper-foreground/15 bg-white px-4 py-3 text-center transition-transform duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                {cert.logo ? (
                  <img src={cert.logo} alt={`${cert.provider} logo`} className="h-10 w-auto max-w-[9rem] object-contain" />
                ) : (
                  <span aria-label={cert.provider} className="display grid size-9 place-items-center rounded-full bg-ink text-sm text-gold">
                    {cert.mark}
                  </span>
                )}
                <h3 className="mt-2 text-[15px] leading-snug font-semibold">{cert.name}</h3>
                <p className="mt-1 text-sm opacity-60">
                  {cert.provider} · {cert.date}
                </p>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
