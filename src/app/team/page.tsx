'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Users,
  Search,
  ArrowLeft,
  ChevronRight,
  GraduationCap,
  Sparkles,
  ArrowUpRight,
  Mail,
  BookOpen,
  Filter,
} from 'lucide-react';
import { TeamMember } from '@/types';
import { TeamMemberDetailModal } from '@/components/modals/TeamMemberDetailModal';
import {
  TEAM_PRIORITY_CATEGORIES,
  CategoryFilterKey,
  SubFilterKey,
  sortTeamMembersByPriority,
  groupTeamMembersByHierarchy,
  filterTeamMembers,
  getTeamCategoryBadge,
  isExternalTrack,
} from '@/lib/teamUtils';

export default function TeamPage() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  // Filtering & search
  const [activeCategory, setActiveCategory] = useState<CategoryFilterKey>('ALL');
  const [subFilter, setSubFilter] = useState<SubFilterKey>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const fetchTeam = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/team', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.team) && data.team.length > 0) {
          setTeam(data.team);
        } else {
          setTeam([]);
        }
      } else {
        setTeam([]);
      }
    } catch (err) {
      console.warn('Could not fetch team from /api/team, using local seed fallback:', err);
      setTeam([]);
    } finally {
      setIsLoading(false);
    }
  };



  useEffect(() => {
    fetchTeam();
  }, []);

  const handleCategoryChange = (key: CategoryFilterKey) => {
    setActiveCategory(key);
    setSubFilter('ALL');
  };

  // Filtered and priority-sorted list
  const filteredTeam = useMemo(() => {
    const filtered = filterTeamMembers(team, activeCategory, subFilter, searchQuery);
    return sortTeamMembersByPriority(filtered);
  }, [team, activeCategory, subFilter, searchQuery]);

  const hierarchyGroups = useMemo(() => {
    if (activeCategory !== 'ALL') return [];
    return groupTeamMembersByHierarchy(filteredTeam);
  }, [activeCategory, filteredTeam]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      ALL: team.filter((m) => m.isPublic !== false).length,
    };

    TEAM_PRIORITY_CATEGORIES.forEach(({ key }) => {
      if (key === 'ALL') return;
      counts[key] = team.filter((m) => {
        if (m.isPublic === false) return false;
        if (key === 'Professor') return m.category === 'Professor' || m.category === 'Faculty';
        if (key === 'Post Doc') return m.category === 'Post Doc' || m.category === 'Researchers';
        if (key === 'PhD') return m.category === 'PhD' || m.category === 'PhD Scholars';
        if (key === 'M.tech') return m.category === 'M.tech' || m.category === 'Students';
        if (key === 'Interns') return (m.category as string) === 'Interns' || (m.category as string) === 'Interns';
        if (key === 'Project Staff') return m.category === 'Project Staff';
        if (key === 'Alumni') return m.category === 'Alumni';
        return m.category === key;
      }).length;
    });

    return counts;
  }, [team]);

  // Sub-counts for PhD and M.tech
  const subCounts = useMemo(() => {
    const phdMembers = team.filter(
      (m) => m.isPublic !== false && (m.category === 'PhD' || m.category === 'PhD Scholars')
    );
    const mtechMembers = team.filter(
      (m) => m.isPublic !== false && (m.category === 'M.tech' || m.category === 'Students')
    );

    return {
      phdAll: phdMembers.length,
      phdRegular: phdMembers.filter((m) => !isExternalTrack(m)).length,
      phdExternal: phdMembers.filter((m) => isExternalTrack(m)).length,
      mtechAll: mtechMembers.length,
      mtechRegular: mtechMembers.filter((m) => !isExternalTrack(m)).length,
      mtechExternal: mtechMembers.filter((m) => isExternalTrack(m)).length,
    };
  }, [team]);

  return (
    <div className="min-h-screen bg-white dark:bg-[#120609] pt-24 pb-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
          <Link
            href="/"
            className="hover:text-maroon-800 dark:hover:text-maroon-400 flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span className="text-slate-900 dark:text-white font-medium">Laboratory Team</span>
        </nav>

        {/* Page Hero Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon-50 dark:bg-maroon-950/70 text-maroon-800 dark:text-maroon-300 border border-maroon-200/80 dark:border-maroon-800/80 text-xs font-bold uppercase tracking-wider mb-3">
              <Users className="w-3.5 h-3.5" />
              <span>Investigators, Scholars & Fellows</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Laboratory Personnel & Researchers
            </h1>
            <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Our interdisciplinary team spans Professors, Postdoctoral Fellows, Regular and External PhD scholars, M.Tech researchers, Research Interns, and Project Staff.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold bg-maroon-800 hover:bg-maroon-900 text-white shadow-sm transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Join the Laboratory</span>
            </Link>
          </div>
        </div>

        {/* Search & Category Filter Bar (Strict Priority Order: Professor, Post Doc, PhD, M.Tech, Interns, Project Staff) */}
        <div className="bg-slate-50 dark:bg-[#18080e] p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800/80 mb-6 space-y-4">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search researchers by name, clinical focus, algorithms, degrees, or skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-maroon-600 dark:focus:ring-maroon-500 shadow-xs"
            />
          </div>

          {/* Priority Category Tabs */}
          <div className="flex flex-wrap gap-2 pt-1">
            {TEAM_PRIORITY_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.key;
              const count = categoryCounts[cat.key] || 0;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => handleCategoryChange(cat.key)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                    active
                      ? 'bg-maroon-800 text-white shadow-sm ring-2 ring-maroon-800/20'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-maroon-300 dark:hover:border-slate-700'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sub-Option Selector for PhD Track (Regular PhD vs External PhD) */}
        {activeCategory === 'PhD' && (
          <div className="flex items-center gap-2 mb-8 p-3 rounded-2xl bg-slate-50 dark:bg-[#18090d] border border-slate-200/80 dark:border-slate-800 animate-in fade-in duration-200">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-400 pl-2 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-maroon-700" />
              <span>PhD Scholar Sub-Option:</span>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSubFilter('ALL')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  subFilter === 'ALL'
                    ? 'bg-maroon-800 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 border border-slate-200 dark:border-slate-700'
                }`}
              >
                All PhD Scholars ({subCounts.phdAll})
              </button>
              <button
                type="button"
                onClick={() => setSubFilter('Regular')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  subFilter === 'Regular'
                    ? 'bg-sky-700 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-900 text-sky-800 dark:text-sky-300 hover:bg-sky-50 border border-slate-200 dark:border-slate-700'
                }`}
              >
                Regular PhD ({subCounts.phdRegular})
              </button>
              <button
                type="button"
                onClick={() => setSubFilter('External')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  subFilter === 'External'
                    ? 'bg-purple-800 text-white shadow-xs ring-1 ring-purple-500'
                    : 'bg-purple-50 dark:bg-purple-950/40 text-purple-800 dark:text-purple-300 hover:bg-purple-100 border border-purple-200 dark:border-purple-800/80'
                }`}
              >
                External PhD ({subCounts.phdExternal})
              </button>
            </div>
          </div>
        )}

        {/* Sub-Option Selector for M.Tech Track (Regular M.Tech vs External M.Tech) */}
        {activeCategory === 'M.tech' && (
          <div className="flex items-center gap-2 mb-8 p-3 rounded-2xl bg-slate-50 dark:bg-[#18090d] border border-slate-200/80 dark:border-slate-800 animate-in fade-in duration-200">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-400 pl-2 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-maroon-700" />
              <span>M.Tech Sub-Option:</span>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSubFilter('ALL')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  subFilter === 'ALL'
                    ? 'bg-maroon-800 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 border border-slate-200 dark:border-slate-700'
                }`}
              >
                All M.Tech Scholars ({subCounts.mtechAll})
              </button>
              <button
                type="button"
                onClick={() => setSubFilter('Regular')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  subFilter === 'Regular'
                    ? 'bg-teal-700 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 hover:bg-teal-50 border border-slate-200 dark:border-slate-700'
                }`}
              >
                Regular M.Tech ({subCounts.mtechRegular})
              </button>
              <button
                type="button"
                onClick={() => setSubFilter('External')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  subFilter === 'External'
                    ? 'bg-indigo-800 text-white shadow-xs ring-1 ring-indigo-500'
                    : 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-300 hover:bg-indigo-100 border border-indigo-200 dark:border-indigo-800/80'
                }`}
              >
                External M.Tech ({subCounts.mtechExternal})
              </button>
            </div>
          </div>
        )}

        {/* Members Grid (Strict Hierarchy Sections on All Team: Professor → Post Doc → PhD → M.Tech → Interns → Project Staff → Alumni) */}
        {isLoading ? (
          <div className="py-20 text-center text-slate-500 text-sm">
            <div className="w-8 h-8 border-2 border-maroon-800 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
            Loading laboratory roster...
          </div>
        ) : filteredTeam.length === 0 ? (
          <div className="py-20 text-center bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500 text-sm">
            No personnel found matching the specified category and search filters.
          </div>
        ) : (() => {
          const renderMemberCard = (member: TeamMember) => {
            const badge = getTeamCategoryBadge(member);
            const initials = (member.name || 'TM')
              .split(' ')
              .filter(Boolean)
              .map((part) => part[0])
              .join('')
              .toUpperCase()
              .slice(0, 2);

            return (
              <div
                key={member.id}
                id={`member-${member.id}`}
                onClick={() => setSelectedMember(member)}
                className="group cursor-pointer rounded-3xl p-6 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-maroon-400 dark:hover:border-maroon-800 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Avatar & Category Badge (with Regular/External distinctions) */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="relative w-28 h-28 sm:w-32 sm:h-32 overflow-hidden rounded-2xl border-2 border-slate-100 dark:border-slate-800 group-hover:border-maroon-300 transition-colors shadow-sm bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 font-bold text-xl">
                      {member.avatarUrl ? (
                        <img
                          src={member.avatarUrl}
                          alt={member.name}
                          className="w-full h-full object-cover"
                          style={member.avatarFocus ? {
                            objectPosition: `${member.avatarFocus.x}% ${member.avatarFocus.y}%`,
                            transform: `scale(${member.avatarFocus.zoom})`,
                            transformOrigin: `${member.avatarFocus.x}% ${member.avatarFocus.y}%`,
                          } : undefined}
                        />
                      ) : (
                        <span>{initials}</span>
                      )}
                    </div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${badge.colorClass}`}
                    >
                      {badge.label}
                    </span>
                  </div>

                  {/* Name & Role */}
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-maroon-800 dark:group-hover:text-maroon-400 transition-colors">
                    {member.name}
                  </h3>
                  <div className="text-xs font-semibold text-maroon-800 dark:text-maroon-400 mt-0.5">
                    {member.role}
                  </div>
                  {member.credentials && (
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                      {member.credentials}
                    </div>
                  )}

                  {/* Short Bio */}
                  <p className="mt-3 text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                    {member.bio}
                  </p>

                  {/* Research Focus Chips */}
                  {member.focus && member.focus.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {member.focus.slice(0, 4).map((f) => (
                        <span
                          key={f}
                          className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                        >
                          {f}
                        </span>
                      ))}
                      {member.focus.length > 4 && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-400">
                          +{member.focus.length - 4}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Footer action */}
                <div className="pt-4 mt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-semibold text-maroon-800 dark:text-maroon-400 group-hover:underline flex items-center gap-1">
                    <span>View full profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>

                  <div className="flex items-center gap-2 text-slate-400" onClick={(e) => e.stopPropagation()}>
                    {member.email && member.showEmail !== false && (
                      <a
                        href={`mailto:${member.email}`}
                        className="hover:text-maroon-800 dark:hover:text-maroon-400 p-1"
                        title="Send Email"
                      >
                        <Mail className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {member.scholarUrl && (
                      <a
                        href={member.scholarUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-maroon-800 dark:hover:text-maroon-400 p-1"
                        title="Google Scholar"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          };

          if (activeCategory === 'ALL') {
            return (
              <div className="space-y-12">
                {hierarchyGroups.map((group) => (
                  <section key={group.key} aria-labelledby={`tier-${group.key}`}>
                    <div className="flex items-center justify-between gap-4 pb-3 mb-6 border-b border-slate-200 dark:border-slate-800">
                      <h2
                        id={`tier-${group.key}`}
                        className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight"
                      >
                        {group.label}
                      </h2>
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-maroon-50 dark:bg-maroon-950/70 text-maroon-800 dark:text-maroon-300 border border-maroon-200/80 dark:border-maroon-800/80">
                        {group.members.length} {group.members.length === 1 ? 'member' : 'members'}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {group.members.map(renderMemberCard)}
                    </div>
                  </section>
                ))}
              </div>
            );
          }

          return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTeam.map(renderMemberCard)}
            </div>
          );
        })()}

        
      </div>
      
      {selectedMember && (
        <TeamMemberDetailModal
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
        />
      )}
    </div>
  );
}

