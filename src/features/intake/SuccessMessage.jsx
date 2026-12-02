import { useEffect, useRef } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiCheckCircle } from 'react-icons/fi';

import { instructor } from '../../data/siteData';

function SuccessMessage({ whatsAppUrl, onReset }) {
  const headingRef = useRef(null);

  // Move focus to the confirmation so keyboard and screen reader users land on it
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div role="status" className="rounded-sm border border-chalk/30 p-6 md:p-8">
      <FiCheckCircle aria-hidden="true" className="h-10 w-10 text-saffron" />
      <h3 ref={headingRef} tabIndex={-1} className="mt-4 font-display text-3xl font-bold">
        Almost done
      </h3>
      <p className="mt-3 text-chalk/80">
        WhatsApp should have opened with your details ready. Press send there and {instructor.firstName} will reply within{' '}
        {instructor.responseTime}. If nothing opened, use the button below.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="btn-primary gap-2">
          <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
          Open WhatsApp again
        </a>
        <button type="button" onClick={onReset} className="btn-outline-light">
          Fill in the form again
        </button>
      </div>
    </div>
  );
}

export default SuccessMessage;