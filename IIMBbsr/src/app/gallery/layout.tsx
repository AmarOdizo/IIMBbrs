import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { SITE_URL, siteMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Photographs',
  description: 'Photographs from meetings, lectures, quizzes and conferences of the IIM Bhubaneswar Chapter.',
  alternates: {
    canonical: '/gallery',
  },
  openGraph: {
    title: 'Photographs | IIM Bhubaneswar Chapter',
    description: 'Photographs from meetings, lectures, quizzes and conferences of the IIM Bhubaneswar Chapter.',
    url: `${SITE_URL}/gallery`,
    siteName: siteMetadata.name,
    locale: siteMetadata.locale,
    type: 'website',
    images: [
      {
        url: siteMetadata.ogImage,
        width: 1200,
        height: 630,
        alt: 'Photographs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Photographs | IIM Bhubaneswar Chapter',
    description: 'Photographs from meetings, lectures, quizzes and conferences of the IIM Bhubaneswar Chapter.',
    images: [siteMetadata.ogImage],
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Media Gallery', path: '/gallery' },
        ])}
      />
      {children}
    </>
  );
}
