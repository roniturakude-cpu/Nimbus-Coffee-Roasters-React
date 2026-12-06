import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { useDebounce } from '../hooks/useDebounce';
import { getProducts, IS_STATIC_FALLBACK } from '../services/api';
import { CATEGORIES } from '../utils/constants';
import ProductCard from '../components/ProductCard';
import { ProductGridSkeleton } from '../components/LoadingSkeleton';
import styles from './MenuPage.module.css';

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlQuery = searchParams.get('q') || '';
  const urlCategory = searchParams.get('category') || 'All';
  const urlSort = searchParams.get('sort') || 'featured';

  const [searchText, setSearchText] = useState(urlQuery);
  const debouncedSearch = useDebounce(searchText, 300);

  const { data: products, loading, error, refetch } = useFetch(getProducts, []);

  // Keep local input synced if URL changes via browser back/forward
  useEffect(() => {
    setSearchText(urlQuery);
  }, [urlQuery]);

  // Update ?q= in URL when debounced search changes
  useEffect(() => {
    const trimmed = debouncedSearch.trim();
    if (trimmed === urlQuery) return;

    const next = new URLSearchParams(searchParams);
    if (trimmed) {
      next.set('q', trimmed);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  }, [debouncedSearch, searchParams, setSearchParams, urlQuery]);

  const handleCategoryChange = (category) => {
    const next = new URLSearchParams(searchParams);
    if (category && category !== 'All') {
      next.set('category', category);
    } else {
      next.delete('category');
    }
    setSearchParams(next);
  };

  const handleSortChange = (event) => {
    const value = event.target.value;
    const next = new URLSearchParams(searchParams);
    if (value && value !== 'featured') {
      next.set('sort', value);
    } else {
      next.delete('sort');
    }
    setSearchParams(next);
  };

  const handleResetFilters = () => {
    setSearchText('');
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    if (!Array.isArray(products)) return [];

    const query = urlQuery.trim().toLowerCase();

    const filtered = products.filter((item) => {
      const matchesCategory =
        urlCategory === 'All' || item.category === urlCategory;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });

    const sorted = [...filtered];
    switch (urlSort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return sorted;
  }, [products, urlCategory, urlQuery, urlSort]);

  const hasActiveFilters =
    Boolean(urlQuery) || urlCategory !== 'All' || urlSort !== 'featured';

  return (
    <section className="page-section" aria-labelledby="menu-page-heading">
      <div className="container">
        <div className="section-title">
          <h1 id="menu-page-heading">Our Coffee Menu</h1>
          <p>
            Freshly brewed espresso classics, slow-steeped cold brews, and
            small-batch beans.
          </p>
        </div>

        {IS_STATIC_FALLBACK && (
          <div className={`alert-banner ${styles.notice}`} role="note">
            <span>
              Viewing static catalog mode. Menu browsing and cart work offline;
              start <code>json-server</code> locally for live order storage.
            </span>
          </div>
        )}

        <div className={styles.controlsBar}>
          <div className={styles.searchGroup}>
            <label htmlFor="menu-search" className="sr-only">
              Search coffee products
            </label>
            <input
              id="menu-search"
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search espresso, cold brew, beans..."
              className={styles.searchInput}
            />
          </div>

          <div className={styles.sortGroup}>
            <label htmlFor="menu-sort" className={styles.sortLabel}>
              Sort by:
            </label>
            <select
              id="menu-sort"
              value={urlSort}
              onChange={handleSortChange}
              className={styles.sortSelect}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>

        <div
          className={styles.categories}
          role="group"
          aria-label="Filter by coffee category"
        >
          {CATEGORIES.map((category) => {
            const isSelected = urlCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleCategoryChange(category)}
                className={`${styles.categoryBtn} ${
                  isSelected ? styles.categoryBtnActive : ''
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {loading && <ProductGridSkeleton count={8} />}

        {error && (
          <div className="alert-banner alert-banner--error" role="alert">
            <span>{error}</span>
            <button type="button" className="btn btn-sm" onClick={refetch}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <div className={styles.emptyState}>
            <p className={styles.emptyIcon} aria-hidden="true">
              ☕
            </p>
            <h2>No coffee items match your search</h2>
            <p>Try clearing your filters or searching for another brew.</p>
            {hasActiveFilters && (
              <button
                type="button"
                className="btn btn-sm"
                onClick={handleResetFilters}
              >
                Reset Filters
              </button>
            )}
          </div>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <>
            <p className={styles.resultsCount}>
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>
            <div className={styles.grid}>
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
