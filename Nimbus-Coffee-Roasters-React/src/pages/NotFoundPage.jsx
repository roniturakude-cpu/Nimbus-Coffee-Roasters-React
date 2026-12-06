import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <section className="page-section" aria-labelledby="not-found-heading">
      <div className="container">
        <div className={styles.card}>
          <span className={styles.code}>404</span>
          <h1 id="not-found-heading">This Cup Ran Dry</h1>
          <p>
            The page you&apos;re looking for doesn&apos;t exist or has moved.
            Let&apos;s get you back to fresh coffee.
          </p>
          <div className={styles.actions}>
            <Link to="/" className="btn">
              Back to Home
            </Link>
            <Link to="/menu" className="btn btn-outline">
              Browse Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
