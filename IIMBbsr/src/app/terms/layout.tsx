import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { SITE_URL, siteMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms of use of the IIM Bhubaneswar Chapter website.',
  alternates: {
    canonical: '/terms',
  },
  openGraph: {
    title: 'Terms of Use | IIM Bhubaneswar Chapter',
    description: 'Terms of use of the IIM Bhubaneswar Chapter website.',
    url: `${SITE_URL}/terms`,
    siteName: siteMetadata.name,
    locale: siteMetadata.locale,
    type: 'website',
    images: [
      {
        url: siteMetadata.ogImage,
        width: 1200,
        height: 630,
        alt: 'Terms of Use',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms of Use | IIM Bhubaneswar Chapter',
    description: 'Terms of use of the IIM Bhubaneswar Chapter website.',
    images: [siteMetadata.ogImage],
  },
};

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Terms of Service', path: '/terms' },
        ])}
      />
      
      {children}
    </>
  );
}
