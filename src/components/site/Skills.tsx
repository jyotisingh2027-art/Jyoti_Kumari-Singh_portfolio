import { skills } from "@/content/portfolio";

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-soft pt-6 pb-0 text-paper-foreground">
      <div className="relative mx-auto max-w-[1680px] px-6 lg:px-10">
        <p className="eyebrow opacity-60">What I do</p>
        <h2 className="display mt-1 text-3xl sm:text-4xl">
          Skills &amp; <span className="text-outline-ink">Stack</span>
        </h2>

        <div className="mt-3 flex flex-col gap-2">
          {skills.map((skill) => {
            return (
              <article
                key={skill.title}
                className="group grid items-center gap-3 rounded-2xl border border-paper-foreground/20 bg-white/70 px-6 py-2.5 text-paper-foreground transition-colors duration-300 hover:bg-white md:grid-cols-[180px_minmax(0,1fr)] md:gap-6"
              >
                <div className="flex items-center gap-4">
                  <div>
                    <h3 className="display text-2xl leading-none">{skill.title}</h3>
                  </div>
                </div>
                <ul className="flex flex-wrap gap-1.5">
                  {skill.items.map((item) => (
                    <li key={item} className="rounded-full border border-current/30 bg-white/70 px-3 py-1 text-sm font-semibold">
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
