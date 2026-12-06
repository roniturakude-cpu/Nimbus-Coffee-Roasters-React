import { useState } from 'react';
import { useForm } from '../hooks/useForm';
import { useToast } from '../context/ToastContext';
import { validateContactForm } from '../utils/validation';
import LocationHours from '../components/LocationHours';
import styles from './ContactPage.module.css';

const INITIAL_VALUES = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

export default function ContactPage() {
  const { showToast } = useToast();
  const [submittedName, setSubmittedName] = useState('');

  const {
    errors,
    touched,
    isSubmitting,
    handleSubmit,
    resetForm,
    getFieldProps,
  } = useForm({
    initialValues: INITIAL_VALUES,
    validate: validateContactForm,
    onSubmit: async (values) => {
      setSubmittedName(values.name.trim());
      resetForm();
      showToast('Message sent! We will get back to you soon.');
    },
  });

  return (
    <>
      <section className="page-section" aria-labelledby="contact-heading">
        <div className="container">
          <div className="section-title">
            <h1 id="contact-heading">Contact Nimbus Coffee</h1>
            <p>
              Questions about our beans, private events, or catering? Send us a
              note below.
            </p>
          </div>

          <div className={styles.formWrapper}>
            {submittedName && (
              <div
                className={`alert-banner alert-banner--success ${styles.successBanner}`}
                role="status"
              >
                <span>
                  Thank you, {submittedName}! Our Nagpur roastery team has
                  received your message.
                </span>
              </div>
            )}

            <form
              className={styles.formCard}
              onSubmit={handleSubmit}
              noValidate
              aria-label="Contact message form"
            >
              <div className={styles.formGroup}>
                <label htmlFor="contact-name">Customer Name *</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Enter your name"
                  {...getFieldProps('name', 'contact-name-error')}
                />
                <small id="contact-name-error" className={styles.errorText}>
                  {touched.name && errors.name ? errors.name : ''}
                </small>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="contact-email">Email *</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  {...getFieldProps('email', 'contact-email-error')}
                />
                <small id="contact-email-error" className={styles.errorText}>
                  {touched.email && errors.email ? errors.email : ''}
                </small>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="contact-phone">Phone (10 digits) *</label>
                <input
                  id="contact-phone"
                  type="tel"
                  placeholder="9876543210"
                  {...getFieldProps('phone', 'contact-phone-error')}
                />
                <small id="contact-phone-error" className={styles.errorText}>
                  {touched.phone && errors.phone ? errors.phone : ''}
                </small>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="contact-message">Message *</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Tell us how we can help..."
                  {...getFieldProps('message', 'contact-message-error')}
                />
                <small id="contact-message-error" className={styles.errorText}>
                  {touched.message && errors.message ? errors.message : ''}
                </small>
              </div>

              <button
                type="submit"
                className={`btn ${styles.submitBtn}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>

      <LocationHours />
    </>
  );
}
