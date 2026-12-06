import { useToast } from '../context/ToastContext';
import styles from './Toast.module.css';

export default function Toast() {
  const { toast, dismissToast } = useToast();

  if (!toast) {
    return null;
  }

  return (
    <div
      key={toast.id}
      className={`${styles.toast} ${
        toast.variant === 'error' ? styles.toastError : styles.toastSuccess
      } toast-enter`}
      role="status"
      aria-live="polite"
    >
      <span>{toast.message}</span>
      <button
        type="button"
        className={styles.closeBtn}
        onClick={dismissToast}
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}
