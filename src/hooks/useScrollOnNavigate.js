import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { scrollToSection } from '../utils/scroll';

/**
 * When a ScrollLink is clicked from another route, we navigate home first and
 * pass the target section in location state. This hook finishes the scroll
 * once the home page has rendered.
 */
function useScrollOnNavigate() {
  const { pathname, state } = useLocation();

  useEffect(() => {
    if (pathname !== '/' || !state?.scrollTo) return undefined;

    const frame = requestAnimationFrame(() => scrollToSection(state.scrollTo));
    return () => cancelAnimationFrame(frame);
  }, [pathname, state]);
}

export default useScrollOnNavigate;