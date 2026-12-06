import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/currency';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { showToast } = useToast();

  const handleAdd = () => {
    addItem(product, 1);
    showToast(`${product.name} added to cart!`);
  };

  return (
    <article className={styles.card}>
      <Link to={`/menu/${product.id}`} className={styles.imageLink}>
        <img
          src={product.image}
          alt={product.name}
          className={styles.image}
          loading="lazy"
        />
      </Link>

      <div className={styles.content}>
        <span className={styles.category}>{product.category}</span>

        <h3 className={styles.title}>
          <Link to={`/menu/${product.id}`}>{product.name}</Link>
        </h3>

        <p className={styles.description}>{product.description}</p>

        <div className={styles.bottom}>
          <span className={styles.price}>{formatCurrency(product.price)}</span>
          <div className={styles.actions}>
            <Link
              to={`/menu/${product.id}`}
              className={styles.detailsLink}
            >
              Details
            </Link>
            <button
              type="button"
              className={styles.addBtn}
              onClick={handleAdd}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
