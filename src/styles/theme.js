//全てのまとめのスタイルから作るMUIのテーマ
import { createTheme } from "@mui/material/styles";
import { tokens } from "./tokens";

export const theme = createTheme({
  palette: {
    primary: {
      main: tokens.color.button,
      dark: tokens.color.buttonHover,
      contrastText: tokens.color.buttonText,
    },
    success: { main: tokens.color.success },
    error: { main: tokens.color.error },
    text: {
      primary: tokens.color.ink,
      secondary: tokens.color.inkSoft,
    },
    background: {
      default: tokens.color.bg,
      paper: tokens.color.paper,
    },
  },

  spacing: 8,
  shape: { borderRadius: tokens.radius.sm },

  typography: {
    fontFamily: tokens.font.base,
    body1: { fontSize: "16px", lineHeight: 1.5 },
    h1: {
      fontSize: "clamp(30px, 5vw, 44px)",
      fontWeight: 500,
      lineHeight: 1.2,
      letterSpacing: "-0.04em",
    },
    h2: { fontSize: "24px", fontWeight: 500, lineHeight: 1.3 },
  },

  custom: { tokens },
});
