import { Plus } from "lucide-react";
import { faqItems } from "@/data/massages";

export function FaqSection() {
  return (
    <section
      id="faq"
      className="border-b border-line bg-surface-alt py-20 md:py-24"
    >
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="text-xs font-medium tracking-widest text-accent uppercase">
            Questions fréquentes
          </p>
          <h2 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
            En savoir plus avant votre séance
          </h2>
        </div>

        <div className="mt-12 flex flex-col gap-3">
          {faqItems.map((item) => (
            <details
              key={item.id}
              className="group rounded-2xl border border-line bg-surface-card"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left font-serif text-2xl font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                <span>{item.question}</span>
                <Plus
                  className="h-5 w-5 shrink-0 text-accent transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <div className="border-t border-line px-6 py-5 text-base leading-relaxed text-ink-muted">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
