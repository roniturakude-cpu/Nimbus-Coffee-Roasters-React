import { CART_ACTIONS, cartReducer } from '../context/cartReducer';
import { calculateCartTotals } from '../utils/currency';

const ESPRESSO = {
  id: 1,
  name: 'Espresso',
  price: 120,
  image: '/images/espresso.jpeg',
  category: 'Espresso Bar',
};

const LATTE = {
  id: 3,
  name: 'Latte',
  price: 160,
  image: '/images/latte.jpeg',
  category: 'Espresso Bar',
};

describe('cartReducer & cart actions', () => {
  it('adds a new product with ADD_ITEM', () => {
    const nextState = cartReducer([], {
      type: CART_ACTIONS.ADD_ITEM,
      payload: { product: ESPRESSO, quantity: 1 },
    });

    expect(nextState).toHaveLength(1);
    expect(nextState[0]).toMatchObject({
      id: 1,
      name: 'Espresso',
      price: 120,
      quantity: 1,
    });
  });

  it('increments quantity when adding an existing product with ADD_ITEM', () => {
    const initial = [{ ...ESPRESSO, quantity: 1 }];
    const nextState = cartReducer(initial, {
      type: CART_ACTIONS.ADD_ITEM,
      payload: { product: ESPRESSO, quantity: 2 },
    });

    expect(nextState).toHaveLength(1);
    expect(nextState[0].quantity).toBe(3);
  });

  it('updates item quantity with SET_QTY and removes when quantity <= 0', () => {
    const initial = [
      { ...ESPRESSO, quantity: 2 },
      { ...LATTE, quantity: 1 },
    ];

    const updated = cartReducer(initial, {
      type: CART_ACTIONS.SET_QTY,
      payload: { id: 1, quantity: 4 },
    });
    expect(updated[0].quantity).toBe(4);

    const removed = cartReducer(updated, {
      type: CART_ACTIONS.SET_QTY,
      payload: { id: 1, quantity: 0 },
    });
    expect(removed).toHaveLength(1);
    expect(removed[0].id).toBe(3);
  });

  it('removes a product with REMOVE_ITEM', () => {
    const initial = [
      { ...ESPRESSO, quantity: 1 },
      { ...LATTE, quantity: 1 },
    ];
    const nextState = cartReducer(initial, {
      type: CART_ACTIONS.REMOVE_ITEM,
      payload: { id: 1 },
    });

    expect(nextState).toHaveLength(1);
    expect(nextState[0].id).toBe(3);
  });

  it('clears all items with CLEAR', () => {
    const initial = [{ ...ESPRESSO, quantity: 2 }];
    const nextState = cartReducer(initial, { type: CART_ACTIONS.CLEAR });
    expect(nextState).toEqual([]);
  });

  it('derives subtotal, 5% tax, and final total accurately', () => {
    const items = [
      { ...ESPRESSO, quantity: 2 }, // 240
      { ...LATTE, quantity: 1 }, // 160 -> subtotal 400
    ];

    const totals = calculateCartTotals(items, 0.05);
    expect(totals).toEqual({
      itemCount: 3,
      subtotal: 400,
      tax: 20,
      total: 420,
    });
  });
});
