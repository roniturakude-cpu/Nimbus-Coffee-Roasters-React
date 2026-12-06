import { BRAND, OPENING_HOURS } from '../utils/constants';
import styles from './LocationHours.module.css';

export default function LocationHours() {
  return (
    <section
      id="visit"
      className={`page-section ${styles.section}`}
      aria-labelledby="visit-heading"
    >
      <div className="container">
        <div className="section-title">
          <h2 id="visit-heading">Visit Us</h2>
          <p>We&apos;d love to welcome you to {BRAND.name}.</p>
        </div>

        <div className={styles.grid}>
          <div className={styles.infoCard}>
            <h3>Contact Information</h3>
            <p>
              <strong>Address:</strong> {BRAND.address}
            </p>
            <p>
              <strong>Phone:</strong>{' '}
              <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}>
                {BRAND.phone}
              </a>
            </p>
            <p>
              <strong>Email:</strong>{' '}
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            </p>

            <h3 className={styles.hoursTitle}>Opening Hours</h3>
            <ul className={styles.hoursList}>
              {OPENING_HOURS.map((entry) => (
                <li key={entry.days}>
                  <span>{entry.days}</span>
                  <strong>{entry.hours}</strong>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.mapWrapper}>
            <iframe
              title="Nimbus Coffee Roasters Nagpur Location"
              src={BRAND.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
