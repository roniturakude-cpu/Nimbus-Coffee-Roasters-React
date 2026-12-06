import { useFetch } from '../hooks/useFetch';
import { getBrewTip } from '../services/api';
import { FALLBACK_BREW_TIP } from '../utils/constants';
import styles from './BrewTip.module.css';

export default function BrewTip() {
  const { data: tip, loading, error, refetch } = useFetch(getBrewTip, []);

  return (
    <section
      id="brew-tip"
      className={`page-section ${styles.section}`}
      aria-labelledby="brew-tip-heading"
    >
      <div className="container">
        <div className={styles.card}>
          <span className={styles.icon} aria-hidden="true">
            ☕
          </span>
          <h2 id="brew-tip-heading" className={styles.heading}>
            Brew Tip of the Day
          </h2>

          {loading ? (
            <p className={styles.tipText} aria-live="polite">
              Loading today&apos;s coffee tip...
            </p>
          ) : (
            <p className={styles.tipText} aria-live="polite">
              {error ? FALLBACK_BREW_TIP : tip || FALLBACK_BREW_TIP}
            </p>
          )}

          {error && (
            <p className={styles.fallbackNote}>
              Showing our roastery&apos;s house tip while offline.
            </p>
          )}

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={refetch}
            disabled={loading}
          >
            {loading ? 'Fetching Tip...' : 'New Tip'}
          </button>
        </div>
      </div>
    </section>
  );
}
