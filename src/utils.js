import site from './site.config.js';

export const isSet = (v) => typeof v === 'string' && v.trim() !== '';

export function contactLinks() {
  const b = site.business;
  const destination = isSet(b.mapsQuery) ? encodeURIComponent(b.mapsQuery) : null;
  return {
    call: isSet(b.phoneLink) ? `tel:${b.phoneLink.replace(/[^\d+]/g, '')}` : null,
    whatsapp: isSet(b.whatsappNumber)
      ? `https://wa.me/${b.whatsappNumber.replace(/\D/g, '')}${
          isSet(b.whatsappMessage) ? `?text=${encodeURIComponent(b.whatsappMessage)}` : ''
        }`
      : null,
    maps: b.mapsUrl || (destination ? `https://www.google.com/maps/dir/?api=1&destination=${destination}` : null),
    mapEmbed: destination ? `https://maps.google.com/maps?q=${destination}&output=embed` : null,
  };
}

export function normalizePath(pathname) {
  const p = pathname.replace(/\/+$/, '');
  return p === '' ? '/' : p;
}
