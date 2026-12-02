import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa';

const PLATFORM_ICONS = {
  instagram: FaInstagram,
  tiktok: FaTiktok,
  youtube: FaYoutube,
  facebook: FaFacebookF,
};

/** Row of social icon links. Links with an empty url are hidden, so the site only shows what the instructor has. */
function SocialLinks({ links }) {
  const visibleLinks = links.filter((link) => link.url && PLATFORM_ICONS[link.platform]);
  if (visibleLinks.length === 0) return null;

  return (
    <ul className="flex gap-3" aria-label="Social media">
      {visibleLinks.map(({ platform, label, url }) => {
        const Icon = PLATFORM_ICONS[platform];
        return (
          <li key={platform}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-11 w-11 items-center justify-center rounded-sm border border-chalk/30 text-chalk transition-colors hover:border-saffron hover:text-saffron motion-reduce:transition-none"
            >
              <Icon aria-hidden="true" className="h-5 w-5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default SocialLinks;