/**
 * Accessible tab switch (WAI-ARIA tabs pattern with arrow-key support).
 * Pure UI: it knows nothing about the store or the site content.
 *
 * options: [{ id, label, Icon? }]
 * panelId: id of the element that shows the selected option's content
 */
function ModeSwitch({ options, value, onChange, label, panelId }) {
  const handleKeyDown = (event) => {
    const currentIndex = options.findIndex((option) => option.id === value);
    let nextIndex;

    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % options.length;
    else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + options.length) % options.length;
    else return;

    event.preventDefault();
    const nextId = options[nextIndex].id;
    onChange(nextId);
    document.getElementById(`mode-tab-${nextId}`)?.focus();
  };

  return (
    <div role="tablist" aria-label={label} onKeyDown={handleKeyDown} className="inline-flex rounded-sm border border-chalk/30 p-1">
      {options.map(({ id, label: optionLabel, Icon }) => {
        const isActive = id === value;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            id={`mode-tab-${id}`}
            aria-selected={isActive}
            aria-controls={panelId}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(id)}
            className={`inline-flex items-center gap-2 rounded-sm px-4 py-2.5 text-sm font-semibold transition-colors motion-reduce:transition-none ${
              isActive ? 'bg-chalk text-ink' : 'text-chalk/80 hover:text-chalk'
            }`}
          >
            {Icon && <Icon aria-hidden="true" className="h-4 w-4" />}
            {optionLabel}
          </button>
        );
      })}
    </div>
  );
}

export default ModeSwitch;