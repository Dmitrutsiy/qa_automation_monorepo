import { test, expect } from "@playwright/test";
import { API_baseURL } from "../data/API_baseURL";
test.use({ baseURL: API_baseURL });
test.describe("API get тесты", () => {
  test("Возврат списка категорий", async ({ request }) => {
    const response = await request.get("categories");
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.status).toBe(200);
    expect(body.message).toBe("Successfully found categories");
    expect(Array.isArray(body.data)).toBeTruthy();
  });
  test("Неизвестный путь categories возвращает 404", async ({ request }) => {
    const response = await request.get("categories/unknown");
    expect(response.status()).toBe(404);
    const body = await response.json();
    expect(body.status).toBe(404);
    expect(body.message).toBe("NotFoundError");
  });
  test("Неподдерживаемый метод POST для categories возвращает 404", async ({ request }) => {
    const response = await request.post("categories");
    expect(response.status()).toBe(404);
    const body = await response.json();
    expect(body.status).toBe(404);
    expect(body.message).toBe("NotFoundError");
  });
  test("Возврат списка ингредиентов", async ({ request }) => {
    const response = await request.get("ingredients");
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.status).toBe(200);
    expect(body.message).toBe("Successfully found ingredients");
    expect(Array.isArray(body.data)).toBeTruthy();
  });
  test("Неизвестный путь ingredients возвращает 404", async ({ request }) => {
    const response = await request.get("ingredients/unknown");
    expect(response.status()).toBe(404);
    const body = await response.json();
    expect(body.status).toBe(404);
    expect(body.message).toBe("NotFoundError");
  });
  test("Неподдерживаемый метод POST для ingredients возвращает 404", async ({ request }) => {
    const response = await request.post("ingredients");
    expect(response.status()).toBe(404);
    const body = await response.json();
    expect(body.status).toBe(404);
    expect(body.message).toBe("NotFoundError");
  });
});