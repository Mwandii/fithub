import { FaQuoteLeft } from 'react-icons/fa';

/** Client quote with a small portrait. Pure UI: everything arrives through props. */
function TestimonialCard({ quote, name, detail, image }) {
  return (
    <figure className="flex h-full flex-col border-l-4 border-saffron pl-5">
      <FaQuoteLeft aria-hidden="true" className="h-6 w-6 text-saffron" />
      <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-chalk/90">{quote}</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <img
          src={image}
          alt={`Portrait of ${name}`}
          width={160}
          height={160}
          loading="lazy"
          decoding="async"
          className="h-12 w-12 rounded-full object-cover"
        />
        <div className="text-sm">
          <cite className="block font-semibold not-italic text-chalk">{name}</cite>
          <span className="text-chalk/70">{detail}</span>
        </div>
      </figcaption>
    </figure>
  );
}

export default TestimonialCard;