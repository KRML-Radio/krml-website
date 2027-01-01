// Accessibility check (axe-core, WCAG 2.1 A/AA) for the pages listed below, at phone
// and desktop widths. Fails if any page has a violation.
// CI installs puppeteer and axe-core next to this file (see .github/workflows/pr-checks.yml);
// nothing here is part of the site. Usage: node a11y-check.mjs http://127.0.0.1:8000
import puppeteer from "puppeteer";
import { createRequire } from "module";
import fs from "fs";

const PAGES = ["/", "/go/", "/grand-opener/", "/membership/", "/newsletter/", "/privacy/", "/accessibility-statement/", "/fcc-applications/", "/listen/", "/404.html",
  "/partners/", "/community/", "/contact/", "/shop/", "/culture/", "/stay/", "/stay/?partner=post-ranch", "/watch/",
  "/blog/", "/krmls-mystery-gardener-2-the-secret-society-beneath-your-garden/", "/the-krml-listening-room-six-songs-worth-your-ears/"];
// What only shows after a click, run in the page before it is checked a second time
const STEPS = {
  "/go/": ["toggleVenues()", "document.querySelector('#venuesAll button')?.click()"],
  "/listen/": ["document.querySelector('.cal-item').click()", "showDay(0)", "showDay(5)", "showWeek()", "document.querySelector('.cal-item').click()", "document.querySelector('.vibe-option').click()"],
  "/contact/": ["document.querySelector('[data-form-status]').innerHTML = 'Please email <a href=\"mailto:krml@krml.com\">krml@krml.com</a>.'; document.querySelector('[data-form-status]').hidden = false", "showContactSent()"],
  "/community/": ["openForm('sessions')", "openForm('news')"],
};
const WIDTHS = [390, 1280];
const base = process.argv[2] || "http://127.0.0.1:8000";
const axeSource = fs.readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  args: ["--no-sandbox"],
});
let failures = 0;
for (const path of PAGES) {
  for (const width of WIDTHS) {
    const page = await browser.newPage();
    await page.setViewport({ width, height: 900 });
    await page.goto(base + path, { waitUntil: "networkidle2", timeout: 60000 });
    await new Promise(r => setTimeout(r, 1500)); // let the events feed and Kit form render
    await page.addScriptTag({ content: axeSource });
    for (const step of ["", ...(STEPS[path] || [])]) {
      if (step) {
        await page.evaluate(step);
        await new Promise(r => setTimeout(r, 500));
      }
      const violations = await page.evaluate(async () => (await axe.run(document, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
        exclude: [[".formkit-form"]], // Kit's own form markup isn't ours to fix
      })).violations);
      for (const v of violations) {
        failures += v.nodes.length;
        for (const n of v.nodes) console.log(`${path} ${step} @${width}px  ${v.id} (${v.impact})  ${n.target.join(" ")}\n    ${v.help}`);
      }
    }
    await page.close();
  }
}
await browser.close();
if (failures) {
  console.log(`\n${failures} accessibility problem(s) found.`);
  process.exit(1);
}
console.log(`Accessibility OK: ${PAGES.length} pages at ${WIDTHS.join(" and ")}px, no WCAG 2.1 AA violations.`);
