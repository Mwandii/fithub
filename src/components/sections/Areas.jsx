import { FiMapPin, FiVideo } from 'react-icons/fi';

import { areas } from '../../data/siteData';
import ScrollLink from '../ui/ScrollLink';
import SectionHeading from '../ui/SectionHeading';

const chip = 'inline-flex items-center gap-2 rounded-sm border px-4 py-2 font-medium';

function Areas() {
  return (
    <section id="areas" aria-labelledby="areas-heading" className="border-t border-line bg-chalk py-16 md:py-24">
      <div className="section-container">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <SectionHeading id="areas-heading">{areas.heading}</SectionHeading>
            <p className="mt-6 max-w-prose text-lg text-muted">{areas.text}</p>
          </div>

          <div>
            <ul className="flex flex-wrap gap-3" aria-label="Where training is available">
              <li className={`${chip} border-saffron bg-saffron text-ink`}>
                <FiVideo aria-hidden="true" className="h-4 w-4" />
                {areas.onlineLabel}
              </li>
              {areas.locations.map((location) => (
                <li key={location} className={`${chip} border-ink`}>
                  <FiMapPin aria-hidden="true" className="h-4 w-4" />
                  {location}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-muted">
              {areas.ctaPrefix}{' '}
              <ScrollLink to="contact" className="font-semibold text-ink underline underline-offset-4">
                {areas.ctaLink}
              </ScrollLink>
            </p>
          </div>
        </div>

        <img
          src={areas.image.src}
          alt={areas.image.alt}
          width={1600}
          height={700}
          loading="lazy"
          decoding="async"
          className="mt-12 aspect-[4/3] w-full rounded-sm object-cover md:aspect-[21/9]"
        />
      </div>
    </section>
  );
}

export default Areas;