'use client';

import React, { useEffect, useState, useCallback } from 'react';
import PageHeader, { EmptyState } from '@/components/PageHeader';
import {
  Calendar,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Share2,
  Check,
} from 'lucide-react';

export interface GalleryItemData {
  _id: string;
  title: string;
  category: string;
  imageUrl: string;
  description?: string;
  eventDate?: string;
}

interface GalleryGridProps {
  initialSelectedId?: string;
}

export default function GalleryGrid({ initialSelectedId }: GalleryGridProps) {
  const [items, setItems] = useState<GalleryItemData[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItemData | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    fetch('/api/gallery')
      .then((r) => r.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data)) {
          setItems(json.data);
          if (initialSelectedId) {
            const found = json.data.find((i: GalleryItemData) => i._id === initialSelectedId);
            if (found) setSelectedItem(found);
          }
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [initialSelectedId]);

  const categories = ['All', ...Array.from(new Set(items.map((i) => i.category)))];
  const shown = category === 'All' ? items : items.filter((i) => i.category === category);

  const currentIndex = selectedItem ? shown.findIndex((i) => i._id === selectedItem._id) : -1;

  const handleOpenPhoto = useCallback((item: GalleryItemData) => {
    setSelectedItem(item);
    if (typeof window !== 'undefined') {
      window.history.pushState({ galleryModal: true }, '', `/gallery/${item._id}`);
    }
  }, []);

  const handleClosePhoto = useCallback(() => {
    setSelectedItem(null);
    if (typeof window !== 'undefined') {
      window.history.pushState({ galleryModal: false }, '', '/gallery');
    }
  }, []);

  const handlePrevPhoto = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (shown.length <= 1) return;
      const prevIndex = (currentIndex - 1 + shown.length) % shown.length;
      const prev = shown[prevIndex];
      setSelectedItem(prev);
      if (typeof window !== 'undefined') {
        window.history.pushState({ galleryModal: true }, '', `/gallery/${prev._id}`);
      }
    },
    [currentIndex, shown]
  );

  const handleNextPhoto = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (shown.length <= 1) return;
      const nextIndex = (currentIndex + 1) % shown.length;
      const next = shown[nextIndex];
      setSelectedItem(next);
      if (typeof window !== 'undefined') {
        window.history.pushState({ galleryModal: true }, '', `/gallery/${next._id}`);
      }
    },
    [currentIndex, shown]
  );

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    if (!selectedItem) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClosePhoto();
      if (e.key === 'ArrowLeft') handlePrevPhoto();
      if (e.key === 'ArrowRight') handleNextPhoto();
    };

    const handlePopState = () => {
      // Check if user hit browser back button
      if (window.location.pathname === '/gallery') {
        setSelectedItem(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('popstate', handlePopState);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [selectedItem, handleClosePhoto, handlePrevPhoto, handleNextPhoto]);

  const handleCopyLink = () => {
    if (!selectedItem || typeof window === 'undefined') return;
    const url = `${window.location.origin}/gallery/${selectedItem._id}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    });
  };

  return (
    <>
      <PageHeader
        crumb="Gallery"
        title="Photographs"
        intro="Photographs from chapter meetings, lectures, quizzes and conferences."
      >
        {categories.length > 2 && (
          <div className="mt-8 flex flex-wrap gap-2" role="tablist">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={category === c}
                onClick={() => setCategory(c)}
                className={`rounded-md border px-3 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                  category === c
                    ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                    : 'border-stone-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-stone-50'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </PageHeader>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        {loading ? (
          <p className="text-sm text-slate-500">Loading…</p>
        ) : shown.length === 0 ? (
          <EmptyState>No photographs have been added yet.</EmptyState>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((item) => {
              const formattedDate = item.eventDate
                ? new Date(item.eventDate).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })
                : null;

              return (
                <li key={item._id} className="h-full">
                  <button
                    type="button"
                    onClick={() => handleOpenPhoto(item)}
                    className="group relative block w-full aspect-[4/3] overflow-hidden rounded-xl bg-stone-900 shadow-md hover:shadow-2xl transition-all duration-300 ring-1 ring-stone-900/5 hover:-translate-y-1 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {/* Background Image */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    {/* Gradient Overlays for High-Contrast Readable Text */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300 group-hover:from-black/95 group-hover:via-black/50" />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />

                    {/* Top Overlay: Category Badge & View Icon */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
                      {item.category && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-black/55 backdrop-blur-md text-amber-300 border border-white/20 shadow-xs">
                          {item.category}
                        </span>
                      )}

                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-black/50 backdrop-blur-md text-white/90 border border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-0.5">
                        <ArrowUpRight className="w-4 h-4 text-amber-400" />
                      </span>
                    </div>

                    {/* Bottom Content: Title & Event Date Directly On Top of the Image */}
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 z-10 flex flex-col justify-end">
                      <h3 className="text-base sm:text-[17px] font-bold text-white leading-snug drop-shadow-sm group-hover:text-amber-300 transition-colors line-clamp-2">
                        {item.title}
                      </h3>

                      {formattedDate && (
                        <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-stone-300 drop-shadow-xs">
                          <Calendar className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span>{formattedDate}</span>
                        </p>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Lightbox / Photo Detail Pop-up Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 md:p-8 animate-in fade-in duration-200"
          onClick={handleClosePhoto}
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
        >
          {/* Modal Container */}
          <div
            className="relative w-full max-w-5xl max-h-[92vh] bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-2xl flex flex-col my-auto animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Toolbar */}
            <div className="p-3.5 sm:p-4 bg-slate-50/90 border-b border-slate-200/70 flex items-center justify-between gap-3 text-xs text-slate-700">
              {/* Category Pill & Counter */}
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                {selectedItem.category && (
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
                    {selectedItem.category}
                  </span>
                )}
                {currentIndex !== -1 && (
                  <span className="text-slate-500 font-mono text-[11px] hidden sm:inline">
                    Photo {currentIndex + 1} of {shown.length}
                  </span>
                )}
                {selectedItem.eventDate && (
                  <span className="hidden sm:flex items-center gap-1.5 text-slate-600 text-[11px] border-l border-slate-200 pl-3">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    <span>
                      {new Date(selectedItem.eventDate).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </span>
                )}
              </div>

              {/* Action Buttons: Open Full Res, Copy Link, Close */}
              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={selectedItem.imageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200/80 transition cursor-pointer"
                  title="Open full resolution in new tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200/80 transition cursor-pointer relative"
                  title="Copy direct photo link"
                >
                  {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={handleClosePhoto}
                  className="p-2 rounded-lg bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-500 border border-slate-200/80 transition cursor-pointer ml-1"
                  title="Close (Esc)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Central Photo Viewport with Prev / Next Navigation Arrows - FULL COVER, NO BLACK BARS */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[62vh] min-h-[320px] overflow-hidden select-none flex items-center justify-center bg-stone-100">
              {/* Prev Button */}
              {shown.length > 1 && (
                <button
                  type="button"
                  onClick={handlePrevPhoto}
                  className="absolute left-3 sm:left-4 z-20 p-2 sm:p-2.5 rounded-full bg-white/40 hover:bg-white/70 text-slate-900 border border-white/60 backdrop-blur-md transition shadow-lg cursor-pointer hover:scale-105 active:scale-95"
                  aria-label="Previous photograph"
                  title="Previous (Left Arrow)"
                >
                  <ChevronLeft className="w-5 h-5 text-slate-900" />
                </button>
              )}

              {/* Main Full-Cover Image - Fills entire container completely */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.title}
                className="w-full h-full object-cover transition-all duration-300"
              />

              {/* Next Button */}
              {shown.length > 1 && (
                <button
                  type="button"
                  onClick={handleNextPhoto}
                  className="absolute right-3 sm:right-4 z-20 p-2 sm:p-2.5 rounded-full bg-white/40 hover:bg-white/70 text-slate-900 border border-white/60 backdrop-blur-md transition shadow-lg cursor-pointer hover:scale-105 active:scale-95"
                  aria-label="Next photograph"
                  title="Next (Right Arrow)"
                >
                  <ChevronRight className="w-5 h-5 text-slate-900" />
                </button>
              )}
            </div>

            {/* Bottom Metadata & Details Panel */}
            <div className="p-4 sm:p-5 bg-white border-t border-slate-200/70 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="min-w-0 flex-1">
                <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                  {selectedItem.title}
                </h2>
                {selectedItem.description && (
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line line-clamp-3">
                    {selectedItem.description}
                  </p>
                )}
                {selectedItem.eventDate && (
                  <div className="sm:hidden mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    <span>
                      {new Date(selectedItem.eventDate).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end md:self-auto">
                <a
                  href={selectedItem.imageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary hover:bg-primary-container text-white text-xs font-semibold shadow-xs transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Full Resolution</span>
                </a>
                <button
                  type="button"
                  onClick={handleClosePhoto}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-200/80 transition cursor-pointer"
                >
                  <span>Close</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
