import { test, expect } from "@playwright/test";
import { API_baseURL } from "../data/API_baseURL";
import {generateTestUser} from "../helpers/testData";
import { uniqueRecipeTitle } from "./helpers/unique-data";
test.use({ baseURL: API_baseURL });
let accessToken: string;
let ingredientId: string;
let recipeId: string;
test.beforeAll(async ({ request }) => {
  const ingredientResponse = await request.get("ingredients");
  expect(ingredientResponse.ok()).toBeTruthy();
  const ingredientsBody = await ingredientResponse.json();
  ingredientId = ingredientsBody.data[0].id;
  const user = generateTestUser();
  const registerResponse = await request.post("auth/register", { data: user});
  expect(registerResponse.status()).toBe(201);
  const loginResponse = await request.post("auth/login", {
    data: {email: user.email, password: user.password}
  });
  expect(loginResponse.status()).toBe(200);
  const loginBody = await loginResponse.json();
  accessToken = loginBody.data.accessToken;
});
test.beforeEach(async ({ request }, testInfo) => {
  const response = await request.post("recipes", {
    data: {
      title: uniqueRecipeTitle(testInfo.workerIndex),
      description: "tasty recipe",
      category: "Dinner",
      area: "Duckstan",
      time: "60 minutes",
      calories: 800,
      instructions: "Взять утку, положить в духовку и съесть с духовкой",
      ingredients: [{ id: ingredientId, measure: "300 g" }]
    },
    headers: {Authorization: `Bearer ${accessToken}`}
  });
  expect(response.status()).toBe(201);
  const body = await response.json();
  recipeId = body.data.id;
});
test.describe("Скоуп избранных", () => {
  test("Добавление рецепта в избранное", async ({request}) => {
    const response = await request.post(`recipes/favorites/${recipeId}`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    expect(response.status()).toBe(200);
  });
  test("Добавдение несуществующего рецепта в избранное", async ({request}) => {
    const response = await request.post("recipes/favorites/171717", {
        headers: {Authorization: `Bearer ${accessToken}`}
      }
    );
    expect(response.status()).toBe(404);
  });
  test("Удаление рецепта из избранного", async ({request}) => {
    await request.post(`recipes/favorites/${recipeId}`, {
      headers: {Authorization: `Bearer ${accessToken}`}
    });
    const response = await request.delete(`recipes/favorites/${recipeId}`, {
      headers: {Authorization: `Bearer ${accessToken}`}
    });
    expect(response.status()).toBe(204);
  });
  test("Удаление рецепта из избранного без токена", async ({request}) => {
    const response = await request.delete("recipes/favorites/171717");
    expect(response.status()).toBe(401);
  });
});