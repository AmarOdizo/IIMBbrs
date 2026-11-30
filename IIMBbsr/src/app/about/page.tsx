import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import PageHeader from '@/components/PageHeader';
import { getBreadcrumbSchema } from '@/lib/seo';
import { siteConfig } from '@/data/siteData';

export const metadata: Metadata = {
  title: 'About | IIM Bhubaneswar Chapter',
  description:
    'History and work of the Bhubaneswar Chapter of The Indian Institute of Metals, with its secretariat at CSIR-IMMT, Bhubaneswar.',
  alternates: {
    canonical: '/about',
  },
};

const FACTS = [
  { label: 'Founded', value: `${siteConfig.foundation.year}; chartered ${siteConfig.foundation.charterYear}` },
  { label: 'Founder Chairman', value: 'Prof. P. K. Jena, Director, Regional Research Laboratory, Bhubaneswar' },
  { label: 'Secretariat', value: 'CSIR-IMMT, Acharya Vihar, Bhubaneswar 751013' },
  { label: 'Parent body', value: 'The Indian Institute of Metals, Kolkata (founded 1946)' },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />

      <main className="w-full pt-24 sm:pt-28 bg-[#fbfaf7] min-h-screen text-slate-800">
        <PageHeader
          crumb="About"
          title="About the chapter"
          intro="The Bhubaneswar Chapter is one of the local chapters of The Indian Institute of Metals, the professional society for metallurgists and materials engineers in India."
        />

        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 grid gap-14 lg:grid-cols-12">
          <article className="lg:col-span-7 space-y-5 text-[16px] leading-relaxed text-slate-700">
            <h2 className="font-headline-md text-[28px] font-semibold text-slate-900">History</h2>
            <p>
              The chapter was started in {siteConfig.foundation.year} at the Regional Research Laboratory, Bhubaneswar,
              now CSIR – Institute of Minerals and Materials Technology (CSIR-IMMT), under the leadership of
              Prof. P. K. Jena, then Director of the laboratory. It received its charter from The Indian Institute of
              Metals in {siteConfig.foundation.charterYear}.
            </p>
            <p>
              Its early members were scientists and engineers of the laboratory, joined by people from organisations
              such as {siteConfig.foundation.foundingCorporatePartners.slice(0, -1).join(', ')} and{' '}
              {siteConfig.foundation.foundingCorporatePartners.slice(-1)}. The secretariat is still at CSIR-IMMT.
            </p>

            <h2 className="pt-6 font-headline-md text-[28px] font-semibold text-slate-900">What we do</h2>
            <p>
              The chapter holds technical lectures, an Annual General Body Meeting, and conferences and refresher
              courses run jointly with CSIR-IMMT, such as RAISE-2023 on iron and steel and FAME-2022 on mineral
              engineering. It co-organised IIM&apos;s Annual Technical Meeting in Bhubaneswar in November 2023 with
              the Angul and Sambalpur chapters.
            </p>
            <p>
              For school and college students, the chapter runs the IIM Metal Quiz and the Brahm Prakash Memorial
              Quiz, and it supports IIM student chapters in the region. Each year it presents the{' '}
              <Link href="/awards" className="font-semibold text-primary hover:underline">
                chapter awards
              </Link>
              .
            </p>
            <p>
              Upcoming and past programmes are listed on the{' '}
              <Link href="/events" className="font-semibold text-primary hover:underline">
                events page
              </Link>
              , and the current office bearers on the{' '}
              <Link href="/committee" className="font-semibold text-primary hover:underline">
                committee page
              </Link>
              .
            </p>
          </article>

          <aside className="lg:col-span-5">
            <dl className="rounded-lg border border-stone-200 bg-white divide-y divide-stone-200">
              {FACTS.map((f) => (
                <div key={f.label} className="px-5 py-4">
                  <dt className="text-[13px] text-slate-500">{f.label}</dt>
                  <dd className="mt-1 text-[15px] text-slate-900">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}
