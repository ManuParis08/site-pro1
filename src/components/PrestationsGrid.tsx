import { Check } from "lucide-react";
import { prestations } from "@/data/massages";

export function PrestationsGrid() {
  return (
    <section
      id="prestations"
      className="border-b border-line bg-surface py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest text-accent uppercase">
            Prestations
          </p>
          <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
            Deux approches complémentaires du toucher
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Choisissez l&apos;expérience qui correspond à votre envie du moment,
            sur table à l&apos;huile végétale bio ou sur matelas au sol.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {prestations.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-line bg-surface-card"
            >
              <div className="overflow-hidden bg-surface-alt">
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col gap-5 p-8">
                <div>
                  <p className="text-xs font-medium tracking-widest text-accent uppercase">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-medium text-ink">
                    {item.title}
                  </h3>
                </div>

                <p className="text-base leading-relaxed text-ink-muted">
                  {item.description}
                </p>

                <dl className="grid grid-cols-2 gap-4 border-y border-line py-4 text-sm">
                  <div>
                    <dt className="text-xs tracking-wide text-ink-muted uppercase">
                      Support
                    </dt>
                    <dd className="mt-1 font-medium text-ink">
                      {item.support}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-wide text-ink-muted uppercase">
                      Huile
                    </dt>
                    <dd className="mt-1 font-medium text-ink">{item.huile}</dd>
                  </div>
                </dl>

                <ul className="flex flex-col gap-2.5 text-sm text-ink-muted">
                  {item.pointsCles.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
