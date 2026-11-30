import site from '../site.config.js';
import { IconFacebook, IconInstagram } from './Icons.jsx';

export default function SocialLinks() {
  const { instagramUrl, facebookUrl } = site.business;
  const profiles = [
    { label: 'Instagram', url: instagramUrl, Icon: IconInstagram },
    { label: 'Facebook Page', url: facebookUrl, Icon: IconFacebook },
  ].filter(({ url }) => url);

  if (!profiles.length) return null;

  return (
    <ul className="social-links" aria-label="Social media">
      {profiles.map(({ label, url, Icon }) => (
        <li key={label}>
          <a href={url} target="_blank" rel="noopener noreferrer">
            <Icon /> {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
