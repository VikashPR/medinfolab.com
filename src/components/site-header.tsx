'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navigation } from '@/lib/navigation';
import { useSiteSettings } from '@/context/SiteSettingsContext';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { settings } = useSiteSettings();

  // Hide public header in admin dashboard
  if (pathname.startsWith('/admin')) {
    return null;
  }

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setOpen(false);
    if (pathname === href) {
      e.preventDefault();
      if (typeof window !== 'undefined') {
        if (window.location.hash) {
          window.history.replaceState(null, '', href);
        }
        const prefersReduced = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;
        window.scrollTo({
          top: 0,
          behavior: prefersReduced ? 'auto' : 'smooth',
        });
      }
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-[#120609]/95 backdrop-blur-md transition-colors">
      <div className="w-full px-2 sm:px-3 lg:px-4 flex min-h-[96px] py-1.5 items-center justify-between gap-2 lg:gap-4">
        {/* Top-Left: MINDH Logo linking to Home */}
        <Link
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="focus-ring flex shrink-0 items-center hover:opacity-90 transition-opacity"
          aria-label="MINDH Lab Home"
        >
          <div className="flex items-center rounded-xl bg-white dark:bg-white p-1.5 shadow-xs border border-slate-200/40 dark:border-transparent">
            <img
              src={settings.headerLogoUrl || '/mindh-logo.png'}
              alt={settings.labName || 'MINDH Lab'}
              className="h-14 sm:h-16 md:h-[72px] lg:h-[78px] w-auto object-contain"
            />
          </div>
        </Link>

        {/* Desktop Navigation: Stretches across from MINDH Logo to IITH Logo */}
        <nav
          className="hidden md:flex flex-1 items-center justify-evenly px-2 lg:px-6"
          aria-label="Primary navigation"
        >
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`focus-ring rounded-lg px-2.5 lg:px-3.5 xl:px-4 py-2 lg:py-2.5 text-sm lg:text-base xl:text-[17px] font-semibold whitespace-nowrap transition ${
                  isActive
                    ? 'bg-maroon-50 dark:bg-maroon-950/80 text-maroon-800 dark:text-maroon-300 font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-maroon-50 dark:hover:bg-maroon-950/60 hover:text-maroon-800 dark:hover:text-maroon-300'
                }`}
              >
                {item.label === 'Contact' ? 'Contact Us' : item.label}
              </Link>
            );
          })}
        </nav>

        {/* Top-Right: IITH Logo linking to https://www.iith.ac.in/ */}
        <div className="hidden md:flex shrink-0 items-center pl-3 border-l border-slate-200 dark:border-slate-800">
          <a
            href="https://www.iith.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring flex items-center hover:opacity-85 transition-opacity"
            title="Indian Institute of Technology Hyderabad"
          >
            <div className="flex items-center rounded-xl bg-white dark:bg-white p-1.5 shadow-xs border border-slate-200/40 dark:border-transparent">
              <img
                src={settings.bottomRightLogoUrl || '/iith-logo.png'}
                alt="IIT Hyderabad"
                className="h-14 sm:h-16 md:h-[72px] lg:h-[78px] w-auto object-contain"
              />
            </div>
          </a>
        </div>

        {/* Mobile Header: Top-Right IITH Logo + Hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <a
            href="https://www.iith.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring flex items-center hover:opacity-85 transition-opacity"
            title="Indian Institute of Technology Hyderabad"
          >
            <div className="flex items-center rounded-md bg-white dark:bg-white p-1 shadow-xs border border-slate-200/40 dark:border-transparent">
              <img
                src={settings.bottomRightLogoUrl || '/iith-logo.png'}
                alt="IIT Hyderabad"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </div>
          </a>
          <button
            type="button"
            className="focus-ring rounded-lg p-2 text-slate-800 dark:text-slate-200"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav className="container-wide border-t border-slate-200 dark:border-slate-800 py-3 md:hidden bg-white dark:bg-[#120609]" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="focus-ring block border-b border-slate-100 dark:border-slate-800 py-3 text-base font-semibold text-slate-800 dark:text-slate-200 last:border-0"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-500">Affiliation</span>
            <a
              href="https://www.iith.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-maroon-700 dark:hover:text-maroon-400 transition-colors"
            >
              <span>IIT Hyderabad</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
