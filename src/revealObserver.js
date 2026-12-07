const callbacks = new Map();
const STAGGER_MS = 75;
let observer;

function compareEntries(a, b) {
  const order = Number(a.target.dataset.revealOrder) - Number(b.target.dataset.revealOrder);
  if (order) return order;
  return a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}

function handleEntries(entries) {
  const entering = [];
  for (const entry of entries) {
    const callback = callbacks.get(entry.target);
    if (!callback) continue;
    if (entry.isIntersecting && entry.intersectionRatio >= .15) {
      entering.push(entry);
    } else {
      const { top, bottom } = entry.boundingClientRect;
      const within = entry.rootBounds;
      const above = (top + bottom) / 2 < (within ? (within.top + within.bottom) / 2 : 0);
      callback({ visible: false, from: above ? 'top' : 'bottom', stagger: 0 });
    }
  }
  entering.sort(compareEntries).forEach(({ target }, index) => {
    callbacks.get(target)?.({ visible: true, stagger: Math.min(index, 4) * STAGGER_MS });
  });
}

export function observeReveal(element, callback) {
  if (typeof IntersectionObserver === 'undefined') {
    callback({ visible: true, stagger: 0 });
    return () => {};
  }
  observer ??= new IntersectionObserver(handleEntries, {
    rootMargin: '0px 0px -18px 0px',
    threshold: .15,
  });
  callbacks.set(element, callback);
  observer.observe(element);
  return () => {
    callbacks.delete(element);
    observer.unobserve(element);
  };
}
