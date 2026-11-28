'use client';

import React, { useState, useEffect, useRef, useId } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Container } from '../ui/Container';
import { Logo } from '../ui/Logo';
import { BrandKitIcon } from '@/components/ui/BrandKitIcon';
import { MOTION_EASE, collapseTransition, motionDurations } from '@/lib/motion';
import { NAV_ITEMS, type NavItem } from '@/data/navMap';

const SCROLL_THRESHOLD = 24;
const SCROLL_IN_DURATION = 0.32;
const OPEN_DELAY_MS = 120;
const CLOSE_DELAY_MS = 220;

/** Light-only nav. Offerings flyout on hover; Locations stays a hub link. */
export function Navigation() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [playScrollIn, setPlayScrollIn] = useState(false);
  const [headerSlideY, setHeaderSlideY] = useState(0);
  const [hoveredNavIndex, setHoveredNavIndex] = useState<number | null>(null);
  const [openFlyout, setOpenFlyout] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const prevScrolled = useRef(false);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeNavIndex = NAV_ITEMS.findIndex(
    (item) => pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href)),
  );
  const pillIndex = hoveredNavIndex ?? (activeNavIndex >= 0 ? activeNavIndex : null);

  const clearTimers = () => {
    if (openTimer.current) clearTimeout(openTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    openTimer.current = null;
    closeTimer.current = null;
  };

  const scheduleOpen = (href: string) => {
    clearTimers();
    openTimer.current = setTimeout(() => setOpenFlyout(href), OPEN_DELAY_MS);
  };

  const scheduleClose = () => {
    clearTimers();
    closeTimer.current = setTimeout(() => setOpenFlyout(null), CLOSE_DELAY_MS);
  };

  const closeFlyoutNow = () => {
    clearTimers();
    setOpenFlyout(null);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (scrolled && !prevScrolled.current) setPlayScrollIn(true);
    prevScrolled.current = scrolled;
  }, [scrolled]);

  useEffect(() => {
    if (!playScrollIn) {
      setHeaderSlideY(0);
      return;
    }
    setHeaderSlideY(-8);
    const frame = requestAnimationFrame(() => setHeaderSlideY(0));
    const t = setTimeout(() => setPlayScrollIn(false), 500);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(t);
    };
  }, [playScrollIn]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      if (typeof document !== 'undefined') document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setMobileExpanded(null);
    closeFlyoutNow();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!openFlyout) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeFlyoutNow();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openFlyout]);

  useEffect(() => () => clearTimers(), []);

  if (!mounted) return null;

  return (
    <motion.header
      initial={false}
      animate={{
        backgroundColor: scrolled ? 'rgba(255,255,255,0.86)' : 'transparent',
        borderBottomColor: scrolled ? 'rgba(226,232,240,0.9)' : 'transparent',
        boxShadow: scrolled ? '0 10px 30px rgba(15,23,42,0.06)' : '0 0 0 transparent',
        y: headerSlideY,
      }}
      transition={{
        duration: playScrollIn ? SCROLL_IN_DURATION : 0.25,
        ease: MOTION_EASE,
      }}
      style={{
        backdropFilter: scrolled ? 'blur(14px)' : 'blur(0px)',
        WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'blur(0px)',
      }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-transparent"
    >
      <Container>
        <div className="relative flex h-16 items-center justify-between gap-3 md:h-[4.5rem]">
          <motion.a
            href="/"
            className="relative z-10 inline-flex shrink-0 items-center"
            whileHover={{ opacity: 0.92 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: motionDurations.micro, ease: MOTION_EASE }}
          >
            <Logo variant="full" size="navbar" withDarkBackground={true} showLink={false} />
          </motion.a>

          <nav
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block"
            aria-label="Primary"
            onMouseLeave={() => {
              setHoveredNavIndex(null);
              scheduleClose();
            }}
          >
            <div className="relative flex items-center gap-0.5 rounded-full bg-neutral-100/80 px-1.5 py-1">
              {NAV_ITEMS.map((item, index) => (
                <DesktopNavItem
                  key={item.href}
                  item={item}
                  index={index}
                  pillIndex={pillIndex}
                  openFlyout={openFlyout}
                  pathname={pathname}
                  reduceMotion={!!reduceMotion}
                  onHoverIndex={setHoveredNavIndex}
                  onScheduleOpen={scheduleOpen}
                  onScheduleClose={scheduleClose}
                  onKeepOpen={() => clearTimers()}
                />
              ))}
            </div>
          </nav>

          <div className="z-10 flex shrink-0 items-center">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-neutral-800 transition-colors hover:text-sky-600 md:hidden"
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={collapseTransition}
            className="border-b border-neutral-200 bg-white/95 backdrop-blur-md md:hidden"
          >
            <Container>
              <div className="space-y-1 py-3">
                {NAV_ITEMS.map((item) => {
                  const hasKids = !!item.children?.length;
                  const expanded = mobileExpanded === item.href;
                  return (
                    <div key={item.href}>
                      <div className="flex items-center gap-1">
                        <Link
                          href={item.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex-1 rounded-xl px-2 py-3 text-sm font-semibold text-neutral-900"
                        >
                          {item.label}
                        </Link>
                        {hasKids ? (
                          <button
                            type="button"
                            aria-expanded={expanded}
                            aria-label={`${expanded ? 'Collapse' : 'Expand'} ${item.label}`}
                            onClick={() =>
                              setMobileExpanded((cur) => (cur === item.href ? null : item.href))
                            }
                            className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100"
                          >
                            <ChevronDown
                              className={`size-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                            />
                          </button>
                        ) : null}
                      </div>
                      <AnimatePresence initial={false}>
                        {hasKids && expanded ? (
                          <motion.ul
                            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                            transition={collapseTransition}
                            className="mb-2 space-y-0.5 overflow-hidden pl-3"
                          >
                            {item.children!.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                  className="flex items-center gap-2.5 rounded-lg px-2 py-2.5 text-sm text-neutral-600 hover:bg-neutral-50"
                                >
                                  {child.kit ? (
                                    <BrandKitIcon name={child.kit} size="sm" className="rounded-md" />
                                  ) : null}
                                  <span className="font-medium">{child.label}</span>
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function DesktopNavItem({
  item,
  index,
  pillIndex,
  openFlyout,
  pathname,
  reduceMotion,
  onHoverIndex,
  onScheduleOpen,
  onScheduleClose,
  onKeepOpen,
}: {
  item: NavItem;
  index: number;
  pillIndex: number | null;
  openFlyout: string | null;
  pathname: string | null;
  reduceMotion: boolean;
  onHoverIndex: (i: number | null) => void;
  onScheduleOpen: (href: string) => void;
  onScheduleClose: () => void;
  onKeepOpen: () => void;
}) {
  const panelId = useId();
  const hasKids = !!item.children?.length;
  const isOpen = openFlyout === item.href;

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        onHoverIndex(index);
        if (hasKids) onScheduleOpen(item.href);
        else onScheduleClose();
      }}
      onFocusCapture={() => {
        if (hasKids) onScheduleOpen(item.href);
      }}
    >
      <Link
        href={item.href}
        className="relative z-10 inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900"
        aria-expanded={hasKids ? isOpen : undefined}
        aria-haspopup={hasKids ? 'true' : undefined}
        aria-controls={hasKids ? panelId : undefined}
      >
        {pillIndex === index && (
          <motion.span
            layoutId="nav-pill"
            className="absolute inset-0 z-0 rounded-full border border-neutral-200/80 bg-white shadow-sm"
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
          />
        )}
        <span className="relative z-10">{item.label}</span>
        {hasKids ? (
          <ChevronDown
            className={`relative z-10 size-3 opacity-50 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden
          />
        ) : null}
      </Link>

      <AnimatePresence>
        {hasKids && isOpen ? (
          <motion.div
            id={panelId}
            role="region"
            aria-label={`${item.label} links`}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 4 }}
            transition={{ duration: 0.18, ease: MOTION_EASE }}
            onMouseEnter={onKeepOpen}
            className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3"
          >
            <div className="min-w-[18rem] overflow-hidden rounded-2xl border border-neutral-200/90 bg-white p-2 shadow-xl shadow-neutral-900/10 ring-1 ring-black/[0.04]">
              <ul className="space-y-0.5">
                {item.children!.map((child) => {
                  const childActive = pathname === child.href;
                  return (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className={`flex items-start gap-3 rounded-xl px-2.5 py-2.5 transition-colors ${
                          childActive ? 'bg-sky-50' : 'hover:bg-neutral-50'
                        }`}
                      >
                        {child.kit ? (
                          <BrandKitIcon
                            name={child.kit}
                            size="md"
                            className="mt-0.5 rounded-lg shadow-sm"
                          />
                        ) : null}
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-neutral-900">
                            {child.label}
                          </span>
                          {child.description ? (
                            <span className="mt-0.5 line-clamp-2 block text-[11px] leading-snug text-neutral-500">
                              {child.description}
                            </span>
                          ) : null}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-1 border-t border-neutral-100 px-2.5 py-2">
                <Link
                  href={item.href}
                  className="text-[11px] font-semibold text-sky-700 hover:underline"
                >
                  View all {item.label.toLowerCase()} →
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
