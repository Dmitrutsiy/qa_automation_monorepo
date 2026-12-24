import { test as setup } from "@playwright/test";
import { LoginPage } from "../pageObjects/LoginPage";
import { generateTestUser } from "../helpers/testData";
import { API_baseURL } from "../data/API_baseURL";
import path from "node:path";
const authFile = path.join(__dirname, "../playwright/.auth/user.json");
setup("авторизация", async ({ page }) => {
  const user = generateTestUser({ prefix: "duck" });
  const registerResponse = await page.request.post(`${API_baseURL}auth/register`, {
    data: user
  });
  if (registerResponse.status() !== 201) {
    throw new Error(`Пользователь не авторизовался: ${registerResponse.status()}`);
  }
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(user.email, user.password);
  await page.waitForURL("/");
  await page.context().storageState({ path: authFile });
});
