import { useEffect, useRef, useState } from 'react';
import { observeReveal } from '../revealObserver.js';

export default function Reveal({
  as: Tag = 'div',
  variant = 'fade',
  order = 0,
  delay = 0,
  className = '',
  children,
  style,
  ...rest
}) {
  const ref = useRef(null);
  const [entry, setEntry] = useState({ visible: false, from: 'bottom', stagger: 0 });

  useEffect(() => observeReveal(ref.current, (next) => {
    setEntry((previous) => ({ ...previous, ...next }));
  }), []);

  return (
    <Tag
      {...rest}
      ref={ref}
      className={`rv-shell rv-${variant} ${entry.visible ? 'is-in' : ''} ${className}`.trim()}
      data-reveal-order={order}
      data-entry-edge={entry.from}
      style={{ ...style, '--rv-d': `${delay + entry.stagger}ms` }}
    >
      <div className="rv-content">{children}</div>
    </Tag>
  );
}
