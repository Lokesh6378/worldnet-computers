const base = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false' };

export const IconPhone = () => (
  <svg {...base}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>
);
export const IconWhatsApp = () => (
  <svg {...base}><path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-1-.4-1.8-1.2-2.2-2.2l.8-1-1-2L9 9.5z"/></svg>
);
export const IconMap = () => (
  <svg {...base}><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>
);
export const IconClock = () => (
  <svg {...base}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
);
export const IconMenu = () => (
  <svg {...base} width="24" height="24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
);
export const IconClose = () => (
  <svg {...base} width="24" height="24"><path d="M6 6l12 12M18 6L6 18"/></svg>
);
export const IconChevron = ({ dir = 'right' }) => (
  <svg {...base} width="24" height="24">{dir === 'left' ? <path d="M15 6l-6 6 6 6"/> : <path d="M9 6l6 6-6 6"/>}</svg>
);
export const IconPause = () => (
  <svg {...base}><path d="M9 5v14M15 5v14"/></svg>
);
export const IconPlay = () => (
  <svg {...base}><path d="M7 5l12 7-12 7V5z" fill="currentColor"/></svg>
);
export const IconArrow = () => (
  <svg {...base} width="18" height="18"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
);

export const IconInstagram = () => (
  <svg {...base}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
);
export const IconFacebook = () => (
  <svg {...base}><path d="M14 21v-8h3l.5-3H14V8c0-1 .4-2 2-2h2V3h-3c-3 0-5 2-5 5v2H7v3h3v8"/></svg>
);
