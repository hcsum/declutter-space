"use client";

import { createTheme } from "@mui/material/styles";

const theme = (mode: "light" | "dark") =>
  createTheme({
    palette: {
      mode, // Dynamically set the mode to either light or dark
      primary: {
        main: mode === "dark" ? "#5ec497" : "#1f5c43",
      },
      secondary: {
        main: mode === "dark" ? "#89a8b8" : "#4a6270",
      },
      background: {
        default: mode === "dark" ? "#0f1512" : "#f7f9f5",
        paper: mode === "dark" ? "#161f1b" : "#ffffff",
      },
      text: {
        primary: mode === "dark" ? "#edf3ef" : "#16201b",
      },
    },
    typography: {
      fontFamily: "Inter, sans-serif", // Tailwind's default font family (you can use any available font)
    },
  });

export default theme;
