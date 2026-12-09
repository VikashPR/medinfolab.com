"use client";

import { createTheme } from "@mui/material/styles";

export const labTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#BD1E3C",
      dark: "#9E1B32",
      light: "#FDF2F4",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#0B7F7A",
      dark: "#085F5B",
      light: "#E6F4F3",
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#FDFDFC",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#14222F",
      secondary: "#4A5B6B",
    },
    divider: "#D9E0E5",
  },
  typography: {
    fontFamily:
      'var(--font-schibsted), "Schibsted Grotesk", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    h1: {
      fontFamily:
        'var(--font-newsreader), "Newsreader", Georgia, "Times New Roman", serif',
      fontWeight: 500,
      letterSpacing: "-0.025em",
    },
    h2: {
      fontWeight: 500,
      letterSpacing: "-0.025em",
    },
    h3: {
      fontWeight: 600,
      letterSpacing: "-0.015em",
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: "smooth",
        },
        body: {
          backgroundColor: "#FDFDFC",
          color: "#14222F",
          WebkitFontSmoothing: "antialiased",
          overflowX: "hidden",
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 600,
        },
      },
    },
    MuiCard: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: "1px solid #D9E0E5",
          backgroundImage: "none",
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          backgroundColor: "#BD1E3C",
          height: 2,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 500,
          color: "#4A5B6B",
          "&.Mui-selected": {
            color: "#BD1E3C",
            fontWeight: 600,
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 16,
          border: "1px solid #D9E0E5",
          boxShadow: "0 20px 50px rgba(20, 34, 47, 0.18)",
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          backgroundColor: "#FFFFFF",
        },
      },
    },
  },
});
