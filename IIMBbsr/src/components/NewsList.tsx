'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import PageHeader, { EmptyState } from '@/components/PageHeader';

export interface NewsItemData {
  _id: string;
  circularNo?: string;
  title: string;
  category: string;
  summary: string;
  content?: string;
  author?: string;
  attachmentPdfUrl?: string;
  isFeatured?: boolean;
  publishedAt?: string;
}

function formatDate(iso?: string) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function NewsList() {
  const [news, setNews] = useState<NewsItemData[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');

  useEffect(() => {
    fetch('/api/news')
      .then((r) => r.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data)) setNews(json.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...Array.from(new Set(news.map((n) => n.category)))];
  const shown = (category === 'All' ? news : news.filter((n) => n.category === category)).sort((a, b) =>
    (b.publishedAt || '').localeCompare(a.publishedAt || '')
  );

  return (
    <>
      <PageHeader
        crumb="News"
        title="News and circulars"
        intro="Notices, circulars and announcements from the chapter secretariat."
      >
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
          <EmptyState>No notices have been published yet.</EmptyState>
        ) : (
          <ol className="border-t border-stone-300">
            {shown.map((n) => (
              <li key={n._id} className="grid gap-1 border-b border-stone-200 py-6 sm:grid-cols-[150px_1fr] sm:gap-8">
                <div className="pt-0.5 text-sm text-slate-500">
                  <time dateTime={n.publishedAt} className="tabular-nums">
                    {formatDate(n.publishedAt)}
                  </time>
                  {n.circularNo && <p className="mt-0.5 text-[13px]">No. {n.circularNo}</p>}
                </div>
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-wider text-primary">{n.category}</p>
                  <h2 className="mt-1 text-[18px] font-semibold text-slate-900">
                    <Link href={`/news/${n._id}`} className="hover:text-primary">
                      {n.title}
                    </Link>
                  </h2>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{n.summary}</p>
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[13px]">
                    {n.author && <span className="text-slate-500">{n.author}</span>}
                    {n.attachmentPdfUrl && (
                      <a
                        href={n.attachmentPdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-primary hover:underline"
                      >
                        Download PDF
                      </a>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </>
  );
}
