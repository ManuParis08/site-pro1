import { heroContent, siteInfo } from "@/data/massages";

export function Hero() {
  return (
    <section
      id="accueil"
      className="border-b border-line bg-surface py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <p className="inline-flex rounded-full border border-sand-soft bg-surface-alt px-4 py-1.5 text-xs font-medium tracking-widest text-accent uppercase">
            {heroContent.eyebrow}
          </p>

          <h1 className="font-serif text-5xl leading-[1.08] font-medium text-ink sm:text-6xl">
            {heroContent.title}
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-ink-muted">
            {heroContent.subtitle}
          </p>

          <p className="text-sm font-medium text-accent">
            {siteInfo.audience}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={heroContent.primaryCtaHref}
              className="rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {heroContent.primaryCtaLabel}
            </a>
            <a
              href={heroContent.secondaryCtaHref}
              className="rounded-full border border-line bg-surface-card px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:border-sand hover:bg-surface-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {heroContent.secondaryCtaLabel}
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-line bg-surface-alt">
          <img
            src={heroContent.imageSrc}
            alt={heroContent.imageAlt}
            width={1280}
            height={720}
            fetchPriority="high"
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
