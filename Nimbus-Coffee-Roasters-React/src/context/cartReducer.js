export const CART_ACTIONS = {
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  SET_QTY: 'SET_QTY',
  CLEAR: 'CLEAR',
};

/**
 * Pure reducer managing cart items array.
 * Derived totals (subtotal, tax, total) are computed in selectors/context, never stored here.
 */
export function cartReducer(state, action) {
  switch (action.type) {
    case CART_ACTIONS.ADD_ITEM: {
      const { product, quantity = 1 } = action.payload;
      const safeQty = Math.max(1, Number(quantity) || 1);
      const existingIndex = state.findIndex(
        (item) => String(item.id) === String(product.id)
      );

      if (existingIndex !== -1) {
        return state.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + safeQty }
            : item
        );
      }

      return [
        ...state,
        {
          id: product.id,
          name: product.name,
          price: Number(product.price),
          image: product.image,
          category: product.category,
          quantity: safeQty,
        },
      ];
    }

    case CART_ACTIONS.REMOVE_ITEM: {
      const { id } = action.payload;
      return state.filter((item) => String(item.id) !== String(id));
    }

    case CART_ACTIONS.SET_QTY: {
      const { id, quantity } = action.payload;
      const numericQty = Number(quantity);

      if (!Number.isFinite(numericQty) || numericQty <= 0) {
        return state.filter((item) => String(item.id) !== String(id));
      }

      return state.map((item) =>
        String(item.id) === String(id)
          ? { ...item, quantity: Math.floor(numericQty) }
          : item
      );
    }

    case CART_ACTIONS.CLEAR:
      return [];

    default:
      return state;
  }
}
