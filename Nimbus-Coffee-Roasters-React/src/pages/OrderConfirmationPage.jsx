import { Link, useLocation, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { getOrderById } from '../services/api';
import { formatCurrency } from '../utils/currency';
import { DetailSkeleton } from '../components/LoadingSkeleton';
import styles from './OrderConfirmationPage.module.css';

export default function OrderConfirmationPage() {
  const { id } = useParams();
  const location = useLocation();
  const passedOrder = location.state?.order || null;

  const {
    data: fetchedOrder,
    loading,
    error,
    refetch,
  } = useFetch(
    ({ signal }) => getOrderById(id, { signal }),
    [id],
    { enabled: !passedOrder }
  );

  const order = passedOrder || fetchedOrder;

  if (!passedOrder && loading) {
    return (
      <section className="page-section">
        <div className="container">
          <DetailSkeleton />
        </div>
      </section>
    );
  }

  if (!order && error) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="alert-banner alert-banner--error" role="alert">
            <span>{error}</span>
            <button type="button" className="btn btn-sm" onClick={refetch}>
              Retry
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (!order) {
    return null;
  }

  return (
    <section
      className="page-section"
      aria-labelledby="order-confirmation-heading"
    >
      <div className="container">
        <div className={styles.card}>
          <div className={styles.badge}>Order Confirmed</div>
          <h1 id="order-confirmation-heading" className={styles.heading}>
            Thank you, {order.customer?.name}!
          </h1>
          <p className={styles.subtext}>
            Your Nimbus Coffee order <strong>#{order.id}</strong> has been
            received and is being freshly prepared.
          </p>

          <div className={styles.detailsGrid}>
            <div>
              <h2>Customer Info</h2>
              <p>
                <strong>Name:</strong> {order.customer?.name}
              </p>
              <p>
                <strong>Email:</strong> {order.customer?.email}
              </p>
              <p>
                <strong>Phone:</strong> {order.customer?.phone}
              </p>
              <p>
                <strong>Address:</strong> {order.customer?.address}
              </p>
              {order.customer?.pickupTime && (
                <p>
                  <strong>Pickup Time:</strong> {order.customer.pickupTime}
                </p>
              )}
            </div>

            <div>
              <h2>Ordered Items</h2>
              <ul className={styles.itemList}>
                {order.items?.map((item) => (
                  <li key={item.id}>
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <strong>
                      {formatCurrency(item.price * item.quantity)}
                    </strong>
                  </li>
                ))}
              </ul>

              <div className={styles.totals}>
                <div>
                  <span>Subtotal</span>
                  <span>{formatCurrency(order.subtotal)}</span>
                </div>
                <div>
                  <span>Tax (5% GST)</span>
                  <span>{formatCurrency(order.tax)}</span>
                </div>
                <div className={styles.finalTotal}>
                  <span>Total Paid</span>
                  <strong>{formatCurrency(order.total)}</strong>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            <Link to="/orders" className="btn">
              View Order History
            </Link>
            <Link to="/menu" className="btn btn-outline">
              Order More Coffee
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
