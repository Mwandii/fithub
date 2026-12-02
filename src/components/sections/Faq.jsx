import { FaWhatsapp } from 'react-icons/fa';

import { faq, instructor } from '../../data/siteData';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import FaqItem from '../ui/FaqItem';
import SectionHeading from '../ui/SectionHeading';

function Faq() {
  const whatsAppUrl = buildWhatsAppUrl(instructor.whatsapp, faq.panel.message);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-chalk py-16 md:py-24">
      <div className="section-container">
        <SectionHeading id="faq-heading">{faq.heading}</SectionHeading>

        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-14">
          <div className="border-t border-ink md:col-span-2">
            {faq.items.map((item) => (
              <FaqItem key={item.id} question={item.question} answer={item.answer} />
            ))}
          </div>

          <aside className="rounded-sm bg-ink p-6 text-chalk md:sticky md:top-24 md:self-start md:p-8">
            <FaWhatsapp aria-hidden="true" className="h-9 w-9 text-saffron" />
            <h3 className="mt-4 font-display text-3xl font-bold">{faq.panel.heading}</h3>
            <p className="mt-2 text-chalk/80">{faq.panel.text}</p>
            <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 w-full gap-2">
              <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
              {faq.panel.ctaLabel}
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Faq;