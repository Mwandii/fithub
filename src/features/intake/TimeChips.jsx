/** Multi-select chips built on real checkboxes, so keyboard and screen readers work. */
function TimeChips({ legend, options, selected, onToggle }) {
  return (
    <fieldset>
      <legend className="form-label">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isSelected = selected.includes(option);
          return (
            <label
              key={option}
              className={`cursor-pointer rounded-sm border px-4 py-2 text-sm font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-saffron has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-ink-soft motion-reduce:transition-none ${
                isSelected ? 'border-saffron bg-saffron text-ink' : 'border-chalk/30 text-chalk hover:border-chalk'
              }`}
            >
              <input type="checkbox" className="sr-only" checked={isSelected} onChange={() => onToggle(option)} />
              {option}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export default TimeChips;