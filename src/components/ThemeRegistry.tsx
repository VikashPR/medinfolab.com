"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { labTheme } from "@/theme/theme";

export function ThemeRegistry({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={labTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
