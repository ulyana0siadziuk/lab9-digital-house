import { cartReducer, initialCartState } from "@/lib/cartReducer.js";

describe("cartReducer", () => {
  const sampleProduct = {
    id: "1",
    title: "Умный дом. Базовый курс",
    price: 29,
    image: "/images/book.jpeg",
  };

  it("добавляет новый товар в пустую корзину", () => {
    const next = cartReducer(initialCartState, {
      type: "ADD_ITEM",
      payload: { ...sampleProduct, quantity: 1 },
    });

    expect(next.items).toHaveLength(1);
    expect(next.items[0]).toMatchObject({
      id: "1",
      title: "Умный дом. Базовый курс",
      price: 29,
      quantity: 1,
    });
  });

  it("увеличивает quantity, если товар уже есть в корзине", () => {
    const state = {
      items: [{ ...sampleProduct, quantity: 1 }],
    };

    const next = cartReducer(state, {
      type: "ADD_ITEM",
      payload: { ...sampleProduct, quantity: 2 },
    });

    expect(next.items).toHaveLength(1);
    expect(next.items[0].quantity).toBe(3);
  });
});
