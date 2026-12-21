import Link from "next/link";
import { showcaseNotice } from "@/data/showcase-notice";
import { Icon } from "@/components/ui/icon";

/** Slim bar at the top of every page saying what this site is, with a way to get similar software built. */
export function ShowcaseNotice() {
  return (
    <aside aria-label="About this website" className="border-b border-line bg-surface/70">
      <div className="container-page flex flex-col items-start gap-2 py-2.5 text-xs text-ink-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <p className="flex items-start gap-2 sm:items-center">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand/10 px-2 py-0.5 font-semibold text-brand">
            <Icon name="eye" className="size-3.5" />
            {showcaseNotice.label}
          </span>
          <span>{showcaseNotice.short}</span>
        </p>
        <Link
          href={showcaseNotice.cta.href}
          className="inline-flex shrink-0 items-center gap-1 font-semibold text-ink underline-offset-4 transition-colors hover:text-brand hover:underline"
        >
          {showcaseNotice.cta.label}
          <Icon name="arrow-right" className="size-3.5" />
        </Link>
      </div>
    </aside>
  );
}
