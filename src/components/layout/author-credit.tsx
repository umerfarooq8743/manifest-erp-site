import type { ReactElement } from "react";
import { author, authorCreditSentence, authorLinkLabel, authorLinkRel, getAuthorProfile } from "@/data/author";
import { site } from "@/data/site";
import { AuthorProfileKind } from "@/types/author";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

function ProfileGlyph({ kind, className }: { kind: AuthorProfileKind; className?: string }): ReactElement {
  switch (kind) {
    case AuthorProfileKind.GitHub:
      return <GitHubIcon className={className} />;
    case AuthorProfileKind.LinkedIn:
      return <LinkedInIcon className={className} />;
    case AuthorProfileKind.Portfolio:
      return <Icon name="globe" className={className} />;
  }
}

/** Compact credit for the footer: name plus icon links. */
export function AuthorCredit({ className }: { className?: string }) {
  const portfolio = getAuthorProfile(AuthorProfileKind.Portfolio);
  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-3", className)}>
      <p>
        Designed &amp; engineered by{" "}
        <a
          href={portfolio.href}
          target="_blank"
          rel={authorLinkRel(portfolio.kind)}
          className="font-medium text-ink underline-offset-4 transition-colors hover:text-brand hover:underline"
        >
          {author.name}
        </a>
      </p>
      <ul className="flex items-center gap-1.5" aria-label={`${author.name} online`}>
        {author.profiles.map((profile) => (
          <li key={profile.kind}>
            <a
              href={profile.href}
              target="_blank"
              rel={authorLinkRel(profile.kind)}
              aria-label={authorLinkLabel(profile)}
              title={profile.label}
              className="grid size-9 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-line-strong hover:text-ink"
            >
              <ProfileGlyph kind={profile.kind} className="size-4" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Full credit section for the About page. */
export function AuthorSpotlight() {
  return (
    <Section id="built-by" labelledBy="built-by-title">
      <Reveal className="card relative overflow-hidden p-8 sm:p-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-brand-soft blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14">
          <div>
            <p className="eyebrow mb-4">Designed &amp; engineered by</p>
            <h2 id="built-by-title" className="text-h2">
              {author.name}
            </h2>
            <p className="mt-2 text-sm font-medium text-brand">{author.role}</p>
            <p className="text-lead mt-5 max-w-xl">{authorCreditSentence(`${site.name} — the product and this website —`)}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {author.profiles.map((profile) => (
              <li key={profile.kind}>
                <a
                  href={profile.href}
                  target="_blank"
                  rel={authorLinkRel(profile.kind)}
                  aria-label={authorLinkLabel(profile)}
                  className="group flex items-center gap-3.5 rounded-xl border border-line bg-surface px-4 py-3.5 transition-colors hover:border-brand/40"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-brand/15 bg-gradient-to-b from-brand-soft to-transparent text-brand">
                    <ProfileGlyph kind={profile.kind} className="size-[1.15rem]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink">{profile.label}</span>
                    <span className="block truncate text-xs text-muted">{profile.handle}</span>
                  </span>
                  <Icon name="arrow-up-right" className="ml-auto size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
