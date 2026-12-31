import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteInfo } from "@/data/massages";

export function ContactSection() {
  return (
    <section id="contact" className="bg-surface py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 rounded-3xl border border-line bg-surface-card p-8 md:p-12 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-5">
            <p className="text-xs font-medium tracking-widest text-accent uppercase">
              Contact
            </p>
            <h2 className="font-serif text-4xl font-medium text-ink sm:text-5xl">
              Me contacter
            </h2>
            <p className="max-w-lg text-base leading-relaxed text-ink-muted">
              Pour toute question, information complémentaire sur les massages
              ou prise de rendez-vous, vous pouvez joindre{" "}
              {siteInfo.practitionerName} directement par téléphone, WhatsApp ou
              e-mail.
            </p>
            <p className="text-sm font-medium text-accent">
              {siteInfo.audience}
            </p>

            <div className="pt-2">
              <a
                href={siteInfo.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Écrire sur WhatsApp</span>
              </a>
            </div>
          </div>

          <address className="not-italic">
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand-soft text-accent">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs tracking-wide text-ink-muted uppercase">
                    Lieu
                  </p>
                  <p className="mt-0.5 font-medium text-ink">
                    {siteInfo.practitionerName} — {siteInfo.city}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand-soft text-accent">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs tracking-wide text-ink-muted uppercase">
                    Téléphone
                  </p>
                  <a
                    href={siteInfo.phoneHref}
                    className="mt-0.5 inline-block font-medium text-ink underline-offset-4 hover:text-accent hover:underline"
                  >
                    {siteInfo.phoneDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand-soft text-accent">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs tracking-wide text-ink-muted uppercase">
                    WhatsApp
                  </p>
                  <a
                    href={siteInfo.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block font-medium text-ink underline-offset-4 hover:text-accent hover:underline"
                  >
                    {siteInfo.whatsappDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand-soft text-accent">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs tracking-wide text-ink-muted uppercase">
                    E-mail
                  </p>
                  <a
                    href={`mailto:${siteInfo.email}`}
                    className="mt-0.5 inline-block font-medium text-ink break-all underline-offset-4 hover:text-accent hover:underline"
                  >
                    {siteInfo.email}
                  </a>
                </div>
              </li>
            </ul>
          </address>
        </div>
      </div>
    </section>
  );
}
