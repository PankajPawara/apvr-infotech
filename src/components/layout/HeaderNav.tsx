import { useEffect, useId, useMemo, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  HiOutlineArrowRight,
  HiOutlineBars3,
  HiOutlineChevronDown,
  HiOutlineXMark,
} from 'react-icons/hi2';
import { primaryNavigation, siteConfig } from '../../data/site';
import {
  navigateToLandingSection,
  useSectionNavigation,
} from '../../lib/sectionNavigation';
import { MOTION_EASE_CONTROL } from '../motion/motionConfig';
import GooeyNav, { type GooeyNavItem } from '../ui/GooeyNav';

interface HeaderNavProps {
  currentPath: string;
}

const hrefToLandingSectionId = (href: string): string | null => {
  if (href === '/') return 'home';
  if (href.startsWith('/#')) return href.slice(2);
  return null;
};

export default function HeaderNav({ currentPath }: HeaderNavProps) {
  const { isHome, activeNavHref } = useSectionNavigation(currentPath);

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dropdownId = useId();
  const mobileMenuId = useId();

  useEffect(() => {
    setHydrated(true);

    const closeMenusOnRoute = () => {
      setDropdownOpen(false);
      setMobileOpen(false);
      setMobileServicesOpen(false);
    };

    document.addEventListener('astro:after-swap', closeMenusOnRoute);
    document.addEventListener('astro:page-load', closeMenusOnRoute);
    window.addEventListener('popstate', closeMenusOnRoute);
    return () => {
      document.removeEventListener('astro:after-swap', closeMenusOnRoute);
      document.removeEventListener('astro:page-load', closeMenusOnRoute);
      window.removeEventListener('popstate', closeMenusOnRoute);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        if (mobileOpen) {
          setMobileOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    };

    const handleClickOutside = (event: MouseEvent | globalThis.MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    };
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const openDropdownByHover = () => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    hoverOpenedAtRef.current = Date.now();
    setDropdownOpen(true);
  };

  const handleServicesButtonClick = () => {
    if (Date.now() - hoverOpenedAtRef.current < 400) {
      setDropdownOpen(true);
      return;
    }
    setDropdownOpen((prev) => !prev);
  };

  const scheduleCloseDropdown = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      hoverOpenedAtRef.current = 0;
      setDropdownOpen(false);
    }, 140);
  };

  const handleNavClick = (event: MouseEvent<HTMLElement>, href: string) => {
    const sectionId = isHome ? hrefToLandingSectionId(href) : null;
    if (sectionId) {
      event.preventDefault();
      navigateToLandingSection(sectionId);
      setMobileOpen(false);
    }
  };

  const activeNavIndex = useMemo(
    () => primaryNavigation.findIndex((item) => item.href === activeNavHref),
    [activeNavHref]
  );

  const isActive = (href: string) => activeNavHref === href;

  const gooeyItems = useMemo<GooeyNavItem[]>(
    () =>
      primaryNavigation.map((item) => {
        if (item.children) {
          return {
            id: item.label,
            label: item.label,
            href: item.href,
            isButton: true,
            expanded: dropdownOpen,
            controlsId: dropdownId,
            onMouseEnter: openDropdownByHover,
            onMouseLeave: scheduleCloseDropdown,
            onItemClick: handleServicesButtonClick,
            renderAdornment: () => (
              <HiOutlineChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            ),
            renderPortal: () => (
              <div ref={dropdownRef} className="absolute left-0 top-full z-50">
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      id={dropdownId}
                      role="region"
                      aria-label="Services submenu"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.24, ease: MOTION_EASE_CONTROL }}
                      onMouseEnter={openDropdownByHover}
                      onMouseLeave={scheduleCloseDropdown}
                      className="mt-2 w-[380px] rounded-xl border border-border-token bg-white/95 p-3 shadow-[var(--shadow-nav)]"
                    >
                      <div className="mb-2 flex items-center justify-between border-b border-border-token px-2.5 pb-2">
                        <span className="text-xs font-semibold text-muted">
                          Core Capabilities
                        </span>
                        <a
                          href="/services"
                          onClick={() => setDropdownOpen(false)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-primary-accessible transition-colors hover:text-primary-hover"
                        >
                          View All
                          <HiOutlineArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                      <ul className="space-y-0.5">
                        {item.children?.map((subItem) => (
                          <li key={subItem.label}>
                            <a
                              href={subItem.href}
                              onClick={() => setDropdownOpen(false)}
                              className="block rounded-lg px-3 py-2 transition-colors hover:bg-surface-soft/80 focus:bg-surface-soft"
                            >
                              <div className="text-sm font-semibold text-navy">{subItem.label}</div>
                              <div className="text-xs text-muted">{subItem.description}</div>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ),
          };
        }

        return {
          id: item.label,
          label: item.label,
          href: item.href,
          onItemClick: (event) => handleNavClick(event, item.href),
        };
      }),
    [dropdownId, dropdownOpen, isHome]
  );

  return (
    <MotionConfig reducedMotion="user">
      {/* Desktop Navigation powered by React Bits Gooey Nav */}
      <div className="hidden lg:flex items-center">
        <GooeyNav
          items={gooeyItems}
          activeIndex={activeNavIndex}
          ariaLabel="Primary navigation"
          hydrated={hydrated}
          color="#2563EB"
          activeTextColor="#FFFFFF"
          colors={['#2563EB', '#3B82F6', '#38BDF8']}
          hoverColor="rgba(56, 189, 248, 0.16)"
          size="md"
          animationTime={520}
          particleCount={9}
          timeVariance={180}
          spread={28}
          gooeyness={0.44}
          wobble={0.28}
        />
      </div>

      {/* Desktop CTA */}
      <div className="hidden lg:flex items-center gap-3">
        <a
          href={siteConfig.headerCta.href}
          className="animated-btn inline-flex items-center gap-2 rounded-lg bg-primary-accessible px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
        >
          <span>{siteConfig.headerCta.label}</span>
          <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* Mobile Menu Trigger */}
      <button
        ref={menuButtonRef}
        type="button"
        data-hydrated={hydrated ? 'true' : 'false'}
        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={mobileOpen}
        aria-controls={mobileMenuId}
        onClick={() => setMobileOpen((prev) => !prev)}
        className="header-mobile-trigger inline-flex lg:hidden items-center justify-center rounded-lg border border-blue-soft/45 bg-white/85 p-2 text-navy transition-colors hover:bg-surface-soft"
      >
        {mobileOpen ? (
          <HiOutlineXMark className="h-5 w-5" aria-hidden="true" />
        ) : (
          <HiOutlineBars3 className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id={mobileMenuId}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: MOTION_EASE_CONTROL }}
            className="fixed inset-x-0 top-[var(--header-height)] bottom-0 z-50 overflow-y-auto border-t border-border-token bg-white px-5 py-6 lg:hidden"
          >
            <nav aria-label="Mobile links" className="flex flex-col gap-1">
              {primaryNavigation.map((item) => {
                if (item.children) {
                  const active = isActive(item.href);
                  return (
                    <div key={item.label} className="rounded-lg border border-border-token bg-surface-subtle p-2">
                      <button
                        type="button"
                        aria-expanded={mobileServicesOpen}
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-base font-semibold ${
                          active ? 'text-primary-accessible' : 'text-navy'
                        }`}
                      >
                        <span>{item.label}</span>
                        <HiOutlineChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                      {mobileServicesOpen && (
                        <ul className="mt-1 space-y-1 border-t border-border-token pt-2">
                          <li>
                            <a
                              href="/services"
                              onClick={() => setMobileOpen(false)}
                              className="block rounded-lg px-3 py-2 text-sm font-semibold text-primary-accessible"
                            >
                              All Services Overview
                            </a>
                          </li>
                          {item.children.map((subItem) => (
                            <li key={subItem.label}>
                              <a
                                href={subItem.href}
                                onClick={() => setMobileOpen(false)}
                                className="block rounded-lg px-3 py-2 text-sm font-medium text-body hover:bg-white"
                              >
                                {subItem.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                }

                const active = isActive(item.href);
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(event) => {
                      handleNavClick(event, item.href);
                      setMobileOpen(false);
                    }}
                    aria-current={active ? 'page' : undefined}
                    className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      active
                        ? 'bg-surface-soft font-semibold text-primary-hover'
                        : 'text-navy hover:bg-surface-soft/60'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="mt-6 border-t border-border-token pt-6 space-y-3">
              <a
                href={siteConfig.headerCta.href}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-accessible px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                <span>{siteConfig.headerCta.label}</span>
                <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <div className="border-t border-border-token pt-4 text-xs text-body space-y-1.5">
                <p className="font-semibold text-navy">Direct Contact</p>
                <p>
                  <a href={siteConfig.contact.emailHref} className="underline hover:text-primary-accessible">
                    {siteConfig.contact.email}
                  </a>
                </p>
                <p>
                  <a href={siteConfig.contact.phoneHref} className="underline hover:text-primary-accessible">
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
