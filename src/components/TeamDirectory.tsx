"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { TeamMember as FirestoreTeamMember } from "@/lib/content";
import { getCategoryPriority } from "@/lib/teamUtils";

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

function Avatar({ member }: { member: TeamMember }) {
  const focusStyle = member.avatarFocus
    ? {
        objectPosition: `${member.avatarFocus.x}% ${member.avatarFocus.y}%`,
        transform: `scale(${member.avatarFocus.zoom})`,
        transformOrigin: `${member.avatarFocus.x}% ${member.avatarFocus.y}%`,
      }
    : undefined;

  return (
    <div className="team-avatar">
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
    </div>
  );
}

function SocialBar({ member }: { member: TeamMember }) {
  const entries = [
    ["email", "Email"],
    ["linkedin", "LinkedIn"],
    ["scholar", "Google Scholar"],
  ] as const;

  return (
    <div className="team-socials">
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
    </div>
  );
}

export function TeamDirectory({
  initialTeam = [],
}: {
  initialTeam?: FirestoreTeamMember[];
}) {
  const [rawTeam, setRawTeam] = useState<FirestoreTeamMember[]>(initialTeam);
  const [isLoading, setIsLoading] = useState<boolean>(initialTeam.length === 0);
  const [interacting, setInteracting] = useState<boolean>(false);
  const trackRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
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

  const scrollTrack = (direction: -1 | 1, smooth = true) => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 4) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>(".team-member"));
    const currentLeft = track.scrollLeft;
    const behavior: ScrollBehavior = smooth ? "smooth" : "auto";

    if (direction === 1) {
      if (currentLeft >= maxScroll - 8) {
        track.scrollTo({ left: 0, behavior });
        return;
      }
      const nextCard = cards.find((el) => el.offsetLeft > currentLeft + 12);
      track.scrollTo({
        left: nextCard ? Math.min(nextCard.offsetLeft, maxScroll) : 0,
        behavior,
      });
    } else {
      if (currentLeft <= 8) {
        track.scrollTo({ left: maxScroll, behavior });
        return;
      }
      const prevCards = cards.filter((el) => el.offsetLeft < currentLeft - 12);
      const prevCard = prevCards[prevCards.length - 1];
      track.scrollTo({ left: prevCard ? prevCard.offsetLeft : 0, behavior });
    }
  };

  useEffect(() => {
    if (team.length <= 1 || interacting || selectedMember) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      scrollTrack(1, !reduced);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [team.length, interacting, selectedMember]);

  const openProfile = (member: TeamMember, button: HTMLButtonElement | null) => {
    triggerRef.current = button;
    setSelectedMember(member);

    const dialog = dialogRef.current;
    if (dialog) {
      try {
        if (!dialog.open) {
          dialog.showModal();
        }
      } catch {
        dialog.setAttribute("open", "");
      }
      document.documentElement.style.overflow = "hidden";
      window.requestAnimationFrame(() => {
        dialog.querySelector<HTMLButtonElement>(".team-close")?.focus();
      });
    }
  };

  const closeProfile = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      dialog?.removeAttribute("open");
      document.documentElement.style.overflow = "";
      setSelectedMember(null);
      triggerRef.current?.focus();
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      document.documentElement.style.overflow = "";
      setSelectedMember(null);
      triggerRef.current?.focus();
    };

    dialog.addEventListener("close", handleClose);
    return () => {
      dialog.removeEventListener("close", handleClose);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <>
      <div
        className="lab-team"
        id="lab-team"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setInteracting(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setInteracting(false);
        }}
      >
        <div className="team-carousel-head">
          <h3>Meet the Team</h3>
          <div className="team-carousel-actions">
            {team.length > 1 && (
              <div className="team-carousel-arrows" aria-label="Team carousel controls">
                <button
                  type="button"
                  className="team-arrow"
                  aria-label="Previous team members"
                  onClick={() => scrollTrack(-1)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="team-arrow"
                  aria-label="Next team members"
                  onClick={() => scrollTrack(1)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>
            )}
            <Link className="more team-all-link" href="/team">
              View all team
              <svg viewBox="0 0 16 10">
                <path d="M1 5h13M10 1l4.5 4L10 9" />
              </svg>
            </Link>
          </div>
        </div>

        <div id="team-directory">
          {isLoading ? (
            <p className="team-placeholder-note">Loading team members from database...</p>
          ) : team.length === 0 ? (
            <p className="team-placeholder-note">No team members found in the directory.</p>
          ) : (
            <ul
              ref={trackRef}
              className="team-carousel-track"
              role="region"
              aria-roledescription="carousel"
              aria-label="Laboratory team members"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  scrollTrack(-1);
                } else if (e.key === "ArrowRight") {
                  e.preventDefault();
                  scrollTrack(1);
                }
              }}
            >
              {team.map((m) => (
                <li
                  className="team-member"
                  key={m.id}
                  onClick={(e) => {
                    if ((e.target as Element).closest("a, button")) return;
                    const btn =
                      e.currentTarget.querySelector<HTMLButtonElement>(
                        ".team-open",
                      );
                    openProfile(m, btn);
                  }}
                >
                  <button
                    type="button"
                    className="team-open"
                    aria-label={`View profile of ${m.name}`}
                    aria-haspopup="dialog"
                    onClick={(e) => openProfile(m, e.currentTarget)}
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

      <dialog
        ref={dialogRef}
        id="team-profile"
        className="team-dialog"
        aria-labelledby="team-profile-name"
        onCancel={(e) => {
          e.preventDefault();
          closeProfile();
        }}
        onClick={(e) => {
          const dialog = dialogRef.current;
          if (!dialog || e.target !== dialog) return;
          const r = dialog.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          ) {
            closeProfile();
          }
        }}
      >
        <button
          type="button"
          className="team-close"
          aria-label="Close profile"
          onClick={closeProfile}
        >
          ×
        </button>
        <div id="team-profile-content">
          {selectedMember && (
            <>
              <div className="team-dialog-head">
                <Avatar member={selectedMember} />
                <div>
                  <h2 id="team-profile-name">{selectedMember.name}</h2>
                  <p>
                    {selectedMember.role}
                    {selectedMember.credentials
                      ? ` · ${selectedMember.credentials}`
                      : ""}
                  </p>
                  <SocialBar member={selectedMember} />
                </div>
              </div>
              <h3>About</h3>
              <p>{selectedMember.description}</p>
              {selectedMember.researchFocus.length > 0 && (
                <>
                  <h3>Research focus</h3>
                  <p>{selectedMember.researchFocus.join(" · ")}</p>
                </>
              )}
              {selectedMember.technologies.length > 0 && (
                <>
                  <h3>Technologies</h3>
                  <div className="team-tags">
                    {selectedMember.technologies.map((tech) => (
                      <span className="team-tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
