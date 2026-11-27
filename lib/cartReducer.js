export const initialCartState = {
  items: [],
};

export function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const payload = action.payload;
      const quantityToAdd = payload.quantity || 1;
      const existing = state.items.find((item) => item.id === payload.id);

      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === payload.id
              ? { ...item, quantity: item.quantity + quantityToAdd }
              : item,
          ),
        };
      }

      return {
        ...state,
        items: [
          ...state.items,
          {
            id: payload.id,
            title: payload.title,
            price: payload.price,
            image: payload.image,
            quantity: quantityToAdd,
          },
        ],
      };
    }
    case "CLEAR_CART":
      return initialCartState;
    default:
      return state;
  }
}
