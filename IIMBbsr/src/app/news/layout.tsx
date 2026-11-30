import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { SITE_URL, siteMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'News and circulars',
  description: 'Notices, circulars and announcements from the IIM Bhubaneswar Chapter.',
  alternates: {
    canonical: '/news',
  },
  openGraph: {
    title: 'News and circulars | IIM Bhubaneswar Chapter',
    description: 'Notices, circulars and announcements from the IIM Bhubaneswar Chapter.',
    url: `${SITE_URL}/news`,
    siteName: siteMetadata.name,
    locale: siteMetadata.locale,
    type: 'website',
    images: [
      {
        url: siteMetadata.ogImage,
        width: 1200,
        height: 630,
        alt: 'News and circulars',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'News and circulars | IIM Bhubaneswar Chapter',
    description: 'Notices, circulars and announcements from the IIM Bhubaneswar Chapter.',
    images: [siteMetadata.ogImage],
  },
};

export default function NewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'News & Circulars', path: '/news' },
        ])}
      />
      {children}
    </>
  );
}
