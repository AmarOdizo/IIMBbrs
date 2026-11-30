import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import MembersDirectory from '@/components/MembersDirectory';

export const metadata: Metadata = {
  title: 'Members | IIM Bhubaneswar Chapter',
  description: 'Members of The Indian Institute of Metals attached to the Bhubaneswar Chapter.',
};

export default async function MembersPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  if (tab === 'join') redirect('/membership');

  return (
    <>
      <main className="w-full pt-24 sm:pt-28 bg-[#fbfaf7] min-h-screen text-slate-800">
        <PageHeader
          crumb="Members"
          title="Members"
          intro={
            <>
              Members of The Indian Institute of Metals attached to the Bhubaneswar Chapter. Not a member yet? See{' '}
              <Link href="/membership" className="font-semibold text-primary hover:underline">
                how to join
              </Link>
              .
            </>
          }
        />
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <MembersDirectory />
        </div>
      </main>
      <Footer />
    </>
  );
}
