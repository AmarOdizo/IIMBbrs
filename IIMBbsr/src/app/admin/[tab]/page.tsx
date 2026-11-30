import AdminPage from '../page';

export function generateStaticParams() {
  return [
    { tab: 'overview' },
    { tab: 'members' },
    { tab: 'applications' },
    { tab: 'events' },
    { tab: 'news' },
    { tab: 'gallery' },
    { tab: 'inquiries' },
  ];
}

export default function AdminTabPage() {
  return <AdminPage />;
}
