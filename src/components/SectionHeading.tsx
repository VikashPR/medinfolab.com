"use client";

import type { ReactNode } from "react";
import { Typography, type SxProps, type Theme } from "@mui/material";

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
