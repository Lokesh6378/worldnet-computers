import { contactLinks } from '../utils.js';
import { IconPhone, IconWhatsApp, IconMap } from './Icons.jsx';

/** Call / WhatsApp / Directions. Buttons stay inactive until configured. */
export default function ContactButtons({ compact = false }) {
  const links = contactLinks();
  const items = [
    { key: 'call', label: 'Call', href: links.call, icon: <IconPhone />, cls: 'btn--primary' },
    { key: 'whatsapp', label: 'WhatsApp', href: links.whatsapp, icon: <IconWhatsApp />, cls: 'btn--whatsapp', external: true },
    { key: 'maps', label: 'Directions', href: links.maps, icon: <IconMap />, cls: 'btn--outline', external: true },
  ];
  return (
    <div className={`contact-buttons ${compact ? 'contact-buttons--compact' : ''}`}>
      {items.map((it) =>
        it.href ? (
          <a
            key={it.key}
            className={`btn ${it.cls}`}
            href={it.href}
            {...(it.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {it.icon}
            <span>{it.key === 'maps' ? 'Google Maps Directions' : it.label}</span>
            {it.external && <span className="visually-hidden"> (opens in a new tab)</span>}
          </a>
        ) : (
          <span key={it.key} className="btn btn--disabled" aria-disabled="true">
            {it.icon}
            <span>{it.key === 'maps' ? 'Google Maps Directions' : it.label}</span>
            <span className="btn__note">Not set up yet</span>
          </span>
        )
      )}
    </div>
  );
}
