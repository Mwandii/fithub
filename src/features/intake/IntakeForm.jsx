import { FaWhatsapp } from 'react-icons/fa';

import { intake, packages } from '../../data/siteData';
import FormField from './FormField';
import SuccessMessage from './SuccessMessage';
import TimeChips from './TimeChips';
import useIntakeForm from './useIntakeForm';

function IntakeForm() {
  const { form, errors, whatsAppUrl, handleChange, toggleTime, handleSubmit, reset } = useIntakeForm();

  if (whatsAppUrl) {
    return <SuccessMessage whatsAppUrl={whatsAppUrl} onReset={reset} />;
  }

  // Props shared by every text input and select: value, change handler and accessibility links
  const fieldProps = (name, hasHint = false) => ({
    id: name,
    name,
    value: form[name],
    onChange: handleChange,
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : hasHint ? `${name}-hint` : undefined,
  });

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="name" label="Your name" error={errors.name}>
          <input type="text" autoComplete="name" className="form-input" {...fieldProps('name')} />
        </FormField>
        <FormField id="phone" label="Phone number" error={errors.phone}>
          <input type="tel" inputMode="tel" autoComplete="tel" className="form-input" {...fieldProps('phone')} />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="goal" label="Main goal" error={errors.goal}>
          <select className="form-input" {...fieldProps('goal')}>
            <option value="">Choose one</option>
            {intake.goals.map((goal) => (
              <option key={goal} value={goal}>
                {goal}
              </option>
            ))}
          </select>
        </FormField>
        <FormField id="experience" label="Training experience" error={errors.experience}>
          <select className="form-input" {...fieldProps('experience')}>
            <option value="">Choose one</option>
            {intake.experience.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <fieldset>
        <legend className="form-label">How do you want to train?</legend>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {intake.modes.map((mode) => (
            <label key={mode.id} className="flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="mode"
                value={mode.id}
                checked={form.mode === mode.id}
                onChange={handleChange}
                className="h-4 w-4 accent-saffron"
              />
              {mode.label}
            </label>
          ))}
        </div>
      </fieldset>

      {form.mode !== 'online' && (
        <FormField id="area" label="Your area" hint="Where would you like to train? For example Kilimani or a gym name.">
          <input type="text" className="form-input" {...fieldProps('area', true)} />
        </FormField>
      )}

      <FormField id="package" label="Package you are interested in (optional)">
        <select className="form-input" {...fieldProps('package')}>
          <option value="">Not sure yet</option>
          {packages.items.map((item) => (
            <option key={item.id} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>
      </FormField>

      <TimeChips legend="Best times to talk or train" options={intake.times} selected={form.times} onToggle={toggleTime} />

      <FormField
        id="notes"
        label="Anything else Alex should know? (optional)"
        hint="Injuries, health conditions, events you are training for."
        error={errors.notes}
      >
        <textarea rows={3} className="form-input" {...fieldProps('notes', true)} />
      </FormField>

      <div>
        <button type="submit" className="btn-primary w-full gap-2 sm:w-auto">
          <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
          Send on WhatsApp
        </button>
        <p className="mt-3 text-sm text-chalk/60">This opens WhatsApp with your answers. Press send there to reach Alex.</p>
      </div>
    </form>
  );
}

export default IntakeForm;