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
      <div className="container about">
        {/* 1. Shop photo rises first */}
        <Reveal variant="mask" order={0} className="about__media">
          <SmartImage image={about.shopPhoto} label="Shop photo" className="rounded" />
        </Reveal>

        <div className="about__text">
          {/* 2. Heading */}
          <Reveal order={1}>
            <h1 id="page-title" tabIndex={-1}>{about.heading}</h1>
            <p className="lead">A local computer business in {b.locality}.</p>
          </Reveal>

          {/* 3. Text and details */}
          <Reveal order={2}>
            {about.paragraphs.map((p, i) => <Para key={i}>{p}</Para>)}

            <h2 className="h3">Shop details</h2>
            <dl className="details">
              <div><dt>Name</dt><dd>{b.name}</dd></div>
              <div><dt>Area</dt><dd>{b.locality}</dd></div>
              <div>
                <dt>Address</dt>
                <dd>{isSet(b.address) ? <span className="pre-line">{b.address}</span> : <span className="tbc">To be confirmed</span>}</dd>
              </div>
            </dl>
            <Link to="/contact" className="btn btn--primary">Contact &amp; directions</Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
