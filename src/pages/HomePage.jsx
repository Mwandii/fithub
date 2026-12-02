import About from '../components/sections/About';
import Areas from '../components/sections/Areas';
import Contact from '../components/sections/Contact';
import Faq from '../components/sections/Faq';
import Hero from '../components/sections/Hero';
import HowItWorks from '../components/sections/HowItWorks';
import Packages from '../components/sections/Packages';
import Results from '../components/sections/Results';
import Services from '../components/sections/Services';

/* TEMPORARY: placeholder blocks for sections we have not built yet.
   Each block is deleted as its real section component is added. */
const placeholders = [
  { id: 'about', label: 'About', tone: 'bg-chalk' },
  { id: 'services', label: 'Services', tone: 'bg-chalk' },
  { id: 'packages', label: 'Packages', tone: 'bg-ink text-chalk' },
  { id: 'areas', label: 'Where we train', tone: 'bg-chalk' },
  { id: 'results', label: 'Results', tone: 'bg-ink text-chalk' },
  { id: 'faq', label: 'FAQ', tone: 'bg-chalk' },
  { id: 'contact', label: 'Contact', tone: 'bg-ink-soft text-chalk' },
];

function HomePage() {
  return (
    <>
      <Hero />
      <About/>
      <Services/>
      <HowItWorks variant='image'/>
      <Packages/>
      <Areas/>
      <Results/>
      <Faq/>
      <Contact/>
    </>
  );
}

export default HomePage;