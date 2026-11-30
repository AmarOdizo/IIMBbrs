import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { SITE_URL, siteMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Events',
  description: 'Lectures, conferences, quizzes and general meetings of the IIM Bhubaneswar Chapter.',
  alternates: {
    canonical: '/events',
  },
  openGraph: {
    title: 'Events | IIM Bhubaneswar Chapter',
    description: 'Lectures, conferences, quizzes and general meetings of the IIM Bhubaneswar Chapter.',
    url: `${SITE_URL}/events`,
    siteName: siteMetadata.name,
    locale: siteMetadata.locale,
    type: 'website',
    images: [
      {
        url: siteMetadata.ogImage,
        width: 1200,
        height: 630,
        alt: 'Events',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Events | IIM Bhubaneswar Chapter',
    description: 'Lectures, conferences, quizzes and general meetings of the IIM Bhubaneswar Chapter.',
    images: [siteMetadata.ogImage],
  },
};

export default function EventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Events Calendar', path: '/events' },
        ])}
      />
      {children}
    </>
  );
}
