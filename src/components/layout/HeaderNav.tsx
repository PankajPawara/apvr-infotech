import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  HiOutlineArrowRight,
  HiOutlineBars3,
  HiOutlineChartBarSquare,
  HiOutlineChevronDown,
  HiOutlineCircleStack,
  HiOutlineCpuChip,
  HiOutlineDevicePhoneMobile,
  HiOutlineGlobeAlt,
  HiOutlinePaintBrush,
  HiOutlineSparkles,
  HiOutlineSquares2X2,
  HiOutlineXMark,
} from 'react-icons/hi2';
import { primaryNavigation, serviceDropdownGroups, siteConfig } from '../../data/site';

const SERVICE_MENU_ICONS: Record<string, typeof HiOutlineCircleStack> = {
  '/services/data-engineering': HiOutlineCircleStack,
  '/services/data-analytics-bi': HiOutlineChartBarSquare,
  '/services/generative-ai': HiOutlineSparkles,
  '/services/ai-machine-learning': HiOutlineCpuChip,
  '/services/website-development': HiOutlineGlobeAlt,
  '/services/ui-ux-design': HiOutlinePaintBrush,
  '/services/mobile-app-development': HiOutlineDevicePhoneMobile,
  '/services/custom-software-saas': HiOutlineSquares2X2,
};
import {
  navigateToLandingSection,
  useSectionNavigation,
} from '../../lib/sectionNavigation';

interface HeaderNavProps {
  currentPath: string;
}

const normalizePath = (path: string) => {
  if (!path || path === '/') return '/';
  return path.replace(/\/+$/, '');
};

export default function HeaderNav({ currentPath }: HeaderNavProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [activePath, setActivePath] = useState(() => normalizePath(currentPath));

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);

  const dropdownId = useId();
  const mobileMenuId = useId();
  const sectionNav = useSectionNavigation(currentPath);

  useEffect(() => {
    const syncPath = () => {
      setActivePath(normalizePath(window.location.pathname));
      setDropdownOpen(false);
      setMobileOpen(false);
      setMobileServicesOpen(false);
    };

    syncPath();
    document.addEventListener('astro:after-swap', syncPath);
    document.addEventListener('astro:page-load', syncPath);
    window.addEventListener('popstate', syncPath);
    return () => {
      document.removeEventListener('astro:after-swap', syncPath);
      document.removeEventListener('astro:page-load', syncPath);
      window.removeEventListener('popstate', syncPath);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (dropdownOpen) {
          setDropdownOpen(false);
          triggerRef.current?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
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
  }, [dropdownOpen, mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isRouteActive = (href: string) => {
    if (sectionNav.isHome && sectionNav.activeNavHref) {
      return href === sectionNav.activeNavHref;
    }
    const normalized = normalizePath(href);
    if (normalized === '/') return activePath === '/';
    return activePath === normalized || activePath.startsWith(`${normalized}/`);
  };

  const handleNavLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    closeMobile = false
  ) => {
    if (closeMobile) setMobileOpen(false);
    if (!sectionNav.isHome) return;

    if (href === '/') {
      event.preventDefault();
      navigateToLandingSection('home');
      return;
    }

    if (href.startsWith('/#')) {
      const targetId = href.slice(2);
      if (targetId && document.getElementById(targetId)) {
        event.preventDefault();
        navigateToLandingSection(targetId);
      }
    }
  };

  const openDropdownByHover = () => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    hoverOpenedAtRef.current = Date.now();
    setDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = window.setTimeout(() => {
      hoverOpenedAtRef.current = 0;
      setDropdownOpen(false);
    }, 150);
  };

  const handleServicesClick = () => {
    if (Date.now() - hoverOpenedAtRef.current < 350) {
      setDropdownOpen(true);
      return;
    }
    setDropdownOpen((prev) => !prev);
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Desktop Navigation */}
      <nav
        aria-label="Primary navigation"
        className="gooey-nav-root hidden lg:flex items-center gap-1"
      >
        {primaryNavigation.map((item) => {
          const active = isRouteActive(item.href);

          if (item.groups) {
            return (
              <div
                key={item.label}
                ref={dropdownRef}
                className="relative"
                onMouseEnter={openDropdownByHover}
                onMouseLeave={scheduleCloseDropdown}
              >
                <button
                  ref={triggerRef}
                  type="button"
                  aria-expanded={dropdownOpen}
                  aria-controls={dropdownId}
                  onClick={handleServicesClick}
                  className={`relative inline-flex min-h-[44px] items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-[14px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary xl:gap-1.5 xl:px-3.5 xl:text-[15px] ${
                    active
                      ? 'bg-[var(--gn-active-bg)] font-semibold text-[var(--gn-active-ink)] after:absolute after:inset-x-2.5 after:bottom-1.5 after:h-[2px] after:rounded-full after:bg-[var(--gn-active-bar)] xl:after:inset-x-3.5'
                      : dropdownOpen
                        ? 'bg-[var(--gn-hover)] font-semibold text-[var(--gn-ink)]'
                        : 'font-medium text-[var(--gn-muted)] hover:bg-[var(--gn-hover)] hover:text-[var(--gn-ink)]'
                  }`}
                >
                  <span>{item.label}</span>
                  <motion.span
                    animate={{ rotate: dropdownOpen ? 180 : 0 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex"
                  >
                    <HiOutlineChevronDown className="h-4 w-4" aria-hidden="true" />
                  </motion.span>
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      id={dropdownId}
                      role="region"
                      aria-label="Services menu"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-1/2 top-full z-50 mt-2 w-[740px] -translate-x-1/2 rounded-[14px] border border-border-token bg-white p-5 text-left shadow-[var(--shadow-nav)]"
                    >
                      <div className="mb-4 flex items-center justify-between border-b border-border-token pb-3">
                        <span className="type-label text-muted">
                          Data, AI &amp; Digital Engineering Capabilities
                        </span>
                        <a
                          href="/services"
                          onClick={() => setDropdownOpen(false)}
                          className="group inline-flex items-center gap-1.5 text-xs font-semibold text-primary-hover transition-colors hover:text-navy"
                        >
                          <span>View all services</span>
                          <HiOutlineArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>

                      <div className="grid grid-cols-3 gap-5">
                        {serviceDropdownGroups.map((group) => (
                          <div key={group.groupLabel} className="space-y-2">
                            <p className="px-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                              {group.groupLabel}
                            </p>
                            <ul className="space-y-1">
                              {group.items.map((subItem) => {
                                const subActive = isRouteActive(subItem.href);
                                const Icon = SERVICE_MENU_ICONS[subItem.href] ?? HiOutlineSquares2X2;
                                return (
                                  <li key={subItem.href}>
                                    <a
                                      href={subItem.href}
                                      onClick={() => setDropdownOpen(false)}
                                      aria-current={subActive ? 'page' : undefined}
                                      className={`group/item flex items-start gap-2.5 rounded-lg px-2.5 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
                                        subActive
                                          ? 'bg-surface-soft text-primary-hover'
                                          : 'hover:bg-surface-soft/75'
                                      }`}
                                    >
                                      <span
                                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200 ${
                                          subActive
                                            ? 'border-primary-hover bg-primary-hover text-white'
                                            : 'border-border-token bg-surface-soft text-primary-hover group-hover/item:border-primary-hover group-hover/item:bg-primary-hover group-hover/item:text-white'
                                        }`}
                                      >
                                        <Icon className="h-[17px] w-[17px]" aria-hidden="true" />
                                      </span>
                                      <span className="min-w-0 flex-1">
                                        <span className="block text-sm font-semibold text-navy">
                                          {subItem.label}
                                        </span>
                                        <span className="mt-0.5 block text-xs leading-snug text-muted">
                                          {subItem.description}
                                        </span>
                                      </span>
                                    </a>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          }

          return (
            <a
              key={item.label}
              href={item.href}
              onClick={(event) => handleNavLinkClick(event, item.href)}
              aria-current={active ? (sectionNav.isHome ? 'location' : 'page') : undefined}
              className={`relative inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg px-2.5 py-2 text-[14px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary xl:px-3.5 xl:text-[15px] ${
                active
                  ? 'bg-[var(--gn-active-bg)] font-semibold text-[var(--gn-active-ink)] after:absolute after:inset-x-2.5 after:bottom-1.5 after:h-[2px] after:rounded-full after:bg-[var(--gn-active-bar)] xl:after:inset-x-3.5'
                  : 'font-medium text-[var(--gn-muted)] hover:bg-[var(--gn-hover)] hover:text-[var(--gn-ink)]'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      {/* Desktop Primary CTA */}
      <div className="hidden lg:flex items-center shrink-0">
        <a href={siteConfig.headerCta.href} className="btn-primary group whitespace-nowrap lg:px-4 xl:px-6">
          <span>{siteConfig.headerCta.label}</span>
          <HiOutlineArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      </div>

      {/* Mobile Menu Trigger (>= 44x44px tap target) */}
      <button
        ref={menuButtonRef}
        type="button"
        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={mobileOpen}
        aria-controls={mobileMenuId}
        onClick={() => setMobileOpen((prev) => !prev)}
        className="header-mobile-trigger inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-token bg-white text-navy transition-colors hover:border-primary hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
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
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[var(--header-height-mobile)] bottom-0 z-50 overflow-y-auto border-t border-border-token bg-white px-5 py-6 md:top-[var(--header-height)] lg:hidden"
          >
            <nav aria-label="Mobile navigation links" className="flex flex-col gap-1.5">
              {primaryNavigation.map((item) => {
                const active = isRouteActive(item.href);

                if (item.groups) {
                  return (
                    <div
                      key={item.label}
                      className="rounded-xl border border-border-token bg-surface-subtle/70 p-2"
                    >
                      <button
                        type="button"
                        aria-expanded={mobileServicesOpen}
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-base font-semibold ${
                          active ? 'text-primary-hover' : 'text-navy'
                        }`}
                      >
                        <span>{item.label}</span>
                        <motion.span
                          animate={{ rotate: mobileServicesOpen ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="inline-flex"
                        >
                          <HiOutlineChevronDown className="h-4 w-4" aria-hidden="true" />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-2 space-y-4 border-t border-border-token px-1 pt-3 pb-1">
                              <a
                                href="/services"
                                onClick={() => setMobileOpen(false)}
                                className="flex min-h-[44px] items-center rounded-lg px-2.5 text-sm font-semibold text-primary-hover hover:bg-white"
                              >
                                All Services Overview
                              </a>

                              {serviceDropdownGroups.map((group) => (
                                <div key={group.groupLabel} className="space-y-1">
                                  <p className="px-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                                    {group.groupLabel}
                                  </p>
                                  <ul className="space-y-0.5">
                                    {group.items.map((subItem) => {
                                      const Icon = SERVICE_MENU_ICONS[subItem.href] ?? HiOutlineSquares2X2;
                                      return (
                                        <li key={subItem.href}>
                                          <a
                                            href={subItem.href}
                                            onClick={() => setMobileOpen(false)}
                                            className="flex min-h-[44px] items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium text-body hover:bg-white hover:text-navy"
                                          >
                                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border-token bg-surface-soft text-primary-hover">
                                              <Icon className="h-4 w-4" aria-hidden="true" />
                                            </span>
                                            <span>{subItem.label}</span>
                                          </a>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(event) => handleNavLinkClick(event, item.href, true)}
                    aria-current={active ? (sectionNav.isHome ? 'location' : 'page') : undefined}
                    className={`flex min-h-[44px] items-center rounded-lg px-4 text-base font-medium transition-colors ${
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

            <div className="mt-6 space-y-5 border-t border-border-token pt-6">
              <a
                href={siteConfig.headerCta.href}
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full"
              >
                <span>{siteConfig.headerCta.label}</span>
                <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <div className="space-y-1.5 text-sm text-body">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  Direct Contact
                </p>
                <p>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="inline-flex min-h-[44px] items-center underline underline-offset-2 hover:text-primary-hover"
                  >
                    {siteConfig.contact.email}
                  </a>
                </p>
                <p>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="inline-flex min-h-[44px] items-center underline underline-offset-2 hover:text-primary-hover"
                  >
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
