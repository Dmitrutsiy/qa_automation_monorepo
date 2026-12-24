import {test, expect} from "@playwright/test";
import {RegisterPage} from "../pageObjects/RegisterPage";
import {LoginPage} from "../pageObjects/LoginPage";
import {ProfilePage} from "../pageObjects/ProfilePage";
import {generateTestUser} from "../helpers/testData";
test.use({storageState: {cookies: [], origins: []}});
test.describe("Сохранение рецепта", () => {
    test('Проверка отображения сохраненного рецепта', async ({page}) => {
        const registerPage = new RegisterPage(page);
        const profilePage = new ProfilePage(page);
        const user = generateTestUser({prefix: "saved"});
        await registerPage.open();
        await registerPage.fillForm({
            name: user.name,
            email: user.email,
            password: user.password,
            repeatPassword: user.password,
        });
        await registerPage.submit();
        await expect(page).toHaveURL('/');
        await profilePage.saveFirstRecipe();
        await profilePage.openProfile();
        await expect(page).toHaveURL('/profile/own');
        await profilePage.openSavedRecipes();
        await expect(page).toHaveURL('/profile/favorites');
        await expect(profilePage.savedRecipesCount).toBeVisible();
    });
    test('Проверка отображения рецепта после выхода и повторного входа', async ({page}) => {
        const registerPage = new RegisterPage(page);
        const profilePage = new ProfilePage(page);
        const user = generateTestUser({prefix: "saved"});
        await registerPage.open();
        await registerPage.fillForm({
            name: user.name,
            email: user.email,
            password: user.password,
            repeatPassword: user.password,
        });
        await registerPage.submit();
        await expect(page).toHaveURL('/');
        await profilePage.saveFirstRecipe();
        await profilePage.openProfile();
        await expect(page).toHaveURL('/profile/own');
        await profilePage.openSavedRecipes();
        await expect(page).toHaveURL('/profile/favorites');
        await expect(profilePage.savedRecipesCount).toBeVisible();
        await profilePage.logout();
        await expect(page).toHaveURL('/');
        const loginPage = new LoginPage(page);
        await loginPage.open();
        await loginPage.login(user.email, user.password);
        await expect(page).toHaveURL('/');
        await profilePage.openProfile();
        await expect(page).toHaveURL('/profile/own');
        await profilePage.openSavedRecipes();
        await expect(page).toHaveURL('/profile/favorites');
        await expect(profilePage.savedRecipesCount).toBeVisible();
    });
});