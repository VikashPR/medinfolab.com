"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Stack, Typography, type SxProps, type Theme } from "@mui/material";

export function SectionHeading({
  id,
  children,
  className = "big2",
  sx,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  sx?: SxProps<Theme>;
}) {
  return (
    <Typography
      id={id}
      component="h2"
      className={className}
      sx={{
        color: "primary.main",
        ...sx,
      }}
    >
      {children}
    </Typography>
  );
}

export function SectionHeader({
  title,
  href,
  linkLabel,
}: {
  title: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <Stack
      direction="row"
      className="section-header"
      sx={{
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        flexWrap: "wrap",
      }}
    >
      <SectionHeading>{title}</SectionHeading>
      <Link className="more" href={href}>
        {linkLabel}
        <svg viewBox="0 0 16 10" aria-hidden="true">
          <path d="M1 5h13M10 1l4.5 4L10 9" />
        </svg>
      </Link>
    </Stack>
  );
}
