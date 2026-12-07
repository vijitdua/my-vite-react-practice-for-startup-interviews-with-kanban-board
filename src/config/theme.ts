import { createTheme, responsiveFontSizes, type ThemeOptions } from "@mui/material/styles";

import "@fontsource/inter";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

import "@fontsource/plus-jakarta-sans";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";


const font = "Inter, -apple-system, BlinkMacSystemFont, Arial, sans-serif";

const border = "#27272a";


const themeOptions: ThemeOptions = {

  palette: {

    mode: "dark",

    primary: {
      main: "#fafafa",
      light: "#ffffff",
      dark: "#d4d4d8",
      contrastText: "#18181b",
    },

    secondary: {
      main: "#27272a",
      light: "#3f3f46",
      dark: "#18181b",
      contrastText: "#fafafa",
    },

    error: {
      main: "#ef4444",
      light: "#f87171",
      dark: "#b91c1c",
      contrastText: "#fafafa",
    },

    success: {
      main: "#22c55e",
      light: "#4ade80",
      dark: "#15803d",
      contrastText: "#09090b",
    },

    warning: {
      main: "#f59e0b",
      light: "#fbbf24",
      dark: "#b45309",
      contrastText: "#09090b",
    },

    info: {
      main: "#3b82f6",
      light: "#60a5fa",
      dark: "#1d4ed8",
      contrastText: "#fafafa",
    },

    background: {
      default: "#09090b",
      paper: "#09090b",
    },

    text: {
      primary: "#fafafa",
      secondary: "#a1a1aa",
      disabled: "#52525b",
    },

    divider: border,

    action: {
      hover: "rgba(255, 255, 255, 0.05)",
      selected: "rgba(255, 255, 255, 0.08)",
    },
  },


  breakpoints: {
    values: {
      xs: 0,
      sm: 880,
      md: 1320,
      lg: 1600,
      xl: 1920,
    },
  },


  typography: {

    fontFamily: font,

    h1: {
      fontWeight: 700,
      fontSize: "2.25rem",
      letterSpacing: "-0.025em",
    },

    h2: {
      fontWeight: 600,
      fontSize: "1.875rem",
      letterSpacing: "-0.025em",
    },

    h3: {
      fontWeight: 600,
      fontSize: "1.5rem",
      letterSpacing: "-0.02em",
    },

    h4: {
      fontWeight: 600,
      fontSize: "1.25rem",
      letterSpacing: "-0.015em",
    },

    h5: {
      fontWeight: 600,
      fontSize: "1.125rem",
    },

    h6: {
      fontWeight: 600,
      fontSize: "1rem",
    },

    body1: {
      fontSize: "0.9375rem",
      lineHeight: 1.6,
    },

    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.5,
    },

    button: {
      fontWeight: 500,
      textTransform: "none",
    },
  },


  shape: {
    borderRadius: 8,
  },


  components: {

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          border: `1px solid ${border}`,
        },
      },
    },

    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
    },

    MuiAppBar: {
      defaultProps: {
        elevation: 0,
        color: "transparent",
      },
      styleOverrides: {
        root: {
          border: "none",
          borderBottom: `1px solid ${border}`,
        },
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: {
          borderColor: border,
        },
      },
    },
  },
};


const theme = responsiveFontSizes(createTheme(themeOptions))

export default theme;