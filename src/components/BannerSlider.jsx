import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SmartImage from './SmartImage.jsx';
import { IconChevron, IconPause, IconPlay } from './Icons.jsx';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery.js';

/**
 * Accessible fade slider.
 * - Prev/next arrows, clickable dots, swipe on touch, ←/→ keys.
 * - Autoplay (optional) pauses on hover and keyboard focus, stops after any
 *   manual slide change, has a visible Pause/Play control, and is disabled
 *   entirely when the visitor prefers reduced motion.
 */
export default function BannerSlider({ slides, autoplay = { enabled: false, intervalMs: 6000 } }) {
  const count = slides.length;
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [firstBanner, setFirstBanner] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const touch = useRef(null);
  const toggleRef = useRef(null);

  const canAutoplay = autoplay.enabled && !reducedMotion && count > 1;
  const playing = canAutoplay && !userPaused && !hovering;

  const go = useCallback((i) => setIndex(((i % count) + count) % count), [count]);
  // Any manual interaction stops autoplay.
  const userGo = (i) => {
    setUserPaused(true);
    if (i === index) return;
    setFirstBanner(false);
    setDirection(i < index ? -1 : 1);
    go(i);
  };

  useEffect(() => {
    if (!playing) return undefined;
    const t = setTimeout(() => {
      setFirstBanner(false);
      setDirection(1);
      setIndex((i) => (i + 1) % count);
    }, autoplay.intervalMs || 6000);
    return () => clearTimeout(t);
  }, [playing, index, count, autoplay.intervalMs]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); userGo(index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); userGo(index + 1); }
  };

  // Stop rotation when keyboard focus enters the slider (not for mouse clicks on Pause/Play).
  const onFocus = (e) => {
    if (e.target === toggleRef.current) return;
    let keyboard = false;
    try { keyboard = e.target.matches(':focus-visible'); } catch { keyboard = true; }
    if (keyboard) setUserPaused(true);
  };

  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) userGo(dx < 0 ? index + 1 : index - 1);
  };

  return (
    <section
      className="hero"
      data-intro={firstBanner ? 'true' : undefined}
      data-direction={direction < 0 ? 'backward' : 'forward'}
      aria-roledescription="carousel"
      aria-label="Featured banners"
      onKeyDown={onKeyDown}
      onFocus={onFocus}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div
        className="hero__viewport"
        aria-live={playing ? 'off' : 'polite'}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onTouchCancel={() => { touch.current = null; }}
      >
        {slides.map((s, i) => {
          const active = i === index;
          return (
            <div
              key={s.label}
              className={`slide ${active ? 'is-active' : ''}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!active}
            >
              <div className="slide__stage">
                <SmartImage image={s.image} className="slide__media" eager={i === 0} sizes="100vw" />
              </div>
            </div>
          );
        })}
        <div className="hero__curtain" aria-hidden="true">
          <span>Worldnet Computers</span>
        </div>
      </div>

      <div className="hero__toolbar">
        <div className="hero__controls">
          <button type="button" className="icon-btn" onClick={() => userGo(index - 1)} aria-label="Previous slide">
            <IconChevron dir="left" />
          </button>

          <div className="hero__dots">
            {slides.map((s, i) => (
              <button
                key={s.label}
                type="button"
                className={`dot ${i === index ? 'is-active' : ''}`}
                aria-label={`Show slide ${i + 1}: ${s.label}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => userGo(i)}
              >
                <span aria-hidden="true" />
              </button>
            ))}
          </div>

          {canAutoplay && (
            <button
              ref={toggleRef}
              type="button"
              className="icon-btn"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'}
            >
              {userPaused ? <IconPlay /> : <IconPause />}
            </button>
          )}

          <button type="button" className="icon-btn" onClick={() => userGo(index + 1)} aria-label="Next slide">
            <IconChevron dir="right" />
          </button>
        </div>
        {slides[index].button && (
          <Link to={slides[index].button.to} className="btn hero__action">
            {slides[index].button.label}
          </Link>
        )}
      </div>
    </section>
  );
}
