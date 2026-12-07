'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, MapPin, ArrowUpRight, Linkedin, Instagram } from 'lucide-react';
import { navigation } from '@/lib/navigation';
import { useSiteSettings } from '@/context/SiteSettingsContext';

export function SiteFooter() {
  const pathname = usePathname();
  const { settings } = useSiteSettings();

  // Hide in admin
  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c0305] text-slate-600 dark:text-slate-400 transition-colors">
      <div className="container-wide grid gap-10 py-14 md:grid-cols-4">
        {/* Brand & Mission (Bottom-Left: MINDH Logo linking to Home) */}
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-block focus-ring hover:opacity-90 transition-opacity"
            aria-label="MINDH Lab Home"
          >
            <div className="inline-flex items-center rounded-lg bg-white dark:bg-white p-1.5 shadow-xs border border-slate-200/50 dark:border-transparent">
              <img
                src={settings.footerLogoUrl || '/mindh-logo.png'}
                alt={settings.labName || 'MINDH Lab'}
                className="h-14 sm:h-16 md:h-[72px] w-auto object-contain"
              />
            </div>
          </Link>
          <p className="max-w-xs text-xs leading-5 text-slate-600 dark:text-slate-400">
            {settings.tagline || 'Medical Informatics and Digital Health research.'}
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-2">
            <a
              href={settings.socialLinks?.linkedin || 'https://www.linkedin.com/company/medical-informatics-and-digital-health-lab?trk=public_post_follow-view-profile'}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MINDH Lab LinkedIn"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-maroon-50 dark:bg-slate-800 text-maroon-900 dark:text-slate-200 text-xs font-semibold hover:bg-maroon-100 dark:hover:bg-slate-700 transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5 text-maroon-700 dark:text-maroon-400" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 text-slate-400" />
            </a>

            <a
              href={settings.socialLinks?.instagram || 'https://www.instagram.com/mindh_labiith/'}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MINDH Lab Instagram"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-maroon-50 dark:bg-slate-800 text-maroon-900 dark:text-slate-200 text-xs font-semibold hover:bg-maroon-100 dark:hover:bg-slate-700 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-maroon-700 dark:text-maroon-400" />
              <span>Instagram</span>
              <ArrowUpRight className="w-3 h-3 text-slate-400" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-maroon-700 dark:text-maroon-400">
            Explore
          </p>
          <div className="mt-4 grid gap-2">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs text-slate-600 dark:text-slate-300 hover:text-maroon-800 dark:hover:text-maroon-400 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Lab Address & Contact */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-maroon-700 dark:text-maroon-400">
            Lab Address
          </p>
          <div className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <p className="flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-maroon-700 shrink-0 mt-0.5" />
              <span className="whitespace-pre-line">
                {[
                  settings.roomLocation || 'BM112, Biomedical & Biotech (BTBM) Building',
                  settings.address || 'IITH Road, Near NH-65, Sangareddy, Kandi, Telangana 502285',
                ]
                  .filter(Boolean)
                  .join('\n')}
              </span>
            </p>
            <p className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-maroon-700 shrink-0" />
              <a href={`mailto:${settings.contactEmail || 'medinfolab@bme.iith.ac.in'}`} className="hover:underline">
                {settings.contactEmail || 'medinfolab@bme.iith.ac.in'}
              </a>
            </p>
          </div>
        </div>

        {/* Bottom-Right: IITH Logo linking to https://www.iith.ac.in/ */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-maroon-700 dark:text-maroon-400">
            Institutional Affiliation
          </p>
          <div className="mt-4 space-y-3">
            <a
              href="https://www.iith.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-block focus-ring hover:opacity-90 transition-opacity"
              title="Indian Institute of Technology Hyderabad"
            >
              <div className="inline-flex items-center rounded-xl bg-white dark:bg-white p-2 shadow-xs border border-slate-200/50 dark:border-transparent">
                <img
                  src={settings.bottomRightLogoUrl || '/iith-logo.png'}
                  alt="Indian Institute of Technology Hyderabad"
                  className="h-14 sm:h-16 md:h-[72px] w-auto object-contain"
                />
              </div>
              <div className="mt-2 flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-maroon-700 dark:group-hover:text-maroon-400 transition-colors">
                <span>IIT Hyderabad</span>
                <ArrowUpRight className="w-3 h-3 text-slate-400 group-hover:text-maroon-700 dark:group-hover:text-maroon-400" />
              </div>
            </a>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {settings.bottomRightLogoText || 'Indian Institute of Technology Hyderabad, Kandi, Sangareddy, Telangana 502284'}
            </p>
          </div>
        </div>
      </div>

      <div className="container-wide border-t border-slate-200 dark:border-slate-800 py-5 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} MINDH Laboratory. All rights reserved.</p>
        <p className="text-[11px] text-slate-400">
          Medical Informatics &amp; Digital Health Research • <a href="https://www.iith.ac.in/" target="_blank" rel="noopener noreferrer" className="hover:text-maroon-700 dark:hover:text-maroon-400 transition-colors underline">IIT Hyderabad</a>
        </p>
      </div>
    </footer>
  );
}
