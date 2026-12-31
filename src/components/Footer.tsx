import { navigationLinks, siteInfo } from "@/data/massages";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface-alt py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-serif text-2xl font-medium text-ink">
            {siteInfo.brandName}
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            {siteInfo.practitionerName} · {siteInfo.city}
          </p>
        </div>

        <nav aria-label="Navigation pied de page">
          <ul className="flex flex-wrap gap-6 text-sm text-ink-muted">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-line px-6 pt-6 text-xs text-ink-muted">
        <p>
          © {siteInfo.copyrightYear} {siteInfo.brandName} —{" "}
          {siteInfo.practitionerName}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
