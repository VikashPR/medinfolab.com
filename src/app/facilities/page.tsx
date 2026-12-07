'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Camera,
  Radio,
  Server,
  Microscope,
  Headphones,
  ShieldCheck,
  Cpu,
  Layers,
  Box,
  Search,
  Check,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  X,
} from 'lucide-react';
import { LabFacility } from '@/types';

const FACILITY_CATEGORIES = [
  'All',
  'Sensor',
  'Edge Device',
  'Camera',
  '3D Printers',
  'Laboratory Equipment',
] as const;

function normalizeCategory(raw?: string): string {
  const clean = (raw || '').trim().toLowerCase();
  if (!clean) return 'Laboratory Equipment';
  if (clean === 'sensor' || clean === 'sensors') return 'Sensor';
  if (clean === 'edge device' || clean === 'edge devices') return 'Edge Device';
  if (clean === 'camera' || clean === 'cameras') return 'Camera';
  if (clean === '3d printer' || clean === '3d printers' || clean === '3d printing') {
    return '3D Printers';
  }
  if (
    clean === 'laboratory equipment' ||
    clean === 'lab equipment' ||
    clean === 'labortory equitment' ||
    clean === 'laboratory equitment' ||
    clean === 'research space'
  ) {
    return 'Laboratory Equipment';
  }
  return (raw || '').trim();
}

export default function FacilitiesPage() {
  const [facilities, setFacilities] = useState<LabFacility[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedFacility, setSelectedFacility] = useState<LabFacility | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string>('All');

  const fetchFacilities = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/facilities', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.facilities)) {
          setFacilities(data.facilities);
        } else {
          setFacilities([]);
        }
      } else {
        setFacilities([]);
      }
    } catch (err) {
      console.warn('Backend unavailable, using static fallback:', err);
      setFacilities([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFacilities();
  }, []);

  useEffect(() => {
    if (!selectedFacility) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedFacility(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedFacility]);

  const getIcon = (iconName: string, category?: string) => {
    switch (iconName) {
      case 'Radio':
        return <Radio className="w-5 h-5 text-maroon-700 dark:text-maroon-400" />;
      case 'Server':
        return <Server className="w-5 h-5 text-maroon-700 dark:text-maroon-400" />;
      case 'Microscope':
        return <Microscope className="w-5 h-5 text-maroon-700 dark:text-maroon-400" />;
      case 'Headphones':
        return <Headphones className="w-5 h-5 text-maroon-700 dark:text-maroon-400" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-maroon-700 dark:text-maroon-400" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-maroon-700 dark:text-maroon-400" />;
      case 'Camera':
        return <Camera className="w-5 h-5 text-maroon-700 dark:text-maroon-400" />;
      case 'Box':
        return <Box className="w-5 h-5 text-maroon-700 dark:text-maroon-400" />;
      default: {
        const normalized = normalizeCategory(category);
        if (normalized === 'Sensor') {
          return <Radio className="w-5 h-5 text-maroon-700 dark:text-maroon-400" />;
        }
        if (normalized === 'Edge Device') {
          return <Cpu className="w-5 h-5 text-maroon-700 dark:text-maroon-400" />;
        }
        if (normalized === 'Camera') {
          return <Camera className="w-5 h-5 text-maroon-700 dark:text-maroon-400" />;
        }
        if (normalized === '3D Printers') {
          return <Box className="w-5 h-5 text-maroon-700 dark:text-maroon-400" />;
        }
        return <Microscope className="w-5 h-5 text-maroon-700 dark:text-maroon-400" />;
      }
    }
  };

  // Filtering
  const filteredFacilities = facilities.filter((f) => {
    const displayCategory = normalizeCategory(f.tag);
    const matchesTag = selectedTag === 'All' || displayCategory === selectedTag;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      f.title.toLowerCase().includes(query) ||
      f.desc.toLowerCase().includes(query) ||
      displayCategory.toLowerCase().includes(query) ||
      (f.tag && f.tag.toLowerCase().includes(query)) ||
      (f.specs && f.specs.some((spec) => spec.toLowerCase().includes(query)));

    return matchesTag && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#120609] pt-24 pb-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
          <Link href="/" className="hover:text-maroon-800 dark:hover:text-maroon-400 flex items-center gap-1 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span className="text-slate-900 dark:text-white font-medium">Laboratory Facilities</span>
        </nav>

        {/* Page Hero Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon-50 dark:bg-maroon-950/70 text-maroon-800 dark:text-maroon-300 border border-maroon-200/80 dark:border-maroon-800/80 text-xs font-bold uppercase tracking-wider mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>Experimental Infrastructure</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Laboratory Facilities &amp; Equipment
            </h1>
            <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Sensors, edge devices, cameras, 3D printers, and specialized laboratory equipment supporting clinical and biomedical AI research.
            </p>
          </div>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="bg-white dark:bg-[#18080e] p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800/80 mb-8 space-y-4 shadow-sm">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search facilities by name, category, specification, or description..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-maroon-500"
            />
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1">
              Category:
            </span>
            {FACILITY_CATEGORIES.map((category) => {
              const active = selectedTag === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedTag(category)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-maroon-800 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-6">
          <span>
            Showing <strong className="text-slate-900 dark:text-white">{filteredFacilities.length}</strong> of{' '}
            <strong className="text-slate-900 dark:text-white">{facilities.length}</strong> facility items
          </span>
          {(searchQuery || selectedTag !== 'All') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedTag('All');
              }}
              className="text-maroon-700 dark:text-maroon-400 hover:underline font-medium cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Facilities Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-80 rounded-2xl bg-slate-200/70 dark:bg-slate-900 animate-pulse border border-slate-200 dark:border-slate-800"
              />
            ))}
          </div>
        ) : filteredFacilities.length === 0 ? (
          <div className="p-12 text-center rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/20">
            <Layers className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
              No matching facilities found
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
              Try adjusting your category filter or keyword query.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredFacilities.map((fac) => {
              const displayCategory = normalizeCategory(fac.tag);
              const showImage = Boolean(fac.imageUrl?.trim()) && !failedImages[fac.id];

              return (
                <button
                  key={fac.id}
                  type="button"
                  onClick={() => setSelectedFacility(fac)}
                  className="group text-left flex flex-col justify-between rounded-2xl overflow-hidden bg-white dark:bg-[#15070b] border border-slate-200 dark:border-slate-800 hover:border-maroon-400 dark:hover:border-maroon-700 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-600"
                >
                  <div className="w-full">
                    {showImage ? (
                      <div className="relative h-52 overflow-hidden bg-slate-100 dark:bg-slate-900">
                        <img
                          src={fac.imageUrl}
                          alt={fac.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [fac.id]: true }))
                          }
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-60" />

                        {/* Category badge */}
                        <div className="absolute top-3 left-3">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-900/80 text-white border border-white/20 backdrop-blur-md">
                            {displayCategory}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="px-6 pt-5 flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-maroon-50 dark:bg-maroon-950/70 text-maroon-800 dark:text-maroon-300 border border-maroon-200/80 dark:border-maroon-800/80">
                          {displayCategory}
                        </span>
                      </div>
                    )}

                    {/* Card Body */}
                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-maroon-50 dark:bg-maroon-950/70 border border-maroon-200 dark:border-maroon-900/70 shrink-0">
                          {getIcon(fac.iconName || '', fac.tag)}
                        </div>
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-maroon-800 dark:group-hover:text-maroon-400 transition-colors">
                          {fac.title}
                        </h2>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                        {fac.desc}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="w-full px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-500 dark:text-slate-400">
                      MINDH Lab
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-maroon-800 dark:text-maroon-400 group-hover:translate-x-0.5 transition-transform">
                      <span>View details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Full Description Detail Modal */}
      {selectedFacility && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="facility-modal-title"
          onClick={() => setSelectedFacility(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#16070c] border border-slate-200 dark:border-slate-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedFacility(null)}
              aria-label="Close facility details"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {selectedFacility.imageUrl?.trim() && !failedImages[selectedFacility.id] && (
              <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                <img
                  src={selectedFacility.imageUrl}
                  alt={selectedFacility.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={() =>
                    setFailedImages((prev) => ({
                      ...prev,
                      [selectedFacility.id]: true,
                    }))
                  }
                />
              </div>
            )}

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5 flex-wrap pr-10">
                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-maroon-50 dark:bg-maroon-950/70 text-maroon-800 dark:text-maroon-300 border border-maroon-200/80 dark:border-maroon-800/80">
                  {normalizeCategory(selectedFacility.tag)}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-maroon-50 dark:bg-maroon-950/70 border border-maroon-200 dark:border-maroon-900/70 shrink-0">
                  {getIcon(selectedFacility.iconName || '', selectedFacility.tag)}
                </div>
                <h2
                  id="facility-modal-title"
                  className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug"
                >
                  {selectedFacility.title}
                </h2>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Description
                </h3>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {selectedFacility.desc}
                </p>
              </div>

              {selectedFacility.specs && selectedFacility.specs.length > 0 && (
                <div className="pt-2 space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Specifications
                  </h3>
                  <ul className="space-y-2">
                    {selectedFacility.specs.map((spec, i) => (
                      <li
                        key={i}
                        className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2"
                      >
                        <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedFacility(null)}
                  className="rounded-xl bg-maroon-800 hover:bg-maroon-900 text-white px-5 py-2.5 text-xs font-bold transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
