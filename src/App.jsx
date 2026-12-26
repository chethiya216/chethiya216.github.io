import { me } from "./content.js";

const wrap = "mx-auto max-w-5xl px-6";
const button = "rounded-lg border border-accent px-4 py-2 font-semibold";

function Section({ id, title, children }) {
  return (
    <section id={id} className={`${wrap} border-t border-line py-14`}>
      <h2 className="mb-6 text-2xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

function List({ items }) {
  return (
    <ul className="space-y-8">
      {items.map((i) => (
        <li key={i.title}>
          <p className="text-sm text-muted">{i.venue || i.date}</p>
          <h3 className="text-xl font-semibold"><a href={i.link} className="hover:text-accent">{i.title}</a></h3>
          <p className="mt-1 max-w-prose">{i.summary}</p>
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  const nav = [["projects", "Projects"], me.research.length && ["research", "Research"], me.articles.length && ["articles", "Articles"], ["about", "About"]].filter(Boolean);
  return (
    <>
      <nav className={`${wrap} flex flex-wrap justify-between gap-4 py-5`}>
        <a href="#" className="font-bold">{me.name}</a>
        <div className="flex gap-5">
          {nav.map(([id, label]) => <a key={id} href={`#${id}`} className="hover:text-accent">{label}</a>)}
        </div>
      </nav>

      <header className={`${wrap} py-16`}>
        <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">{me.name}</h1>
        <p className="mt-3 text-xl text-muted">{me.role}</p>
        <p className="mt-6 max-w-prose text-lg">{me.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className={`${button} bg-accent text-paper`}>See my projects</a>
          <a href={`mailto:${me.email}`} className={button}>Email me</a>
        </div>
        <p className="mt-10 border-l-4 border-accent pl-4"><strong>Right now:</strong> {me.now}</p>
      </header>

      <main>
        <Section id="projects" title="Projects">
          <ul className="grid gap-6 md:grid-cols-3">
            {me.projects.map((p) => (
              <li key={p.title} className="overflow-hidden rounded-xl border border-line">
                <a href={p.link} className="block h-full hover:bg-line/40">
                  {p.image && <img src={p.image} alt="" className="aspect-video w-full object-cover" />}
                  <div className="p-5">
                    <p className="text-sm text-muted">{p.year}, {p.status.toLowerCase()}</p>
                    <h3 className="mt-1 text-xl font-semibold">{p.title}</h3>
                    <p className="mt-2">{p.text}</p>
                    <p className="mt-4 text-sm text-accent">{p.tags.join(", ")}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </Section>
        {me.research.length > 0 && <Section id="research" title="Research"><List items={me.research} /></Section>}
        {me.articles.length > 0 && <Section id="articles" title="Writing"><List items={me.articles} /></Section>}
        <Section id="about" title="About">
          <p className="max-w-prose">{me.about}</p>
          <p className="mt-4 text-muted">{me.skills.join(", ")}</p>
        </Section>
      </main>

      <footer className={`${wrap} flex flex-wrap gap-5 border-t border-line py-8`}>
        <span>© {new Date().getFullYear()} {me.name}</span>
        {me.links.map((l) => <a key={l.label} href={l.url} className="underline">{l.label}</a>)}
      </footer>
    </>
  );
}
