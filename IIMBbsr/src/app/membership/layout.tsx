import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { SITE_URL, siteMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Membership',
  description: 'How to join The Indian Institute of Metals through the Bhubaneswar Chapter.',
  alternates: {
    canonical: '/membership',
  },
  openGraph: {
    title: 'Membership | IIM Bhubaneswar Chapter',
    description: 'How to join The Indian Institute of Metals through the Bhubaneswar Chapter.',
    url: `${SITE_URL}/membership`,
    siteName: siteMetadata.name,
    locale: siteMetadata.locale,
    type: 'website',
    images: [
      {
        url: siteMetadata.ogImage,
        width: 1200,
        height: 630,
        alt: 'Membership',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Membership | IIM Bhubaneswar Chapter',
    description: 'How to join The Indian Institute of Metals through the Bhubaneswar Chapter.',
    images: [siteMetadata.ogImage],
  },
};

export default function MembershipLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Join Chapter', path: '/membership' },
        ])}
      />
      {children}
    </>
  );
}
