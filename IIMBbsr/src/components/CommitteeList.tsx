'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { Building, UserCheck, Search, Mail } from 'lucide-react';
import { committeeMembers, Officer } from '@/data/siteData';

const CATEGORIES = [
  { label: 'All Council (23)', value: 'All' },
  { label: 'Apex Council (4)', value: 'Apex' },
  { label: 'Office Bearers (5)', value: 'Office Bearer' },
  { label: 'Executive Committee (14)', value: 'Executive Member' },
];

export default function CommitteeList() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Filtered members
  const filteredOfficers: Officer[] = useMemo(() => {
    return committeeMembers.filter((m) => {
      // Category filter
      if (selectedCategory !== 'All' && m.category !== selectedCategory) {
        return false;
      }
      // Search filter
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase().trim();
        const matchName = m.name.toLowerCase().includes(q);
        const matchRole = m.role.toLowerCase().includes(q);
        const matchInst = m.institution.toLowerCase().includes(q);
        const matchTitle = (m.title || '').toLowerCase().includes(q);
        return matchName || matchRole || matchInst || matchTitle;
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  // Color helper for roles
  const getRoleBadgeStyle = (role: string) => {
    if (role === 'Chairman') {
      return {
        badge: 'bg-amber-50 text-amber-900 border-amber-300 font-bold',
        dot: 'bg-amber-500',
        cardBorder: 'border-amber-200/90 hover:border-amber-400 shadow-2xs hover:shadow-md ring-1 ring-amber-400/20',
      };
    }
    if (role.includes('Vice-Chairman')) {
      return {
        badge: 'bg-amber-50/70 text-amber-800 border-amber-200 font-semibold',
        dot: 'bg-amber-500',
        cardBorder: 'border-slate-200 hover:border-amber-300/80 shadow-2xs hover:shadow-md',
      };
    }
    if (role === 'Secretary') {
      return {
        badge: 'bg-blue-50 text-blue-800 border-blue-200 font-semibold',
        dot: 'bg-blue-600',
        cardBorder: 'border-slate-200 hover:border-blue-300/80 shadow-2xs hover:shadow-md',
      };
    }
    if (role.includes('Joint Secretary')) {
      return {
        badge: 'bg-indigo-50 text-indigo-800 border-indigo-200 font-semibold',
        dot: 'bg-indigo-600',
        cardBorder: 'border-slate-200 hover:border-indigo-300/80 shadow-2xs hover:shadow-md',
      };
    }
    if (role.includes('Treasurer')) {
      return {
        badge: 'bg-emerald-50 text-emerald-800 border-emerald-200 font-semibold',
        dot: 'bg-emerald-600',
        cardBorder: 'border-slate-200 hover:border-emerald-300/80 shadow-2xs hover:shadow-md',
      };
    }
    return {
      badge: 'bg-slate-100 text-slate-700 border-slate-200 font-medium',
      dot: 'bg-slate-400',
      cardBorder: 'border-slate-200 hover:border-slate-300 shadow-2xs hover:shadow-md',
    };
  };

  return (
    <div className="w-full flex flex-col gap-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
      {/* Category Navigation & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-3 sm:p-3.5 rounded-2xl border border-slate-200/80 shadow-xs">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none text-nowrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                selectedCategory === cat.value
                  ? 'bg-primary text-white shadow-xs'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900 border border-slate-200/80'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Live Search & Count */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 flex-wrap sm:flex-nowrap">
          <div className="relative w-full sm:w-64 md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, role, institution..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-1.5 sm:py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-primary bg-slate-50/50"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 cursor-pointer p-1"
                title="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          <span className="text-xs font-mono font-bold text-slate-600 px-3 py-1.5 sm:py-2 rounded-xl bg-slate-50 border border-slate-200 shrink-0">
            {filteredOfficers.length} Members
          </span>
        </div>
      </div>

      {/* Officers Horizontal Small Cards Grid */}
      {filteredOfficers.length === 0 ? (
        <div className="py-16 text-center bg-white rounded-2xl border border-dashed border-slate-300 p-8 flex flex-col items-center justify-center">
          <UserCheck className="w-10 h-10 text-slate-400 mb-3" />
          <h4 className="text-base font-bold text-slate-800">No Council Members Found</h4>
          <p className="text-xs text-slate-500 mt-1">Try another search term or reset category filters.</p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-4 px-4 py-2 bg-primary text-white rounded-xl text-xs font-semibold hover:bg-primary-container transition cursor-pointer"
          >
            Show All Members
          </button>
        </div>
      ) : (
        /* ================= COMPACT HORIZONTAL CARDS (TIGHT HORIZONTAL LENGTH, GAP-3, P-3, 5 COLS) ================= */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {filteredOfficers.map((officer, index) => {
            const style = getRoleBadgeStyle(officer.role);
            const isChairman = officer.role === 'Chairman';
            const hasImage = Boolean(officer.image);

            // Clean initials
            const cleanName = officer.name.replace(/^(Dr\.|Prof\.|Shri|Ms\.|Mr\.)\s*/i, '').trim();
            const initials = cleanName
              .split(' ')
              .map((n) => n[0])
              .filter(Boolean)
              .slice(0, 2)
              .join('')
              .toUpperCase();

            return (
              <div
                key={`${officer.name}-${index}`}
                className={`bg-white rounded-xl p-3 border transition-all duration-200 flex items-center gap-3 group hover:-translate-y-0.5 hover:shadow-md ${style.cardBorder}`}
              >
                {/* Big, Crisp Photo or Monogram */}
                <div className="relative shrink-0">
                  {hasImage ? (
                    <div className="w-20 h-20 rounded-xl overflow-hidden relative ring-1 ring-slate-200/90 bg-slate-50 shadow-2xs group-hover:ring-primary/40 transition-all">
                      <Image
                        src={officer.image}
                        alt={officer.name}
                        fill
                        unoptimized
                        priority={isChairman}
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        sizes="80px"
                      />
                    </div>
                  ) : (
                    <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 ring-1 ring-slate-200/90 shadow-2xs flex items-center justify-center text-slate-700 font-black text-lg group-hover:ring-primary/30 transition-all">
                      <span>{initials}</span>
                    </div>
                  )}
                </div>

                {/* Compact Info Section (Fills width without empty dead space) */}
                <div className="min-w-0 flex-1 flex flex-col justify-center">
                  <div className="flex items-center gap-1 mb-1">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] border truncate max-w-full ${style.badge}`}
                      title={officer.role}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${style.dot}`} />
                      <span className="truncate">{officer.role}</span>
                    </span>
                  </div>

                  <h3
                    className="text-xs sm:text-sm font-bold text-slate-900 leading-tight group-hover:text-primary transition-colors truncate"
                    title={officer.name}
                  >
                    {officer.name}
                  </h3>

                  {officer.title && (
                    <span className="text-[11px] font-semibold text-primary truncate mt-0.5" title={officer.title}>
                      {officer.title}
                    </span>
                  )}

                  {officer.institution && (
                    <div
                      className="flex items-center gap-1 text-[10px] sm:text-[11px] text-slate-500 font-medium truncate mt-1"
                      title={officer.institution}
                    >
                      <Building className="w-3 h-3 text-slate-400 shrink-0" />
                      <span className="truncate">{officer.institution}</span>
                    </div>
                  )}

                  {officer.email && (
                    <a
                      href={`mailto:${officer.email}`}
                      className="text-[10px] text-slate-400 hover:text-primary inline-flex items-center gap-1 transition-colors mt-1"
                      title={`Email ${officer.name}`}
                    >
                      <Mail className="w-2.5 h-2.5 text-slate-400" />
                      <span className="truncate max-w-[140px]">{officer.email}</span>
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
