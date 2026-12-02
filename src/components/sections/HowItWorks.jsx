import { howItWorks } from '../../data/siteData';
import SectionHeading from '../ui/SectionHeading';

/**
 * variant="text"  -> clean navy section with large step numbers
 * variant="image" -> same content over a photo with a navy overlay
 * (We keep whichever looks better and delete the other.)
 */
function HowItWorks({ variant = 'text' }) {
  const withImage = variant === 'image';

  return (
    <section
      id="how"
      aria-labelledby="how-heading"
      className="relative isolate overflow-hidden bg-ink py-16 text-chalk md:py-24"
    >
      {withImage && (
        <>
          <img
            src={howItWorks.backgroundImage.src}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/85" />
        </>
      )}

      <div className="section-container">
        <SectionHeading id="how-heading">{howItWorks.heading}</SectionHeading>

        <ol className="mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
          {howItWorks.steps.map((step, index) => (
            <li
              key={step.title}
              className={
                withImage
                  ? 'rounded-sm border border-white/15 bg-ink/60 p-6 backdrop-blur-sm'
                  : 'border-t-2 border-saffron pt-5'
              }
            >
              <span className="font-display text-5xl font-bold text-saffron">{index + 1}</span>
              <h3 className="mt-2 font-display text-2xl font-bold">{step.title}</h3>
              <p className="mt-2 text-chalk/80">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HowItWorks;