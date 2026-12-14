import { skills } from "@/content/portfolio";

const iconModules = import.meta.glob("@/assets/skill-icons/*.png", { eager: true, import: "default" }) as Record<
  string,
  string
>;
const iconUrl = (name: string) => Object.entries(iconModules).find(([p]) => p.endsWith(`/${name}.png`))?.[1];

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-soft pt-10 pb-0 text-paper-foreground">
      <div className="relative mx-auto max-w-[1680px] px-6 lg:px-10">
        <p className="eyebrow opacity-60">What I do</p>
        <h2 className="display mt-1 text-4xl sm:text-5xl">
          Skills &amp; <span className="text-outline-ink">Stack</span>
        </h2>

        <div className="mt-5 flex flex-col gap-2.5">
          {skills.map((skill) => {
            const icon = iconUrl(skill.icon);
            return (
              <article
                key={skill.title}
                className="group grid items-center gap-3 rounded-2xl border border-paper-foreground/20 bg-white/70 px-7 py-3.5 text-paper-foreground transition-colors duration-300 hover:bg-white md:grid-cols-[250px_minmax(0,1fr)] md:gap-6"
              >
                <div className="flex items-center gap-4">
                  {icon && (
                    <img
                      src={icon}
                      alt=""
                      aria-hidden="true"
                      className="size-11 shrink-0 rotate-6 object-contain drop-shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                    />
                  )}
                  <div>
                    <h3 className="display text-3xl leading-none">{skill.title}</h3>
                  </div>
                </div>
                <ul className="flex flex-wrap gap-1.5">
                  {skill.items.map((item) => (
                    <li key={item} className="rounded-full border border-current/30 bg-white/70 px-3.5 py-1.5 text-[15px] font-semibold">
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
