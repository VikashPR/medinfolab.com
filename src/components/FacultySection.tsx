"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import facultyFallback from "@/data/faculty.json";
import type { FacultyAcademicLink, FacultyEntry, FacultyProfile } from "@/lib/content";

const DEFAULT_PORTRAIT_URL = "/media/nagarajan-ganapathy-portrait.jpg";

const ACADEMIC_LINK_PATHS: Record<string, string> = {
  scholar:
    '<path d="m2 9 10-6 10 6-10 6zM6 12v5c4 4 8 4 12 0v-5M22 9v7"/>',
  email:
    '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  faculty: '<path d="m3 9 9-5 9 5-9 5zM6 11v6m6-3v3m6-6v6M3 20h18"/>',
  github:
    '<path d="M8 20v-3c-4 1-4-2-6-2m14 5v-3c0-2-1-3-2-3 4 0 6-2 6-6 0-2-1-3-2-4 0-1 0-2-1-3l-4 2h-2L7 1C6 2 6 3 6 4 4 5 4 7 4 8c0 4 2 6 6 6-1 1-2 2-2 3"/>',
  linkedin:
    '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7m0-10v.1M11 17v-7m0 3c0-4 6-4 6 0v4"/>',
};

function sortByOrder<T extends { order: number }>(items: T[] | undefined): T[] {
  return [...(items || [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

function isSafeAcademicUrl(url: string): boolean {
  return /^(https:\/\/|mailto:)/i.test(url.trim());
}

function resolvePortraitUrl(rawUrl?: string): string {
  const clean = (rawUrl || "").trim();
  if (!clean || clean.startsWith("assets/")) return DEFAULT_PORTRAIT_URL;
  return clean;
}

export function FacultySection({
  initialFaculty,
}: {
  initialFaculty?: FacultyProfile;
}) {
  const faculty = initialFaculty || (facultyFallback as unknown as FacultyProfile);
  const resolvedPortrait = resolvePortraitUrl(faculty.photo?.url);
  const [portraitSrc, setPortraitSrc] = useState<string>(resolvedPortrait);

  const academicLinks = sortByOrder(faculty.academicLinks as FacultyAcademicLink[]).filter(
    (entry): entry is FacultyAcademicLink & { url: string } =>
      Boolean(entry.url) && isSafeAcademicUrl(entry.url as string),
  );

  const leftGroups: Array<{ label: string; entries: FacultyEntry[]; isTags?: boolean }> = [
    {
      label: "Appointments & Education",
      entries: sortByOrder(faculty.appointmentsEducation),
    },
    {
      label: "Research Interests",
      entries: sortByOrder(faculty.research),
      isTags: true,
    },
  ].filter((g) => g.entries.length > 0);

  const rightGroups: Array<{ label: string; entries: FacultyEntry[] }> = [
    {
      label: "Awards & Fellowships",
      entries: sortByOrder(faculty.honours),
    },
    {
      label: "Professional Activities",
      entries: sortByOrder(faculty.professionalActivities),
    },
  ].filter((g) => g.entries.length > 0);

  const displayInstitution =
    faculty.institution === "Indian Institute of Technology Hyderabad"
      ? "IIT Hyderabad"
      : faculty.institution || "IIT Hyderabad";

  return (
    <section className="sec" id="about" aria-label="Faculty">
      <div className="wrap">
        <div id="faculty-profile">
          <div className="faculty-head">
            <div className="faculty-editorial-copy">
              <SectionHeading className="big2 faculty-editorial-heading">
                {faculty.name}
              </SectionHeading>
              <p className="faculty-editorial-role">
                {faculty.role} · {faculty.department}, {displayInstitution}
              </p>
              <p className="faculty-editorial-summary">{faculty.about}</p>
            </div>
            <figure className="faculty-editorial-portrait">
              <img
                className="faculty-photo"
                src={portraitSrc}
                alt={faculty.photo?.alt || `Portrait of ${faculty.name}`}
                width={360}
                height={360}
                loading="eager"
                fetchPriority="low"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => {
                  if (portraitSrc !== DEFAULT_PORTRAIT_URL) {
                    setPortraitSrc(DEFAULT_PORTRAIT_URL);
                  }
                }}
              />
              {academicLinks.length > 0 && (
                <nav className="faculty-academic-links" aria-label="Academic links">
                  {academicLinks.map((entry) => {
                    const iconSvg =
                      ACADEMIC_LINK_PATHS[entry.id] ||
                      '<path d="M7 17 17 7M7 7h10v10"/>';
                    return (
                      <a
                        key={entry.id}
                        href={entry.url}
                        aria-label={entry.label}
                        title={entry.label}
                        target={entry.url.startsWith("https://") ? "_blank" : undefined}
                        rel={
                          entry.url.startsWith("https://")
                            ? "noopener noreferrer"
                            : undefined
                        }
                      >
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          dangerouslySetInnerHTML={{ __html: iconSvg }}
                        />
                      </a>
                    );
                  })}
                </nav>
              )}
            </figure>
          </div>

          <div className="faculty-grid">
            <div className="faculty-column">
              {leftGroups.map((group) => (
                <div key={group.label}>
                  <h3>{group.label}</h3>
                  <ul
                    className={
                      group.isTags ? "faculty-research-tags" : "faculty-bullets"
                    }
                  >
                    {group.entries.map((item) => (
                      <li key={item.id}>
                        <strong>{item.title}</strong>
                        {item.description ? ` — ${item.description}` : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="faculty-column">
              {rightGroups.map((group) => (
                <div key={group.label}>
                  <h3>{group.label}</h3>
                  <ul className="faculty-bullets">
                    {group.entries.map((item) => (
                      <li key={item.id}>
                        <strong>{item.title}</strong>
                        {item.description ? ` — ${item.description}` : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
