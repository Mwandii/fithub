import { FiCheck } from 'react-icons/fi';

import { about } from '../../data/siteData';
import SectionHeading from '../ui/SectionHeading';

function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-chalk py-16 md:py-24">
      <div className="section-container grid items-center gap-10 md:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading id="about-heading">{about.heading}</SectionHeading>

          <div className="mt-6 max-w-prose space-y-4 text-lg leading-relaxed text-muted">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h3 className="mt-10 font-display text-2xl font-bold">Qualifications</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {about.credentials.map((credential) => (
              <li key={credential} className="flex items-start gap-3 py-3 text-muted">
                <FiCheck aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-ink" />
                {credential}
              </li>
            ))}
          </ul>
        </div>

        <img
          src={about.image.src}
          alt={about.image.alt}
          width={800}
          height={1000}
          loading="lazy"
          decoding="async"
          className="aspect-[4/5] w-full rounded-sm object-cover md:order-first"
        />
      </div>
    </section>
  );
}

export default About;