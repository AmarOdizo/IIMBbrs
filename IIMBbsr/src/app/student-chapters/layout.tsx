import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { SITE_URL, siteMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Student Chapters',
  description: 'IIM student affiliate chapters attached to the Bhubaneswar Chapter.',
  alternates: {
    canonical: '/student-chapters',
  },
  openGraph: {
    title: 'Student Chapters | IIM Bhubaneswar Chapter',
    description: 'IIM student affiliate chapters attached to the Bhubaneswar Chapter.',
    url: `${SITE_URL}/student-chapters`,
    siteName: siteMetadata.name,
    locale: siteMetadata.locale,
    type: 'website',
    images: [
      {
        url: siteMetadata.ogImage,
        width: 1200,
        height: 630,
        alt: 'Student Chapters',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Student Chapters | IIM Bhubaneswar Chapter',
    description: 'IIM student affiliate chapters attached to the Bhubaneswar Chapter.',
    images: [siteMetadata.ogImage],
  },
};

export default function StudentChaptersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Student Chapters', path: '/student-chapters' },
        ])}
      />
      {children}
    </>
  );
}
