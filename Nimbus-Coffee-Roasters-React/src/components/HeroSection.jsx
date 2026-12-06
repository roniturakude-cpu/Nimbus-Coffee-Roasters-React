import { Link } from 'react-router-dom';
import heroCoffee from '../assets/hero-coffee.jpeg';
import { BRAND } from '../utils/constants';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>{BRAND.subtitle}</p>
          <h1 id="hero-heading" className={styles.title}>
            {BRAND.tagline}
          </h1>
          <p className={styles.description}>{BRAND.description}</p>
          <div className={styles.actions}>
            <Link to="/menu" className="btn">
              Explore Menu
            </Link>
            <a href="#visit" className="btn btn-outline">
              Visit Us
            </a>
          </div>
        </div>

        <div className={styles.media}>
          <img
            src={heroCoffee}
            alt="Freshly brewed cup of specialty coffee at Nimbus Coffee Roasters"
            className={styles.image}
          />
        </div>
      </div>
    </section>
  );
}
