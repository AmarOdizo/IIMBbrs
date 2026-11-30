import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { SITE_URL, siteMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Address, phone and email of the Bhubaneswar Chapter of The Indian Institute of Metals at CSIR-IMMT, Bhubaneswar.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact | IIM Bhubaneswar Chapter',
    description: 'Address, phone and email of the Bhubaneswar Chapter of The Indian Institute of Metals at CSIR-IMMT, Bhubaneswar.',
    url: `${SITE_URL}/contact`,
    siteName: siteMetadata.name,
    locale: siteMetadata.locale,
    type: 'website',
    images: [
      {
        url: siteMetadata.ogImage,
        width: 1200,
        height: 630,
        alt: 'Contact',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact | IIM Bhubaneswar Chapter',
    description: 'Address, phone and email of the Bhubaneswar Chapter of The Indian Institute of Metals at CSIR-IMMT, Bhubaneswar.',
    images: [siteMetadata.ogImage],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ])}
      />
      {children}
    </>
  );
}
