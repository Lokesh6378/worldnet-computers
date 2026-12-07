import { Link } from 'react-router-dom';
import site from '../site.config.js';
import BannerSlider from '../components/BannerSlider.jsx';
import Reveal from '../components/Reveal.jsx';
import Backdrop from '../components/Backdrop.jsx';
import Para from '../components/Para.jsx';
import SmartImage from '../components/SmartImage.jsx';
import { IconArrow } from '../components/Icons.jsx';

export default function Home() {
  const { home, banners, bannerAutoplay } = site;
  return (
    <>
      <BannerSlider slides={banners} autoplay={bannerAutoplay} />

      <section className="section has-backdrop">
        <Backdrop variant="a" />
        <div className="container intro">
          <Reveal className="intro__text" order={0}>
            <h1 id="page-title" tabIndex={-1}>{home.heading}</h1>
            <p className="brand-tagline">{home.tagline}</p>
            <p lang="hi">आपका डिजिटल साथी, हर मुश्किल में<br />16 सालों का भरोसा</p>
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

      <section className="section brand-section">
        <div className="container">
          <Reveal><h2>Explore Our Products &amp; Services</h2></Reveal>
          <ul className="brand-grid">
            {site.services.map((service) => (
              <Reveal as="li" variant="mask" key={service.title}>
                <Link to="/services" className="link-card">
                  <span className="link-card__title">{service.title}</span>
                  <span className="link-card__text">{service.summary}</span>
                  <span className="link-card__arrow"><IconArrow /></span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal><h2>Why Choose Us?</h2></Reveal>
          <ul className="brand-grid brand-benefits">
            {home.why.map((reason) => <Reveal as="li" variant="mask" key={reason}>{reason}</Reveal>)}
          </ul>
          <Reveal className="brand-partner">
            <h2>Your Technology Partner in Bagru</h2>
            <p>{home.partner}</p>
          </Reveal>
        </div>
      </section>

      <section className="section home-shop">
        <div className="container">
          <Reveal className="home-shop__heading">
            <h2>A look inside the shop</h2>
            <Link to="/about" className="btn btn--outline">See shop photos <IconArrow /></Link>
          </Reveal>
          <ul className="home-shop__photos">
            {site.about.gallery.slice(0, 3).map((photo) => (
              <Reveal as="li" variant="mask" key={photo.src}>
                <SmartImage image={photo} className="home-shop__photo" />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
