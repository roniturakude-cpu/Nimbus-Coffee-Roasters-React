import { Link } from 'react-router-dom';
import { BRAND } from '../utils/constants';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brandCol}>
          <h2 className={styles.wordmark}>{BRAND.wordmark}</h2>
          <p className={styles.tagline}>{BRAND.tagline}</p>
          <p className={styles.description}>{BRAND.description}</p>
        </div>

        <nav className={styles.col} aria-label="Footer navigation">
          <h3>Explore</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/menu">Coffee Menu</Link>
            </li>
            <li>
              <Link to="/orders">Order History</Link>
            </li>
            <li>
              <Link to="/cart">Shopping Cart</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
          </ul>
        </nav>

        <div className={styles.col}>
          <h3>Visit &amp; Contact</h3>
          <p>{BRAND.address}</p>
          <p>
            <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}>{BRAND.phone}</a>
          </p>
          <p>
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
          </p>
          <div className={styles.socialIcons} aria-label="Social media">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
            >
              Twitter
            </a>
          </div>
        </div>
      </div>

      <div className={`container ${styles.bottomBar}`}>
        <p>© 2026 {BRAND.name}. All Rights Reserved.</p>

        {/* Preserved CSS-only tooltip easter egg from Task 3 */}
        <div className={styles.tooltip} tabIndex={0}>
          <span className={styles.tooltipTrigger}>☕ Roaster&apos;s Note</span>
          <span className={styles.tooltipText} role="tooltip">
            {BRAND.easterEggTooltip}
          </span>
        </div>
      </div>
    </footer>
  );
}
