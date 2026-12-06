import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useForm } from '../hooks/useForm';
import { createOrder } from '../services/api';
import { formatCurrency } from '../utils/currency';
import { validateCheckoutForm } from '../utils/validation';
import styles from './CheckoutPage.module.css';

const INITIAL_VALUES = {
  name: '',
  email: '',
  phone: '',
  address: '',
  pickupTime: '',
};

export default function CheckoutPage() {
  const { items, subtotal, tax, total, clearCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState('');

  const {
    errors,
    touched,
    isSubmitting,
    handleSubmit,
    getFieldProps,
  } = useForm({
    initialValues: INITIAL_VALUES,
    validate: validateCheckoutForm,
    onSubmit: async (formValues) => {
      setSubmitError('');

      const orderPayload = {
        customer: {
          name: formValues.name.trim(),
          email: formValues.email.trim(),
          phone: formValues.phone.trim(),
          address: formValues.address.trim(),
          pickupTime: formValues.pickupTime || 'ASAP',
        },
        items: items.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        subtotal,
        tax,
        total,
        status: 'Confirmed',
        createdAt: new Date().toISOString(),
      };

      try {
        const createdOrder = await createOrder(orderPayload);
        clearCart();
        showToast('Order placed successfully!');
        navigate(`/order/${createdOrder.id}`, {
          state: { order: createdOrder },
        });
      } catch (err) {
        // Cart is intentionally preserved if API fails
        setSubmitError(
          err?.message ||
            'Unable to place order right now. Your cart items have been preserved.'
        );
      }
    },
  });

  if (items.length === 0) {
    return (
      <section className="page-section" aria-labelledby="checkout-empty-heading">
        <div className="container">
          <div className={styles.emptyCard}>
            <h1 id="checkout-empty-heading">Checkout</h1>
            <p>
              Your cart is empty. Add coffee items before proceeding to
              checkout.
            </p>
            <Link to="/menu" className="btn">
              Browse Menu
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section" aria-labelledby="checkout-heading">
      <div className="container">
        <div className="section-title">
          <h1 id="checkout-heading">Checkout</h1>
          <p>Enter your details to place your Nimbus Coffee order.</p>
        </div>

        <div className={styles.layout}>
          <form
            className={styles.formCard}
            onSubmit={handleSubmit}
            noValidate
            aria-label="Checkout details form"
          >
            <h2>Customer Details</h2>

            {submitError && (
              <div
                className={`alert-banner alert-banner--error ${styles.submitError}`}
                role="alert"
              >
                <span>{submitError}</span>
              </div>
            )}

            <div className={styles.formGroup}>
              <label htmlFor="checkout-name">Customer Name *</label>
              <input
                id="checkout-name"
                type="text"
                placeholder="Enter your full name"
                {...getFieldProps('name', 'checkout-name-error')}
              />
              <small id="checkout-name-error" className={styles.errorText}>
                {touched.name && errors.name ? errors.name : ''}
              </small>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="checkout-email">Email *</label>
              <input
                id="checkout-email"
                type="email"
                placeholder="you@example.com"
                {...getFieldProps('email', 'checkout-email-error')}
              />
              <small id="checkout-email-error" className={styles.errorText}>
                {touched.email && errors.email ? errors.email : ''}
              </small>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="checkout-phone">Phone (10 digits) *</label>
              <input
                id="checkout-phone"
                type="tel"
                placeholder="9876543210"
                {...getFieldProps('phone', 'checkout-phone-error')}
              />
              <small id="checkout-phone-error" className={styles.errorText}>
                {touched.phone && errors.phone ? errors.phone : ''}
              </small>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="checkout-address">Address *</label>
              <textarea
                id="checkout-address"
                placeholder="Enter your street, area, and city"
                rows={3}
                {...getFieldProps('address', 'checkout-address-error')}
              />
              <small id="checkout-address-error" className={styles.errorText}>
                {touched.address && errors.address ? errors.address : ''}
              </small>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="checkout-pickup-time">
                Preferred Pickup Time (Optional)
              </label>
              <input
                id="checkout-pickup-time"
                type="time"
                {...getFieldProps('pickupTime', 'checkout-pickup-error')}
              />
            </div>

            <button
              type="submit"
              className={`btn ${styles.submitBtn}`}
              disabled={isSubmitting}
            >
              {isSubmitting
                ? 'Placing Order...'
                : `Place Order (${formatCurrency(total)})`}
            </button>
          </form>

          <aside className={styles.summaryCard} aria-label="Checkout summary">
            <h2>Order Summary</h2>
            <ul className={styles.summaryList}>
              {items.map((item) => (
                <li key={item.id} className={styles.summaryItem}>
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <strong>{formatCurrency(item.price * item.quantity)}</strong>
                </li>
              ))}
            </ul>

            <div className={styles.totals}>
              <div className={styles.totalRow}>
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className={styles.totalRow}>
                <span>Tax (5% GST)</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <div className={`${styles.totalRow} ${styles.finalRow}`}>
                <span>Total</span>
                <strong>{formatCurrency(total)}</strong>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
