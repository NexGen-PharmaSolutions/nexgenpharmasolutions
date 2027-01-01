import { Link, useParams } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { CtaBand } from "../components/ui/blocks";
import { Reveal } from "../components/ui/motion";
import { GUIDES, GUIDES_UPDATED, getGuide } from "../lib/guides";
import NotFound from "./NotFound";

export default function Guide() {
  const { slug } = useParams();
  const g = getGuide(slug);
  if (!g) return <NotFound />;
  const others = GUIDES.filter((o) => o.slug !== g.slug);
  const updated = new Date(`${GUIDES_UPDATED}T12:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <article className="container max-w-3xl pb-16 pt-36 md:pb-24 md:pt-44">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 font-mono text-xs text-champagne-faint">
          <Link to="/" className="transition-colors hover:text-copper-300">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/guides" className="transition-colors hover:text-copper-300">Guides</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-champagne-muted" aria-current="page">{g.short}</span>
        </nav>

        <h1 className="text-display-md text-champagne">{g.title}</h1>
        <p className="mt-4 font-mono text-xs text-champagne-faint">
          NexGen Pharma Solutions · Updated <time dateTime={GUIDES_UPDATED}>{updated}</time>
        </p>

        <Reveal>
          <p className="mt-10 rounded-2xl border border-copper-400/25 bg-copper-400/[0.05] p-6 text-lg leading-relaxed text-champagne-soft">
            <strong className="text-champagne">In short: </strong>
            {g.summary}
          </p>
        </Reveal>

        {g.sections.map((s) => (
          <section key={s.h} className="mt-12">
            <h2 className="text-2xl text-champagne md:text-3xl">{s.h}</h2>
            {(s.p ?? []).map((para) => (
              <p key={para.slice(0, 40)} className="mt-4 text-[1.05rem] leading-relaxed text-champagne-muted">
                {para}
              </p>
            ))}
            {s.list && (
              <ul className="mt-5 space-y-2.5">
                {s.list.map((item) => (
                  <li key={item} className="flex gap-3 text-[1.05rem] leading-relaxed text-champagne-muted">
                    <span className="mt-[0.7em] h-1.5 w-1.5 flex-none rounded-full bg-copper-400" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <aside className="mt-16 border-t border-white/[0.08] pt-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-champagne-faint">More guides</h2>
          <ul className="mt-4 space-y-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link to={`/guides/${o.slug}`} className="text-lg text-copper-300 transition-colors hover:text-copper-200">
                  {o.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </article>

      <CtaBand
        title="Want a second pair of eyes?"
        intro="Tell us the regulator and the date. A senior consultant replies within 24 hours with a scoped, practical plan."
        primary={{ to: "/contactus", label: "Talk to a consultant" }}
        secondary={{ to: "/gmpaudits", label: "See audit services" }}
      />
    </>
  );
}
