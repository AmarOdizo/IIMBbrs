'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import PageHeader, { EmptyState } from '@/components/PageHeader';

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
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((item) => (
              <li key={item._id}>
                <Link href={`/gallery/${item._id}`} className="group block">
                  <div className="aspect-[4/3] overflow-hidden rounded-md bg-stone-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <p className="mt-3 text-[15px] font-semibold text-slate-900 group-hover:text-primary">{item.title}</p>
                  <p className="mt-0.5 text-[13px] text-slate-500">
                    {[
                      item.category,
                      item.eventDate &&
                        new Date(item.eventDate).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }),
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
