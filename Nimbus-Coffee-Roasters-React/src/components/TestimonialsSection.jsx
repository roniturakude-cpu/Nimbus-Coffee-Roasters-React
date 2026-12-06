import Carousel from './Carousel';
import { TESTIMONIALS } from '../utils/constants';
import styles from './TestimonialsSection.module.css';

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className={`page-section ${styles.section}`}
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <div className="section-title">
          <h2 id="testimonials-heading">What Our Customers Say</h2>
          <p>
            Real experiences from coffee lovers who visit Nimbus Coffee
            Roasters.
          </p>
        </div>

        <Carousel
          items={TESTIMONIALS}
          label="Customer testimonials"
          renderItem={(testimonial) => (
            <article className={styles.card}>
              <p className={styles.quote}>&ldquo;{testimonial.text}&rdquo;</p>
              <h3 className={styles.author}>{testimonial.name}</h3>
              <span className={styles.role}>{testimonial.role}</span>
            </article>
          )}
        />
      </div>
    </section>
  );
}
