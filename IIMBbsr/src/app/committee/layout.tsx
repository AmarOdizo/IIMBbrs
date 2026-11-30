import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { SITE_URL, siteMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Executive Committee',
  description: 'Office bearers and executive committee members of the Bhubaneswar Chapter of The Indian Institute of Metals.',
  alternates: {
    canonical: '/committee',
  },
  openGraph: {
    title: 'Executive Committee | IIM Bhubaneswar Chapter',
    description: 'Office bearers and executive committee members of the Bhubaneswar Chapter of The Indian Institute of Metals.',
    url: `${SITE_URL}/committee`,
    siteName: siteMetadata.name,
    locale: siteMetadata.locale,
    type: 'website',
    images: [
      {
        url: siteMetadata.ogImage,
        width: 1200,
        height: 630,
        alt: 'Executive Committee',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Executive Committee | IIM Bhubaneswar Chapter',
    description: 'Office bearers and executive committee members of the Bhubaneswar Chapter of The Indian Institute of Metals.',
    images: [siteMetadata.ogImage],
  },
};

export default function CommitteeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Executive Committee', path: '/committee' },
        ])}
      />
      {children}
    </>
  );
}
