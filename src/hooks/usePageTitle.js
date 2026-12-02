import { useEffect } from 'react';

/** Sets the browser tab title while a page is mounted, and restores the previous one when it leaves. */
function usePageTitle(title) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    return () => {
      document.title = previousTitle;
    };
  }, [title]);
}

export default usePageTitle;