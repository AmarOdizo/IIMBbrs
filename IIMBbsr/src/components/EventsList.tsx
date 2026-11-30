'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import PageHeader, { EmptyState } from '@/components/PageHeader';
import { chapterActivities } from '@/data/chapterActivities';

export interface EventSpeaker {
  name: string;
  designation?: string;
  topic?: string;
  image?: string;
}

export interface EventItemData {
  _id: string;
  title: string;
  eventType: string;
  eventDate: string;
  time?: string;
  venue: string;
  description: string;
  bannerImage?: string;
  registrationUrl?: string;
  status: 'Upcoming' | 'Ongoing' | 'Completed' | 'Cancelled' | string;
  isFeatured?: boolean;
  speakers?: EventSpeaker[];
  brochurePdfUrl?: string;
}

// Used only when the database has no events: verified chapter activities.
const FALLBACK_EVENTS: EventItemData[] = chapterActivities.map((a, i) => ({
  _id: `activity-${i}`,
  title: a.title,
  eventType: '',
  eventDate: `${a.date}T09:00:00Z`,
  venue: a.venue || '',
  description: a.detail,
  status: 'Completed',
}));

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function EventRow({ ev }: { ev: EventItemData }) {
  const linkable = !ev._id.startsWith('activity-');
  const title = linkable ? (
    <Link href={`/events/${ev._id}`} className="hover:text-primary">
      {ev.title}
    </Link>
  ) : (
    ev.title
  );

  return (
    <li className="grid gap-1 border-b border-stone-200 py-5 sm:grid-cols-[150px_1fr] sm:gap-8">
      <time dateTime={ev.eventDate} className="pt-0.5 text-sm tabular-nums text-slate-500">
        {formatDate(ev.eventDate)}
      </time>
      <div>
        <h3 className="text-[17px] font-semibold text-slate-900">{title}</h3>
        <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{ev.description}</p>
        <p className="mt-1 text-[13px] text-slate-500">
          {[ev.eventType, ev.venue, ev.time].filter(Boolean).join(' · ')}
        </p>
        {ev.status === 'Cancelled' && <p className="mt-1 text-[13px] font-semibold text-red-700">Cancelled</p>}
        {(ev.registrationUrl || ev.brochurePdfUrl) && ev.status !== 'Completed' && (
          <div className="mt-2 flex gap-5 text-[13px] font-semibold">
            {ev.registrationUrl && (
              <a href={ev.registrationUrl} className="text-primary hover:underline">
                Register
              </a>
            )}
            {ev.brochurePdfUrl && (
              <a href={ev.brochurePdfUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                Brochure (PDF)
              </a>
            )}
          </div>
        )}
      </div>
    </li>
  );
}

export default function EventsList() {
  const [events, setEvents] = useState<EventItemData[]>(FALLBACK_EVENTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/events')
      .then((r) => r.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data) && json.data.length > 0) setEvents(json.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const { upcoming, past } = useMemo(() => {
    const isUpcoming = (e: EventItemData) => e.status === 'Upcoming' || e.status === 'Ongoing';
    return {
      upcoming: events
        .filter(isUpcoming)
        .sort((a, b) => a.eventDate.localeCompare(b.eventDate)),
      past: events
        .filter((e) => !isUpcoming(e))
        .sort((a, b) => b.eventDate.localeCompare(a.eventDate)),
    };
  }, [events]);

  return (
    <>
      <PageHeader
        crumb="Events"
        title="Events and meetings"
        intro="Lectures, conferences, quizzes and general meetings organised by the chapter, often jointly with CSIR-IMMT."
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-14">
        <section>
          <h2 className="font-headline-md text-[28px] font-semibold text-slate-900">Upcoming</h2>
          <div className="mt-6">
            {loading ? (
              <p className="text-sm text-slate-500">Loading…</p>
            ) : upcoming.length === 0 ? (
              <EmptyState>
                No upcoming events have been announced. Circulars are posted on the{' '}
                <Link href="/news" className="font-semibold text-primary hover:underline">
                  news page
                </Link>
                .
              </EmptyState>
            ) : (
              <ol className="border-t border-stone-300">
                {upcoming.map((ev) => (
                  <EventRow key={ev._id} ev={ev} />
                ))}
              </ol>
            )}
          </div>
        </section>

        <section>
          <h2 className="font-headline-md text-[28px] font-semibold text-slate-900">Past events</h2>
          <ol className="mt-6 border-t border-stone-300">
            {past.map((ev) => (
              <EventRow key={ev._id} ev={ev} />
            ))}
          </ol>
        </section>
      </div>
    </>
  );
}
