import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { BRAND } from '../utils/constants';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/orders', label: 'Orders' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const { itemCount, openDrawer } = useCart();
  const { isDarkMode, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const cartButtonRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  return (
    <header className={styles.header}>
      <nav className={styles.navbar} aria-label="Primary navigation">
        <Link to="/" className={styles.logo}>
          <span className={styles.logoMark} aria-hidden="true">
            ☕
          </span>
          <span className={styles.logoText}>{BRAND.wordmark}</span>
        </Link>

        <button
          type="button"
          className={styles.menuToggle}
          aria-expanded={mobileMenuOpen}
          aria-controls="primary-nav-links"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
        </button>

        <ul
          id="primary-nav-links"
          className={`${styles.navLinks} ${
            mobileMenuOpen ? styles.navLinksOpen : ''
          }`}
        >
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className={styles.navActions}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={toggleTheme}
            aria-label={
              isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={isDarkMode ? 'Light mode' : 'Dark mode'}
          >
            <span aria-hidden="true">{isDarkMode ? '☀️' : '🌙'}</span>
          </button>

          <button
            ref={cartButtonRef}
            type="button"
            className={styles.cartButton}
            onClick={() => openDrawer(cartButtonRef.current)}
            aria-label={`Open shopping cart, ${itemCount} ${
              itemCount === 1 ? 'item' : 'items'
            }`}
          >
            <span aria-hidden="true">🛒</span>
            <span className={styles.cartBadge} data-testid="cart-badge">
              {itemCount}
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
