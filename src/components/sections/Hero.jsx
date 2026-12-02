import { FiMapPin, FiVideo } from 'react-icons/fi';

import { hero, trainingModes } from '../../data/siteData';
import { useIntakeStore } from '../../store/useIntakeStore';
import ModeSwitch from '../ui/ModeSwitch';
import ScrollLink from '../ui/ScrollLink';

const DEFAULT_MODE = 'online';
const MODE_ICONS = { online: FiVideo, inPerson: FiMapPin };
const modeOptions = trainingModes.map((mode) => ({ ...mode, Icon: MODE_ICONS[mode.id] }));

function Hero() {
  const preferredMode = useIntakeStore((state) => state.preferredMode);
  const setPreferredMode = useIntakeStore((state) => state.setPreferredMode);

  const activeMode = preferredMode ?? DEFAULT_MODE;
  const activeDescription = trainingModes.find((mode) => mode.id === activeMode)?.description;

  return (
    <section id="top" aria-labelledby="hero-heading" className="bg-ink pb-16 pt-28 text-chalk md:pb-24 md:pt-36">
      <div className="section-container grid items-center gap-12 md:grid-cols-2">
        <div>
          <h1
            id="hero-heading"
            className="font-display text-6xl font-extrabold leading-[0.9] tracking-tight sm:text-7xl md:text-6xl lg:text-7xl xl:text-8xl"
          >
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-md text-lg text-chalk/80">{hero.subheadline}</p>

          <div className="mt-8">
            <ModeSwitch
              options={modeOptions}
              value={activeMode}
              onChange={setPreferredMode}
              label="How you want to train"
              panelId="hero-mode-panel"
            />
          </div>
          <p
            id="hero-mode-panel"
            role="tabpanel"
            aria-labelledby={`mode-tab-${activeMode}`}
            className="mt-4 min-h-24 max-w-md text-chalk/80 md:min-h-20"
          >
            {activeDescription}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ScrollLink to={hero.primaryCta.to} className="btn-primary">
              {hero.primaryCta.label}
            </ScrollLink>
            <ScrollLink to={hero.secondaryCta.to} className="btn-outline-light">
              {hero.secondaryCta.label}
            </ScrollLink>
          </div>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-sm bg-ink-soft ring-1 ring-white/10">
          {hero.image && (
            <img
              src={hero.image.src}
              alt={hero.image.alt}
              width={800}
              height={1000}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          )}
          <p className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-sm bg-saffron px-3 py-1.5 text-sm font-semibold text-ink">
            <FiMapPin aria-hidden="true" />
            {hero.badge}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;