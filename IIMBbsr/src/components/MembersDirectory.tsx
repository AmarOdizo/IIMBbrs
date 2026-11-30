'use client';

import React, { useState, useEffect } from 'react';
import {
  Search,
  Building2,
  Mail,
  MapPin,
  Loader2,
  X,
  UserCheck,
  ShieldCheck,
} from 'lucide-react';

export interface MemberData {
  _id: string;
  memberCode: string;
  name: string;
  email: string;
  phone?: string;
  category: string;
  organization: string;
  designation?: string;
  city?: string;
  specialization?: string[];
  isActive?: boolean;
}

const CATEGORIES = [
  'All Categories',
  'Life Fellow',
  'Life Member',
  'Patron Member',
  'Sustaining Member',
  'Member',
  'Student Member',
  'Associate Member',
];

export default function MembersDirectory() {
  const [members, setMembers] = useState<MemberData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function fetchMembers() {
      setLoading(true);
      try {
        let url = '/api/members';
        const params = new URLSearchParams();
        if (selectedCategory !== 'All Categories') {
          params.append('category', selectedCategory);
        }
        if (searchQuery.trim()) {
          params.append('search', searchQuery.trim());
        }
        const qs = params.toString();
        if (qs) url += `?${qs}`;

        const res = await fetch(url);
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setMembers(json.data);
        }
      } catch (err) {
        console.error('Failed to load members:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchMembers();
  }, [selectedCategory, searchQuery]);

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Modern Filter Toolbar */}
      <div className="bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col gap-4">
        {/* Search Bar */}
        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by member name, membership ID (e.g. LM-), or organization..."
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-50 text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 border border-slate-200/80 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Segmented Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-nowrap p-1 bg-slate-100/80 rounded-xl border border-slate-200/50">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Directory Status Header */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-200/80">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-primary" />
          <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">Official Chapter Roll</h3>
        </div>
        <span className="text-xs font-mono font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-lg border border-slate-200/70">
          {members.length} {members.length === 1 ? 'Member' : 'Members'} Verified
        </span>
      </div>

      {/* Member Cards Grid */}
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-500">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-sm font-medium">Fetching verified members roll from MongoDB...</p>
        </div>
      ) : members.length === 0 ? (
        <div className="py-16 text-center bg-white rounded-2xl border border-dashed border-slate-300 p-8 flex flex-col items-center justify-center">
          <UserCheck className="w-10 h-10 text-primary/40 mb-3" />
          <h4 className="text-base font-bold text-slate-800">No Members Found</h4>
          <p className="text-xs text-slate-500 mt-1 max-w-sm">
            {searchQuery
              ? `No members found matching "${searchQuery}". Try different keywords.`
              : 'No members listed under this cadre filter.'}
          </p>
        </div>
      ) : (
        /* Modern 2026 Member Cards (Compact, tight width, rich modern styling) */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {members.map((m) => {
            const initials = m.name
              .split(' ')
              .map((n) => n[0])
              .filter(Boolean)
              .slice(0, 2)
              .join('')
              .toUpperCase();

            return (
              <div
                key={m._id}
                className="relative overflow-hidden bg-white/95 rounded-2xl p-4 border border-slate-200/80 shadow-[0_2px_12px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-3 group"
              >
                <div className="flex flex-col gap-2.5">
                  {/* Top Bar: Initial avatar + Name & Designation */}
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary/10 via-primary/5 to-slate-100 text-primary font-black text-sm flex items-center justify-center shadow-xs border border-primary/20 shrink-0 group-hover:scale-105 transition-transform duration-300">
                      {initials}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <h4
                        className="font-bold text-slate-900 group-hover:text-primary transition-colors text-xs sm:text-sm truncate leading-tight"
                        title={m.name}
                      >
                        {m.name}
                      </h4>
                      <span className="text-[11px] text-slate-500 truncate mt-0.5" title={m.designation || 'Member'}>
                        {m.designation || 'Council Member'}
                      </span>
                    </div>
                  </div>

                  {/* Badges: Member Code & Cadre */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-mono text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200/80 shadow-2xs">
                      {m.memberCode}
                    </span>
                    <span
                      className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-900 border border-amber-300/60 text-[10px] font-bold truncate max-w-[150px]"
                      title={m.category}
                    >
                      {m.category}
                    </span>
                  </div>

                  {/* Organization & City */}
                  <div className="flex flex-col gap-1 text-xs text-slate-600 pt-2.5 border-t border-slate-100">
                    <div className="flex items-center gap-1.5 font-medium" title={m.organization}>
                      <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{m.organization}</span>
                    </div>
                    {m.city && (
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500" title={m.city}>
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{m.city}</span>
                      </div>
                    )}
                  </div>

                  {/* Specializations (if available) */}
                  {m.specialization && m.specialization.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-0.5">
                      {m.specialization.slice(0, 2).map((spec, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[9px] font-medium truncate max-w-[120px]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer: Contact link & Verified indicator */}
                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  {m.email ? (
                    <a
                      href={`mailto:${m.email}`}
                      className="text-[11px] font-semibold text-primary hover:underline flex items-center gap-1 truncate"
                      title={m.email}
                    >
                      <Mail className="w-3 h-3 shrink-0" />
                      <span>Contact</span>
                    </a>
                  ) : (
                    <span className="text-[10px] text-slate-400 font-mono">Bhubaneswar Chapter</span>
                  )}
                  <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded-full font-bold shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Verified</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
