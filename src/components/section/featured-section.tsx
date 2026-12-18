import ResponsiveImage from "@/components/responsive-image";
import { ArrowUpRight } from "lucide-react";
import { csCureResearch, sbdcNetPress } from "@/data/featured";

const features = [
  { ...csCureResearch, label: "CS-CURE research", action: "Read the research write-up" },
  { ...sbdcNetPress, label: "UT San Antonio Today", action: "Read the UTSA article" },
];

export default function FeaturedSection() {
  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/8 via-card to-card p-4 shadow-sm ring-1 ring-primary/5 sm:p-6"
    >
      <div className="mb-4 space-y-1">
        <h2 id="featured-heading" className="text-xl font-bold">Featured</h2>
        <p className="text-sm text-muted-foreground">My CS-CURE poster presentation and UTSA coverage of the SBDCNet internship team.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {features.map((feature) => (
          <article key={feature.href} className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-background/70">
            <ResponsiveImage
              sizes="(min-width: 640px) 21rem, calc(100vw - 5rem)"
              src={feature.image}
              alt={feature.imageAlt}
              loading="lazy"
              decoding="async"
              className="aspect-[12/7] w-full object-cover"
            />
            <div className="flex flex-1 flex-col items-start gap-2 p-4">
              <p className="text-xs font-medium text-muted-foreground">{feature.label}</p>
              <h3 className="text-base font-semibold leading-snug">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              <a
                href={feature.href}
                className="mt-auto inline-flex items-center gap-1 rounded-sm pt-2 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {feature.action}
                <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
