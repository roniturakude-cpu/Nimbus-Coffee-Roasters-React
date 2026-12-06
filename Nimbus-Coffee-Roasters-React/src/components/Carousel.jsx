import { useCallback, useEffect, useState } from 'react';
import styles from './Carousel.module.css';

/**
 * Reusable accessible Carousel with auto-rotation, prev/next buttons,
 * dot indicators, pause on hover/focus, and keyboard arrow support.
 */
export default function Carousel({
  items,
  renderItem,
  label = 'Customer testimonials',
  intervalMs = 5000,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = items.length;

  const goToSlide = useCallback(
    (index) => {
      if (count === 0) return;
      const wrapped = ((index % count) + count) % count;
      setCurrentIndex(wrapped);
    },
    [count]
  );

  const goNext = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const goPrev = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  useEffect(() => {
    if (isPaused || count <= 1) {
      return undefined;
    }

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % count);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isPaused, count, intervalMs]);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsPaused(false);
    }
  };

  if (count === 0) {
    return null;
  }

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.viewport}>
        <div
          className={styles.track}
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          aria-live="polite"
        >
          {items.map((item, index) => (
            <div
              key={item.id ?? index}
              className={styles.slide}
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${index + 1} of ${count}`}
              aria-hidden={index !== currentIndex}
            >
              {renderItem(item, index === currentIndex)}
            </div>
          ))}
        </div>
      </div>

      {count > 1 && (
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.navBtn}
            onClick={goPrev}
            aria-label="Previous testimonial"
          >
            ←
          </button>

          <div className={styles.dots} role="tablist" aria-label="Choose slide">
            {items.map((item, index) => (
              <button
                key={item.id ?? index}
                type="button"
                role="tab"
                aria-selected={index === currentIndex}
                aria-label={`Go to slide ${index + 1}`}
                className={`${styles.dot} ${
                  index === currentIndex ? styles.dotActive : ''
                }`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>

          <button
            type="button"
            className={styles.navBtn}
            onClick={goNext}
            aria-label="Next testimonial"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
