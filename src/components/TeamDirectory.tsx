"use client";

import { useEffect, useRef, useState } from "react";

export interface TeamMember {
  id: string;
  name: string;
  group: string;
  avatar: string | null;
  description: string;
  researchFocus: string[];
  technologies: string[];
  links: {
    linkedin?: string | null;
    orcid?: string | null;
    scholar?: string | null;
  };
}

const SOCIAL_ICONS = {
  linkedin:
    '<path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-12 7v7h3v-7zm1.5-4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3 M11 10h3v1c3-3 5 0 5 3v4h-3v-4c0-2-2-2-2 0v4h-3z" fill-rule="evenodd"/>',
  orcid:
    '<circle cx="12" cy="12" r="11"/><path d="M7 10v7M7 7v1M11 10h3a3.5 3.5 0 0 1 0 7h-3z" fill="none" stroke="white" stroke-width="1.7"/>',
  scholar:
    '<path d="M1 9 12 1l11 8-11 8z"/><path d="M6 14v4a6 6 0 0 0 12 0v-4l-6 4z"/>',
} as const;

function Avatar({ member }: { member: TeamMember }) {
  return (
    <div className="team-avatar">
      {member.avatar ? (
        <img src={member.avatar} alt={member.name} />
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
    ["linkedin", "LinkedIn"],
    ["orcid", "ORCID"],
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
              target="_blank"
              rel="noopener noreferrer"
              title={title}
              aria-label={title}
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: SOCIAL_ICONS[key] }}
              />
            </a>
          );
        }
        return (
          <span key={key} title={title} aria-label={title}>
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: SOCIAL_ICONS[key] }}
            />
          </span>
        );
      })}
    </div>
  );
}

export function TeamDirectory({ team }: { team: TeamMember[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const groups = [...new Set(team.map((m) => m.group))];

  const openProfile = (member: TeamMember, button: HTMLButtonElement) => {
    triggerRef.current = button;
    setSelectedMember(member);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedMember) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.documentElement.style.overflow = "hidden";
      dialog.querySelector<HTMLButtonElement>("button")?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedMember]);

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

  const roleLabel = (group: string) =>
    group === "PhD Scholars" ? "PhD Scholar" : "M.Tech Student";

  return (
    <>
      <div className="lab-team" id="lab-team">
        <h3>Meet the Team</h3>
        <div id="team-directory">
          {groups.map((group) => (
            <div className="team-group" key={group}>
              <h4>{group}</h4>
              <ul className="team-grid">
                {team
                  .filter((m) => m.group === group)
                  .map((m) => (
                    <li className="team-member" key={m.id}>
                      <button
                        type="button"
                        className="team-open"
                        aria-label={`View profile of ${m.name}`}
                        aria-haspopup="dialog"
                        onClick={(e) => openProfile(m, e.currentTarget)}
                      >
                        <Avatar member={m} />
                        <span className="team-name">{m.name}</span>
                        <span className="team-role">{roleLabel(m.group)}</span>
                      </button>
                      <SocialBar member={m} />
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="team-dialog"
        aria-labelledby="team-profile-name"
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
            dialog.close();
          }
        }}
      >
        <button
          type="button"
          className="team-close"
          aria-label="Close profile"
          onClick={() => dialogRef.current?.close()}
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
                  <p>{roleLabel(selectedMember.group)}</p>
                  <SocialBar member={selectedMember} />
                </div>
              </div>
              <h3>About</h3>
              <p>{selectedMember.description}</p>
              <h3>Research focus</h3>
              <p>{selectedMember.researchFocus.join(" · ")}</p>
              <h3>Technologies</h3>
              <div className="team-tags">
                {(selectedMember.technologies.length
                  ? selectedMember.technologies
                  : ["PyTorch", "CUDA", "Python", "OpenCV"]
                ).map((tech) => (
                  <span className="team-tag" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
              {!selectedMember.technologies.length && (
                <p className="team-placeholder-note">
                  Example technologies — not yet verified.
                </p>
              )}
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
