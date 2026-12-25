import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import {
  buildPageJsonLd,
  normalizePath,
  ROUTES,
  type AppRoutePath,
} from '../data/seoConfig';

interface RouterContextValue {
  pathname: string;
  routePath: AppRoutePath | null;
  search: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  routePath: '/',
  search: '',
  navigate: () => {},
});

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

function setJsonLd(routePath: AppRoutePath) {
  let el = document.head.querySelector<HTMLScriptElement>(
    'script[type="application/ld+json"]',
  );
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(buildPageJsonLd(routePath));
}

interface RouterProviderProps {
  children: ReactNode;
  initialUrl?: string;
}

export function RouterProvider({ children, initialUrl }: RouterProviderProps) {
  const [locationState, setLocationState] = useState(() => {
    if (initialUrl) {
      const parsed = new URL(initialUrl, 'https://dinegrowth.com');
      return { pathname: parsed.pathname, search: parsed.search };
    }
    if (typeof window !== 'undefined') {
      return {
        pathname: window.location.pathname,
        search: window.location.search,
      };
    }
    return { pathname: '/', search: '' };
  });

  const routePath = normalizePath(locationState.pathname);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;
    const url = new URL(to, window.location.origin);
    const nextPathname = url.pathname;
    const nextSearch = url.search;

    if (
      nextPathname === window.location.pathname &&
      nextSearch === window.location.search &&
      !url.hash
    ) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.history.pushState({}, '', `${nextPathname}${nextSearch}${url.hash}`);
    setLocationState({ pathname: nextPathname, search: nextSearch });

    if (url.hash) {
      window.requestAnimationFrame(() => {
        const target = document.querySelector(url.hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setLocationState({
        pathname: window.location.pathname,
        search: window.location.search,
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (!routePath) {
      document.title = 'Page Not Found | DineGrowth';
      setMetaTag('name', 'robots', 'noindex, follow');
      document.head.querySelector('link[rel="canonical"]')?.remove();
      document.head.querySelector('script[type="application/ld+json"]')?.remove();
      return;
    }

    const meta = ROUTES[routePath];
    document.title = meta.title;
    setMetaTag(
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    );
    setMetaTag('name', 'description', meta.description);
    setCanonical(meta.canonical);

    setMetaTag('property', 'og:url', meta.canonical);
    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);
    setMetaTag('property', 'og:image', meta.image);
    setMetaTag('property', 'og:image:alt', meta.imageAlt);

    setMetaTag('name', 'twitter:title', meta.title);
    setMetaTag('name', 'twitter:description', meta.description);
    setMetaTag('name', 'twitter:image', meta.image);
    setMetaTag('name', 'twitter:image:alt', meta.imageAlt);

    setJsonLd(routePath);
  }, [routePath]);

  return (
    <RouterContext.Provider
      value={{
        pathname: locationState.pathname,
        routePath,
        search: locationState.search,
        navigate,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}
