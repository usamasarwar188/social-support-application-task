import { styled, Box } from "@mui/material";

export const AlertContainer = styled(Box)(({ theme, isRTL }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2),
  marginBottom: theme.spacing(2),
  direction: isRTL ? "rtl" : "ltr",

  "& .MuiAlert-root": {
    textAlign: isRTL ? "right" : "left",

    "& a": {
      color: "inherit",
      textDecoration: "underline",

      "&:hover": {
        textDecoration: "none",
      },
    },
  },
}));
