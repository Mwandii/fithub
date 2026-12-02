import { packages } from '../../data/siteData';
import { useIntakeStore } from '../../store/useIntakeStore';
import PackageCard from '../ui/PackageCard';
import SectionHeading from '../ui/SectionHeading';

function Packages() {
  const setSelectedPackage = useIntakeStore((state) => state.setSelectedPackage);

  return (
    <section id="packages" aria-labelledby="packages-heading" className="bg-chalk py-16 md:py-24">
      <div className="section-container">
        <SectionHeading id="packages-heading">{packages.heading}</SectionHeading>
        <p className="mt-4 max-w-prose text-lg text-muted">{packages.intro}</p>

        <div className="mt-10 grid gap-6 md:grid-cols-3 md:items-stretch">
          {packages.items.map((item) => (
            <PackageCard
              key={item.id}
              name={item.name}
              price={item.price}
              unit={item.unit}
              features={item.features}
              featured={item.featured}
              ctaLabel={packages.ctaLabel}
              onSelect={() => setSelectedPackage(item.name)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Packages;