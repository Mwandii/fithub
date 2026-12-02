import { useEffect, useState } from 'react';

import { useIntakeStore } from '../../store/useIntakeStore';
import { validateIntake } from './validation';
import { buildIntakeUrl } from './whatsapp';

const createInitialForm = (mode, selectedPackage) => ({
  name: '',
  phone: '',
  goal: '',
  experience: '',
  mode: mode ?? 'either',
  area: '',
  package: selectedPackage ?? '',
  times: [],
  notes: '',
});

/** All state and behaviour of the intake form. The components only render. */
function useIntakeForm() {
  const preferredMode = useIntakeStore((state) => state.preferredMode);
  const selectedPackage = useIntakeStore((state) => state.selectedPackage);

  const [form, setForm] = useState(() => createInitialForm(preferredMode, selectedPackage));
  const [errors, setErrors] = useState({});
  const [whatsAppUrl, setWhatsAppUrl] = useState('');

  // Keep the form in step with choices made elsewhere on the page (Hero switch, Packages buttons)
  useEffect(() => {
    if (preferredMode) setForm((prev) => ({ ...prev, mode: preferredMode }));
  }, [preferredMode]);

  useEffect(() => {
    if (selectedPackage) setForm((prev) => ({ ...prev, package: selectedPackage }));
  }, [selectedPackage]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const toggleTime = (time) => {
    setForm((prev) => ({
      ...prev,
      times: prev.times.includes(time) ? prev.times.filter((t) => t !== time) : [...prev.times, time],
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const foundErrors = validateIntake(form);
    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
      document.getElementById(Object.keys(foundErrors)[0])?.focus();
      return;
    }

    const url = buildIntakeUrl(form);
    window.open(url, '_blank', 'noopener,noreferrer');
    setWhatsAppUrl(url);
  };

  const reset = () => {
    setForm(createInitialForm(preferredMode, selectedPackage));
    setErrors({});
    setWhatsAppUrl('');
  };

  return { form, errors, whatsAppUrl, handleChange, toggleTime, handleSubmit, reset };
}

export default useIntakeForm;