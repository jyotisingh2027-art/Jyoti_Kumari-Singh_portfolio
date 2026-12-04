import { skills } from "@/content/portfolio";

const iconModules = import.meta.glob("@/assets/skill-icons/*.png", { eager: true, import: "default" }) as Record<
  string,
  string
>;
const iconUrl = (name: string) => Object.entries(iconModules).find(([p]) => p.endsWith(`/${name}.png`))?.[1];

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-soft py-28 text-paper-foreground">
      <div className="relative mx-auto max-w-7xl px-6">
        <p className="eyebrow opacity-60">What I do</p>
        <h2 className="display mt-4 text-5xl sm:text-7xl">
          Skills &amp; <span className="text-outline-ink">Stack</span>
        </h2>

        <div className="mt-14 flex flex-col gap-4">
          {skills.map((skill) => {
            const icon = iconUrl(skill.icon);
            return (
              <article
                key={skill.title}
                className="group grid items-center gap-5 rounded-3xl border border-paper-foreground/25 bg-white/70 p-6 text-paper-foreground transition-colors duration-300 hover:bg-white sm:p-7 md:grid-cols-[minmax(0,0.9fr)_minmax(0,2fr)] md:gap-8"
              >
                <div className="flex items-center gap-4">
                  {icon && (
                    <img
                      src={icon}
                      alt=""
                      aria-hidden="true"
                      className="size-14 shrink-0 rotate-6 object-contain drop-shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                    />
                  )}
                  <div>
                    <h3 className="display text-3xl leading-none">{skill.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed opacity-70">{skill.blurb}</p>
                  </div>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <li key={item} className="rounded-full border border-current/30 bg-white/70 px-3.5 py-1.5 text-sm font-semibold">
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
