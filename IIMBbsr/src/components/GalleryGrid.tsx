'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import PageHeader, { EmptyState } from '@/components/PageHeader';
import { Calendar, ArrowUpRight } from 'lucide-react';

export interface GalleryItemData {
  _id: string;
  title: string;
  category: string;
  imageUrl: string;
  description?: string;
  eventDate?: string;
}

export default function GalleryGrid() {
  const [items, setItems] = useState<GalleryItemData[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');

  useEffect(() => {
    fetch('/api/gallery')
      .then((r) => r.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data)) setItems(json.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...Array.from(new Set(items.map((i) => i.category)))];
  const shown = category === 'All' ? items : items.filter((i) => i.category === category);

  return (
    <>
      <PageHeader crumb="Gallery" title="Photographs" intro="Photographs from chapter meetings, lectures, quizzes and conferences.">
        {categories.length > 2 && (
          <div className="mt-8 flex flex-wrap gap-2" role="tablist">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={category === c}
                onClick={() => setCategory(c)}
                className={`rounded-md border px-3 py-1.5 text-[13px] font-semibold transition-colors ${
                  category === c
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-stone-300 bg-white text-slate-700 hover:border-slate-400'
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
                  <Link
                    href={`/gallery/${item._id}`}
                    className="group relative block w-full aspect-[4/3] overflow-hidden rounded-xl bg-stone-900 shadow-md hover:shadow-2xl transition-all duration-300 ring-1 ring-stone-900/5 hover:-translate-y-1"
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
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}
