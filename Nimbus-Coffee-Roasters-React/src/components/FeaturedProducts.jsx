import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { getProducts } from '../services/api';
import ProductCard from './ProductCard';
import { ProductGridSkeleton } from './LoadingSkeleton';
import styles from './FeaturedProducts.module.css';

export default function FeaturedProducts() {
  const { data: products, loading, error, refetch } = useFetch(getProducts, []);

  const featured = Array.isArray(products)
    ? products.filter((item) => item.featured).slice(0, 4)
    : [];

  return (
    <section
      className={`page-section ${styles.section}`}
      aria-labelledby="featured-heading"
    >
      <div className="container">
        <div className="section-title">
          <h2 id="featured-heading">Featured Coffee Selection</h2>
          <p>Freshly roasted favorites crafted by our baristas.</p>
        </div>

        {loading && <ProductGridSkeleton count={4} />}

        {error && (
          <div className="alert-banner alert-banner--error" role="alert">
            <span>{error}</span>
            <button type="button" className="btn btn-sm" onClick={refetch}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && featured.length > 0 && (
          <>
            <div className={styles.grid}>
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className={styles.cta}>
              <Link to="/menu" className="btn btn-outline">
                See Full Coffee Menu ({products.length} items)
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
