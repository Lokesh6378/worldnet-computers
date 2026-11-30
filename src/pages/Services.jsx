import { Link } from 'react-router-dom';
import site from '../site.config.js';
import PageHeader from '../components/PageHeader.jsx';
import SmartImage from '../components/SmartImage.jsx';
import Reveal from '../components/Reveal.jsx';
import Backdrop from '../components/Backdrop.jsx';

export default function Services() {
  return (
    <>
      <PageHeader
        title="Our Services"
        intro={`Services offered by ${site.business.name} in ${site.business.shortLocality}.`}
      />
      <section className="section has-backdrop">
        <Backdrop variant="a" />
        <div className="container">
          {/* Cards entering together rise one by one (short stagger, in page order). */}
          <ul className="service-grid">
            {site.services.map((s, i) => (
              <Reveal as="li" variant="mask" key={`${s.title}-${i}`}>
                <article className="service-card">
                  {s.image && (
                    <SmartImage image={s.image} label={`Service photo ${i + 1}`} className="service-card__media" />
                  )}
                  <div className="service-card__body">
                    <h2 className="service-card__title">{s.title}</h2>
                    <p className="service-card__text">{s.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>

          <Reveal className="cta-band" order={1}>
            <p>Have a question about a service?</p>
            <Link to="/contact" className="btn btn--primary">Contact us</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
