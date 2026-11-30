'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { Building2, UserCheck, Search, Mail, Sparkles } from 'lucide-react';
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

  // Modern luxury color helper for roles
  const getRoleBadgeStyle = (role: string) => {
    if (role === 'Chairman') {
      return {
        badge: 'bg-amber-500/10 text-amber-900 border-amber-300/80 font-bold',
        dot: 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]',
        cardBorder:
          'border-amber-300/70 hover:border-amber-400 bg-gradient-to-br from-amber-50/20 via-white to-white shadow-[0_2px_12px_rgba(245,158,11,0.06)] hover:shadow-[0_12px_32px_rgba(245,158,11,0.12)] ring-1 ring-amber-400/25',
      };
    }
    if (role.includes('Vice-Chairman')) {
      return {
        badge: 'bg-amber-50 text-amber-800 border-amber-200 font-semibold',
        dot: 'bg-amber-500',
        cardBorder:
          'border-slate-200/90 hover:border-amber-300/80 bg-white hover:shadow-[0_12px_28px_rgba(15,23,42,0.07)]',
      };
    }
    if (role === 'Secretary') {
      return {
        badge: 'bg-blue-500/10 text-blue-900 border-blue-200 font-bold',
        dot: 'bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.4)]',
        cardBorder:
          'border-blue-200/80 hover:border-blue-400 bg-gradient-to-br from-blue-50/15 via-white to-white hover:shadow-[0_12px_28px_rgba(37,99,235,0.08)] ring-1 ring-blue-400/15',
      };
    }
    if (role.includes('Joint Secretary')) {
      return {
        badge: 'bg-indigo-500/10 text-indigo-900 border-indigo-200 font-semibold',
        dot: 'bg-indigo-600',
        cardBorder:
          'border-slate-200/90 hover:border-indigo-300/80 bg-white hover:shadow-[0_12px_28px_rgba(15,23,42,0.07)]',
      };
    }
    if (role.includes('Treasurer')) {
      return {
        badge: 'bg-emerald-500/10 text-emerald-900 border-emerald-200 font-semibold',
        dot: 'bg-emerald-600',
        cardBorder:
          'border-slate-200/90 hover:border-emerald-300/80 bg-white hover:shadow-[0_12px_28px_rgba(15,23,42,0.07)]',
      };
    }
    return {
      badge: 'bg-slate-100 text-slate-700 border-slate-200/80 font-medium',
      dot: 'bg-slate-400',
      cardBorder:
        'border-slate-200/80 hover:border-slate-300 bg-white hover:shadow-[0_12px_28px_rgba(15,23,42,0.06)]',
    };
  };

  return (
    <div className="w-full flex flex-col gap-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
      {/* Modern Segmented Navigation & Search Toolbar */}
      <div className="bg-white/95 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Segmented Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none text-nowrap p-1 bg-slate-100/80 rounded-xl border border-slate-200/50">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                selectedCategory === cat.value
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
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
              className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200/80 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-slate-50/60 focus:bg-white transition"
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

          <span className="text-xs font-mono font-bold text-slate-700 px-3 py-2 rounded-xl bg-slate-100 border border-slate-200/70 shrink-0">
            {filteredOfficers.length} Members
          </span>
        </div>
      </div>

      {/* Officers Modern Council Badge Grid */}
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
        /* Modern 2026 Executive Council Cards (Clean width, larger photo, rich modern depth) */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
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
                className={`relative overflow-hidden rounded-2xl p-4 transition-all duration-300 flex items-center gap-4 group hover:-translate-y-1 ${style.cardBorder}`}
              >
                {/* Executive Portrait / Monogram */}
                <div className="relative shrink-0">
                  {hasImage ? (
                    <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-2xl overflow-hidden relative ring-1 ring-slate-900/10 shadow-sm bg-slate-100 group-hover:ring-primary/40 group-hover:shadow-md transition-all duration-300">
                      <Image
                        src={officer.image}
                        alt={officer.name}
                        fill
                        unoptimized
                        priority={isChairman}
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 640px) 80px, 88px"
                      />
                      {isChairman && (
                        <div
                          className="absolute top-1.5 right-1.5 p-1 rounded-full bg-amber-400 text-slate-950 shadow-xs"
                          title="Council Chairman"
                        >
                          <Sparkles className="w-2.5 h-2.5" />
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-2xl bg-gradient-to-br from-slate-800 via-slate-850 to-slate-900 text-amber-300 shadow-sm ring-1 ring-slate-900/10 flex flex-col items-center justify-center font-black text-xl tracking-tight group-hover:ring-primary/30 transition-all duration-300">
                      <span>{initials}</span>
                      <span className="text-[9px] font-mono font-medium text-slate-400 tracking-wider uppercase mt-0.5">
                        IIM
                      </span>
                    </div>
                  )}
                </div>

                {/* Executive Information Details */}
                <div className="min-w-0 flex-1 flex flex-col justify-center">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase border ${style.badge}`}
                      title={officer.role}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${style.dot}`} />
                      <span className="truncate">{officer.role}</span>
                    </span>
                  </div>

                  <h3
                    className="text-sm font-bold text-slate-900 leading-snug group-hover:text-primary transition-colors truncate"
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
                      className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium truncate mt-1.5"
                      title={officer.institution}
                    >
                      <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{officer.institution}</span>
                    </div>
                  )}

                  {officer.email && (
                    <a
                      href={`mailto:${officer.email}`}
                      className="text-[10px] text-slate-400 hover:text-primary inline-flex items-center gap-1 transition-colors mt-1.5 font-medium"
                      title={`Email ${officer.name}`}
                    >
                      <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                      <span className="truncate max-w-[150px]">{officer.email}</span>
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
