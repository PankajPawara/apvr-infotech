import { useSyncExternalStore } from 'react';

export interface LandingSectionConfig {
  id: string;
  label: string;
  href: string;
  navHref: string;
}

/**
 * Single source of truth for landing-page section checkpoints and
 * how each section maps to the primary navbar destination.
 */
export const LANDING_SECTIONS: readonly LandingSectionConfig[] = [
  { id: 'home', label: 'Home', href: '/#home', navHref: '/' },
  { id: 'about', label: 'About', href: '/#about', navHref: '/#about' },
  { id: 'services', label: 'Services', href: '/#services', navHref: '/services' },
  { id: 'problems', label: 'Challenges', href: '/#problems', navHref: '/#problems' },
  { id: 'why-apvr', label: 'Why APVR', href: '/#why-apvr', navHref: '/services' },
  { id: 'work', label: 'Our Work', href: '/#work', navHref: '/#work' },
  { id: 'process', label: 'Process', href: '/#process', navHref: '/#work' },
  { id: 'technologies', label: 'Technologies', href: '/#technologies', navHref: '/#work' },
  { id: 'testimonials', label: 'Testimonials', href: '/#testimonials', navHref: '/#work' },
  { id: 'insights', label: 'Insights', href: '/#insights', navHref: '/#insights' },
  { id: 'faq', label: 'FAQ', href: '/#faq', navHref: '/#insights' },
  { id: 'contact', label: 'Contact', href: '/#contact', navHref: '/#contact' },
] as const;

export interface SectionNavSnapshot {
  pathname: string;
  isHome: boolean;
  activeSectionId: string;
  activeIndex: number;
  activeNavHref: string | null;
}

const normalizePath = (rawPath: string) =>
  rawPath !== '/' ? rawPath.replace(/\/+$/, '') : '/';

const getSectionById = (id: string) =>
  LANDING_SECTIONS.find((section) => section.id === id) ?? null;

const getSectionIndexById = (id: string) =>
  LANDING_SECTIONS.findIndex((section) => section.id === id);

const resolveRouteNavHref = (normalizedPath: string): string | null => {
  if (normalizedPath === '/services' || normalizedPath.startsWith('/services/')) {
    return '/services';
  }
  return null;
};

const getSnapshotFromValues = (
  rawPath: string,
  activeSectionId: string
): SectionNavSnapshot => {
  const pathname = normalizePath(rawPath);
  const isHome = pathname === '/';
  if (!isHome) {
    return {
      pathname,
      isHome: false,
      activeSectionId: '',
      activeIndex: -1,
      activeNavHref: resolveRouteNavHref(pathname),
    };
  }
  const index = Math.max(0, getSectionIndexById(activeSectionId));
  const section = LANDING_SECTIONS[index];
  return {
    pathname,
    isHome: true,
    activeSectionId: section.id,
    activeIndex: index,
    activeNavHref: section.navHref,
  };
};

// Module-level singleton state shared by HeaderNav and SectionProgress
let initialized = false;
let subscribers = 0;
const listeners = new Set<() => void>();

let currentPathname = '/';
let currentSectionId = LANDING_SECTIONS[0].id;
let snapshot: SectionNavSnapshot = getSnapshotFromValues('/', currentSectionId);

let sectionObserver: IntersectionObserver | null = null;
let scrollLockTimer: number | null = null;
let scrollLockedUntil = 0;
let edgeCheckRaf: number | null = null;
const intersectingIds = new Set<string>();

const syncActiveSectionAttributes = (activeId: string) => {
  if (typeof document === 'undefined') return;
  for (const section of LANDING_SECTIONS) {
    const el = document.getElementById(section.id);
    if (!el) continue;
    if (section.id === activeId) {
      el.setAttribute('data-active-section', 'true');
    } else {
      el.removeAttribute('data-active-section');
    }
  }
};

const emit = () => {
  const next = getSnapshotFromValues(currentPathname, currentSectionId);
  syncActiveSectionAttributes(next.isHome ? next.activeSectionId : '');
  if (
    next.pathname === snapshot.pathname &&
    next.isHome === snapshot.isHome &&
    next.activeSectionId === snapshot.activeSectionId &&
    next.activeIndex === snapshot.activeIndex &&
    next.activeNavHref === snapshot.activeNavHref
  ) {
    return;
  }
  snapshot = next;
  listeners.forEach((listener) => listener());
};

const clearScrollLock = () => {
  scrollLockedUntil = 0;
  if (scrollLockTimer !== null) {
    window.clearTimeout(scrollLockTimer);
    scrollLockTimer = null;
  }
};

const lockSectionTemporarily = (durationMs = 850) => {
  clearScrollLock();
  scrollLockedUntil = performance.now() + durationMs;
  scrollLockTimer = window.setTimeout(() => {
    scrollLockedUntil = 0;
    scrollLockTimer = null;
    computeActiveFromViewport();
  }, durationMs);
};

const isAtDocumentBottom = () => {
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  return maxScroll > 40 && window.scrollY >= maxScroll - 64;
};

const computeActiveFromViewport = () => {
  if (typeof window === 'undefined') return;
  if (normalizePath(window.location.pathname) !== '/') return;
  if (performance.now() < scrollLockedUntil) return;

  if (window.scrollY < 96) {
    currentSectionId = 'home';
    emit();
    return;
  }

  if (isAtDocumentBottom()) {
    currentSectionId = LANDING_SECTIONS[LANDING_SECTIONS.length - 1].id;
    emit();
    return;
  }

  // Probe line sits cleanly below the sticky navbar.
  // Skip sticky #home when checking bounds so it never swallows lower sections.
  const probeY = Math.min(window.innerHeight * 0.36, 320);
  let bestId = 'home';

  for (const section of LANDING_SECTIONS) {
    if (section.id === 'home') continue;
    const el = document.getElementById(section.id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top <= probeY) {
      bestId = section.id;
    } else {
      break;
    }
  }

  if (bestId !== currentSectionId) {
    currentSectionId = bestId;
    emit();
  } else {
    syncActiveSectionAttributes(bestId);
  }
};

const disconnectObserver = () => {
  if (sectionObserver) {
    sectionObserver.disconnect();
    sectionObserver = null;
  }
  intersectingIds.clear();
};

const connectObserver = () => {
  disconnectObserver();
  if (typeof window === 'undefined') return;

  currentPathname = normalizePath(window.location.pathname);
  if (currentPathname !== '/') {
    currentSectionId = '';
    emit();
    return;
  }

  const hashId = window.location.hash.replace(/^#/, '');
  const hashSection = hashId ? getSectionById(hashId) : null;
  if (hashSection) {
    currentSectionId = hashSection.id;
    emit();
  } else if (window.scrollY < 96) {
    currentSectionId = 'home';
    emit();
  } else {
    computeActiveFromViewport();
  }

  if (!('IntersectionObserver' in window)) return;

  sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          intersectingIds.add(entry.target.id);
        } else {
          intersectingIds.delete(entry.target.id);
        }
      }
      computeActiveFromViewport();
    },
    {
      // Observe across a narrow reading band plus top/bottom exits for crisp upward/downward updates
      rootMargin: '-18% 0px -48% 0px',
      threshold: [0, 0.15, 0.4, 0.75],
    }
  );

  for (const section of LANDING_SECTIONS) {
    const el = document.getElementById(section.id);
    if (el) sectionObserver.observe(el);
  }
};

const handleHashChange = () => {
  currentPathname = normalizePath(window.location.pathname);
  if (currentPathname !== '/') {
    emit();
    return;
  }
  const hashId = window.location.hash.replace(/^#/, '');
  if (!hashId) {
    currentSectionId = window.scrollY < 96 ? 'home' : currentSectionId;
    emit();
    computeActiveFromViewport();
    return;
  }
  const matched = getSectionById(hashId);
  if (matched) {
    currentSectionId = matched.id;
    lockSectionTemporarily(750);
    emit();
  }
};

const handleRouteSync = () => {
  clearScrollLock();
  connectObserver();
};

const handleScrollEdgeCheck = () => {
  if (currentPathname !== '/' || edgeCheckRaf !== null) return;
  edgeCheckRaf = window.requestAnimationFrame(() => {
    edgeCheckRaf = null;
    computeActiveFromViewport();
  });
};

const handleManualInteraction = () => {
  if (scrollLockedUntil > 0) {
    clearScrollLock();
  }
};

const ensureInitialized = () => {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  document.addEventListener('astro:after-swap', handleRouteSync);
  document.addEventListener('astro:page-load', handleRouteSync);
  window.addEventListener('popstate', handleRouteSync);
  window.addEventListener('hashchange', handleHashChange);
  window.addEventListener('scroll', handleScrollEdgeCheck, { passive: true });
  window.addEventListener('wheel', handleManualInteraction, { passive: true });
  window.addEventListener('touchstart', handleManualInteraction, { passive: true });
  connectObserver();
};

const teardownIfIdle = () => {
  if (!initialized || subscribers > 0 || typeof window === 'undefined') return;
  initialized = false;
  clearScrollLock();
  disconnectObserver();
  if (edgeCheckRaf !== null) {
    window.cancelAnimationFrame(edgeCheckRaf);
    edgeCheckRaf = null;
  }
  document.removeEventListener('astro:after-swap', handleRouteSync);
  document.removeEventListener('astro:page-load', handleRouteSync);
  window.removeEventListener('popstate', handleRouteSync);
  window.removeEventListener('hashchange', handleHashChange);
  window.removeEventListener('scroll', handleScrollEdgeCheck);
  window.removeEventListener('wheel', handleManualInteraction);
  window.removeEventListener('touchstart', handleManualInteraction);
};

const subscribe = (listener: () => void) => {
  subscribers += 1;
  listeners.add(listener);
  ensureInitialized();
  return () => {
    listeners.delete(listener);
    subscribers = Math.max(0, subscribers - 1);
    teardownIfIdle();
  };
};

const getSnapshot = () => snapshot;

export const navigateToLandingSection = (sectionId: string, options?: { updateHash?: boolean }) => {
  if (typeof window === 'undefined') return;
  const section = getSectionById(sectionId);
  if (!section) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';

  currentPathname = normalizePath(window.location.pathname);
  if (currentPathname !== '/') return;

  currentSectionId = section.id;
  lockSectionTemporarily(prefersReduced ? 120 : 900);
  emit();

  if (options?.updateHash !== false) {
    const nextUrl = section.id === 'home' ? '/' : `/#${section.id}`;
    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState(null, '', nextUrl);
    }
  }

  if (section.id === 'home') {
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const target = document.getElementById(section.id);
  if (target) {
    target.scrollIntoView({ behavior, block: 'start' });
  }
};

export function useSectionNavigation(initialPath: string): SectionNavSnapshot {
  const serverSnapshot = getSnapshotFromValues(initialPath, LANDING_SECTIONS[0].id);
  return useSyncExternalStore(subscribe, getSnapshot, () => serverSnapshot);
}
