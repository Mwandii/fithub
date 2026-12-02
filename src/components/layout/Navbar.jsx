import { useCallback, useEffect, useState } from 'react';

import { instructor, navLinks } from '../../data/siteData';
import Logo from '../ui/Logo';
import ScrollLink from '../ui/ScrollLink';

const DESKTOP_QUERY = '(min-width: 768px)';
const bar = 'block h-0.5 w-6 bg-chalk transition-all motion-reduce:transition-none';

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  // Solid background once the page scrolls
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  // Close the menu on Escape
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onKeyDown = (event) => event.key === 'Escape' && closeMenu();
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen, closeMenu]);

  // Close the menu if the screen grows to desktop size
  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event) => event.matches && closeMenu();
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, [closeMenu]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors motion-reduce:transition-none ${
          isScrolled || isMenuOpen ? 'border-white/10 bg-ink/90 backdrop-blur' : 'border-transparent bg-transparent'
        }`}
      >
        <nav className="section-container flex h-16 items-center justify-between" aria-label="Main">
          <ScrollLink to="top" onClick={closeMenu} className="flex items-center gap-2.5">
            <Logo />
            <span className="font-display text-xl font-bold tracking-tight text-chalk sm:text-2xl">{instructor.brand}</span>
          </ScrollLink>

          <ul className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <ScrollLink to={link.id} className="text-sm font-medium text-chalk/80 transition-colors hover:text-chalk">
                  {link.label}
                </ScrollLink>
              </li>
            ))}
            <li>
              <ScrollLink to="contact" className="btn-primary px-4 py-2 text-sm">
                Book a free intro call
              </ScrollLink>
            </li>
          </ul>

          <button
            type="button"
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 md:hidden"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className={`${bar} ${isMenuOpen ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`${bar} ${isMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`${bar} ${isMenuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </nav>
      </header>

      {/* Rendered outside the header: backdrop-blur on the header would otherwise
          trap this fixed panel inside the 4rem-tall bar. */}
      {isMenuOpen && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-ink px-5 py-8 md:hidden">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.id}>
                <ScrollLink
                  to={link.id}
                  onClick={closeMenu}
                  className="block border-b border-white/10 py-4 font-display text-3xl font-semibold text-chalk"
                >
                  {link.label}
                </ScrollLink>
              </li>
            ))}
          </ul>
          <ScrollLink to="contact" onClick={closeMenu} className="btn-primary mt-8 w-full">
            Book a free intro call
          </ScrollLink>
        </div>
      )}
    </>
  );
}

export default Navbar;