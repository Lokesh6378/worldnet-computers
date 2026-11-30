import { Link } from 'react-router-dom';
import site from '../site.config.js';
import BannerSlider from '../components/BannerSlider.jsx';
import Reveal from '../components/Reveal.jsx';
import Backdrop from '../components/Backdrop.jsx';
import Para from '../components/Para.jsx';
import { IconArrow } from '../components/Icons.jsx';

export default function Home() {
  const { home, banners, bannerAutoplay } = site;
  return (
    <>
      <BannerSlider slides={banners.slice(0, 3)} autoplay={bannerAutoplay} />

      <section className="section has-backdrop">
        <Backdrop variant="a" />
        <div className="container intro">
          <Reveal className="intro__text" order={0}>
            <h1 id="page-title" tabIndex={-1}>{home.heading}</h1>
            {home.paragraphs.map((p, i) => <Para key={i} className="lead">{p}</Para>)}
          </Reveal>

          <div className="intro__links">
            <Reveal variant="mask" order={1}>
              <Link to="/services" className="link-card">
                <span className="link-card__title">Our Services</span>
                <span className="link-card__text">See what Worldnet Computers offers.</span>
                <span className="link-card__arrow"><IconArrow /></span>
              </Link>
            </Reveal>
            <Reveal variant="mask" order={2}>
              <Link to="/contact" className="link-card">
                <span className="link-card__title">Contact Us</span>
                <span className="link-card__text">Call, WhatsApp or get directions.</span>
                <span className="link-card__arrow"><IconArrow /></span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
