import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { getProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/currency';
import { DetailSkeleton } from '../components/LoadingSkeleton';
import styles from './ProductDetailPage.module.css';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { showToast } = useToast();

  const {
    data: product,
    loading,
    error,
    refetch,
  } = useFetch(({ signal }) => getProductById(id, { signal }), [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem(product, quantity);
    showToast(`Added ${quantity} × ${product.name} to cart!`);
  };

  if (loading) {
    return (
      <section className="page-section">
        <div className="container">
          <DetailSkeleton />
        </div>
      </section>
    );
  }

  if (error || !product) {
    const isNotFound = error?.toLowerCase().includes('not found');
    return (
      <section className="page-section">
        <div className="container">
          <div className={styles.notFound} role="alert">
            <span className={styles.notFoundIcon} aria-hidden="true">
              ☕
            </span>
            <h1>{isNotFound ? 'Coffee Not Found' : 'Unable to Load Coffee'}</h1>
            <p>
              {error ||
                `We couldn't find a product matching ID "${id}". It may have rotated off the seasonal menu.`}
            </p>
            <div className={styles.notFoundActions}>
              <Link to="/menu" className="btn">
                Back to Menu
              </Link>
              {!isNotFound && (
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={refetch}
                >
                  Retry
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section" aria-labelledby="product-detail-title">
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link to="/menu">← Back to Menu</Link>
        </nav>

        <div className={styles.grid}>
          <div className={styles.imageWrapper}>
            <img
              src={product.image}
              alt={product.name}
              className={styles.image}
            />
          </div>

          <div className={styles.info}>
            <span className={styles.category}>{product.category}</span>
            <h1 id="product-detail-title" className={styles.title}>
              {product.name}
            </h1>
            <p className={styles.price}>{formatCurrency(product.price)}</p>
            <p className={styles.description}>{product.description}</p>

            {(product.roast || product.origin) && (
              <dl className={styles.meta}>
                {product.roast && (
                  <div>
                    <dt>Roast Profile</dt>
                    <dd>{product.roast}</dd>
                  </div>
                )}
                {product.origin && (
                  <div>
                    <dt>Bean Origin</dt>
                    <dd>{product.origin}</dd>
                  </div>
                )}
              </dl>
            )}

            <div className={styles.purchaseRow}>
              <div className={styles.qtyControl}>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className={styles.qtyBtn}
                >
                  −
                </button>
                <span className={styles.qtyValue} aria-live="polite">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className={styles.qtyBtn}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="btn"
                onClick={handleAddToCart}
              >
                Add to Cart — {formatCurrency(product.price * quantity)}
              </button>
            </div>

            <div className={styles.linksRow}>
              <Link to="/cart" className={styles.cartLink}>
                Go to Shopping Cart →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
