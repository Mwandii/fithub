import { results } from '../../data/siteData';
import SectionHeading from '../ui/SectionHeading';
import TestimonialCard from '../ui/TestimonialCard';

function Results() {
  return (
    <section id="results" aria-labelledby="results-heading" className="bg-ink py-16 text-chalk md:py-24">
      <div className="section-container">
        <SectionHeading id="results-heading">{results.heading}</SectionHeading>

        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {results.items.map((item) => (
            <TestimonialCard
              key={item.id}
              quote={item.quote}
              name={item.name}
              detail={item.detail}
              image={item.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Results;