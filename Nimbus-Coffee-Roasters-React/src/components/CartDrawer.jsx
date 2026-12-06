import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/currency';
import styles from './CartDrawer.module.css';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function CartDrawer() {
  const {
    items,
    subtotal,
    tax,
    total,
    isDrawerOpen,
    closeDrawer,
    setItemQty,
    removeItem,
  } = useCart();

  const drawerRef = useRef(null);
  const closeBtnRef = useRef(null);
  const navigate = useNavigate();

  // Move focus into the drawer when it opens
  useEffect(() => {
    if (isDrawerOpen && closeBtnRef.current) {
      closeBtnRef.current.focus();
    }
  }, [isDrawerOpen]);

  // Focus trap and Escape-to-close keyboard handling
  useEffect(() => {
    if (!isDrawerOpen) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeDrawer();
        return;
      }

      if (event.key !== 'Tab' || !drawerRef.current) {
        return;
      }

      const focusables = drawerRef.current.querySelectorAll(FOCUSABLE_SELECTOR);
      if (focusables.length === 0) {
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  const handleGoTo = (path) => {
    closeDrawer();
    navigate(path);
  };

  return (
    <>
      <div
        className={`${styles.overlay} ${isDrawerOpen ? styles.overlayOpen : ''}`}
        onClick={closeDrawer}
        aria-hidden="true"
      />

      <aside
        ref={drawerRef}
        className={`${styles.drawer} ${isDrawerOpen ? styles.drawerOpen : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart drawer"
        aria-hidden={!isDrawerOpen}
      >
        <div className={styles.header}>
          <h2>Your Cart</h2>
          <button
            ref={closeBtnRef}
            type="button"
            className={styles.closeBtn}
            onClick={closeDrawer}
            aria-label="Close cart drawer"
            tabIndex={isDrawerOpen ? 0 : -1}
          >
            ×
          </button>
        </div>

        <div className={styles.body}>
          {items.length === 0 ? (
            <div className={styles.empty}>
              <p className={styles.emptyIcon} aria-hidden="true">
                ☕
              </p>
              <p>Your cart is empty.</p>
              <p className={styles.emptySubtext}>
                Add some freshly roasted coffee to get started.
              </p>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => handleGoTo('/menu')}
                tabIndex={isDrawerOpen ? 0 : -1}
              >
                Explore Menu
              </button>
            </div>
          ) : (
            <ul className={styles.itemList}>
              {items.map((item) => (
                <li key={item.id} className={styles.item}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className={styles.itemImage}
                  />
                  <div className={styles.itemDetails}>
                    <Link
                      to={`/menu/${item.id}`}
                      onClick={closeDrawer}
                      className={styles.itemName}
                      tabIndex={isDrawerOpen ? 0 : -1}
                    >
                      {item.name}
                    </Link>
                    <p className={styles.itemPrice}>
                      {formatCurrency(item.price)} each
                    </p>
                    <div className={styles.controls}>
                      <button
                        type="button"
                        className={styles.qtyBtn}
                        onClick={() => setItemQty(item.id, item.quantity - 1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        tabIndex={isDrawerOpen ? 0 : -1}
                      >
                        −
                      </button>
                      <span className={styles.qtyValue}>{item.quantity}</span>
                      <button
                        type="button"
                        className={styles.qtyBtn}
                        onClick={() => setItemQty(item.id, item.quantity + 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        tabIndex={isDrawerOpen ? 0 : -1}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        className={styles.removeBtn}
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                        tabIndex={isDrawerOpen ? 0 : -1}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={styles.footer}>
          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Tax (5% GST)</span>
            <span>{formatCurrency(tax)}</span>
          </div>
          <div className={`${styles.summaryRow} ${styles.totalRow}`}>
            <span>Total</span>
            <strong>{formatCurrency(total)}</strong>
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => handleGoTo('/cart')}
              tabIndex={isDrawerOpen ? 0 : -1}
            >
              View Cart
            </button>
            <button
              type="button"
              className="btn btn-sm"
              disabled={items.length === 0}
              onClick={() => handleGoTo('/checkout')}
              tabIndex={isDrawerOpen ? 0 : -1}
            >
              Checkout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
