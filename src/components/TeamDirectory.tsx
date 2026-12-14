"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Chip,
  Dialog,
  DialogContent,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import type { TeamMember as FirestoreTeamMember } from "@/lib/content";

const CATEGORY_PRIORITY_ORDER: Record<string, number> = {
  Professor: 1,
  Faculty: 1,
  "Post Doc": 2,
  Researchers: 2,
  PhD: 3,
  "PhD Scholars": 3,
  "M.tech": 4,
  Students: 4,
  Interns: 5,
  Inters: 5,
  "Project Staff": 6,
  Alumni: 7,
  Collaborators: 8,
};

function getCategoryPriority(category: string): number {
  return CATEGORY_PRIORITY_ORDER[category] ?? 99;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  group: string;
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
  categoryPriority: number;
}

function cleanExternalUrl(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  // Handle markdown links accidentally stored in Firestore e.g. [https://...](https://...)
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

function normalizeGroupLabel(category?: string): string {
  const c = (category || "").trim();
  if (!c) return "Team Members";
  if (c === "Professor" || c === "Faculty") return "Faculty";
  if (c === "Post Doc" || c === "Researchers") return "Postdoctoral Researchers";
  if (c === "PhD" || c === "PhD Scholars") return "PhD Scholars";
  if (c === "M.tech" || c === "Students") return "M.Tech Students";
  if (c === "Interns" || c === "Inters") return "Interns";
  return c;
}

function fallbackRoleFromGroup(group: string): string {
  if (group === "Faculty") return "Faculty";
  if (group === "Postdoctoral Researchers") return "Postdoctoral Researcher";
  if (group === "PhD Scholars") return "PhD Scholar";
  if (group === "M.Tech Students") return "M.Tech Student";
  if (group === "Interns") return "Research Intern";
  return group;
}

function mapFirestoreMember(m: FirestoreTeamMember): TeamMember {
  const group = normalizeGroupLabel(m.category);
  const categoryPriority = getCategoryPriority(m.category || group);
  const description =
    (m.detailedBio && m.detailedBio.trim()) ||
    (m.bio && m.bio.trim()) ||
    (m.summary && m.summary.trim()) ||
    "Member of the Medical Informatics and Digital Health Laboratory at IIT Hyderabad.";

  return {
    id: m.id,
    name: m.name,
    role: (m.role && m.role.trim()) || fallbackRoleFromGroup(group),
    group,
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
    categoryPriority,
  };
}

function SocialIcon({ kind }: { kind: "email" | "linkedin" | "scholar" }) {
  if (kind === "email") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        style={{
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 1.9,
          strokeLinecap: "round",
          strokeLinejoin: "round",
        }}
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    );
  }
  if (kind === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-12 7v7h3v-7zm1.5-4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3 M11 10h3v1c3-3 5 0 5 3v4h-3v-4c0-2-2-2-2 0v4h-3z"
          fillRule="evenodd"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M1 9 12 1l11 8-11 8z" />
      <path d="M6 14v4a6 6 0 0 0 12 0v-4l-6 4z" />
    </svg>
  );
}

function Avatar({
  member,
  size = 84,
}: {
  member: TeamMember;
  size?: number;
}) {
  const focusStyle = member.avatarFocus
    ? {
        objectPosition: `${member.avatarFocus.x}% ${member.avatarFocus.y}%`,
        transform: `scale(${member.avatarFocus.zoom})`,
        transformOrigin: `${member.avatarFocus.x}% ${member.avatarFocus.y}%`,
      }
    : undefined;

  return (
    <Box
      className="team-avatar"
      sx={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: "background.paper",
        color: "#a1aab3",
        display: "grid",
        placeItems: "center",
        overflow: "hidden",
        flexShrink: 0,
        "& svg": {
          width: "58%",
          height: "58%",
        },
        "& img": {
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          borderRadius: "50%",
        },
      }}
    >
      {member.avatar ? (
        <img
          src={member.avatar}
          alt={member.name}
          loading="eager"
          fetchPriority="low"
          decoding="async"
          referrerPolicy="no-referrer"
          style={focusStyle}
        />
      ) : (
        <svg viewBox="0 0 48 48" aria-hidden="true" fill="currentColor">
          <circle cx="24" cy="15" r="9" />
          <path d="M6 43v-5a18 18 0 0 1 36 0v5z" />
        </svg>
      )}
    </Box>
  );
}

function SocialBar({
  member,
  align = "center",
}: {
  member: TeamMember;
  align?: "center" | "flex-start";
}) {
  const entries = [
    ["email", "Email"],
    ["linkedin", "LinkedIn"],
    ["scholar", "Google Scholar"],
  ] as const;

  return (
    <Stack
      direction="row"
      spacing={1}
      className="team-socials"
      sx={{
        justifyContent: align,
        alignItems: "center",
        padding: align === "center" ? "4px 8px 16px" : 0,
        "& a, & span": {
          display: "grid",
          placeItems: "center",
          width: 36,
          height: 36,
          borderRadius: "var(--radius-control)",
          textDecoration: "none",
        },
        "& a": {
          color: "#485461",
          "&:hover": {
            color: "primary.main",
            backgroundColor: "#f9f0f2",
          },
        },
        "& span": {
          color: "#9ca5ad",
        },
        "& svg": {
          width: 20,
          height: 20,
          fill: "currentColor",
        },
      }}
    >
      {entries.map(([key, label]) => {
        const url = member.links[key];
        const title = url ? label : `${label} — link pending`;
        if (url) {
          return (
            <a
              key={key}
              href={url}
              target={key === "email" ? undefined : "_blank"}
              rel={key === "email" ? undefined : "noopener noreferrer"}
              title={title}
              aria-label={title}
            >
              <SocialIcon kind={key} />
            </a>
          );
        }
        return (
          <span key={key} title={title} aria-label={title}>
            <SocialIcon kind={key} />
          </span>
        );
      })}
    </Stack>
  );
}

export function TeamDirectory({
  initialTeam = [],
}: {
  initialTeam?: FirestoreTeamMember[];
}) {
  const [rawTeam, setRawTeam] = useState<FirestoreTeamMember[]>(initialTeam);
  const [isLoading, setIsLoading] = useState<boolean>(initialTeam.length === 0);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  useEffect(() => {
    if (initialTeam.length > 0) {
      setIsLoading(false);
      return;
    }
    let active = true;
    fetch("/api/team", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (data?.success && Array.isArray(data.team)) {
          setRawTeam(data.team);
        }
      })
      .catch((err) => {
        console.warn("Could not refresh team from /api/team:", err);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [initialTeam.length]);

  const team = useMemo(() => {
    return rawTeam
      .filter((m) => m.isPublic !== false && m.published !== false)
      .map(mapFirestoreMember)
      .sort((a, b) => {
        if (a.categoryPriority !== b.categoryPriority) {
          return a.categoryPriority - b.categoryPriority;
        }
        return a.orderIndex - b.orderIndex;
      });
  }, [rawTeam]);

  const openProfile = (member: TeamMember) => {
    setSelectedMember(member);
  };

  const closeProfile = () => {
    setSelectedMember(null);
  };

  return (
    <>
      <div className="lab-team" id="lab-team">
        <div className="team-carousel-head">
          <h3>Meet the Team</h3>
        </div>

        <div id="team-directory">
          {isLoading ? (
            <p className="team-placeholder-note">Loading team members from database...</p>
          ) : team.length === 0 ? (
            <p className="team-placeholder-note">No team members found in the directory.</p>
          ) : (
            <ul className="team-grid">
              {team.map((m) => (
                <li
                  className="team-member"
                  key={m.id}
                  onClick={(e) => {
                    if ((e.target as Element).closest("a, button")) return;
                    openProfile(m);
                  }}
                >
                  <button
                    type="button"
                    className="team-open"
                    aria-label={`View profile of ${m.name}`}
                    aria-haspopup="dialog"
                    onClick={() => openProfile(m)}
                  >
                    <Avatar member={m} />
                    <span className="team-name">{m.name}</span>
                    <span className="team-role">{m.role}</span>
                  </button>
                  <SocialBar member={m} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <Dialog
        open={Boolean(selectedMember)}
        onClose={closeProfile}
        maxWidth="sm"
        fullWidth
        aria-labelledby="team-profile-name"
      >
        <IconButton
          aria-label="Close profile"
          onClick={closeProfile}
          sx={{
            position: "absolute",
            right: 12,
            top: 12,
            zIndex: 1,
            color: "text.secondary",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </IconButton>
        <DialogContent sx={{ p: { xs: 3, sm: 4 } }}>
          {selectedMember && (
            <Box>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2.5}
                sx={{ alignItems: { xs: "flex-start", sm: "center" }, mb: 3 }}
              >
                <Avatar member={selectedMember} size={96} />
                <Box>
                  <Typography
                    id="team-profile-name"
                    variant="h5"
                    sx={{ fontWeight: 600, color: "text.primary", pr: 4 }}
                  >
                    {selectedMember.name}
                  </Typography>
                  <Typography sx={{ color: "text.secondary", mt: 0.5 }}>
                    {selectedMember.role}
                    {selectedMember.credentials
                      ? ` · ${selectedMember.credentials}`
                      : ""}
                  </Typography>
                  <Box sx={{ mt: 1 }}>
                    <SocialBar member={selectedMember} align="flex-start" />
                  </Box>
                </Box>
              </Stack>

              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 700, color: "text.primary", mb: 0.75 }}
              >
                About
              </Typography>
              <Typography
                sx={{ color: "text.secondary", whiteSpace: "pre-line", lineHeight: 1.65, mb: 2.5 }}
              >
                {selectedMember.description}
              </Typography>

              {selectedMember.researchFocus.length > 0 && (
                <Box sx={{ mb: 2.5 }}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 700, color: "text.primary", mb: 0.75 }}
                  >
                    Research focus
                  </Typography>
                  <Typography sx={{ color: "text.secondary", lineHeight: 1.6 }}>
                    {selectedMember.researchFocus.join(" · ")}
                  </Typography>
                </Box>
              )}

              {selectedMember.technologies.length > 0 && (
                <Box>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 700, color: "text.primary", mb: 1 }}
                  >
                    Technologies
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={1}
                    useFlexGap
                    sx={{ flexWrap: "wrap" }}
                  >
                    {selectedMember.technologies.map((tech) => (
                      <Chip
                        key={tech}
                        label={tech}
                        size="small"
                        variant="outlined"
                        sx={{
                          borderColor: "divider",
                          color: "text.primary",
                        }}
                      />
                    ))}
                  </Stack>
                </Box>
              )}
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
