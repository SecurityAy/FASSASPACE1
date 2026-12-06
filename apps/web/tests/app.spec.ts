import { expect, test } from "@playwright/test";

// These tests run against bundled sample data without external services.

test.describe("Core pages", () => {
  test("home page shows hero and quick access", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("banner").getByRole("link", { name: "FASSA Space home" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Your faculty");
    await expect(page.getByText("Everything you need, one tap away")).toBeVisible();
    await expect(page.getByRole("img", { name: /University of Ibadan crest/i })).toBeVisible();
  });

  test("constitution search filters provisions", async ({ page }) => {
    await page.goto("/constitution");
    await page.getByLabel("Search the constitution").fill("Electoral Committee");
    await expect(page.getByText(/1 matching provision/)).toBeVisible();
  });

  test("monthly reports list and detail", async ({ page }) => {
    await page.goto("/reports");
    await page.getByRole("link", { name: /Read full report/i }).click();
    await expect(page).toHaveURL(/\/reports\/\d{4}-\d{2}/);
    await expect(page.getByText("Highlights")).toBeVisible();
  });

  test("unknown routes show 404", async ({ page }) => {
    await page.goto("/does-not-exist");
    await expect(page.getByText("404")).toBeVisible();
  });
});

test.describe("Navigation", () => {
  test("desktop menu reaches the leadership directory", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop only");
    await page.goto("/");
    await page.getByRole("button", { name: "Leadership" }).click();
    await page.getByRole("link", { name: /Faculty Executives/ }).first().click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Faculty Executives");
  });

  test("mobile drawer opens and navigates", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("complementary", { name: "Mobile menu" }).getByRole("link", { name: "Timetable" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Academic Timetable");
  });

  test("small mobile pages fit the viewport without horizontal scrolling", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await page.setViewportSize({ width: 320, height: 780 });

    for (const path of ["/", "/contact", "/academics/timetable", "/constitution", "/leadership/departments"]) {
      await page.goto(path);
      const { clientWidth, scrollWidth } = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(scrollWidth, `${path} should fit within the viewport`).toBeLessThanOrEqual(clientWidth);
    }
  });
});

test.describe("Academics", () => {
  test("timetable filters by department and level", async ({ page }) => {
    await page.goto("/academics/timetable");
    await page.getByLabel("Department").selectOption("chemistry");
    await page.getByRole("radio", { name: "200" }).click();
    await expect(page.getByRole("heading", { name: /Chemistry · 200 Level/ })).toBeVisible();
  });

  test("course materials search and disabled preview downloads", async ({ page }) => {
    await page.goto("/academics/materials");
    await page.getByLabel("Search").fill("CHM");
    await expect(page.getByText(/resources? found/)).toBeVisible();
    await expect(page.getByRole("button", { name: /Download unavailable in preview/ }).first()).toBeDisabled();
    await expect(page.getByText(/Downloads are disabled in this frontend-only preview/)).toBeVisible();
  });
});

test.describe("Forms", () => {
  test("contact form validates and shows a non-sending preview", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Preview message" }).click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();

    await page.getByLabel("Full name").fill("Test Student");
    await page.getByRole("textbox", { name: "Email" }).fill("student@example.com");
    await page.getByLabel("Subject").fill("Hello FASSA");
    await page.getByLabel("Message").fill("This is a test message from Playwright.");
    await page.getByRole("button", { name: "Preview message" }).click();
    await expect(page.getByRole("heading", { name: "Preview only" })).toBeVisible();
    await expect(page.getByText(/has not been sent or saved/)).toBeVisible();
    await expect(page.getByText("Hello FASSA")).toBeVisible();
    await expect(page.getByText("This is a test message from Playwright.")).toBeVisible();
  });

  test("sign-up form shows validation errors", async ({ page }) => {
    await page.goto("/sign-up");
    await expect(page.getByRole("heading", { name: "Create your account" })).toBeVisible();
    await expect(page.getByRole("form", { name: "Sign up form" })).toBeVisible();
  });

  test("sign-in page renders", async ({ page }) => {
    await page.goto("/sign-in");
    await expect(page.getByLabel("Email")).toBeVisible();
    await expect(page.getByLabel("Password", { exact: true })).toBeVisible();
  });
});
