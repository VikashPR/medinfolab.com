"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Dialog,
  DialogContent,
  IconButton,
  InputAdornment,
  MenuItem,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import type {
  FacultyProfile,
  TeamMember as FirestoreTeamMember,
} from "@/lib/content";
import { sortMembersByHierarchy, type NormalizedTeamMember } from "@/lib/team";

const ALL_TAB = "all";
const DEFAULT_PORTRAIT_URL = "/media/nagarajan-ganapathy-portrait.jpg";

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

function MemberAvatar({
  member,
  size = 88,
}: {
  member: NormalizedTeamMember;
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
          borderRadius: "50% !important",
        },
      }}
    >
      {member.avatar ? (
        <img
          src={member.avatar}
          alt={member.name}
          loading="lazy"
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
  member: NormalizedTeamMember;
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

export function PeopleDirectoryView({
  facultyProfile,
  initialTeam = [],
}: {
  facultyProfile: FacultyProfile;
  initialTeam?: FirestoreTeamMember[];
}) {
  const [rawTeam, setRawTeam] = useState<FirestoreTeamMember[]>(initialTeam);
  const [isLoading, setIsLoading] = useState<boolean>(initialTeam.length === 0);
  const [selectedGroup, setSelectedGroup] = useState<string>(ALL_TAB);
  const [search, setSearch] = useState("");
  const [selectedMember, setSelectedMember] =
    useState<NormalizedTeamMember | null>(null);
  const [portraitSrc, setPortraitSrc] = useState<string>(
    facultyProfile.photo?.url?.trim() || DEFAULT_PORTRAIT_URL,
  );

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

  const sortedTeam = useMemo(() => sortMembersByHierarchy(rawTeam), [rawTeam]);

  const cohortTabs = useMemo(() => {
    const map = new Map<string, { key: string; label: string; priority: number }>();
    for (const m of sortedTeam) {
      if (!map.has(m.groupKey)) {
        map.set(m.groupKey, {
          key: m.groupKey,
          label: m.groupLabel,
          priority: m.categoryPriority,
        });
      }
    }
    return [
      { key: ALL_TAB, label: "All", priority: 0 },
      { key: "faculty", label: "Principal Investigator", priority: 1 },
      ...Array.from(map.values())
        .filter((g) => g.key !== "faculty")
        .sort((a, b) => a.priority - b.priority),
    ];
  }, [sortedTeam]);

  const q = search.trim().toLowerCase();

  const matchesFaculty = useMemo(() => {
    if (selectedGroup !== ALL_TAB && selectedGroup !== "faculty") return false;
    if (!q) return true;
    return `${facultyProfile.name} ${facultyProfile.role} ${facultyProfile.department} ${facultyProfile.about}`
      .toLowerCase()
      .includes(q);
  }, [facultyProfile, selectedGroup, q]);

  const groupedTeam = useMemo(() => {
    const filtered = sortedTeam.filter((m) => {
      if (selectedGroup !== ALL_TAB && m.groupKey !== selectedGroup) {
        return false;
      }
      if (!q) return true;
      return `${m.name} ${m.role} ${m.groupLabel} ${m.description} ${m.researchFocus.join(" ")} ${m.technologies.join(" ")}`
        .toLowerCase()
        .includes(q);
    });

    const groups: { key: string; label: string; members: NormalizedTeamMember[] }[] = [];
    for (const member of filtered) {
      const existing = groups.find((g) => g.key === member.groupKey);
      if (existing) {
        existing.members.push(member);
      } else {
        groups.push({
          key: member.groupKey,
          label: member.groupLabel,
          members: [member],
        });
      }
    }
    return groups;
  }, [sortedTeam, selectedGroup, q]);

  const totalVisibleCount =
    (matchesFaculty ? 1 : 0) +
    groupedTeam.reduce((sum, g) => sum + g.members.length, 0);

  return (
    <Box
      component="main"
      sx={{
        py: "var(--section-space)",
        backgroundColor: "background.default",
        flex: 1,
      }}
    >
      <Container maxWidth={false} disableGutters className="site-container">
        <Box sx={{ mb: { xs: 3, md: 4 } }}>
          <Link href="/" className="more back-link">
            <svg
              viewBox="0 0 16 10"
              aria-hidden="true"
              style={{ transform: "rotate(180deg)" }}
            >
              <path d="M1 5h13M10 1l4.5 4L10 9" />
            </svg>
            Back
          </Link>

          <Typography
            component="h1"
            sx={{
              fontFamily: "var(--sans)",
              fontWeight: 500,
              fontSize: "clamp(2.2rem, 4.6vw, 3.5rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "primary.main",
              textAlign: "left",
              mt: 2,
            }}
          >
            People
          </Typography>
        </Box>

        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 2, md: 3 }}
          sx={{
            alignItems: { xs: "stretch", md: "flex-end" },
            justifyContent: "space-between",
            borderBottom: 1,
            borderColor: "divider",
            pb: { xs: 2, md: 0 },
            mb: 3.5,
          }}
        >
          <TextField
            select
            size="small"
            label="Academic role"
            value={selectedGroup}
            onChange={(event) => setSelectedGroup(event.target.value)}
            sx={{ display: { xs: "flex", md: "none" }, "& .MuiOutlinedInput-root": { borderRadius: "var(--radius-control)" } }}
          >
            {cohortTabs.map(({ key, label }) => <MenuItem key={key} value={key}>{label}</MenuItem>)}
          </TextField>
          <Tabs
            value={selectedGroup}
            onChange={(_, val: string) => setSelectedGroup(val)}
            variant="scrollable"
            scrollButtons="auto"
            aria-label="Filter people by academic role"
            textColor="primary"
            indicatorColor="primary"
            sx={{
              display: { xs: "none", md: "flex" },
              minWidth: 0,
              minHeight: 44,
              "& .MuiTabs-indicator": {
                height: 2,
              },
              "& .MuiTab-root": {
                minHeight: 44,
                minWidth: "auto",
                px: 0,
                mr: 3,
                py: 1,
                border: 0,
                borderRadius: 0,
                backgroundColor: "transparent",
                fontSize: "0.95rem",
                fontWeight: 500,
                textTransform: "none",
                color: "text.secondary",
                "&.Mui-selected": {
                  color: "primary.main",
                  fontWeight: 600,
                },
              },
            }}
          >
            {cohortTabs.map((tab) => (
              <Tab
                key={tab.key}
                label={tab.label}
                value={tab.key}
                disableRipple
              />
            ))}
          </Tabs>

          <TextField
            size="small"
            variant="outlined"
            placeholder="Search people"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            slotProps={{
              htmlInput: {
                "aria-label": "Search people",
              },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                      style={{ color: "#4A5B6B" }}
                    >
                      <circle cx="11" cy="11" r="7" />
                      <path d="M20 20l-3.5-3.5" />
                    </svg>
                  </InputAdornment>
                ),
                endAdornment: search ? (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      aria-label="Clear search"
                      onClick={() => setSearch("")}
                      edge="end"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="16"
                        height="16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </IconButton>
                  </InputAdornment>
                ) : null,
              },
            }}
            sx={{
              minWidth: { md: 260 },
              mb: { md: 1 },
              "& .MuiOutlinedInput-root": {
                borderRadius: "var(--radius-control)",
                backgroundColor: "background.paper",
              },
            }}
          />
        </Stack>

        {isLoading ? (
          <Typography sx={{ py: 4, color: "text.secondary" }}>
            Loading people from database...
          </Typography>
        ) : totalVisibleCount === 0 ? (
          <Typography sx={{ py: 4, color: "text.secondary" }}>
            No people match your current filter.
          </Typography>
        ) : (
          <Stack spacing={5}>
            {matchesFaculty && (
              <Box component="section" aria-labelledby="hierarchy-pi">
                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{
                    alignItems: "baseline",
                    pb: 1.5,
                    mb: 2.5,
                    borderBottom: 1,
                    borderColor: "divider",
                  }}
                >
                  <Typography
                    id="hierarchy-pi"
                    component="h2"
                    sx={{
                      fontSize: "1.25rem",
                      fontWeight: 600,
                      letterSpacing: "-0.015em",
                      color: "text.primary",
                    }}
                  >
                    Principal Investigator
                  </Typography>
                </Stack>

                <Card
                  elevation={0}
                  sx={{
                    borderRadius: "var(--radius-surface)",
                    border: 1,
                    borderColor: "divider",
                    backgroundColor: "background.paper",
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", md: "260px 1fr" },
                      alignItems: "center",
                    }}
                  >
                    <Box
                      sx={{
                        backgroundColor: "background.paper",
                        borderRight: { md: "1px solid var(--line)" },
                        borderBottom: { xs: "1px solid var(--line)", md: "none" },
                        p: 3,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Box
                        component="img"
                        src={portraitSrc}
                        alt={
                          facultyProfile.photo?.alt ||
                          `Portrait of ${facultyProfile.name}`
                        }
                        onError={() => {
                          if (portraitSrc !== DEFAULT_PORTRAIT_URL) {
                            setPortraitSrc(DEFAULT_PORTRAIT_URL);
                          }
                        }}
                        sx={{
                          width: 180,
                          height: 180,
                          objectFit: "cover",
                          borderRadius: "50% !important",
                          display: "block",
                        }}
                      />
                    </Box>

                    <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                      <Typography
                        component="h3"
                        sx={{
                          fontWeight: 600,
                          fontSize: { xs: "1.35rem", md: "1.6rem" },
                          letterSpacing: "-0.02em",
                          color: "text.primary",
                          mt: 0.5,
                        }}
                      >
                        {facultyProfile.name}
                      </Typography>
                      <Typography
                        sx={{ color: "text.secondary", fontSize: "0.95rem", mt: 0.5 }}
                      >
                        {facultyProfile.role} · {facultyProfile.department},{" "}
                        {facultyProfile.institution || "IIT Hyderabad"}
                      </Typography>
                      <Typography
                        sx={{
                          color: "text.secondary",
                          lineHeight: 1.65,
                          mt: 1.5,
                          maxWidth: "66ch",
                        }}
                      >
                        {facultyProfile.about}
                      </Typography>
                      <Box sx={{ mt: 2 }}>
                        <Link href="/#about" className="more" style={{ marginTop: 0 }}>
                          Full faculty profile
                          <svg viewBox="0 0 16 10" aria-hidden="true">
                            <path d="M1 5h13M10 1l4.5 4L10 9" />
                          </svg>
                        </Link>
                      </Box>
                    </CardContent>
                  </Box>
                </Card>
              </Box>
            )}

            {groupedTeam.map((group) => (
              <Box
                key={group.key}
                component="section"
                aria-labelledby={`hierarchy-${group.key}`}
              >
                <Stack
                  direction="row"
                  spacing={1.25}
                  sx={{
                    alignItems: "baseline",
                    pb: 1.5,
                    mb: 2.5,
                    borderBottom: 1,
                    borderColor: "divider",
                  }}
                >
                  <Typography
                    id={`hierarchy-${group.key}`}
                    component="h2"
                    sx={{
                      fontSize: "1.25rem",
                      fontWeight: 600,
                      letterSpacing: "-0.015em",
                      color: "text.primary",
                    }}
                  >
                    {group.label}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "text.secondary", fontWeight: 500 }}
                  >
                    ({group.members.length})
                  </Typography>
                </Stack>

                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "repeat(2, minmax(0, 1fr))",
                      sm: "repeat(3, minmax(0, 1fr))",
                      md: "repeat(4, minmax(0, 1fr))",
                    },
                    gap: { xs: 1.5, sm: 2.25 },
                  }}
                >
                  {group.members.map((member) => (
                    <Card
                      key={member.id}
                      elevation={0}
                      onClick={(e) => {
                        if ((e.target as Element).closest("a, button")) return;
                        setSelectedMember(member);
                      }}
                      sx={{
                        borderRadius: "var(--radius-surface)",
                        border: 1,
                        borderColor: "divider",
                        backgroundColor: "background.paper",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        transition: "border-color 0.18s ease",
                        "&:hover": {
                          borderColor: "primary.main",
                        },
                      }}
                    >
                      <Box
                        component="button"
                        type="button"
                        aria-label={`View profile of ${member.name}`}
                        aria-haspopup="dialog"
                        onClick={() => setSelectedMember(member)}
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          textAlign: "center",
                          width: "100%",
                          border: 0,
                          background: "transparent",
                          cursor: "pointer",
                          px: { xs: 1.5, sm: 2 },
                          pt: { xs: 2.5, sm: 3 },
                          pb: 1.25,
                          gap: 1.25,
                          color: "inherit",
                          font: "inherit",
                          "&:focus-visible": {
                            outline: "2px solid",
                            outlineColor: "primary.main",
                            outlineOffset: "-3px",
                          },
                        }}
                      >
                        <MemberAvatar member={member} size={88} />
                        <Box>
                          <Typography
                            sx={{
                              fontWeight: 600,
                              fontSize: "0.98rem",
                              lineHeight: 1.35,
                              color: "text.primary",
                            }}
                          >
                            {member.name}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "0.82rem",
                              color: "text.secondary",
                              mt: 0.35,
                            }}
                          >
                            {member.role}
                          </Typography>
                        </Box>
                      </Box>

                      <SocialBar member={member} />
                    </Card>
                  ))}
                </Box>
              </Box>
            ))}
          </Stack>
        )}
      </Container>

      <Dialog
        open={Boolean(selectedMember)}
        onClose={() => setSelectedMember(null)}
        maxWidth="sm"
        fullWidth
        aria-labelledby="people-profile-name"
      >
        <IconButton
          aria-label="Close profile"
          onClick={() => setSelectedMember(null)}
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
                <MemberAvatar member={selectedMember} size={96} />
                <Box>
                  <Typography
                    id="people-profile-name"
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
    </Box>
  );
}
