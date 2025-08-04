import { styled } from "@mui/material/styles";
import { AppBar, Toolbar, Box, Avatar, Typography, Chip } from "@mui/material";

export const StyledAppBar = styled(AppBar)(() => ({
  background: "rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(20px)",
  borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
}));

export const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  minHeight: "80px !important",
  paddingLeft: theme.spacing(3),
  paddingRight: theme.spacing(3),
}));

export const HeaderBox = styled(Box)(({ lang }) => ({
  display: "flex",
  alignItems: "center",
  flexGrow: 1,
  direction: lang === "ar" ? "rtl" : "ltr",
}));

export const HeaderAvatar = styled(Avatar)(({ lang }) => ({
  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
  marginRight: lang === "ar" ? 0 : 16,
  marginLeft: lang === "ar" ? 16 : 0,
  width: 48,
  height: 48,
}));

export const HeaderTitleBox = styled(Box)(({ lang }) => ({
  textAlign: lang === "ar" ? "right" : "left",
}));

export const HeaderTitle = styled(Typography)(() => ({
  fontWeight: 700,
  color: "white",
  textShadow: "0 2px 4px rgba(0,0,0,0.1)",
}));

export const HeaderSubtitle = styled(Typography)(() => ({
  color: "rgba(255, 255, 255, 0.8)",
  fontSize: "0.875rem",
}));

export const LangChip = styled(Chip)(({ lang }) => ({
  direction: lang === "ar" ? "ltr" : "rtl",
  color: "white",
  borderColor: "rgba(255, 255, 255, 0.3)",
  background: "rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(10px)",
  transition: "all 0.3s ease",
  "&:hover": {
    background: "rgba(255, 255, 255, 0.2)",
    borderColor: "rgba(255, 255, 255, 0.5)",
    transform: "translateY(-1px)",
  },
  "& .MuiChip-icon": {
    color: "white",
    marginRight: lang === "en" ? "4px" : undefined,
  },
}));

export const MainContentBox = styled(Box)(() => ({
  minHeight: "calc(100vh - 80px)",
  display: "flex",
  alignItems: "center",
  paddingTop: 32,
  paddingBottom: 32,
}));

export const AnimatedBox = styled(Box)(() => ({
  animation: "slideUp 0.8s ease-out",
  animationFillMode: "both",
}));
