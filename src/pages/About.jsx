import { Link } from 'react-router-dom';
import site from '../site.config.js';
import SmartImage from '../components/SmartImage.jsx';
import Reveal from '../components/Reveal.jsx';
import Backdrop from '../components/Backdrop.jsx';
import Para from '../components/Para.jsx';
import { isSet } from '../utils.js';

export default function About() {
  const { about, business: b } = site;
  return (
    <section className="section section--page has-backdrop">
      <Backdrop variant="b" />
      <Reveal className="container brand-banner brand-banner--about" variant="mask">
        <a href={about.banner.src} className="artwork-link" aria-label="Open full-size About Us banner">
          <SmartImage image={about.banner} className="rounded" eager />
        </a>
      </Reveal>
      <div className="container about">
        {/* 1. Shop photo rises first */}
        <Reveal variant="mask" order={0} className="about__media">
          <SmartImage image={about.shopPhoto} label="Shop photo" className="rounded" />
        </Reveal>

        <div className="about__text">
          {/* 2. Heading */}
          <Reveal order={1}>
            <h1 id="page-title" tabIndex={-1}>{about.heading}</h1>
            <p className="lead">Buy, sell, service and repair computers in {b.shortLocality}.</p>
          </Reveal>

          {/* 3. Text and details */}
          <Reveal order={2}>
            {about.paragraphs.map((p, i) => <Para key={i}>{p}</Para>)}

            <h2 className="h3">Shop details</h2>
            <dl className="details">
              <div><dt>Name</dt><dd>{b.name}</dd></div>
              <div><dt>Area</dt><dd>{b.locality}</dd></div>
              {b.gstin && <div><dt>GSTIN</dt><dd>{b.gstin}</dd></div>}
              <div>
                <dt>Address</dt>
                <dd>{isSet(b.address) ? <span className="pre-line">{b.address}</span> : <span className="tbc">To be confirmed</span>}</dd>
              </div>
            </dl>
            <Link to="/contact" className="btn btn--primary">Contact &amp; directions</Link>
          </Reveal>
        </div>
      </div>
      <section className="container brand-partner">
        <Reveal><h2>Why Choose WORLDNET COMPUTERS?</h2></Reveal>
        <ul className="brand-grid brand-benefits">
          {about.why.map((reason) => <Reveal as="li" variant="mask" key={reason}>{reason}</Reveal>)}
        </ul>
        <div className="brand-grid brand-statements">
          <Reveal variant="mask"><article><h2>Our Mission</h2><p>{about.mission}</p></article></Reveal>
          <Reveal variant="mask"><article><h2>Our Vision</h2><p>{about.vision}</p></article></Reveal>
        </div>
        <Reveal><p className="brand-tagline" lang="hi">16 सालों का भरोसा · आपका डिजिटल साथी, हर मुश्किल में।</p></Reveal>
      </section>
      <section className="container about-gallery" aria-labelledby="about-gallery-title">
        <Reveal>
          <h2 id="about-gallery-title">Inside the shop</h2>
        </Reveal>
        <ul className="about-gallery__grid">
          {about.gallery.map((photo) => (
            <Reveal as="li" variant="mask" key={photo.src}>
              <SmartImage image={photo} className="about-gallery__photo" />
            </Reveal>
          ))}
        </ul>
      </section>
    </section>
  );
}
