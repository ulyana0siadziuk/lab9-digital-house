const { test, expect } = require("@playwright/test");

const mockProducts = [
  {
    _id: "1",
    name: "Умный дом. Базовый курс",
    price: 29,
    imageUrl: "/images/book.jpeg",
    description: "Электронная книга по сценариям освещения и климата.",
    rating: 4.2,
    inStock: true,
    stock: 18,
  },
];

test.describe("Добавление в корзину", () => {
  test("каталог → В корзину → товар отображается в корзине", async ({
    page,
  }) => {
    // Мок API из ЛР №8 для стабильности E2E
    await page.route("**/api/products**", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(mockProducts),
      });
    });

    await page.goto("/products");
    await expect(page.getByRole("heading", { name: "Каталог товаров" })).toBeVisible();

    await page.getByTestId("add-to-cart-1").click();
    await page.getByTestId("nav-cart").click();

    await expect(page).toHaveURL(/\/cart/);
    await expect(page.getByTestId("cart-list")).toBeVisible();
    await expect(page.getByTestId("cart-item-1")).toBeVisible();
    await expect(page.getByTestId("cart-item-title")).toHaveText(
      "Умный дом. Базовый курс",
    );
  });
});
