import { me } from "./content.js";

const wrap = "mx-auto max-w-5xl px-6";

function Section({ id, title, children }) {
  return (
    <section id={id} className={`${wrap} grid gap-6 py-16 md:grid-cols-[1fr_2fr]`}>
      <h2 className="text-3xl font-extrabold tracking-tight">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <header className="bg-blue text-white">
        <nav className={`${wrap} flex justify-end gap-6 py-5 font-semibold`}>
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className={`${wrap} pt-20 pb-16`}>
          <h1 className="text-[clamp(3.5rem,17vw,11rem)] leading-[0.85] font-extrabold tracking-tighter break-words">
            {me.name}
          </h1>
          <p className="mt-8 max-w-xl text-xl md:text-2xl">{me.intro}</p>
        </div>
        <div className="h-3 bg-sun" />
      </header>

      <main>
        <Section id="about" title="About">
          <p className="max-w-prose text-lg leading-relaxed">{me.about}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {me.skills.map((s) => (
              <li key={s} className="rounded-full border-2 border-ink px-4 py-1 font-semibold">{s}</li>
            ))}
          </ul>
        </Section>

        <Section id="work" title="Work">
          <ul className="border-t-2 border-ink">
            {me.projects.map((p) => (
              <li key={p.title} className="border-b-2 border-ink">
                <a href={p.link} className="block px-2 py-6 transition-colors hover:bg-sun hover:text-[#14213d]">
                  <h3 className="text-2xl font-semibold">{p.title}</h3>
                  <p className="mt-1">{p.text}</p>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Contact">
          <a href={`mailto:${me.email}`} className="text-2xl font-semibold break-all underline decoration-sun decoration-4 underline-offset-4">
            {me.email}
          </a>
          <div className="mt-6 flex gap-6">
            {me.links.map((l) => (
              <a key={l.label} href={l.url} className="font-semibold underline">{l.label}</a>
            ))}
          </div>
        </Section>
      </main>

      <footer className={`${wrap} py-8 text-sm`}>© {new Date().getFullYear()} {me.name}</footer>
    </>
  );
}
