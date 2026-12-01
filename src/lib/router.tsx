import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export interface ReservationPrefill {
  propertyId?: string;
  accommodationId?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  experienceId?: string;
  wellnessId?: string;
}

interface RouterContextValue {
  pathname: string;
  navigate: (to: string, prefill?: ReservationPrefill) => void;
  prefill: ReservationPrefill | null;
  clearPrefill: () => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  navigate: () => {},
  prefill: null,
  clearPrefill: () => {},
});

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return window.location.pathname || '/';
  });
  const [prefill, setPrefill] = useState<ReservationPrefill | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || '/');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string, nextPrefill?: ReservationPrefill) => {
    const normalized = to.startsWith('/') ? to : `/${to}`;
    if (nextPrefill) {
      setPrefill(nextPrefill);
    }
    if (normalized !== window.location.pathname) {
      window.history.pushState({}, '', normalized);
      setPathname(normalized);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const clearPrefill = useCallback(() => setPrefill(null), []);

  return (
    <RouterContext.Provider value={{ pathname, navigate, prefill, clearPrefill }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export function Link({
  to,
  prefill,
  className,
  children,
  onClick,
  ariaCurrent,
}: {
  to: string;
  prefill?: ReservationPrefill;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  ariaCurrent?: 'page' | undefined;
}) {
  const { navigate } = useRouter();
  return (
    <a
      href={to}
      aria-current={ariaCurrent}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        if (onClick) onClick();
        navigate(to, prefill);
      }}
    >
      {children}
    </a>
  );
}
