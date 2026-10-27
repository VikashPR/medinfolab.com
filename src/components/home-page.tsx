'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Activity,
  Cpu,
  Network,
  HeartPulse,
  Check,
  CheckCircle2,
  Layers,
  Bell,
  Calendar,
  Sparkles,
  Users,
  Search,
  Filter,
  Mail,
  Camera,
  Radio,
  Server,
  Microscope,
  Headphones,
  ShieldCheck,
  GraduationCap,
  Building2,
  FileText,
} from 'lucide-react';
import {
  ResearchArea,
  Publication as ContentPublication,
  Facility,
  NewsItem,
  TeamMember as ContentTeamMember,
} from '@/lib/content';
import { TeamMember } from '@/types';
import { TeamMemberDetailModal } from '@/components/modals/TeamMemberDetailModal';
import {
  TEAM_PRIORITY_CATEGORIES,
  CategoryFilterKey,
  SubFilterKey,
  sortTeamMembersByPriority,
  filterTeamMembers,
  getTeamCategoryBadge,
  isExternalTrack,
} from '@/lib/teamUtils';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

interface HomePageProps {
  initialResearch: ResearchArea[];
  initialPublications: ContentPublication[];
  initialFacilities: Facility[];
  initialNews: NewsItem[];
  initialTeam: ContentTeamMember[];
}

export function HomePage({
  initialResearch = [],
  initialPublications = [],
  initialFacilities = [],
  initialNews = [],
  initialTeam = [],
}: HomePageProps) {
  // Convert ContentTeamMember to TeamMember shape required by teamUtils and DetailModal
  const teamMembers: TeamMember[] = useMemo(() => {
    return initialTeam.map((m) => ({
      id: m.id,
      name: m.name,
      role: m.role,
      category: (m.category as any) || 'Post Doc',
      subType: m.subType || 'Regular',
      credentials: m.credentials || '',
      bio: m.bio || m.summary || '',
      detailedBio: m.detailedBio || '',
      labRoleDetail: m.labRoleDetail || '',
      focus: m.focus || [],
      skills: m.skills || [],
      contributions: m.contributions || [],
      social: m.social || {},
      avatarUrl: m.avatarUrl || '',
      email: m.social?.email || '',
      scholarUrl: m.social?.scholar || '',
      linkedinUrl: m.social?.linkedin || '',
      orderIndex: m.order || 0,
      showEmail: true,
      showSocialLinks: true,
      isPublic: true,
    }));
  }, [initialTeam]);

  // Team Section State
  const [activeCategory, setActiveCategory] = useState<CategoryFilterKey>('ALL');
  const [subFilter, setSubFilter] = useState<SubFilterKey>('ALL');
  const [teamSearchQuery, setTeamSearchQuery] = useState<string>('');
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const handleCategoryChange = (key: CategoryFilterKey) => {
    setActiveCategory(key);
    setSubFilter('ALL');
  };

  const filteredTeam = useMemo(() => {
    const filtered = filterTeamMembers(teamMembers, activeCategory, subFilter, teamSearchQuery);
    return sortTeamMembersByPriority(filtered);
  }, [teamMembers, activeCategory, subFilter, teamSearchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      ALL: teamMembers.filter((m) => m.isPublic !== false).length,
    };

    TEAM_PRIORITY_CATEGORIES.forEach(({ key }) => {
      if (key === 'ALL') return;
      counts[key] = teamMembers.filter((m) => {
        if (m.isPublic === false) return false;
        if (key === 'Professor') return m.category === 'Professor' || (m.category as string) === 'Faculty';
        if (key === 'Post Doc') return m.category === 'Post Doc' || (m.category as string) === 'Researchers';
        if (key === 'PhD') return m.category === 'PhD' || (m.category as string) === 'PhD Scholars';
        if (key === 'M.tech') return m.category === 'M.tech' || (m.category as string) === 'Students';
        if (key === 'Interns') return m.category === 'Interns' || (m.category as string) === 'Inters';
        if (key === 'Project Staff') return m.category === 'Project Staff';
        if (key === 'Alumni') return m.category === 'Alumni';
        return m.category === key;
      }).length;
    });

    return counts;
  }, [teamMembers]);

  const subCounts = useMemo(() => {
    const phdMembers = teamMembers.filter(
      (m) => m.isPublic !== false && (m.category === 'PhD' || (m.category as string) === 'PhD Scholars')
    );
    const mtechMembers = teamMembers.filter(
      (m) => m.isPublic !== false && (m.category === 'M.tech' || (m.category as string) === 'Students')
    );

    return {
      phdAll: phdMembers.length,
      phdRegular: phdMembers.filter((m) => !isExternalTrack(m)).length,
      phdExternal: phdMembers.filter((m) => isExternalTrack(m)).length,
      mtechAll: mtechMembers.length,
      mtechRegular: mtechMembers.filter((m) => !isExternalTrack(m)).length,
      mtechExternal: mtechMembers.filter((m) => isExternalTrack(m)).length,
    };
  }, [teamMembers]);

  const renderFacilityIcon = (category?: string) => {
    const c = (category || '').toLowerCase();
    if (c.includes('compute') || c.includes('server')) {
      return <Server className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
    }
    if (c.includes('microscopy') || c.includes('optics')) {
      return <Microscope className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
    }
    if (c.includes('signal') || c.includes('telemetry')) {
      return <Radio className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
    }
    if (c.includes('audio') || c.includes('acoustic')) {
      return <Headphones className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
    }
    if (c.includes('audit') || c.includes('validation')) {
      return <ShieldCheck className="w-5 h-5 text-purple-600 dark:text-purple-400" />;
    }
    return <Camera className="w-5 h-5 text-maroon-700 dark:text-rose-300" />;
  };

  const getResearchIcon = (idx: number) => {
    const icons = [
      <Activity key="1" className="w-5 h-5 text-maroon-800 dark:text-maroon-400" />,
      <Cpu key="2" className="w-5 h-5 text-maroon-800 dark:text-maroon-400" />,
      <Network key="3" className="w-5 h-5 text-maroon-800 dark:text-maroon-400" />,
      <HeartPulse key="4" className="w-5 h-5 text-maroon-800 dark:text-maroon-400" />,
    ];
    return icons[idx % icons.length];
  };

  const getNewsCategoryClass = (cat?: string) => {
    const c = (cat || '').toLowerCase();
    if (c.includes('paper') || c.includes('publication')) {
      return 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
    }
    if (c.includes('grant') || c.includes('award')) {
      return 'bg-amber-50 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300 border-amber-200 dark:border-amber-800';
    }
    if (c.includes('pilot') || c.includes('clinical')) {
      return 'bg-blue-50 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300 border-blue-200 dark:border-blue-800';
    }
    return 'bg-maroon-50 text-maroon-800 dark:bg-maroon-950/70 dark:text-maroon-300 border-maroon-200 dark:border-maroon-800';
  };

  return (
    <div className="space-y-0">
      {/* ========================================================= */}
      {/* 1. HERO SECTION (Without PPG Signal Canvas)               */}
      {/* ========================================================= */}
      <AnimatedSection
        id="home"
        className="relative pt-8 pb-14 sm:pt-12 sm:pb-20 lg:py-20 overflow-hidden bg-white dark:bg-[#120609]"
      >
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-maroon-800/5 dark:bg-maroon-800/10 blur-[130px] pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl sm:max-w-4xl flex flex-col justify-center space-y-6">
            {/* Clinical AI & Digital Health Pill */}
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-maroon-50 dark:bg-maroon-950/60 border border-maroon-200/80 dark:border-maroon-800/80 text-maroon-800 dark:text-maroon-300 text-xs font-bold uppercase tracking-wider shadow-xs">
              <span className="w-2 h-2 rounded-full bg-maroon-700 animate-pulse" />
              Clinical AI & Digital Health
            </div>

            {/* High-Impact Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-slate-900 dark:text-white leading-[1.12] tracking-tight">
              Translational{' '}
              <span className="text-maroon-800 dark:text-maroon-400">Digital Health</span>{' '}
              Monitoring & AI
            </h1>

            {/* Supporting Mission Statement */}
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              Bridging the gap between advanced algorithms and clinical bedside deployment through physiological monitoring, biomedical signal processing, and medical informatics.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#research"
                className="px-6 py-3.5 bg-maroon-800 hover:bg-maroon-900 text-white rounded-xl font-semibold text-sm transition-all shadow-md hover:shadow-lg flex items-center gap-2"
              >
                <span>Explore Research</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href="#publications"
                className="px-6 py-3.5 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold text-sm hover:bg-maroon-50/50 hover:border-maroon-300 hover:text-maroon-800 dark:hover:bg-slate-700/80 transition-all shadow-xs flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4 text-maroon-800 dark:text-maroon-400" />
                <span>View Publications</span>
              </a>

              <Link
                href="/contact"
                className="px-4 py-3.5 text-xs font-semibold text-maroon-800 dark:text-maroon-300 hover:text-maroon-900 dark:hover:text-maroon-200 hover:underline"
              >
                Contact Laboratory →
              </Link>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* ========================================================= */}
      {/* 2. SELECTED PUBLICATIONS PREVIEW SECTION                 */}
      {/* ========================================================= */}
      <AnimatedSection
        id="publications"
        className="py-14 sm:py-20 bg-white dark:bg-[#120609] border-t border-slate-200 dark:border-slate-800 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon-50 dark:bg-maroon-950/70 text-maroon-800 dark:text-maroon-300 border border-maroon-200/80 dark:border-maroon-800/80 text-xs font-bold uppercase tracking-wider mb-2">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Academic Output</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Selected Publications
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-xl">
                Recent peer-reviewed articles in IEEE, Nature Digital Medicine, and clinical informatics journals.
              </p>
            </div>

            <Link
              href="/publications"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-maroon-900 dark:text-maroon-300 border border-slate-200 dark:border-slate-700 font-semibold text-xs transition-all shadow-xs group self-start sm:self-auto"
            >
              <span>View All Publications ({initialPublications.length})</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* 3 Publication Cards Preview */}
          <StaggerContainer className="space-y-4" staggerDelay={0.1}>
            {initialPublications.slice(0, 3).map((pub, idx) => (
              <StaggerItem
                key={pub.id}
                className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-[#18080f] border border-slate-200 dark:border-slate-800/80 hover:border-maroon-300 dark:hover:border-maroon-800 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
              >
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold border bg-maroon-50 text-maroon-800 dark:bg-maroon-950/70 dark:text-maroon-300 border-maroon-200 dark:border-maroon-800">
                      {pub.type || 'Journal Article'}
                    </span>
                    <span className="text-xs text-slate-500 font-semibold">{pub.year}</span>
                    {idx === 0 && (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300">
                        <Sparkles className="w-2.5 h-2.5" /> Latest
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-maroon-800 dark:group-hover:text-maroon-400 transition-colors">
                    {pub.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {Array.isArray(pub.authors) ? pub.authors.join(', ') : pub.authors} —{' '}
                    <span className="italic text-maroon-800 dark:text-maroon-400">{pub.venue}</span>
                  </p>

                  {pub.abstract && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                      {pub.abstract}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3 self-end md:self-center shrink-0">
                  <Link
                    href="/publications"
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700 shadow-xs"
                  >
                    <FileText className="w-3.5 h-3.5 text-maroon-800 dark:text-maroon-400" />
                    <span>Read Paper</span>
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      {/* ========================================================= */}
      {/* 3. RESEARCH THRUSTS SECTION                               */}
      {/* ========================================================= */}
      <AnimatedSection
        id="research"
        className="py-14 sm:py-20 bg-slate-50 dark:bg-[#15070c] border-t border-slate-200 dark:border-slate-800 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon-50 dark:bg-maroon-950/60 border border-maroon-200/80 dark:border-maroon-800/80 text-maroon-800 dark:text-maroon-300 text-xs font-bold uppercase tracking-wider mb-2">
                Research Interests
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Interdisciplinary Clinical Informatics &amp; Physiological Sensing
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-base mt-2 leading-relaxed">
                Our lab tackles fundamental biomedical engineering challenges by combining high-speed optical sensing, stochastic signal processing, and robust translational neural networks.
              </p>
            </div>

            <Link
              href="/research"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-maroon-900 dark:text-maroon-300 border border-slate-200 dark:border-slate-700 font-semibold text-xs transition-all shadow-xs group self-start sm:self-auto shrink-0"
            >
              <span>Explore All Research Programs</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Research Cards Grid */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {initialResearch.map((area, idx) => (
              <StaggerItem
                key={area.id}
                className="rounded-2xl bg-white dark:bg-[#1a080f] border border-slate-200 dark:border-slate-800/80 p-6 flex flex-col justify-between hover:border-maroon-300 dark:hover:border-maroon-800/80 shadow-xs hover:shadow-md transition-all group"
              >
                <div>
                  {/* Image if available */}
                  {area.imageUrl && (
                    <div className="mb-4 h-40 w-full overflow-hidden rounded-xl bg-slate-100 relative">
                      <img
                        src={area.imageUrl}
                        alt={area.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}

                  {/* Icon & Category Pill */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-maroon-50 dark:bg-maroon-950/80 flex items-center justify-center">
                      {getResearchIcon(idx)}
                    </div>
                    <span className="text-[10px] font-mono text-maroon-800 dark:text-maroon-300 font-semibold uppercase tracking-wider bg-maroon-50/80 dark:bg-slate-900 px-2 py-0.5 rounded border border-maroon-200/60 dark:border-maroon-800/60">
                      Thrust 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug mb-1 group-hover:text-maroon-800 dark:group-hover:text-maroon-400 transition-colors">
                    {area.title}
                  </h3>

                  <p className="text-xs font-semibold text-maroon-800 dark:text-maroon-400 mb-3">
                    {area.summary}
                  </p>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {area.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-mono">MINDH Track</span>
                  <Link
                    href={`/research#${area.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-maroon-800 dark:text-maroon-400 group-hover:underline"
                  >
                    <span>Read Details</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      {/* ========================================================= */}
      {/* 4. TEAM & INVESTIGATORS SECTION                          */}
      {/* ========================================================= */}
      <AnimatedSection
        id="team"
        className="relative py-16 sm:py-20 bg-white dark:bg-[#120609] border-t border-slate-200 dark:border-slate-800 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon-50 dark:bg-maroon-950/60 text-maroon-800 dark:text-maroon-300 border border-maroon-200/80 text-xs font-bold uppercase tracking-wider mb-2.5">
                <Users className="w-3.5 h-3.5" />
                <span>Interdisciplinary Laboratory Personnel</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Laboratory Research Team
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-2 leading-relaxed">
                Professors, postdoctoral researchers, regular & external PhD scholars, M.Tech fellows, research interns, and project engineers collaborating on bedside clinical telemetry.
              </p>
            </div>

            <Link
              href="/team"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-maroon-900 dark:text-maroon-300 border border-slate-200 dark:border-slate-700 font-semibold text-xs transition-all shadow-xs group self-start lg:self-auto shrink-0"
            >
              <span>View Full Lab Directory</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Category Tabs & Search Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            {/* Category Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none">
              {TEAM_PRIORITY_CATEGORIES.map(({ key, label }) => {
                const count = categoryCounts[key] || 0;
                const isActive = activeCategory === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleCategoryChange(key)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? 'bg-maroon-800 text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200'
                    }`}
                  >
                    <span>{label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                        isActive
                          ? 'bg-maroon-900/80 text-white'
                          : 'bg-slate-200/70 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search Box */}
            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={teamSearchQuery}
                onChange={(e) => setTeamSearchQuery(e.target.value)}
                placeholder="Search member, skill, topic..."
                className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-maroon-600/30 focus:border-maroon-600 transition-all"
              />
            </div>
          </div>

          {/* Sub-Option Selector for PhD Track */}
          {activeCategory === 'PhD' && (
            <div className="flex items-center gap-2 mb-6 p-2 rounded-xl bg-slate-50 dark:bg-[#18090d] border border-slate-200/80 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-400 pl-2 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5 text-maroon-700" />
                <span>PhD Scholar Sub-Option:</span>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSubFilter('ALL')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    subFilter === 'ALL'
                      ? 'bg-maroon-800 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  All PhD ({subCounts.phdAll})
                </button>
                <button
                  type="button"
                  onClick={() => setSubFilter('Regular')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    subFilter === 'Regular'
                      ? 'bg-sky-700 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-800 text-sky-800 dark:text-sky-300 hover:bg-sky-50 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  Regular PhD ({subCounts.phdRegular})
                </button>
                <button
                  type="button"
                  onClick={() => setSubFilter('External')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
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

          {/* Sub-Option Selector for M.Tech Track */}
          {activeCategory === 'M.tech' && (
            <div className="flex items-center gap-2 mb-6 p-2 rounded-xl bg-slate-50 dark:bg-[#18090d] border border-slate-200/80 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-400 pl-2 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5 text-maroon-700" />
                <span>M.Tech Sub-Option:</span>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSubFilter('ALL')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    subFilter === 'ALL'
                      ? 'bg-maroon-800 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  All M.Tech ({subCounts.mtechAll})
                </button>
                <button
                  type="button"
                  onClick={() => setSubFilter('Regular')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    subFilter === 'Regular'
                      ? 'bg-teal-700 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-800 text-teal-800 dark:text-teal-300 hover:bg-teal-50 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  Regular M.Tech ({subCounts.mtechRegular})
                </button>
                <button
                  type="button"
                  onClick={() => setSubFilter('External')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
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

          {/* Members Grid */}
          {filteredTeam.length === 0 ? (
            <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40">
              <Users className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">No personnel found</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                No laboratory members match the selected category or search keywords.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredTeam.map((member) => {
                const badge = getTeamCategoryBadge(member);

                return (
                  <div
                    key={member.id}
                    onClick={() => setSelectedMember(member)}
                    className="group relative bg-white dark:bg-[#18090d] rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-maroon-300 dark:hover:border-maroon-800/80 p-4 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      {/* Category Badge */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badge.colorClass}`}
                        >
                          {badge.label}
                        </span>
                      </div>

                      {/* Photo Container */}
                      <div className="relative mb-4 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-750">
                        {member.avatarUrl ? (
                          <img
                            src={member.avatarUrl}
                            alt={member.name}
                            className="w-full h-44 sm:h-48 object-cover object-center group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-44 sm:h-48 flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-400 text-2xl font-bold">
                            {member.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                          <span className="text-[11px] font-semibold text-white flex items-center gap-1">
                            <span>View Full Profile</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>

                      {/* Name & Role */}
                      <h3 className="font-bold text-slate-900 dark:text-white text-base leading-snug group-hover:text-maroon-800 dark:group-hover:text-maroon-400 transition-colors">
                        {member.name}
                      </h3>

                      <p className="text-xs font-semibold text-maroon-800 dark:text-maroon-400 mt-0.5">
                        {member.role}
                      </p>

                      {member.credentials && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-medium flex items-center gap-1">
                          <GraduationCap className="w-3 h-3 text-slate-400 shrink-0" />
                          <span className="truncate">{member.credentials}</span>
                        </p>
                      )}

                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-2.5 line-clamp-3 leading-relaxed">
                        {member.bio}
                      </p>
                    </div>

                    {/* Focus pills */}
                    {member.focus && member.focus.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1">
                        {member.focus.slice(0, 3).map((f) => (
                          <span
                            key={f}
                            className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Modal View */}
        {selectedMember && (
          <TeamMemberDetailModal
            member={selectedMember}
            onClose={() => setSelectedMember(null)}
          />
        )}
      </AnimatedSection>

      {/* ========================================================= */}
      {/* 5. FACILITIES PREVIEW SECTION                             */}
      {/* ========================================================= */}
      <AnimatedSection
        id="facilities"
        className="py-14 sm:py-20 bg-slate-50 dark:bg-[#15070c] border-t border-slate-200 dark:border-slate-800 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon-50 dark:bg-maroon-950/70 text-maroon-800 dark:text-maroon-300 border border-maroon-200/80 dark:border-maroon-800/80 text-xs font-bold uppercase tracking-wider mb-2">
                <Layers className="w-3.5 h-3.5" />
                <span>Experimental Testbenches</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Laboratory Facilities
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-xl">
                Specialized research testbeds for optical sensing, contactless vitals, and high-throughput physiological modeling.
              </p>
            </div>

            <Link
              href="/facilities"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-maroon-900 dark:text-maroon-300 border border-slate-200 dark:border-slate-700 font-semibold text-xs transition-all shadow-xs group self-start sm:self-auto"
            >
              <span>Explore All Facilities ({initialFacilities.length})</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6" staggerDelay={0.1}>
            {initialFacilities.slice(0, 3).map((facility) => (
              <StaggerItem
                key={facility.id}
                className="flex flex-col rounded-2xl bg-white dark:bg-[#1a080f] border border-slate-200 dark:border-slate-800/80 overflow-hidden hover:border-maroon-300 dark:hover:border-maroon-800/80 transition-all shadow-xs hover:shadow-md group"
              >
                {facility.imageUrl && (
                  <div className="h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-900 relative">
                    <img
                      src={facility.imageUrl}
                      alt={facility.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-200 backdrop-blur-sm border border-slate-200/60 dark:border-slate-700/60">
                        {facility.availability || 'Operational'}
                      </span>
                    </div>
                  </div>
                )}

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-maroon-800 dark:text-rose-300">
                        {renderFacilityIcon(facility.category)}
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold text-maroon-800 dark:text-maroon-400 block">
                          {facility.category}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                          {facility.name}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                      {facility.summary}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 font-mono">Certified Lab</span>
                    <Link
                      href="/facilities"
                      className="inline-flex items-center gap-1 text-xs font-bold text-maroon-800 dark:text-maroon-400 group-hover:underline"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      {/* ========================================================= */}
      {/* 6. NEWS & ANNOUNCEMENTS PREVIEW SECTION                   */}
      {/* ========================================================= */}
      <AnimatedSection
        id="news"
        className="py-14 sm:py-20 bg-white dark:bg-[#120609] border-t border-slate-200 dark:border-slate-800 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-maroon-50 dark:bg-maroon-950/70 text-maroon-800 dark:text-maroon-300 border border-maroon-200/80 dark:border-maroon-800/80 text-xs font-bold uppercase tracking-wider mb-2">
                <Bell className="w-3.5 h-3.5" />
                <span>Latest Updates</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                News &amp; Announcements
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 max-w-xl">
                Breakthroughs, clinical trial launches, grants, and conference proceedings from the MINDH team.
              </p>
            </div>

            <Link
              href="/news"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-maroon-900 dark:text-maroon-300 border border-slate-200 dark:border-slate-700 font-semibold text-xs transition-all shadow-xs group self-start sm:self-auto"
            >
              <span>View All News &amp; Updates</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6" staggerDelay={0.1}>
            {initialNews.slice(0, 3).map((item, idx) => (
              <StaggerItem
                key={item.id}
                className="flex flex-col rounded-2xl bg-white dark:bg-[#1a080f] border border-slate-200 dark:border-slate-800/80 overflow-hidden hover:border-maroon-300 dark:hover:border-maroon-800/80 transition-all shadow-xs hover:shadow-md group"
              >
                {item.imageUrl && (
                  <div className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className={`px-2.5 py-0.5 rounded text-[11px] font-bold border backdrop-blur-md ${getNewsCategoryClass(item.category)}`}>
                        {item.category || 'Announcement'}
                      </span>
                    </div>
                    {idx === 0 && (
                      <div className="absolute top-3 right-3">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950">
                          <Sparkles className="w-2.5 h-2.5" /> New
                        </span>
                      </div>
                    )}
                  </div>
                )}

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                      <Calendar className="w-3 h-3" />
                      <span>{item.date}</span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-maroon-800 dark:group-hover:text-maroon-400 transition-colors line-clamp-2">
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-end">
                    <Link
                      href="/news"
                      className="inline-flex items-center gap-1 text-xs font-bold text-maroon-800 dark:text-maroon-400 group-hover:underline"
                    >
                      <span>Read Full Story</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      {/* ========================================================= */}
      {/* 7. CONTACT & COLLABORATION CALLOUT BANNER                 */}
      {/* ========================================================= */}
      <AnimatedSection id="contact" className="py-16 bg-white dark:bg-[#120609] border-t border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-maroon-900 via-maroon-800 to-maroon-950 p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
            <div className="absolute right-0 top-0 -mt-10 -mr-10 w-80 h-80 rounded-full bg-white/5 blur-2xl pointer-events-none" />
            <div className="relative z-10 max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white border border-white/20 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Get In Touch</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Accelerating Translational Digital Health Together
              </h2>
              <p className="text-sm sm:text-base text-rose-100/90 leading-relaxed">
                Whether you are a hospital clinical team seeking non-contact monitoring validation, a researcher interested in joint proposals, or an engineering scholar, we invite you to connect.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-maroon-950 font-bold text-xs hover:bg-slate-100 transition-all shadow-md"
                >
                  <Mail className="w-4 h-4" />
                  <span>Visit Contact &amp; Inquiry Page</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
