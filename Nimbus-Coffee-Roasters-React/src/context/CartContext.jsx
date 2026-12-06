import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import { CART_ACTIONS, cartReducer } from './cartReducer';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { TAX_RATE } from '../utils/constants';
import { calculateCartTotals } from '../utils/currency';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [persistedItems, setPersistedItems] = useLocalStorage('nimbusCart', []);
  const [items, dispatch] = useReducer(
    cartReducer,
    Array.isArray(persistedItems) ? persistedItems : []
  );

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const triggerElementRef = useRef(null);

  useEffect(() => {
    setPersistedItems(items);
  }, [items, setPersistedItems]);

  const addItem = useCallback((product, quantity = 1) => {
    dispatch({
      type: CART_ACTIONS.ADD_ITEM,
      payload: { product, quantity },
    });
  }, []);

  const removeItem = useCallback((id) => {
    dispatch({
      type: CART_ACTIONS.REMOVE_ITEM,
      payload: { id },
    });
  }, []);

  const setItemQty = useCallback((id, quantity) => {
    dispatch({
      type: CART_ACTIONS.SET_QTY,
      payload: { id, quantity },
    });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: CART_ACTIONS.CLEAR });
  }, []);

  const openDrawer = useCallback((triggerElement = null) => {
    triggerElementRef.current =
      triggerElement || document.activeElement || null;
    setIsDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false);
    const elementToRestore = triggerElementRef.current;
    if (elementToRestore && typeof elementToRestore.focus === 'function') {
      requestAnimationFrame(() => {
        elementToRestore.focus();
      });
    }
  }, []);

  // Derived values calculated from items — never stored in state
  const { itemCount, subtotal, tax, total } = useMemo(
    () => calculateCartTotals(items, TAX_RATE),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      tax,
      total,
      isDrawerOpen,
      addItem,
      removeItem,
      setItemQty,
      clearCart,
      openDrawer,
      closeDrawer,
      dispatch,
    }),
    [
      items,
      itemCount,
      subtotal,
      tax,
      total,
      isDrawerOpen,
      addItem,
      removeItem,
      setItemQty,
      clearCart,
      openDrawer,
      closeDrawer,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
