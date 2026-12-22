import { test as base, type Page } from "@playwright/test";
import { AddRecipePage } from "./pageObjects/AddRecipePage";
import { API_baseURL } from "./data/API_baseURL";
import { generateTestUser } from "./helpers/testData";
import type { LoginResponseBody } from "./types/api";
type Fixtures = {
  authenticatedPage: Page;
  addRecipePage: AddRecipePage;
};
export const test = base.extend<Fixtures>({
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext();
    try {
      const page = await context.newPage();
      const user = generateTestUser({ prefix: "e2e" });
      const registerResponse = await context.request.post(
        `${API_baseURL}auth/register`,
        { data: user },
      );
      if (registerResponse.status() !== 201) {
        throw new Error(
          `Test user registration failed: ${registerResponse.status()}`,
        );
      }
      const loginResponse = await context.request.post(
        `${API_baseURL}auth/login`,
        { data: { email: user.email, password: user.password } },
      );
      if (loginResponse.status() !== 200) {
        throw new Error(`Test user login failed: ${loginResponse.status()}`);
      }
      const { data } = (await loginResponse.json()) as LoginResponseBody;
      if (!data?.accessToken) {
        throw new Error(
          "Test user login response did not contain an access token",
        );
      }
      await context.addInitScript(
        (token) => localStorage.setItem("accessToken", token),
        data.accessToken,
      );
      await page.goto("/");
      await use(page);
    } finally {
      await context.close();
    }
  },
  addRecipePage: async ({ authenticatedPage }, use) => {
    const addRecipePage = new AddRecipePage(authenticatedPage);
    await addRecipePage.open();
    await use(addRecipePage);
  },
});
