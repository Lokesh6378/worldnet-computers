import Reveal from './Reveal.jsx';

export default function PageHeader({ title, intro }) {
  return (
    <section className="page-header">
      <Reveal variant="mask" className="container">
        <h1 id="page-title" tabIndex={-1}>{title}</h1>
        {intro && <p className="page-header__intro">{intro}</p>}
      </Reveal>
    </section>
  );
}
