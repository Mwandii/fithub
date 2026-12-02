import { useLocation, useNavigate } from 'react-router-dom';

import { scrollToSection } from '../../utils/scroll';

/**
 * A real anchor that scrolls smoothly to a section on the home page.
 * From any other route it navigates home first. Ctrl/Cmd-click still opens a new tab.
 */
function ScrollLink({ to, onClick, children, ...rest }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleClick = (event) => {
    const isModified = event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0;
    if (isModified) return;

    event.preventDefault();
    onClick?.();

    if (pathname === '/') {
      scrollToSection(to);
    } else {
      navigate('/', { state: { scrollTo: to } });
    }
  };

  return (
    <a href={`/#${to}`} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

export default ScrollLink;