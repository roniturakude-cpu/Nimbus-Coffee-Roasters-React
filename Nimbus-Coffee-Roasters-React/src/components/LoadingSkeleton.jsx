import styles from './LoadingSkeleton.module.css';

export function ProductGridSkeleton({ count = 6 }) {
  return (
    <div
      className={styles.grid}
      role="status"
      aria-label="Loading coffee menu"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={styles.card}>
          <div className={`${styles.image} skeleton-shimmer`} />
          <div className={styles.body}>
            <div className={`${styles.badge} skeleton-shimmer`} />
            <div className={`${styles.title} skeleton-shimmer`} />
            <div className={`${styles.line} skeleton-shimmer`} />
            <div className={`${styles.lineShort} skeleton-shimmer`} />
            <div className={`${styles.button} skeleton-shimmer`} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div
      className={styles.detail}
      role="status"
      aria-label="Loading product details"
    >
      <div className={`${styles.detailImage} skeleton-shimmer`} />
      <div className={styles.detailBody}>
        <div className={`${styles.badge} skeleton-shimmer`} />
        <div className={`${styles.title} skeleton-shimmer`} />
        <div className={`${styles.line} skeleton-shimmer`} />
        <div className={`${styles.line} skeleton-shimmer`} />
        <div className={`${styles.lineShort} skeleton-shimmer`} />
        <div className={`${styles.button} skeleton-shimmer`} />
      </div>
    </div>
  );
}
