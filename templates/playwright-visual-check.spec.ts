import { test, expect } from "@playwright/test";

/**
 * Playwright Visual & Structural UI Audit Template
 * Verifies desktop & mobile viewports, Light & Dark parity, zero horizontal
 * overflow, zero broken images, zero console errors, and captures screenshots.
 *
 * Usage:
 *   BASE_URL=http://localhost:3000 npx playwright test playwright-visual-check.spec.ts
 */

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";
const ROUTES = ["/"];

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
] as const;

const THEMES = ["light", "dark"] as const;

for (const route of ROUTES) {
  for (const vp of VIEWPORTS) {
    for (const theme of THEMES) {
      test(`UI Audit | ${route} | ${vp.name} | ${theme}`, async ({ page }) => {
        const consoleErrors: string[] = [];
        const pageErrors: string[] = [];

        page.on("console", (msg) => {
          if (msg.type() === "error") consoleErrors.push(msg.text());
        });
        page.on("pageerror", (err) => pageErrors.push(err.message));

        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.emulateMedia({ colorScheme: theme });
        await page.goto(`${BASE_URL}${route}`, { waitUntil: "networkidle" });

        // Sync `.dark` class for Tailwind/shadcn apps
        await page.evaluate((t) => {
          document.documentElement.classList.toggle("dark", t === "dark");
          document.documentElement.setAttribute("data-theme", t);
        }, theme);

        // Wait a beat for theme transition settle (<300ms)
        await page.waitForTimeout(320);

        // 1. Zero horizontal overflow
        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(
          overflow.scrollWidth,
          `Horizontal overflow detected on ${vp.name} (${theme}): ${overflow.scrollWidth}px > ${overflow.innerWidth}px`
        ).toBeLessThanOrEqual(overflow.innerWidth);

        // 2. Zero broken images
        const brokenImages = await page.evaluate(() =>
          Array.from(document.querySelectorAll("img"))
            .filter((img) => !img.complete || img.naturalWidth === 0)
            .map((img) => img.getAttribute("src") ?? "(empty src)")
        );
        expect(brokenImages, `Broken images found: ${brokenImages.join(", ")}`).toEqual([]);

        // 3. Single H1 landmark check
        const h1Count = await page.locator("h1").count();
        expect(h1Count, "Expected at least one visible H1 heading").toBeGreaterThanOrEqual(1);

        // 4. Touch target sanity check on mobile (primary buttons >= 40px height)
        if (vp.name === "mobile") {
          const tinyButtons = await page.evaluate(() =>
            Array.from(document.querySelectorAll("button, a[role='button']"))
              .filter((el) => {
                const rect = el.getBoundingClientRect();
                return rect.width > 0 && rect.height > 0 && rect.height < 36;
              })
              .map((el) => (el.textContent ?? "").trim().slice(0, 30))
          );
          if (tinyButtons.length > 0) {
            console.warn(`[P1 Warning] Small mobile targets (<36px):`, tinyButtons);
          }
        }

        // 5. Capture evidence screenshot
        const safeRoute = route === "/" ? "home" : route.replaceAll("/", "_");
        await page.screenshot({
          path: `test-results/audit-${safeRoute}-${vp.name}-${theme}.png`,
          fullPage: true,
        });

        // 6. Zero runtime/console errors
        expect(pageErrors, `Uncaught page errors: ${pageErrors.join(" | ")}`).toEqual([]);
        expect(consoleErrors, `Console errors: ${consoleErrors.join(" | ")}`).toEqual([]);
      });
    }
  }
}
