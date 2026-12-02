import { FaWhatsapp } from 'react-icons/fa';

import { contact, instructor } from '../../data/siteData';
import IntakeForm from '../../features/intake/IntakeForm';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import SectionHeading from '../ui/SectionHeading';

function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-white/10 bg-ink-soft py-16 text-chalk md:py-24"
    >
      <div className="section-container grid gap-12 md:grid-cols-5 md:gap-16">
        <div className="md:col-span-2">
          <SectionHeading id="contact-heading">{contact.heading}</SectionHeading>
          <p className="mt-6 text-lg text-chalk/80">{contact.text}</p>
          <p className="mt-6 text-chalk/80">
            {contact.directPrefix}{' '}
            <a
              href={buildWhatsAppUrl(instructor.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-saffron underline underline-offset-4"
            >
              <FaWhatsapp aria-hidden="true" className="h-4 w-4" />
              {contact.directLink}
            </a>
          </p>
        </div>

        <div className="md:col-span-3">
          <IntakeForm />
        </div>
      </div>
    </section>
  );
}

export default Contact;