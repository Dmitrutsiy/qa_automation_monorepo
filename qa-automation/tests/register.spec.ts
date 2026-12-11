import { randomUUID } from "node:crypto";
import { expect, test } from "@playwright/test";
import { RegisterPage } from "../pageObjects/RegisterPage";

test.use({ storageState: { cookies: [], origins: [] } });

const password = `ytka${randomUUID()}`;

test.describe("Регистрация", () => {
  test("успешная регистрация с уникальными данными", async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const randomNumber = Math.floor(Math.random() * 1000);
    const name = `Yto4ka${randomNumber} ${randomNumber}`;
    const email = `qa-register-${randomUUID()}@gmail.com`;

    await registerPage.open();
    await registerPage.fillForm({
      name,
      email,
      password,
      repeatPassword: password,
    });
    await registerPage.submit();

    await expect(page).toHaveURL((url) => url.pathname === "/");
    await expect(
      page.getByText("Registration successful", { exact: true }),
    ).toBeVisible();
    await expect(page.getByText(name, { exact: true })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Add Recipe", exact: true }),
    ).toBeVisible();
  });

  test("показывает ошибку для пустого имени", async ({ page }) => {
    const registerPage = new RegisterPage(page);

    await registerPage.open();
    await registerPage.fillForm({
      name: "",
      email: `qa-register-${randomUUID()}@gmail.com`,
      password,
      repeatPassword: password,
    });
    await registerPage.submit();

    await expect(
      page.getByText("Name is required", { exact: true }),
    ).toBeVisible();
  });
});
