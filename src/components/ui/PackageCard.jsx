import { FiCheck, FiStar } from 'react-icons/fi';

import ScrollLink from './ScrollLink';

/**
 * Pricing card. Pure UI: everything arrives through props.
 * onSelect runs when the visitor clicks the call to action; the link then scrolls to the form.
 */
function PackageCard({ name, price, unit, features, featured = false, ctaLabel, onSelect }) {
  const headingId = `package-${name.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <article
      aria-labelledby={headingId}
      className={`flex flex-col rounded-sm p-6 md:p-8 ${
        featured ? 'bg-ink text-chalk md:-mb-4 md:-mt-4' : 'border border-line bg-white'
      }`}
    >
      <h3 id={headingId} className="font-display text-3xl font-bold">
        {name}
      </h3>

      {featured && (
        <p className="mt-2 inline-flex items-center gap-1.5 self-start rounded-sm bg-saffron px-2.5 py-1 text-sm font-semibold text-ink">
          <FiStar aria-hidden="true" className="h-4 w-4" />
          Most popular
        </p>
      )}

      <p className="mt-4 font-display text-5xl font-bold">{price}</p>
      <p className={featured ? 'text-chalk/70' : 'text-muted'}>{unit}</p>

      <ul className={`mt-6 flex-1 space-y-3 ${featured ? 'text-chalk/90' : 'text-muted'}`}>
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <FiCheck aria-hidden="true" className={`mt-1 h-4 w-4 shrink-0 ${featured ? 'text-saffron' : 'text-ink'}`} />
            {feature}
          </li>
        ))}
      </ul>

      <ScrollLink to="contact" onClick={onSelect} className={`mt-8 w-full ${featured ? 'btn-primary' : 'btn-outline-dark'}`}>
        {ctaLabel}
      </ScrollLink>
    </article>
  );
}

export default PackageCard;