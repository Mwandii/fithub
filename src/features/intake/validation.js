const PHONE_PATTERN = /^\+?\d{9,15}$/;
const NOTES_MAX_LENGTH = 500;

/** Pure function: takes the form values, returns an object of error messages (empty means valid). */
export function validateIntake(form) {
  const errors = {};

  if (form.name.trim().length < 2) {
    errors.name = 'Enter your name.';
  }

  // Allow spaces, dashes and brackets while typing, then check the digits
  const phone = form.phone.replace(/[\s\-()]/g, '');
  if (!PHONE_PATTERN.test(phone)) {
    errors.phone = 'Enter a valid phone number, for example 0712 345 678.';
  }

  if (!form.goal) {
    errors.goal = 'Choose your main goal.';
  }

  if (!form.experience) {
    errors.experience = 'Choose your experience level.';
  }

  if (form.notes.length > NOTES_MAX_LENGTH) {
    errors.notes = `Please keep this under ${NOTES_MAX_LENGTH} characters.`;
  }

  return errors;
}