import { expect, test } from "@playwright/test";
import { API_baseURL } from "../data/API_baseURL";
import { generateTestUser } from "../helpers/testData";
test.use({ baseURL: API_baseURL });
test.describe("API авторизации юзера", () => {
  test("Успешно созданый пользователь", async ({request}) => {
    const user = generateTestUser();
    const response = await request.post("auth/register", {data: user});
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body).toMatchObject({
      status: 201,
      message: "Successfully registered a user!",
      data: {
        name: user.name,
        email: user.email,
      }
    });
  });
  test("Повторная регистрация с существующим email", async ({ request }) => {
    const user = generateTestUser();
    const firstResponse = await request.post("auth/register", {data: user});
    expect(firstResponse.status()).toBe(201);
    const secondResponse = await request.post("auth/register", {data: user});
    expect(secondResponse.status()).toBe(409);
    const body = await secondResponse.json();
    expect(body.message).toBeDefined();
  });
  test("Проверка тела запроса", async ({request}) => {
    const response = await request.post("auth/register", {
      data: {
        name: "1",
        email: "undomained",
        password: "ytka",
      }
    });
    expect(response.status()).toBe(400);
  });
  test("Выход из системы после авторизации", async ({ request }) => {
    const user = generateTestUser();
    const registerResponse = await request.post("auth/register", {data: user});
    expect(registerResponse.status()).toBe(201);
    const loginResponse = await request.post("auth/login", {
      data: {
        email: user.email,
        password: user.password,
      }
    });
    expect(loginResponse.status()).toBe(200);
    const logoutResponse = await request.post("auth/logout");
    expect(logoutResponse.status()).toBe(204);
  });
  test("Выход без сессии отклоняется", async ({ request }) => {
    const response = await request.post("auth/logout");
    expect(response.status()).toBe(401);
  });
});