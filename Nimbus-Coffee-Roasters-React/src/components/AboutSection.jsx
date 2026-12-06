import { Link } from 'react-router-dom';
import shopCoffee from '../assets/shop-coffee.jpeg';
import styles from './AboutSection.module.css';

export default function AboutSection({ showHeadingAsH1 = false }) {
  const Heading = showHeadingAsH1 ? 'h1' : 'h2';

  return (
    <section
      id="about"
      className={`page-section ${styles.about}`}
      aria-labelledby="about-heading"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.media}>
          <img
            src={shopCoffee}
            alt="Warm interior of Nimbus Coffee Roasters coffee shop"
            className={styles.image}
          />
        </div>

        <div className={styles.content}>
          <Heading id="about-heading" className={styles.heading}>
            About Nimbus Coffee
          </Heading>
          <p>
            At Nimbus Coffee Roasters, we believe every cup tells a story. We
            carefully select premium coffee beans from trusted farms and roast
            them to perfection to deliver a rich and unforgettable coffee
            experience.
          </p>
          <p>
            Whether you&apos;re stopping by for your morning espresso or
            relaxing with friends over a cappuccino, our warm atmosphere and
            handcrafted beverages make every visit special.
          </p>
          <Link to="/menu" className="btn">
            View Our Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
