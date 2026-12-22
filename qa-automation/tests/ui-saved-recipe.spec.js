import {test, expect} from "@playwright/test";
import {RegisterPage} from "../pageObjects/RegisterPage";
import {LoginPage} from "../pageObjects/LoginPage";
test.use({storageState: {cookies: [], origins: []}});
test.describe("Сохранение рецепта", () => {
    test('Проверка отображения сохраненного рецепта', async ({page}) => {
        const registerPage = new RegisterPage(page);
        const randomNumber = Math.floor(Math.random() * 100000);
        const name = `Yto4ka${randomNumber}`;
        const email = `ytka${randomNumber}@gmail.com`;
        const password = `ytka812A${randomNumber}`;
        await registerPage.open();
        await registerPage.fillForm({
            name,
            email,
            password,
            repeatPassword: password,
        });
        await registerPage.submit();
        await expect(page).toHaveURL('/');
        await page.getByRole("button", {name: "Save recipe"}).first().click();
        await page.getByRole("link", {name: "My Profile", exact: true}).click();
        await expect(page).toHaveURL('/profile/own');
        await page.getByRole("link", {name: "Saved Recipes", exact: true}).click();
        await expect(page).toHaveURL('/profile/favorites');
        await expect(page.getByText("1 recipes", {exact: true})).toBeVisible();
    });
    test('Проверка отображения рецепта после выхода и повторного входа', async ({page}) => {
        const registerPage = new RegisterPage(page);
        const randomNumber = Math.floor(Math.random() * 100000);
        const name = `Yto4ka${randomNumber}`;
        const email = `ytka${randomNumber}@gmail.com`;
        const password = `ytka812A${randomNumber}`;
        await registerPage.open();
        await registerPage.fillForm({
            name,
            email,
            password,
            repeatPassword: password,
        });
        await registerPage.submit();
        await expect(page).toHaveURL('/');
        await page.getByRole("button", {name: "Save recipe"}).first().click();
        await page.getByRole("link", {name: "My Profile", exact: true}).click();
        await expect(page).toHaveURL('/profile/own');
        await page.getByRole("link", {name: "Saved Recipes", exact: true}).click();
        await expect(page).toHaveURL('/profile/favorites');
        await expect(page.getByText("1 recipes", {exact: true})).toBeVisible();
        await page.locator('button:has(use[href*="icon-logout"])').click();
        await page.getByRole("button", {name: "Log out", exact: true}).click();
        await expect(page).toHaveURL('/');
        const loginPage = new LoginPage(page);
        await loginPage.open();
        await loginPage.login(email, password);
        await expect(page).toHaveURL('/');
        await page.getByRole("link", {name: "My Profile", exact: true}).click();
        await expect(page).toHaveURL('/profile/own');
        await page.getByRole("link", {name: "Saved Recipes", exact: true}).click();
        await expect(page).toHaveURL('/profile/favorites');
        await expect(page.getByText("1 recipes", {exact: true})).toBeVisible();
    });
});