import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export default function MetaPageViews() {
  const { pathname, search } = useLocation();
  const lastPage = useRef(null);

  useEffect(() => {
    const page = pathname + search;
    // Ignore StrictMode effect replay, same-page navigation, and section anchors.
    if (lastPage.current === page || typeof window.fbq !== 'function') return;

    window.fbq('track', 'PageView');
    lastPage.current = page;
  }, [pathname, search]);

  return null;
}
