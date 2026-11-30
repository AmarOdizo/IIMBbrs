import React from 'react';
import Link from 'next/link';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import MembershipApplicationForm from '@/components/MembershipApplicationForm';

export const metadata = {
  title: 'Membership | IIM Bhubaneswar Chapter',
  description:
    'How to become a member of The Indian Institute of Metals through the Bhubaneswar Chapter, or move an existing membership to Bhubaneswar.',
};

const STEPS = [
  {
    title: 'Apply to IIM',
    text: (
      <>
        Membership of The Indian Institute of Metals is granted by IIM headquarters in Kolkata. Categories, fees and the
        application form are on{' '}
        <a
          href="https://iim-india.net"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-primary hover:underline"
        >
          iim-india.net
        </a>
        .
      </>
    ),
  },
  {
    title: 'Choose Bhubaneswar Chapter',
    text: 'Select the Bhubaneswar Chapter as your local chapter on the application, so that notices and meeting invitations reach you from this chapter.',
  },
  {
    title: 'Tell us',
    text: 'Send us your details using the form below. The secretary will contact you and can help with the application or with moving an existing membership to Bhubaneswar.',
  },
];

export default function MembershipPage() {
  return (
    <>
      <main className="w-full pt-24 sm:pt-28 bg-[#fbfaf7] min-h-screen text-slate-800">
        <PageHeader
          crumb="Membership"
          title="Membership"
          intro="Students, working professionals and organisations in metallurgy, materials and mineral engineering can join The Indian Institute of Metals and take part in the chapter's activities."
        />

        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 grid gap-14 lg:grid-cols-12">
          <section className="lg:col-span-5">
            <h2 className="font-headline-md text-[28px] font-semibold text-slate-900">How to join</h2>
            <ol className="mt-6 space-y-6">
              {STEPS.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[32px_1fr] gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-300 text-[13px] font-semibold text-slate-700">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold text-slate-900">{s.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-10 border-t border-stone-200 pt-6 text-[14px] text-slate-600">
              Already a member? See the{' '}
              <Link href="/members" className="font-semibold text-primary hover:underline">
                members list
              </Link>{' '}
              or{' '}
              <Link href="/contact" className="font-semibold text-primary hover:underline">
                contact the secretary
              </Link>
              .
            </p>
          </section>

          <section className="lg:col-span-7" id="application-form">
            <h2 className="font-headline-md text-[28px] font-semibold text-slate-900">Send your details</h2>
            <div className="mt-6 rounded-lg border border-stone-200 bg-white p-5 sm:p-7">
              <MembershipApplicationForm />
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
