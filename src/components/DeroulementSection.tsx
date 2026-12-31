import { etapesDeroulement } from "@/data/massages";

export function DeroulementSection() {
  return (
    <section
      id="deroulement"
      className="border-b border-line bg-surface-alt py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-widest text-accent uppercase">
            Déroulement
          </p>
          <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
            Comment se déroule une séance ?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Prenez le temps : chaque rencontre s&apos;articule autour de trois
            moments simples et respectueux de votre rythme.
          </p>
        </div>

        <ol className="mt-14 grid gap-8 md:grid-cols-3">
          {etapesDeroulement.map((etape) => (
            <li
              key={etape.numero}
              className="flex flex-col gap-3 rounded-2xl border border-line bg-surface-card p-8"
            >
              <span className="font-serif text-4xl font-medium text-sand">
                {etape.numero}
              </span>
              <h3 className="font-serif text-2xl font-medium text-ink">
                {etape.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted">
                {etape.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
