import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: "msedge" });
try {
  const ctx = await b.newContext({
    viewport: { width: 390, height: 900 },
    baseURL: process.env.STRIDE_TEST_URL || "http://127.0.0.1:3130",
  });
  const p = await ctx.newPage();
  p.setDefaultTimeout(10000);
  p.on("pageerror", (e) => console.log(e.message));
  const see = (text) =>
    p.getByText(text, { exact: true }).filter({ visible: true }).waitFor();
  const click = (text) =>
    p.getByText(text, { exact: true }).filter({ visible: true }).click();
  const fill = (id, value) => p.locator("#" + id + ":visible").fill(value);
  const path = async (route) => {
    await p.waitForURL("**" + route);
    await p.locator("h1:visible").waitFor();
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  };
  await p.goto("/");
  await path("/");
  await p.getByRole("link", { name: "Build my plan" }).first().click();
  await path("/signup");
  async function signup() {
    await fill("name", "Sam Lee");
    await fill("email", "sam@example.org");
    await fill("password", "Train12345");
    await fill("confirm", "mismatch");
    await see("Passwords don't match.");
    assert(
      await p.getByRole("button", { name: "Create account" }).isDisabled(),
    );
    await fill("confirm", "Train12345");
    await p.getByRole("radio", { name: "I'm a coach" }).check();
    await p.locator("#agree:visible").check();
    await click("Create account");
  }
  await signup();
  await path("/dashboard");
  await see("Set up profile");
  assert.equal(await p.locator('input[name="name"]').inputValue(), "Sam Lee");
  await click("Save & see results");
  await click("View my plan");
  await p.getByRole("button", { name: "Today", exact: true }).click();
  await click("+ 250 ml");
  await p.reload();
  await see("Water \u00b7 250 ml");
  assert(
    !(await p.evaluate(() => JSON.stringify(localStorage))).includes(
      "Train12345",
    ),
  );
  await p.getByRole("button", { name: "Profile", exact: true }).click();
  await click("Sign out");
  await path("/login");
  await p.goto("/home");
  await path("/login");
  await click("Create an account");
  await signup();
  await see("An account with this email already exists.");
  await click("Sign in");
  await path("/login");
  await fill("email", "demo@athlete.app");
  await fill("password", "incorrect");
  await click("Sign in");
  await see("That email and password don't match. Try again.");
  await fill("password", "Demo1234");
  await click("Sign in");
  await path("/dashboard");
  await p.reload();
  await p.locator("h1").filter({ hasText: "Alex" }).waitFor();
  const other = await ctx.newPage();
  await other.goto("/home");
  await other.waitForURL("**/login");
  await other.close();
  await p.getByRole("button", { name: "Profile", exact: true }).click();
  await click("Sign out");
  await click("Forgot password?");
  await path("/forgot-password");
  await fill("email", "abc@example.org");
  await click("Send reset link");
  await see("If that email exists, a reset link was sent");
  await click("Back to sign in");
  await path("/login");
  await fill("email", "SAM@example.org");
  await fill("password", "Train12345");
  await click("Remember me");
  await click("Sign in");
  await see("Water \u00b7 250 ml");
  const persisted = await ctx.newPage();
  await persisted.goto("/home");
  await persisted.locator("h1").filter({ hasText: "Sam" }).waitFor();
  await persisted.close();
  await p.getByRole("button", { name: "Profile", exact: true }).click();
  await click("Sign out");
  console.log("Signup, validation, sessions, reset and redirect passed");
  await p.setViewportSize({ width: 1366, height: 900 });
  for (const provider of ["Google", "Facebook"]) {
    await p.getByRole("button", { name: "Continue with " + provider }).click();
    await p.locator("h1").filter({ hasText: "Alex" }).waitFor();
    await p.getByRole("button", { name: "Profile", exact: true }).click();
    await click("Sign out");
  }
  await click("Continue with phone number");
  await path("/phone");
  await fill("phone", "+63 912 345 6789");
  await click("Send code");
  await see("Resend in 30s");
  await fill("otp", "654321");
  await click("Verify code");
  await see("That code doesn't match. Try again.");
  await p.getByText("Resend code", { exact: true }).click({ timeout: 40000 });
  await see("Resend in 30s");
  await fill("otp", "123456");
  await click("Verify code");
  await p.locator("h1").filter({ hasText: "Alex" }).waitFor();
  console.log("Both providers, OTP validation and resend passed");
  await p.goto("/dashboard");
  await p.locator(".hero").waitFor();
  console.log("Dashboard available");
} finally {
  await b.close();
}
