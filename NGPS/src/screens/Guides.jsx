import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero, CtaBand } from "../components/ui/blocks";
import { Stagger, StaggerItem, GlowCard } from "../components/ui/motion";
import { GUIDES } from "../lib/guides";

export default function Guides() {
  return (
    <>
      <PageHero
        crumb="Guides"
        eyebrow="Practical GMP guides"
        title="Straight answers to the questions we hear before every inspection."
        highlight={[3, 4]}
        intro="Written by our GMP, regulatory and validation consultants for quality heads and plant leaders in India and abroad."
        scene="gyro"
        primary={{ to: "/contactus", label: "Ask a consultant" }}
        secondary={{ to: "/gmp-audit-company-india", label: "Why NexGen" }}
      />

      <section className="container pb-16 md:pb-32">
        <Stagger as="ul" className="grid gap-6 md:grid-cols-3">
          {GUIDES.map((g) => (
            <StaggerItem as="li" key={g.slug}>
              <GlowCard className="flex h-full flex-col p-8">
                <h2 className="text-2xl leading-snug text-champagne">
                  <Link to={`/guides/${g.slug}`} className="transition-colors hover:text-copper-300">
                    {g.title}
                  </Link>
                </h2>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-champagne-muted">{g.description}</p>
                <Link
                  to={`/guides/${g.slug}`}
                  className="group mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-semibold text-copper-300"
                >
                  Read the guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </GlowCard>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <CtaBand
        title="Preparing for an inspection?"
        intro="Tell us the regulator and the date. A senior consultant replies within 24 hours with a scoped, practical plan."
        primary={{ to: "/contactus", label: "Get in touch" }}
        secondary={{ to: "/gmpaudits", label: "See audit services" }}
      />
    </>
  );
}
