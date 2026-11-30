import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { SITE_URL, siteMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Members',
  description: 'Members of The Indian Institute of Metals attached to the Bhubaneswar Chapter.',
  alternates: {
    canonical: '/members',
  },
  openGraph: {
    title: 'Members | IIM Bhubaneswar Chapter',
    description: 'Members of The Indian Institute of Metals attached to the Bhubaneswar Chapter.',
    url: `${SITE_URL}/members`,
    siteName: siteMetadata.name,
    locale: siteMetadata.locale,
    type: 'website',
    images: [
      {
        url: siteMetadata.ogImage,
        width: 1200,
        height: 630,
        alt: 'Members',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Members | IIM Bhubaneswar Chapter',
    description: 'Members of The Indian Institute of Metals attached to the Bhubaneswar Chapter.',
    images: [siteMetadata.ogImage],
  },
};

export default function MembersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Members Directory', path: '/members' },
        ])}
      />
      {children}
    </>
  );
}
