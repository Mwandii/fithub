/** Label, control, hint and error message. The control itself is passed as children. */
function FormField({ id, label, hint, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-saffron">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1.5 text-sm text-chalk/60">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export default FormField;