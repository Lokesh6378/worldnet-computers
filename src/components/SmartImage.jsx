import { isSet } from '../utils.js';

/**
 * Shows the configured image, or a clearly labelled placeholder.
 * The wrapper has a fixed aspect ratio (from width/height) so the layout
 * never jumps while images load. Crop is controlled by image.position.
 */
export default function SmartImage({ image, label, className = '', eager = false, sizes }) {
  const w = image?.width || 4;
  const h = image?.height || 3;
  const pos = image?.position || {};
  const style = {
    '--ratio': `${w} / ${h}`,
    '--pos-d': pos.desktop || '50% 50%',
    '--pos-m': pos.mobile || pos.desktop || '50% 50%',
  };

  if (image && isSet(image.src)) {
    return (
      <div className={`media ${className}`} style={style}>
        <img
          src={image.src}
          alt={image.alt || ''}
          width={w}
          height={h}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          {...(eager ? { fetchpriority: 'high' } : {})}
          {...(sizes ? { sizes } : {})}
        />
      </div>
    );
  }

  return (
    <div className={`media media--placeholder ${className}`} style={style} role="img" aria-label={`${label} (placeholder image)`}>
      <span className="placeholder__label">{label}</span>
      <span className="placeholder__hint">Placeholder · {w} × {h} px</span>
    </div>
  );
}
