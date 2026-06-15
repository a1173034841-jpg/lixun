const { test, expect } = require("@playwright/test");

test("plan review buttons stay clickable", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto("http://localhost:5188/prototype/");
  const generateButton = page.getByRole("button", { name: "生成今日计划" });
  await expect(generateButton).toBeEnabled();
  await generateButton.click();
  await expect(page.locator("#review-panel")).toBeVisible();

  const firstName = await page.locator("#plan-summary .plan-card h3").nth(1).textContent();
  await page.getByRole("button", { name: "换一个" }).first().click();
  await expect(page.locator("#plan-summary .plan-card h3").nth(1)).not.toHaveText(firstName || "");

  const countBeforeDelete = await page.locator("#plan-summary .plan-card").count();
  await page.getByRole("button", { name: "删除" }).first().click();
  await expect(page.locator("#plan-summary .plan-card")).toHaveCount(countBeforeDelete - 1);

  await page.getByRole("button", { name: "重新选择" }).click();
  await expect(page.locator("#review-panel")).toBeHidden();
  expect(errors).toEqual([]);
});
