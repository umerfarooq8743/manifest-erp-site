// The site is a showcase of the software: it must say so, invite visitors to
// explore, and never ask them to log in, sign up, start a trial or book a demo.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { BUILD_INQUIRY_HREF, showcaseNotice } from "../src/data/showcase-notice.ts";
import { primaryCta } from "../src/data/navigation.ts";
import { faqs } from "../src/data/faqs.ts";

const src = fileURLToPath(new URL("../src", import.meta.url));
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : /\.(tsx?|mts)$/.test(name) ? [path] : [];
  });

test("the notice says this is a showcase, that no login is needed, and how to get software like it", () => {
  for (const text of [showcaseNotice.short, showcaseNotice.body]) {
    assert.match(text, /showcase/i);
    assert.match(text, /log in|login/i);
  }
  assert.match(showcaseNotice.body, /explore/i);
  assert.equal(showcaseNotice.cta.href, BUILD_INQUIRY_HREF);
  assert.match(BUILD_INQUIRY_HREF, /^\/contact\?inquiry=build#inquiry$/);
});

test("the header call to action asks to get software built, not for a demo", () => {
  assert.deepEqual(primaryCta, { label: showcaseNotice.cta.label, href: showcaseNotice.cta.href });
});

test("the FAQ answers whether a login is needed", () => {
  const faq = faqs.find((f) => /log in/i.test(f.question));
  assert.ok(faq, "a login FAQ exists");
  assert.match(faq.answer, /no login is needed/i);
});

test("no visitor-facing text asks for a demo, trial, sign-up or login", () => {
  const banned = /request(ing)? a demo|book a (demo|walkthrough)|walkthrough|free trial|start (your|a) trial|sign up (now|today)|sign up for (a|an|free)|log in to (the|your|see)|contact sales|pricing & plans/i;
  const offenders = files(src).filter((f) => banned.test(readFileSync(f, "utf8")));
  assert.deepEqual(offenders, []);
});
