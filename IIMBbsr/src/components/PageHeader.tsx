import React from 'react';
import Link from 'next/link';

interface PageHeaderProps {
  title: string;
  intro?: React.ReactNode;
  crumb: string;
  children?: React.ReactNode;
}

export default function PageHeader({ title, intro, crumb, children }: PageHeaderProps) {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="text-[13px] text-slate-500">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span className="mx-2 text-stone-300">/</span>
          <span className="text-slate-700">{crumb}</span>
        </nav>
        <h1 className="mt-4 font-headline-lg text-[36px] sm:text-[44px] leading-[1.1] font-semibold text-slate-900 tracking-[-0.01em]">
          {title}
        </h1>
        {intro && <div className="mt-4 max-w-2xl text-[16px] leading-relaxed text-slate-600">{intro}</div>}
        {children}
      </div>
    </header>
  );
}

export function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-stone-300 bg-white px-6 py-12 text-center text-[15px] text-slate-500">
      {children}
    </div>
  );
}
