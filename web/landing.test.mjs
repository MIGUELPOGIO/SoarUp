import { chromium } from "playwright";
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { join } from "node:path";
const browser = await chromium.launch({ channel: "msedge" });
try {
  const p = await browser.newPage({ reducedMotion: "reduce" });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(process.env.LANDING_URL || "http://127.0.0.1:3131/");
  await p.evaluate(() => document.fonts.ready);
  await p.waitForSelector(".sample");
  for (const width of [1366, 1024, 768, 390, 320]) {
    await p.setViewportSize({ width, height: 850 });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.screenshot({ path: join(tmpdir(), "soar-" + width + ".png") });
  }
  await p.setViewportSize({ width: 390, height: 844 });
  const chips = p.getByRole("radio");
  assert.equal(await chips.count(), 8);
  assert(await chips.first().isChecked());
  await chips.first().focus();
  const titles = new Set();
  for (let i = 0; i < 8; i++) {
    if (i) {
      await chips.nth(i - 1).focus();
      await p.keyboard.press("ArrowRight");
    }
    assert(await chips.nth(i).isChecked());
    const title = p.locator(".example .swap div[aria-hidden=false] strong");
    const full = await title.innerText();
    titles.add(full);
    const toggle = p.getByRole("switch");
    await toggle.click();
    assert.notEqual(await title.innerText(), full);
    await toggle.click();
  }
  assert.equal(titles.size, 8);
  await p.getByText("How it works").scrollIntoViewIfNeeded();
  await p.evaluate(() => document.querySelector(".steps").scrollIntoView());
  await p.locator(".stickyPlan").waitFor({ timeout: 4000 });
  await p.locator(".stickyPlan a").click();
  await p.waitForURL("**/signup");
  await p.goBack();
  await p.getByRole("link", { name: "Sign in", exact: true }).click();
  await p.waitForURL("**/login");
  assert.deepEqual(errors, []);
  console.log(
    "8 sports, light sessions, sticky CTA, responsive widths and auth links passed",
  );
} finally {
  await browser.close();
}
