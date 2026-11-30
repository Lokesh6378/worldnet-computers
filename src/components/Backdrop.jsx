/** Decorative background layer behind a section's content.
 *  On desktop it drifts slightly on scroll (parallax) — see useParallax. */
export default function Backdrop({ variant = 'a' }) {
  return (
    <div className={`backdrop backdrop--${variant}`} aria-hidden="true">
      <div className="backdrop__layer" data-parallax="0.12">
        <span className="backdrop__blob backdrop__blob--1" />
        <span className="backdrop__blob backdrop__blob--2" />
        <span className="backdrop__grid" />
      </div>
    </div>
  );
}
