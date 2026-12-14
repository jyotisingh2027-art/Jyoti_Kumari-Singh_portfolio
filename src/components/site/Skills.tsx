import { skills } from "@/content/portfolio";

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-soft pt-10 pb-2 text-paper-foreground">
      <div className="relative mx-auto max-w-[1680px] px-6 lg:px-10">
        <p className="eyebrow opacity-60">What I do</p>
        <h2 className="display mt-1 text-3xl sm:text-5xl">
          Skills &amp; <span className="text-outline-ink">Stack</span>
        </h2>

        <div className="mt-4 flex flex-col gap-2">
          {skills.map((skill) => {
            return (
              <article
                key={skill.title}
                className="group grid items-center gap-3 rounded-2xl border border-paper-foreground/20 bg-white/70 px-5 py-2 text-paper-foreground transition-colors duration-300 hover:bg-white md:grid-cols-[160px_minmax(0,1fr)] md:gap-6"
              >
                <div className="flex items-center gap-4">
                  <div>
                    <h3 className="display text-xl leading-none">{skill.title}</h3>
                  </div>
                </div>
                <ul className="flex flex-wrap gap-1">
                  {skill.items.map((item) => (
                    <li key={item} className="rounded-full border border-current/30 bg-white/70 px-2.5 py-0.5 text-[13px] font-semibold">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
