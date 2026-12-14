import { Locator, Page } from "@playwright/test";

type RegistrationData = {
  name: string;
  email: string;
  password: string;
  repeatPassword: string;
};

export class RegisterPage {
  readonly #nameInput: Locator;
  readonly #emailInput: Locator;
  readonly #passwordInput: Locator;
  readonly #repeatPasswordInput: Locator;
  readonly #termsCheckbox: Locator;
  readonly #submitButton: Locator;
  readonly #page: Page;

  constructor(page: Page) {
    this.#page = page;
    this.#nameInput = page.locator("#name");
    this.#emailInput = page.locator("#email");
    this.#passwordInput = page.locator("#password");
    this.#repeatPasswordInput = page.locator("#repeatPassword");
    this.#termsCheckbox = page.locator("#terms");
    this.#submitButton = page.getByRole("button", {
      name: "Create account",
      exact: true,
    });
  }

  async open(): Promise<void> {
    await this.#page.goto("/auth/register");
  }

  async fillForm(data: RegistrationData): Promise<void> {
    await this.#nameInput.fill(data.name);
    await this.#emailInput.fill(data.email);
    await this.#passwordInput.fill(data.password);
    await this.#repeatPasswordInput.fill(data.repeatPassword);
    await this.#termsCheckbox.check();
  }

  async submit(): Promise<void> {
    await this.#submitButton.click();
  }
}
