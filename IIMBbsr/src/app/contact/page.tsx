import React from 'react';
import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact | IIM Bhubaneswar Chapter',
  description:
    'Address, phone and email of the Bhubaneswar Chapter of The Indian Institute of Metals at CSIR-IMMT, Bhubaneswar.',
};

const MAP_QUERY =
  'CSIR+-+Institute+of+Minerals+and+Materials+Technology,+Acharya+Vihar,+Bhubaneswar,+Odisha+751013';

export default function ContactPage() {
  return (
    <>
      <main className="w-full pt-24 sm:pt-28 bg-[#fbfaf7] min-h-screen text-slate-800">
        <PageHeader
          crumb="Contact"
          title="Contact"
          intro="Write to the Hony. Secretary about membership, events, awards or student chapters."
        />

        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 grid gap-14 lg:grid-cols-12">
          <section className="lg:col-span-5 space-y-8">
            <address className="not-italic text-[15px] leading-relaxed">
              <h2 className="font-headline-md text-[26px] font-semibold text-slate-900">Office</h2>
              <p className="mt-3 text-slate-700">
                Hony. Secretary
                <br />
                The Indian Institute of Metals, Bhubaneswar Chapter
                <br />
                Old HEM Building
                <br />
                CSIR – Institute of Minerals and Materials Technology
                <br />
                Bhubaneswar 751013, Odisha
              </p>
              <dl className="mt-5 grid grid-cols-[70px_1fr] gap-y-2 text-[15px]">
                <dt className="text-slate-500">Phone</dt>
                <dd>
                  <a href="tel:+918847834015" className="text-slate-900 hover:text-primary">
                    +91 88478 34015
                  </a>
                </dd>
                <dt className="text-slate-500">Email</dt>
                <dd className="break-all">
                  <a href="mailto:iimbhubaneswarchapter@gmail.com" className="text-slate-900 hover:text-primary">
                    iimbhubaneswarchapter@gmail.com
                  </a>
                </dd>
              </dl>
            </address>

            <div>
              <div className="aspect-[4/3] overflow-hidden rounded-md border border-stone-200 bg-stone-100">
                <iframe
                  title="Map of CSIR-IMMT, Bhubaneswar"
                  src={`https://maps.google.com/maps?q=${MAP_QUERY}&z=16&output=embed`}
                  className="h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-[14px] font-semibold text-primary hover:underline"
              >
                Directions in Google Maps
              </a>
            </div>
          </section>

          <section className="lg:col-span-7">
            <h2 className="font-headline-md text-[26px] font-semibold text-slate-900">Send a message</h2>
            <div className="mt-6 rounded-lg border border-stone-200 bg-white p-5 sm:p-7">
              <ContactForm />
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
