import { Clock } from "lucide-react";
import { tarifs } from "@/data/massages";

export function TarifsSection() {
  return (
    <section
      id="tarifs"
      className="border-b border-line bg-surface py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-widest text-accent uppercase">
            Tarifs & durées
          </p>
          <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
            Des séances pensées pour prendre le temps
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Les séances d&apos;une heure sur table s&apos;accompagnent
            d&apos;un temps d&apos;échange avant et après le massage : comptez
            2 h 00 de disponibilité.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {tarifs.map((tarif) => {
            const isExternal = tarif.ctaHref.startsWith("http");
            return (
              <article
                key={tarif.id}
                className={
                  tarif.highlighted
                    ? "flex flex-col rounded-3xl border-2 border-accent bg-surface-card p-8"
                    : "flex flex-col rounded-3xl border border-line bg-surface-card p-8"
                }
              >
                <div className="flex min-h-7 items-center justify-between gap-2">
                  <p className="text-xs font-medium tracking-widest text-accent uppercase">
                    {tarif.prestation}
                  </p>
                  {tarif.badge && (
                    <span className="rounded-full bg-sand-soft px-3 py-1 text-xs font-medium text-accent">
                      {tarif.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-serif text-3xl font-medium text-ink">
                  {tarif.title}
                </h3>

                <p className="mt-5 font-serif text-5xl font-medium text-ink">
                  {tarif.prix}
                </p>

                <div className="mt-5 flex flex-col gap-2 border-y border-line py-4 text-sm text-ink-muted">
                  <p className="flex items-center gap-2 font-medium text-ink">
                    <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>{tarif.dureeMassage}</span>
                  </p>
                  <p>{tarif.disponibilite}</p>
                </div>

                <p className="mt-5 flex-1 text-sm leading-relaxed text-ink-muted">
                  {tarif.detail}
                </p>

                <a
                  href={tarif.ctaHref}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className={
                    tarif.highlighted
                      ? "mt-8 inline-flex items-center justify-center rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      : "mt-8 inline-flex items-center justify-center rounded-full border border-line bg-surface px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-sand hover:bg-surface-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  }
                >
                  {tarif.ctaLabel}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
