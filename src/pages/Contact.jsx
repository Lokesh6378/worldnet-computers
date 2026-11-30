import site from '../site.config.js';
import PageHeader from '../components/PageHeader.jsx';
import ContactButtons from '../components/ContactButtons.jsx';
import SocialLinks from '../components/SocialLinks.jsx';
import Reveal from '../components/Reveal.jsx';
import Backdrop from '../components/Backdrop.jsx';
import { IconMap, IconPhone, IconClock } from '../components/Icons.jsx';
import { isSet, contactLinks } from '../utils.js';

export default function Contact() {
  const b = site.business;
  const links = contactLinks();
  return (
    <>
      <PageHeader title="Contact Worldnet Computers" intro={`Visit, call or message us in ${b.shortLocality}.`} />
      <section className="section has-backdrop">
        <Backdrop variant="b" />
        <div className="container">
          {/* 1. Shop details rise first */}
          <div className="contact-grid">
            <Reveal variant="mask" order={0}>
              <div className="info-card">
                <span className="info-card__icon"><IconMap /></span>
                <h2 className="info-card__title">Address</h2>
                <address>
                  <strong>{b.name}</strong><br />
                  {isSet(b.address) ? <span className="pre-line">{b.address}</span> : (
                    <><span className="tbc">Street address to be confirmed</span><br />{b.locality}</>
                  )}
                </address>
              </div>
            </Reveal>

            <Reveal variant="mask" order={1}>
              <div className="info-card">
                <span className="info-card__icon"><IconPhone /></span>
                <h2 className="info-card__title">Phone</h2>
                {links.call ? (
                  <p><a href={links.call} className="big-link">{b.phoneDisplay || b.phoneLink}</a></p>
                ) : (
                  <p className="tbc">Phone number to be confirmed</p>
                )}
              </div>
            </Reveal>

            <Reveal variant="mask" order={2}>
              <div className="info-card">
                <span className="info-card__icon"><IconClock /></span>
                <h2 className="info-card__title">Business hours</h2>
                {b.hours.length ? (
                  <dl className="hours">
                    {b.hours.map((h) => (
                      <div key={h.days}><dt>{h.days}</dt><dd>{h.time}</dd></div>
                    ))}
                  </dl>
                ) : (
                  <p className="tbc">Business hours to be confirmed</p>
                )}
              </div>
            </Reveal>
          </div>

          {/* 2. Then the contact buttons */}
          <Reveal className="contact-actions" order={3}>
            <h2 className="h3 contact-actions__title">Call, message or get directions</h2>
            <ContactButtons />
            <SocialLinks />
          </Reveal>

          {links.mapEmbed && (
            <section className="shop-location" aria-labelledby="shop-location-title">
              <Reveal>
                <h2 id="shop-location-title">Find our shop in Bagru</h2>
              </Reveal>
              <Reveal variant="mask">
                <iframe
                  className="shop-location__map"
                  src={links.mapEmbed}
                  title="Google Maps location for Worldnet Computers, Bagru"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </Reveal>
            </section>
          )}
        </div>
      </section>
    </>
  );
}
