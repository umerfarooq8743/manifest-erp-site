// What this website is, said once and reused everywhere it needs saying
// (notice bar, hero, FAQ, contact). Relative imports keep it runnable under `node --test`.
import { author } from "./author.ts";
import { site } from "./site.ts";

export const BUILD_INQUIRY_HREF = "/contact?inquiry=build#inquiry";

export const showcaseNotice = {
  label: "Showcase",
  /** One line for the bar at the top of every page. */
  short: `This is a showcase landing page for ${site.name} — explore every module, page and screen freely. No sign-up or login needed.`,
  /** One line under the hero actions. */
  hero: "A showcase of the software — explore freely, no sign-up or login needed.",
  title: `This website is a showcase of ${site.name}`,
  body: `This website is a showcase of ${site.name}, software built by ${author.name}, to give you a clear idea of what it does: explore the modules, pages and screens in as much detail as you like — there is nothing to sign up for or log in to. If you want software like this for your business, get in touch.`,
  cta: { label: "Get software like this", href: BUILD_INQUIRY_HREF },
} as const;
