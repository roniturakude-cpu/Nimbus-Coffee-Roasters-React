import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { useToast } from '../context/ToastContext';
import {
  deleteOrder,
  getOrders,
  IS_STATIC_FALLBACK,
  updateOrder,
} from '../services/api';
import { formatCurrency } from '../utils/currency';
import { ProductGridSkeleton } from '../components/LoadingSkeleton';
import styles from './OrdersPage.module.css';

export default function OrdersPage() {
  const {
    data: orders,
    loading,
    error,
    refetch,
    setData: setOrders,
  } = useFetch(getOrders, []);

  const { showToast } = useToast();
  const [actionError, setActionError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const handleCancelOrder = async (orderId) => {
    if (!Array.isArray(orders)) return;

    setActionError('');
    const snapshot = orders;

    // Optimistic UI update
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: 'Cancelled' } : order
      )
    );

    try {
      await updateOrder(orderId, { status: 'Cancelled' });
      showToast(`Order #${orderId} cancelled.`);
    } catch (err) {
      // Rollback optimistic update on API failure
      setOrders(snapshot);
      const message =
        err?.message || `Failed to cancel order #${orderId}. Rolled back.`;
      setActionError(message);
      showToast(message, 'error');
    }
  };

  const handleConfirmDelete = async (orderId) => {
    if (!Array.isArray(orders)) return;

    setActionError('');
    setConfirmDeleteId(null);
    const snapshot = orders;

    // Optimistic UI removal
    setOrders((prev) => prev.filter((order) => order.id !== orderId));

    try {
      await deleteOrder(orderId);
      showToast(`Order #${orderId} deleted.`);
    } catch (err) {
      // Rollback optimistic removal on API failure
      setOrders(snapshot);
      const message =
        err?.message || `Failed to delete order #${orderId}. Rolled back.`;
      setActionError(message);
      showToast(message, 'error');
    }
  };

  const orderList = Array.isArray(orders) ? orders : [];

  return (
    <section className="page-section" aria-labelledby="orders-heading">
      <div className="container">
        <div className="section-title">
          <h1 id="orders-heading">Order History</h1>
          <p>Track, cancel, or manage your Nimbus Coffee orders.</p>
        </div>

        {IS_STATIC_FALLBACK && (
          <div className={`alert-banner ${styles.banner}`} role="note">
            <span>
              Order history requires the local <code>json-server</code> API (
              <code>npm run api</code>). Static deployment runs in read-only
              menu mode.
            </span>
          </div>
        )}

        {actionError && (
          <div
            className={`alert-banner alert-banner--error ${styles.banner}`}
            role="alert"
          >
            <span>{actionError}</span>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setActionError('')}
            >
              Dismiss
            </button>
          </div>
        )}

        {loading && <ProductGridSkeleton count={3} />}

        {error && (
          <div className="alert-banner alert-banner--error" role="alert">
            <span>{error}</span>
            <button type="button" className="btn btn-sm" onClick={refetch}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && orderList.length === 0 && (
          <div className={styles.empty}>
            <span className={styles.emptyIcon} aria-hidden="true">
              🧾
            </span>
            <h2>No orders yet</h2>
            <p>
              Once you place an order, it will appear here with live status and
              management options.
            </p>
            <Link to="/menu" className="btn">
              Order Your First Cup
            </Link>
          </div>
        )}

        {!loading && !error && orderList.length > 0 && (
          <ul className={styles.orderList}>
            {orderList.map((order) => {
              const isCancelled = order.status === 'Cancelled';
              const isConfirming = confirmDeleteId === order.id;

              return (
                <li key={order.id} className={styles.orderCard}>
                  <div className={styles.orderHeader}>
                    <div>
                      <h2>Order #{order.id}</h2>
                      <p className={styles.meta}>
                        Customer: <strong>{order.customer?.name}</strong>
                        {order.createdAt &&
                          ` • ${new Date(order.createdAt).toLocaleString()}`}
                      </p>
                    </div>
                    <span
                      className={`${styles.statusBadge} ${
                        isCancelled
                          ? styles.statusCancelled
                          : styles.statusConfirmed
                      }`}
                    >
                      {order.status || 'Confirmed'}
                    </span>
                  </div>

                  <ul className={styles.itemsList}>
                    {order.items?.map((item) => (
                      <li key={`${order.id}-${item.id}`}>
                        <span>
                          {item.name} × {item.quantity}
                        </span>
                        <span>
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className={styles.orderFooter}>
                    <div className={styles.total}>
                      Total: <strong>{formatCurrency(order.total)}</strong>
                    </div>

                    <div className={styles.actions}>
                      <Link
                        to={`/order/${order.id}`}
                        state={{ order }}
                        className="btn btn-outline btn-sm"
                      >
                        Receipt
                      </Link>

                      {!isCancelled && (
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => handleCancelOrder(order.id)}
                        >
                          Cancel Order
                        </button>
                      )}

                      {!isConfirming ? (
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => setConfirmDeleteId(order.id)}
                        >
                          Delete
                        </button>
                      ) : (
                        <div
                          className={styles.confirmBox}
                          role="group"
                          aria-label={`Confirm deletion of order ${order.id}`}
                        >
                          <span>Delete permanently?</span>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => handleConfirmDelete(order.id)}
                          >
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => setConfirmDeleteId(null)}
                          >
                            Keep
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
