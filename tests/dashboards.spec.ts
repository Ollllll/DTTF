import { test, expect } from "@playwright/test";

test("Add and delete dashboard works", async ({ page }) => {
  const randomName = (Math.random() + 1).toString(36).substring(7);
  // test login
  await page.goto("/");
  await page.getByRole("button", { name: "Sign in" }).click();
  await page.locator('input[type="text"]').click();
  await page.locator('input[type="text"]').fill("playwright");
  await page.locator('input[type="password"]').click();
  await page.locator('input[type="password"]').fill("playwright");
  await page.locator("form").getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("link", { name: "Devices" })).toBeVisible();

  // test create dashboard
  await page.getByRole("link", { name: "Dashboards" }).click();
  await expect(page.locator('[id="__next"]')).toContainText(
    "No dashboards found",
  );
  await page.getByRole("button", { name: "Add dashboard" }).first().click();
  await page.getByRole("textbox").click();
  await page.getByRole("textbox").fill(randomName);
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.getByRole("link", { name: randomName })).toBeVisible();
  await page.getByRole("link", { name: randomName }).click();

  // test create blockly card
  /*
  await expect(page.getByRole("button", { name: "Add Card" })).toBeVisible();
  await page.getByRole("button", { name: "Add Card" }).click();
  await page.getByRole("textbox").click();
  await page.getByRole("textbox").fill("Blockly");
  await page.getByRole("button", { name: "Create Blockly Card" }).click();
  await expect(page.getByRole("heading", { name: "Blockly" })).toBeVisible();
  await expect(page.locator(".blocklyMainBackground")).toBeVisible();
  */
  // test delete dashboard
  await page.getByRole("button", { name: "Delete Dashboard" }).click();
  await expect(
    page.getByRole("alertdialog", { name: "Are you absolutely sure?" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Delete" }).click();

  await expect(page.getByRole("link", { name: randomName })).not.toBeVisible();
  // await expect(page.getByRole('heading', { name: 'No dashboards found' })).toBeVisible();
});
