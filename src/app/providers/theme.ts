import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "#087A50",
      dark: "#075B3C",
      light: "#E5F3EC",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: "#78847D",
    },

    background: {
      default: "#F5F8F6",
      paper: "#FFFFFF",
    },

    text: {
      primary: "#17231D",
      secondary: "#78847D",
    },

    success: {
      main: "#16A36A",
    },

    warning: {
      main: "#E9A23B",
    },

    error: {
      main: "#DC5555",
    },
  },

  typography: {
    fontFamily: '"Roboto", "Arial", sans-serif',

    h1: {
      fontWeight: 700,
    },

    h2: {
      fontWeight: 700,
    },

    h3: {
      fontWeight: 600,
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 10,
  },
});

export default theme;
