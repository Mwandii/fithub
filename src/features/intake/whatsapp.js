import { instructor, intake } from '../../data/siteData';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

/** Turns the form values into the message the visitor sends to the instructor. */
export function buildIntakeMessage(form) {
  const modeLabel = intake.modes.find((mode) => mode.id === form.mode)?.label ?? 'Not sure yet';
  const area = form.area.trim();

  return [
    `Hi ${instructor.firstName}, I'd like to book a free intro call.`,
    '',
    `Name: ${form.name.trim()}`,
    `Phone: ${form.phone.trim()}`,
    `Goal: ${form.goal}`,
    `Experience: ${form.experience}`,
    `Training: ${modeLabel}${area ? ` (${area})` : ''}`,
    form.package ? `Package: ${form.package}` : null,
    form.times.length ? `Best times: ${form.times.join(', ')}` : null,
    form.notes.trim() ? `Notes: ${form.notes.trim()}` : null,
  ]
    .filter((line) => line !== null)
    .join('\n');
}

export function buildIntakeUrl(form) {
  return buildWhatsAppUrl(instructor.whatsapp, buildIntakeMessage(form));
}