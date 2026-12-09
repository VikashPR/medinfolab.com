'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Bell,
  Calendar,
  ExternalLink,
  Search,
  ChevronRight,
  ArrowLeft,
  Sparkles,
  X,
  BookOpen,
} from 'lucide-react';
import { LabNewsItem } from '@/types';
import { toDisplayImageSrc } from '@/components/NewsCardImage';

const PAGE_SIZE = 6;

export default function NewsPage() {
  const [newsList, setNewsList] = useState<LabNewsItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Search
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [failedImageIds, setFailedImageIds] = useState<Record<string, boolean>>({});
  const [selectedNews, setSelectedNews] = useState<LabNewsItem | null>(null);

  const fetchNews = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/news', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.news)) {
          setNewsList(data.news);
        } else {
          setNewsList([]);
        }
      } else {
        setNewsList([]);
      }
    } catch (err: any) {
      console.warn('Backend unavailable, using static fallback:', err);
      setNewsList([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  useEffect(() => {
    if (!selectedNews) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedNews(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedNews]);

  // Filtered list
  const filteredNews = newsList.filter((item) => {
    const query = searchQuery.toLowerCase().trim();
    return (
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      (item.summary && item.summary.toLowerCase().includes(query)) ||
      (item.category || "").toLowerCase().includes(query)
    );
  });

  const displayedNews = filteredNews.slice(0, visibleCount);
  const hasMore = visibleCount < filteredNews.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, filteredNews.length));
  };

  const getCategoryClass = (cat: string) => {
    switch (cat) {
      case 'Paper Accepted':
        return 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      case 'Grant Award':
        return 'bg-amber-50 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border-amber-200 dark:border-amber-800';
      case 'Clinical Pilot':
        return 'bg-sky-50 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300 border-sky-200 dark:border-sky-800';
      case 'Keynote':
        return 'bg-purple-50 text-purple-800 dark:bg-purple-950/70 dark:text-purple-300 border-purple-200 dark:border-purple-800';
      default:
        return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#120609] pt-24 pb-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
          <Link href="/" className="hover:text-maroon-800 dark:hover:text-maroon-400 flex items-center gap-1 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span className="text-slate-900 dark:text-white font-medium">News & Announcements</span>
        </nav>

        {/* Page Hero Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon-50 dark:bg-maroon-950/70 text-maroon-800 dark:text-maroon-300 border border-maroon-200/80 dark:border-maroon-800/80 text-xs font-bold uppercase tracking-wider mb-3">
              <Bell className="w-3.5 h-3.5" />
              <span>Laboratory News Wire</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              News & Announcements
            </h1>
            <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Stay up to date with the latest research, publications, milestones, and event announcements from the MinDH Lab team.
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-slate-50 dark:bg-[#18080e] p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800/80 mb-8">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Search announcements, papers, milestones, or grants..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-maroon-500"
            />
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-6">
          <span>
            Showing <strong className="text-slate-900 dark:text-white">{displayedNews.length}</strong> of{' '}
            <strong className="text-slate-900 dark:text-white">{filteredNews.length}</strong> news items
          </span>
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setVisibleCount(PAGE_SIZE);
              }}
              className="text-maroon-700 dark:text-maroon-400 hover:underline font-medium"
            >
              Clear search
            </button>
          )}
        </div>

        {/* News Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-80 rounded-2xl bg-slate-100 dark:bg-slate-900/60 animate-pulse border border-slate-200 dark:border-slate-800"
              />
            ))}
          </div>
        ) : displayedNews.length === 0 ? (
          <div className="p-12 text-center rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20">
            <Bell className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
              No news announcements found
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
              Try adjusting your category filter or keyword query.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {displayedNews.map((item) => {
              const displayImg = item.image?.trim() ? toDisplayImageSrc(item.image) : '';
              const hasExternalUrl = Boolean(item.linkUrl && /^https?:\/\//i.test(item.linkUrl.trim()));
              return (
              <article
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedNews(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedNews(item);
                  }
                }}
                className="group cursor-pointer flex flex-col justify-between rounded-2xl overflow-hidden bg-white dark:bg-[#15070b] border border-slate-200/80 dark:border-slate-800 hover:border-maroon-300 dark:hover:border-maroon-800 shadow-sm hover:shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-maroon-500"
              >
                <div>
                  {displayImg && !failedImageIds[item.id] ? (
                    <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100 dark:bg-slate-900">
                      <img
                        src={displayImg}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={() => {
                          setFailedImageIds((prev) => ({ ...prev, [item.id]: true }));
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

                      {/* Category badge */}
                      <div className="absolute top-3 left-3">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border shadow-sm backdrop-blur-md ${getCategoryClass(item.category || "")}`}
                        >
                          {item.category}
                        </span>
                      </div>

                      {/* Date badge */}
                      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-semibold text-white/95">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{item.date}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="px-6 pt-6 flex items-center justify-between gap-3">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${getCategoryClass(item.category || "")}`}
                      >
                        {item.category}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{item.date}</span>
                      </span>
                    </div>
                  )}

                  {/* Body Content */}
                  <div className="p-6 space-y-3">
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-maroon-800 dark:group-hover:text-maroon-400 transition-colors">
                      {item.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>

                    {item.summary && (
                      <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 flex items-start gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-maroon-700 dark:text-maroon-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{item.summary}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Action Link */}
                <div className="p-6 pt-0 border-t border-slate-100 dark:border-slate-850/80 mt-2 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-maroon-800 dark:text-maroon-400 group-hover:translate-x-0.5 transition-transform">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read Full Story</span>
                  </span>

                  {hasExternalUrl && (
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-maroon-800 dark:hover:text-maroon-300"
                      title={item.linkText || 'Open external source'}
                    >
                      <span>Source</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );})}
          </div>
        )}

        {/* Load More Option */}
        {hasMore && (
          <div className="text-center pt-10">
            <button
              onClick={handleLoadMore}
              className="px-6 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-maroon-700 dark:hover:border-maroon-600 text-slate-700 dark:text-slate-200 font-semibold text-xs shadow-sm hover:shadow transition-all"
            >
              Load More News ({filteredNews.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </div>

      {/* Full News Reader Modal */}
      {selectedNews && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          onClick={() => setSelectedNews(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#16070c] border border-slate-200 dark:border-slate-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedNews(null)}
              aria-label="Close news story"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {selectedNews.image?.trim() && !failedImageIds[selectedNews.id] && (
              <div className="relative h-56 sm:h-72 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                <img
                  src={toDisplayImageSrc(selectedNews.image)}
                  alt={selectedNews.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={() =>
                    setFailedImageIds((prev) => ({
                      ...prev,
                      [selectedNews.id]: true,
                    }))
                  }
                />
              </div>
            )}

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5 flex-wrap pr-10">
                {selectedNews.category && (
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${getCategoryClass(selectedNews.category)}`}
                  >
                    {selectedNews.category}
                  </span>
                )}
                {selectedNews.date && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{selectedNews.date}</span>
                  </span>
                )}
              </div>

              <h2
                id="news-modal-title"
                className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug"
              >
                {selectedNews.title}
              </h2>

              {selectedNews.description && (
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {selectedNews.description}
                </p>
              )}

              {selectedNews.summary &&
                selectedNews.summary.trim() !== (selectedNews.description || '').trim() && (
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 text-xs sm:text-sm text-slate-600 dark:text-slate-300 flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-maroon-700 dark:text-maroon-400 shrink-0 mt-0.5" />
                    <span className="whitespace-pre-line">{selectedNews.summary}</span>
                  </div>
                )}

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 flex-wrap">
                {selectedNews.linkUrl && /^https?:\/\//i.test(selectedNews.linkUrl.trim()) ? (
                  <a
                    href={selectedNews.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-maroon-800 dark:text-maroon-400 hover:underline"
                  >
                    <span>{selectedNews.linkText || 'Open original post'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-xs font-medium text-slate-400">
                    Laboratory Press Wire
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedNews(null)}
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
};


