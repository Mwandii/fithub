/** Consistent h2 for every section. Pass an id so the section can reference it with aria-labelledby. */
function SectionHeading({ id, children, className = '' }) {
  return (
    <h2 id={id} className={`font-display text-4xl font-bold leading-none tracking-tight md:text-6xl ${className}`}>
      {children}
    </h2>
  );
}

export default SectionHeading;