import { Link } from 'react-router-dom';
import site from '../site.config.js';
import PageHeader from '../components/PageHeader.jsx';
import SmartImage from '../components/SmartImage.jsx';
import Reveal from '../components/Reveal.jsx';
import Backdrop from '../components/Backdrop.jsx';
import { IconArrow, IconWhatsApp } from '../components/Icons.jsx';
import { contactLinks } from '../utils.js';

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
          <Reveal className="brand-banner" variant="mask">
            <a href={site.servicesBanner.src} className="artwork-link" aria-label="Open full-size Services banner">
              <SmartImage image={site.servicesBanner} className="rounded" eager />
            </a>
          </Reveal>
          <ul className="service-grid">
            {site.services.map((service) => {
              const { title, description, image } = service;
              const { whatsapp } = contactLinks(`Hi Worldnet Computers, I would like to enquire about ${title}.`);

              return (
                <Reveal as="li" variant="mask" key={title}>
                  <article className="service-card">
                    {image && (
                      <a href={image.src} className="service-card__artwork artwork-link" aria-label={`Open full-size ${title} poster`}>
                        <SmartImage image={image} className="service-card__media service-card__poster" />
                      </a>
                    )}
                    <div className="service-card__body">
                      <h2 className="service-card__title">{title}</h2>
                      <p className="service-card__text">{description}</p>
                      <div className="service-card__actions">
                        {whatsapp ? (
                          <a href={whatsapp} className="btn service-card__enquiry"
                            aria-label={`Ask on WhatsApp about ${title}`} target="_blank" rel="noopener noreferrer">
                            <IconWhatsApp /> Ask on WhatsApp
                          </a>
                        ) : (
                          <Link to="/contact" className="btn service-card__enquiry">
                            Contact us <IconArrow />
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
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
