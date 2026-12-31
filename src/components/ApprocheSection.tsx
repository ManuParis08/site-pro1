import { Heart, Feather, Sparkles } from "lucide-react";
import { piliersApproche, siteInfo } from "@/data/massages";

const icons = [Heart, Feather, Sparkles];

export function ApprocheSection() {
  return (
    <section
      id="presentation"
      className="border-b border-line bg-surface-alt py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-widest text-accent uppercase">
            Présentation
          </p>
          <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
            Une parenthèse de douceur et de présence
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            {siteInfo.tagline} Les séances sont proposées par{" "}
            {siteInfo.practitionerName} à {siteInfo.city}.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {piliersApproche.map((pilier, index) => {
            const Icon = icons[index] ?? Heart;
            return (
              <article
                key={pilier.id}
                className="flex flex-col gap-4 rounded-2xl border border-line bg-surface-card p-8"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-sand-soft text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-2xl font-medium text-ink">
                  {pilier.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {pilier.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
