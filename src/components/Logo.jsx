import site from '../site.config.js';
import { isSet } from '../utils.js';

export default function Logo({ variant = 'header' }) {
  const { logo, business } = site;
  const hasImg = isSet(logo.src);
  return (
    <span className={`logo logo--${variant}`}>
      {hasImg ? (
        <img
          className="logo__img"
          src={logo.src}
          alt={logo.showNameNextToLogo ? '' : logo.alt}
          width={logo.width}
          height={logo.height}
          style={{ '--logo-ratio': `${logo.width} / ${logo.height}` }}
        />
      ) : (
        <span className="logo__placeholder" aria-hidden="true">W</span>
      )}
      {(!hasImg || logo.showNameNextToLogo) && (
        <span className="logo__text">
          <span className="logo__name">{business.name}</span>
          <span className="logo__place">{business.shortLocality}</span>
        </span>
      )}
    </span>
  );
}
