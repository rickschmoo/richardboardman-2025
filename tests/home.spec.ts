import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("home page", () => {
  test("renders the core content and semantic landmarks", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /platform foundations behind complex, AI-enabled products/i,
      }),
    ).toBeVisible();

    await expect(page.getByRole("banner")).toBeVisible();
    await expect(page.getByRole("main")).toHaveAttribute("id", "content");
    await expect(page.getByRole("contentinfo")).toBeVisible();
    await expect(page.getByRole("link", { name: "Skip to main content" })).toHaveAttribute(
      "href",
      "#content",
    );
  });

  test("connects primary navigation to page sections", async ({ page }) => {
    await page.goto("/");

    const expectedTargets = [
      ["Work", "#work"],
      ["Evidence", "#evidence"],
      ["Approach", "#principles"],
      ["Contact", "#contact"],
    ] as const;

    for (const [name, target] of expectedTargets) {
      await expect(page.getByRole("navigation").getByRole("link", { name })).toHaveAttribute(
        "href",
        target,
      );
      await expect(page.locator(target)).toBeVisible();
    }

    await expect(page.getByRole("navigation").getByRole("link", { name: "PhD" })).toHaveAttribute(
      "href",
      "/phd",
    );
  });

  test("renders expected outbound profile links", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("link", { name: "LinkedIn" }).first()).toHaveAttribute(
      "href",
      "https://linkedin.com/in/richardboardman",
    );
    await expect(page.getByRole("link", { name: "PhD research" }).first()).toHaveAttribute(
      "href",
      "/phd",
    );
    await expect(page.getByRole("link", { name: "Thesis repository" })).toHaveAttribute(
      "href",
      "https://github.com/rickschmoo/phd-thesis-cross-tool-pim-2004",
    );
    await expect(page.getByRole("link", { name: "Site source" })).toHaveAttribute(
      "href",
      "https://github.com/rickschmoo/richardboardman-2026",
    );
  });

  test("has no automatically detectable accessibility violations on the homepage", async ({ page }) => {
    await page.goto("/");

    const results = await new AxeBuilder({ page }).analyze();

    expect(results.violations).toEqual([]);
  });
});

test.describe("PhD page", () => {
  test("renders the PhD research content and navigation", async ({ page }) => {
    await page.goto("/phd");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /improving tool support for personal information management/i,
      }),
    ).toBeVisible();

    await expect(page.getByText(/research problem/i)).toBeVisible();
    await expect(page.getByText(/WorkspaceMirror explored consistency/i)).toBeVisible();
    await expect(page.getByRole("link", { name: "Open thesis repository" })).toHaveAttribute(
      "href",
      "https://github.com/rickschmoo/phd-thesis-cross-tool-pim-2004",
    );
    await expect(page.getByRole("link", { name: "Back to homepage" })).toHaveAttribute("href", "/");
  });

  test("has no automatically detectable accessibility violations on the PhD page", async ({ page }) => {
    await page.goto("/phd");

    const results = await new AxeBuilder({ page }).analyze();

    expect(results.violations).toEqual([]);
  });
});
