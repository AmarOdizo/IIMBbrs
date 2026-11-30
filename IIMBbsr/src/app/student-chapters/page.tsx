import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import PageHeader from '@/components/PageHeader';
import { getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Student Chapters | IIM Bhubaneswar Chapter',
  description: 'IIM student affiliate chapters attached to the Bhubaneswar Chapter of The Indian Institute of Metals.',
  alternates: {
    canonical: '/student-chapters',
  },
};

// Add a chapter here only when its formation is on record.
const STUDENT_CHAPTERS = [
  {
    institution: 'IIT Bhubaneswar',
    department: 'School of Minerals, Metallurgical and Materials Engineering',
    inaugurated: '11 April 2026',
    note: 'Inaugurated by Prof. B. S. Murty, President of IIM (2025–26), at a ceremony at IISER Berhampur.',
    link: 'https://smmme.iitbbs.ac.in/index.php/iim-and-bis-chapters-at-iit-bbs/',
  },
];

export default function StudentChaptersPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Student Chapters', path: '/student-chapters' },
        ])}
      />

      <main className="w-full pt-24 sm:pt-28 bg-[#fbfaf7] min-h-screen text-slate-800">
        <PageHeader
          crumb="Student Chapters"
          title="Student chapters"
          intro="IIM student affiliate chapters give students of metallurgy and materials engineering access to IIM lectures, quizzes and competitions. Chapters in this region are affiliated to the Bhubaneswar Chapter."
        />

        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <ul className="border-t border-stone-300">
            {STUDENT_CHAPTERS.map((c) => (
              <li
                key={c.institution}
                className="grid gap-1 border-b border-stone-200 py-6 sm:grid-cols-[220px_1fr] sm:gap-8"
              >
                <div>
                  <h2 className="text-[18px] font-semibold text-slate-900">{c.institution}</h2>
                  <p className="mt-0.5 text-[13px] text-slate-500">Inaugurated {c.inaugurated}</p>
                </div>
                <div>
                  <p className="text-[15px] text-slate-700">{c.department}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{c.note}</p>
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-[13px] font-semibold text-primary hover:underline"
                  >
                    Department page
                  </a>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-10 max-w-2xl text-[15px] leading-relaxed text-slate-600">
            Colleges that want to start an IIM student chapter can{' '}
            <Link href="/contact" className="font-semibold text-primary hover:underline">
              write to the chapter secretary
            </Link>
            .
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}
