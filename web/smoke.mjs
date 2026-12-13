import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const width of [1366, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    page.setDefaultTimeout(6500);
    page.on("pageerror", (e) => console.error(e));
    await page.goto("http://127.0.0.1:3130/login");
    await page.getByRole("button", { name: "Continue with Google" }).click();
    const click = (name) =>
      page.getByRole("button", { name, exact: true }).first().click();
    await page.getByText("Lower Body Power", { exact: true }).first().waitFor();
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.screenshot({ path: "dashboard-" + width + ".png" });
    await click("Start workout");
    await click("Log set");
    await click("Finish workout");
    await page.reload();
    await page.getByText("Review workout").waitFor();
    await click("Profile");
    await click("Edit profile");
    await click("Save & see results");
    await click("View my plan");
    await page.getByText("Weekly plan").waitFor();
    await click("Nutrition");
    await click("Log meal");
    await click("Save meal");
    await page.getByText("340 kcal", { exact: true }).waitFor();
    console.log(width, "passed");
    await page.close();
  }
} finally {
  await browser.close();
}
