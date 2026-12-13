import type { TeamMember as FirestoreTeamMember } from "@/lib/content";

export interface AcademicGroupMeta {
  key: string;
  label: string;
  priority: number;
  defaultRole: string;
}

export const ACADEMIC_GROUPS: Record<string, AcademicGroupMeta> = {
  faculty: {
    key: "faculty",
    label: "Faculty",
    priority: 1,
    defaultRole: "Faculty",
  },
  postdoc: {
    key: "postdoc",
    label: "Postdoctoral Researchers",
    priority: 2,
    defaultRole: "Postdoctoral Researcher",
  },
  phd: {
    key: "phd",
    label: "PhD Scholars",
    priority: 3,
    defaultRole: "PhD Scholar",
  },
  mtech: {
    key: "mtech",
    label: "M.Tech Students",
    priority: 4,
    defaultRole: "M.Tech Student",
  },
  staff: {
    key: "staff",
    label: "Project Staff",
    priority: 5,
    defaultRole: "Project Staff",
  },
  interns: {
    key: "interns",
    label: "Interns",
    priority: 6,
    defaultRole: "Research Intern",
  },
  alumni: {
    key: "alumni",
    label: "Alumni",
    priority: 7,
    defaultRole: "Alumni",
  },
};

export interface NormalizedTeamMember {
  id: string;
  name: string;
  role: string;
  groupKey: string;
  groupLabel: string;
  subType?: string;
  credentials?: string;
  avatar: string | null;
  avatarFocus?: { x: number; y: number; zoom: number };
  description: string;
  researchFocus: string[];
  technologies: string[];
  links: {
    email?: string | null;
    linkedin?: string | null;
    scholar?: string | null;
  };
  orderIndex: number;
  subTypePriority: number;
  categoryPriority: number;
}

function cleanExternalUrl(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const mdMatch = trimmed.match(/\]\((https?:\/\/[^\s)]+)\)/i);
  if (mdMatch?.[1]) return mdMatch[1];
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return null;
}

function cleanEmailHref(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (/^mailto:/i.test(trimmed)) return trimmed;
  if (trimmed.includes("@")) return `mailto:${trimmed}`;
  return null;
}

export function resolveAcademicGroup(
  category?: string,
  role?: string,
): AcademicGroupMeta {
  const raw = (category || "").trim().toLowerCase();
  const roleRaw = (role || "").trim().toLowerCase();

  if (
    raw === "professor" ||
    raw === "faculty" ||
    raw.includes("principal investigator")
  ) {
    return ACADEMIC_GROUPS.faculty;
  }
  if (
    raw === "post doc" ||
    raw === "postdoc" ||
    raw === "researchers" ||
    raw.includes("postdoc")
  ) {
    return ACADEMIC_GROUPS.postdoc;
  }
  if (raw === "phd" || raw === "phd scholars" || raw.includes("phd")) {
    return ACADEMIC_GROUPS.phd;
  }
  if (
    raw === "m.tech" ||
    raw === "mtech" ||
    raw === "students" ||
    raw.includes("m.tech") ||
    raw.includes("masters")
  ) {
    return ACADEMIC_GROUPS.mtech;
  }
  if (raw === "project staff" || raw.includes("staff")) {
    return ACADEMIC_GROUPS.staff;
  }
  if (
    raw === "interns" ||
    raw === "inters" ||
    raw === "intern" ||
    raw.includes("intern") ||
    raw === "b.tech"
  ) {
    return ACADEMIC_GROUPS.interns;
  }
  if (raw === "alumni" || raw.includes("alumni")) {
    return ACADEMIC_GROUPS.alumni;
  }

  // Fallback by role if category is missing
  if (roleRaw.includes("professor") || roleRaw.includes("faculty")) {
    return ACADEMIC_GROUPS.faculty;
  }
  if (roleRaw.includes("postdoc")) return ACADEMIC_GROUPS.postdoc;
  if (roleRaw.includes("phd")) return ACADEMIC_GROUPS.phd;
  if (roleRaw.includes("m.tech")) return ACADEMIC_GROUPS.mtech;
  if (roleRaw.includes("staff")) return ACADEMIC_GROUPS.staff;
  if (roleRaw.includes("intern")) return ACADEMIC_GROUPS.interns;
  if (roleRaw.includes("alumni")) return ACADEMIC_GROUPS.alumni;

  return {
    key: raw || "other",
    label: (category || "").trim() || "Team Members",
    priority: 99,
    defaultRole: (category || "").trim() || "Team Member",
  };
}

function formatMemberRole(
  rawRole: string | undefined,
  group: AcademicGroupMeta,
  subType?: string,
): string {
  const cleaned = (rawRole || "").trim();
  const baseRole =
    !cleaned || cleaned.toLowerCase() === group.key || cleaned === "M.tech" || cleaned === "Interns"
      ? group.defaultRole
      : cleaned;

  const cleanSub = (subType || "").trim();
  if (cleanSub && !baseRole.toLowerCase().includes(cleanSub.toLowerCase())) {
    return `${baseRole} (${cleanSub})`;
  }
  return baseRole;
}

export function normalizeTeamMember(
  m: FirestoreTeamMember,
): NormalizedTeamMember {
  const group = resolveAcademicGroup(m.category, m.role);
  const subType = m.subType?.trim() || undefined;
  const subTypePriority =
    subType && subType.toLowerCase() === "external" ? 1 : 0;
  const description =
    (m.detailedBio && m.detailedBio.trim()) ||
    (m.bio && m.bio.trim()) ||
    (m.summary && m.summary.trim()) ||
    "Member of the Medical Informatics and Digital Health Laboratory at IIT Hyderabad.";

  return {
    id: m.id,
    name: (m.name || "").trim(),
    role: formatMemberRole(m.role, group, subType),
    groupKey: group.key,
    groupLabel: group.label,
    subType,
    credentials: m.credentials || undefined,
    avatar: m.avatarUrl && m.avatarUrl.trim() ? m.avatarUrl.trim() : null,
    avatarFocus: m.avatarFocus,
    description,
    researchFocus: Array.isArray(m.focus) ? m.focus.filter(Boolean) : [],
    technologies: Array.isArray(m.skills) ? m.skills.filter(Boolean) : [],
    links: {
      email:
        m.showEmail === false
          ? null
          : cleanEmailHref(m.email || m.social?.email),
      linkedin: cleanExternalUrl(m.linkedinUrl || m.social?.linkedin),
      scholar: cleanExternalUrl(m.scholarUrl || m.social?.scholar),
    },
    orderIndex: m.orderIndex ?? m.order ?? 999,
    subTypePriority,
    categoryPriority: group.priority,
  };
}

export function sortMembersByHierarchy(
  members: FirestoreTeamMember[],
): NormalizedTeamMember[] {
  return members
    .filter((m) => m.isPublic !== false && m.published !== false)
    .map(normalizeTeamMember)
    .sort((a, b) => {
      if (a.categoryPriority !== b.categoryPriority) {
        return a.categoryPriority - b.categoryPriority;
      }
      if (a.subTypePriority !== b.subTypePriority) {
        return a.subTypePriority - b.subTypePriority;
      }
      if (a.orderIndex !== b.orderIndex) {
        return a.orderIndex - b.orderIndex;
      }
      return a.name.localeCompare(b.name);
    });
}
