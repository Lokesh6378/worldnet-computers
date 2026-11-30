/** Paragraph that highlights unconfirmed "[...]" placeholder text. */
export default function Para({ children, className = '' }) {
  const text = String(children);
  const placeholder = text.trim().startsWith('[');
  return <p className={`${className} ${placeholder ? 'tbc tbc--block' : ''}`}>{text}</p>;
}
