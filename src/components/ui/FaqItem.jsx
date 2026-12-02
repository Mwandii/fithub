import { FiPlus } from 'react-icons/fi';

/** One expandable question. Uses native <details>, so it works with keyboards and screen readers by default. */
function FaqItem({ question, answer }) {
  return (
    <details className="group border-b border-line py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
        {question}
        <FiPlus
          aria-hidden="true"
          className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none"
        />
      </summary>
      <p className="mt-3 max-w-prose text-muted">{answer}</p>
    </details>
  );
}

export default FaqItem;