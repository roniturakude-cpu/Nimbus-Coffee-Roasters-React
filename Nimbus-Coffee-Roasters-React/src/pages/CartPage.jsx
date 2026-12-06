import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/currency';
import styles from './CartPage.module.css';

export default function CartPage() {
  const {
    items,
    subtotal,
    tax,
    total,
    setItemQty,
    removeItem,
    clearCart,
  } = useCart();

  return (
    <section className="page-section" aria-labelledby="cart-page-heading">
      <div className="container">
        <div className="section-title">
          <h1 id="cart-page-heading">Your Cart</h1>
          <p>Review your coffee order before proceeding to checkout.</p>
        </div>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon} aria-hidden="true">
              ☕
            </span>
            <h2>Your cart is currently empty</h2>
            <p>Add some freshly roasted specialty coffee to get started.</p>
            <Link to="/menu" className="btn">
              Browse Coffee Menu
            </Link>
          </div>
        ) : (
          <div className={styles.layout}>
            <div className={styles.itemsCol}>
              <div className={styles.itemsHeader}>
                <span>
                  {items.length} {items.length === 1 ? 'item' : 'items'}
                </span>
                <button
                  type="button"
                  className={styles.clearBtn}
                  onClick={clearCart}
                >
                  Clear Cart
                </button>
              </div>

              <ul className={styles.itemList}>
                {items.map((item) => (
                  <li key={item.id} className={styles.itemCard}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className={styles.itemImage}
                    />
                    <div className={styles.itemInfo}>
                      <Link
                        to={`/menu/${item.id}`}
                        className={styles.itemName}
                      >
                        {item.name}
                      </Link>
                      <p className={styles.itemCategory}>{item.category}</p>
                      <p className={styles.unitPrice}>
                        {formatCurrency(item.price)} each
                      </p>
                    </div>

                    <div className={styles.itemControls}>
                      <div className={styles.qtyGroup}>
                        <button
                          type="button"
                          onClick={() => setItemQty(item.id, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => setItemQty(item.id, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                      </div>

                      <p className={styles.lineTotal}>
                        {formatCurrency(item.price * item.quantity)}
                      </p>

                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <aside className={styles.summaryCard} aria-label="Order summary">
              <h2>Order Summary</h2>
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Tax (5% GST)</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                <span>Final Total</span>
                <strong>{formatCurrency(total)}</strong>
              </div>
              <Link to="/checkout" className={`btn ${styles.checkoutBtn}`}>
                Proceed to Checkout
              </Link>
              <Link to="/menu" className={styles.continueLink}>
                ← Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
