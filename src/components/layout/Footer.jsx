import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowUp, FiMail, FiMapPin } from 'react-icons/fi';

import { footer, instructor, navLinks, socials } from '../../data/siteData';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import Logo from '../ui/Logo';
import ScrollLink from '../ui/ScrollLink';
import SocialLinks from '../ui/SocialLinks';

function Footer() {
  const contactLink = 'inline-flex items-center gap-2 text-chalk/80 transition-colors hover:text-chalk motion-reduce:transition-none';

  return (
    <footer className="border-t border-white/10 bg-ink py-12 text-chalk md:py-16">
      <div className="section-container grid gap-10 md:grid-cols-3 md:gap-12">
        <div>
          <div className="flex items-center gap-2.5">
            <Logo />
            <p className="font-display text-2xl font-bold tracking-tight">{instructor.brand}</p>
          </div>
          <p className="mt-4 max-w-xs text-chalk/70">{footer.tagline}</p>
          <div className="mt-6">
            <SocialLinks links={socials} />
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-semibold">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
            {navLinks.map((link) => (
              <li key={link.id}>
                <ScrollLink to={link.id} className="text-chalk/80 transition-colors hover:text-chalk motion-reduce:transition-none">
                  {link.label}
                </ScrollLink>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-semibold">Get in touch</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={buildWhatsAppUrl(instructor.whatsapp)} target="_blank" rel="noopener noreferrer" className={contactLink}>
                <FaWhatsapp aria-hidden="true" className="h-4 w-4" />
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${instructor.email}`} className={contactLink}>
                <FiMail aria-hidden="true" className="h-4 w-4" />
                {instructor.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-2 text-chalk/80">
              <FiMapPin aria-hidden="true" className="h-4 w-4" />
              {footer.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="section-container mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-chalk/60 md:flex-row md:items-start md:justify-between">
        <div>
          <p>{footer.disclaimer}</p>
          <p className="mt-1">
            &copy; {new Date().getFullYear()} {instructor.brand}. All rights reserved.
          </p>
        </div>
        <ScrollLink to="top" className="inline-flex items-center gap-2 text-chalk/80 hover:text-chalk">
          <FiArrowUp aria-hidden="true" className="h-4 w-4" />
          Back to top
        </ScrollLink>
      </div>
    </footer>
  );
}

export default Footer;