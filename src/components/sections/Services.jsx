import { FiActivity, FiMapPin, FiPieChart, FiVideo } from 'react-icons/fi';

import { services } from '../../data/siteData';
import SectionHeading from '../ui/SectionHeading';

const SERVICE_ICONS = {
  workouts: FiActivity,
  nutrition: FiPieChart,
  online: FiVideo,
  inPerson: FiMapPin,
};

function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="border-t border-line bg-chalk py-16 md:py-24">
      <div className="section-container">
        <SectionHeading id="services-heading">{services.heading}</SectionHeading>

        <div className="mt-10 grid gap-10 md:grid-cols-5 md:gap-14">
          <ul className="border-t border-ink md:col-span-3">
            {services.items.map(({ id, title, text }) => {
              const Icon = SERVICE_ICONS[id];
              return (
                <li key={id} className="flex gap-5 border-b border-line py-6 md:py-8">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-ink text-saffron">
                    {Icon && <Icon aria-hidden="true" className="h-6 w-6" />}
                  </span>
                  <div>
                    <h3 className="font-display text-3xl font-bold">{title}</h3>
                    <p className="mt-2 text-lg text-muted">{text}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <img
            src={services.image.src}
            alt={services.image.alt}
            width={800}
            height={1000}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full rounded-sm object-cover md:sticky md:top-24 md:col-span-2 md:self-start"
          />
        </div>
      </div>
    </section>
  );
}

export default Services;