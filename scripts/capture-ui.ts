/**
 * Capture named UI states as PNGs so a person or an agent can inspect the
 * real rendered app. Needs the dev servers running (`bun run dev:worker` and
 * `bun run dev`) and a local Chrome, or pass `--base https://gridline.misty-step.workers.dev`.
 *
 *   bun run capture                      # every desktop state, dark, 1440x900
 *   bun run capture --theme light
 *   bun run capture --size 390x844 --states home,explore,dossier,site,live
 *   bun run capture --base http://127.0.0.1:8788 --out out/ui
 *
 * Console errors and page errors are printed and make the run exit 1.
 */
import { existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { chromium, type Page } from "playwright-core";

const CHROME_PATHS = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter((p): p is string => Boolean(p));

function arg(name: string, fallback: string): string {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

const base = arg("base", "http://localhost:5173");
const theme = arg("theme", "dark");
const [width, height] = arg("size", "1440x900").split("x").map(Number);
const outDir = resolve(arg("out", "out/ui"));
const settleMs = 2200;

const lens = (label: string) => (p: Page) =>
  p.locator(".lens-dock").getByRole("button", { name: label, exact: true }).click();

async function openExplore(p: Page): Promise<void> {
  const exploreBtn = p.getByRole("button", { name: "Toggle facility directory and filters" });
  const expanded = await exploreBtn.getAttribute("aria-expanded");
  if (expanded !== "true") {
    await exploreBtn.click();
  }
  await p.locator(".facility-card-main").first().waitFor();
}

async function firstCampus(p: Page): Promise<void> {
  await openExplore(p);
  await p.locator(".facility-card-main").first().click();
  await p.locator(".drawer-title").waitFor();
}

/** Each state starts from a fresh page load, so states never depend on order. */
const STATES: Record<string, (page: Page) => Promise<void>> = {
  home: async () => {},
  explore: openExplore,
  stories: async (p) => {
    await p.getByRole("button", { name: "Guided spatial stories" }).click();
    await p.locator(".story-menu-item").nth(1).click();
    await p.waitForTimeout(1600);
  },
  "lens-water": lens("Water"),
  "lens-grid": lens("Grid"),
  "lens-activity": lens("Activity"),
  search: async (p) => {
    const input = p.getByRole("searchbox");
    await input.click();
    await input.fill("hyperion");
  },
  filters: async (p) => {
    await openExplore(p);
    await p.getByRole("button", { name: /^Filters/ }).click();
  },
  dossier: async (p) => {
    await firstCampus(p);
    await p.locator(".live-accordion-trigger").click();
  },
  "dossier-tabs": async (p) => {
    await firstCampus(p);
    await p.locator(".dossier-tabs").getByRole("tab", { name: "Power & Water" }).click();
  },
  site: async (p) => {
    await firstCampus(p);
    await p.getByRole("button", { name: "View site" }).click();
    await p.waitForTimeout(3600);
  },
  compare: async (p) => {
    await openExplore(p);
    await p.locator(".card-pin-btn").nth(0).click();
    await p.locator(".card-pin-btn").nth(1).click();
    await p.getByRole("button", { name: "Collapse directory" }).click();
    await p.getByRole("button", { name: "Compare", exact: true }).click();
  },
  live: (p) => p.getByRole("button", { name: "Open live grid dispatch and filings" }).click(),
};

const requested = arg("states", Object.keys(STATES).join(","))
  .split(",")
  .filter((name) => {
    if (STATES[name]) return true;
    console.error(`Unknown state "${name}". Known: ${Object.keys(STATES).join(", ")}`);
    process.exit(2);
  });

const executablePath = CHROME_PATHS.find((p) => existsSync(p));
if (!executablePath) {
  console.error("No Chrome found. Set CHROME_PATH to a Chrome or Chromium binary.");
  process.exit(2);
}

mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({
  executablePath,
  args: ["--use-angle=metal", "--ignore-gpu-blocklist"],
});
const context = await browser.newContext({
  viewport: { width, height },
  colorScheme: theme === "light" ? "light" : "dark",
});

let problems = 0;
for (const name of requested) {
  const page = await context.newPage();
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    problems += 1;
    console.error(`[${name}] console error: ${msg.text().slice(0, 300)}`);
  });
  page.on("pageerror", (err) => {
    problems += 1;
    console.error(`[${name}] page error: ${err.message.slice(0, 300)}`);
  });
  try {
    await page.goto(`${base}/?theme=${theme}`);
    await page.locator(".ledger-mini-bar, .legend-toggle-pill").first().waitFor({ timeout: 15000 });
    await page.waitForTimeout(settleMs);
    await STATES[name](page);
    await page.waitForTimeout(settleMs);
    const file = resolve(outDir, `${name}-${theme}-${width}.png`);
    await page.screenshot({ path: file });
    console.log(file);
  } catch (err) {
    problems += 1;
    console.error(`[${name}] could not reach state: ${(err as Error).message.split("\n")[0]}`);
  }
  await page.close();
}

await browser.close();
process.exit(problems > 0 ? 1 : 0);
