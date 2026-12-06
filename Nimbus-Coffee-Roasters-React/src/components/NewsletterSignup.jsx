import { useState } from 'react';
import { validateEmail } from '../utils/validation';
import { useToast } from '../context/ToastContext';
import styles from './NewsletterSignup.module.css';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState('');
  const { showToast } = useToast();

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    setSubscribedEmail(email.trim());
    setEmail('');
    showToast('Subscribed to the Nimbus Coffee newsletter!');
  };

  return (
    <section
      id="newsletter"
      className={styles.section}
      aria-labelledby="newsletter-heading"
    >
      <div className="container">
        <h2 id="newsletter-heading" className={styles.heading}>
          Subscribe to Our Newsletter
        </h2>
        <p className={styles.subtext}>
          Get the latest updates, special offers, and new seasonal coffee
          launches delivered to your inbox.
        </p>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            placeholder="Enter your email"
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? 'newsletter-error' : undefined}
            className={styles.input}
          />
          <button type="submit" className={styles.button}>
            Subscribe
          </button>
        </form>

        {error && (
          <p id="newsletter-error" className={styles.error} role="alert">
            {error}
          </p>
        )}

        {subscribedEmail && (
          <p className={styles.success} role="status">
            Welcome aboard! Updates will be sent to {subscribedEmail}.
          </p>
        )}
      </div>
    </section>
  );
}
