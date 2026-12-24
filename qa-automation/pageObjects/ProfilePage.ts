import { Locator, Page } from "@playwright/test";
export class ProfilePage {
  readonly #saveRecipeButtons: Locator;
  readonly #profileLink: Locator;
  readonly #savedRecipesLink: Locator;
  readonly #logoutMenuButton: Locator;
  readonly #confirmLogoutButton: Locator;
  readonly savedRecipesCount: Locator;
  constructor(page: Page) {
    this.#saveRecipeButtons = page.getByRole("button", {name: "Save recipe"});
    this.#profileLink = page.getByRole("link", {name: "My Profile", exact: true});
    this.#savedRecipesLink = page.getByRole("link", {name: "Saved Recipes", exact: true});
    this.#logoutMenuButton = page.locator('button:has(use[href*="icon-logout"])');
    this.#confirmLogoutButton = page.getByRole("button", {name: "Log out", exact: true});
    this.savedRecipesCount = page.getByText("1 recipes", { exact: true });
  };
  async saveFirstRecipe(): Promise<void> {
    await this.#saveRecipeButtons.first().click();
  };
  async openProfile(): Promise<void> {
    await this.#profileLink.click();
  };
  async openSavedRecipes(): Promise<void> {
    await this.#savedRecipesLink.click();
  };
  async logout(): Promise<void> {
    await this.#logoutMenuButton.click();
    await this.#confirmLogoutButton.click();
  };
};