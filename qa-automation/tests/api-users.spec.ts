import { expect, test } from "@playwright/test";
import { API_baseURL } from "../data/API_baseURL";
import { generateTestUser } from "../helpers/testData";
test.use({ baseURL: API_baseURL });
let accessToken: string;
let registeredUser: {
  name: string;
  email: string;
};
test.beforeEach(async ({ request }) => {
  const user = generateTestUser();
  const registerResponse = await request.post("auth/register", {
    data: user
  });
  expect(registerResponse.status()).toBe(201);
  const loginResponse = await request.post("auth/login", {
    data: {
      email: user.email,
      password: user.password
    }
  });
  expect(loginResponse.status()).toBe(200);
  const loginBody = await loginResponse.json();
  accessToken = loginBody.data.accessToken;
  registeredUser = {
    name: user.name,
    email: user.email
  };
});
test.describe("Скоуп пользователей", () => {
  test("Возвращает информацию о текущем пользователе", async ({request}) => {
    const response = await request.get("users/current", {
      headers: {Authorization: `Bearer ${accessToken}`}
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({
      status: 200,
      message: "Successfully found user",
      data: {
        name: registeredUser.name,
        email: registeredUser.email,
        favorites: []
      }
    });
  });
  test("Отклоняет запрос без токена", async ({request}) => {
    const response = await request.get("users/current");
    expect(response.status()).toBe(401);
  });
});