import { FiHome } from 'react-icons/fi';
import { Link } from 'react-router-dom';

import { instructor } from '../data/siteData';
import usePageTitle from '../hooks/usePageTitle';

function NotFoundPage() {
  usePageTitle(`Page not found | ${instructor.brand}`);

  return (
    <section aria-labelledby="not-found-heading" className="flex min-h-svh items-center bg-ink pt-16 text-chalk">
      <div className="section-container py-16">
        <p aria-hidden="true" className="font-display text-8xl font-extrabold text-saffron md:text-9xl">
          404
        </p>
        <h1 id="not-found-heading" className="mt-2 font-display text-4xl font-bold md:text-6xl">
          That page does not exist
        </h1>
        <p className="mt-4 max-w-md text-lg text-chalk/80">The link may be broken, or the page may have moved.</p>
        <Link to="/" className="btn-primary mt-8 gap-2">
          <FiHome aria-hidden="true" className="h-5 w-5" />
          Back to the homepage
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;