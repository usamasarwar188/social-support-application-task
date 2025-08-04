import { styled } from "@mui/material/styles";
import { Divider, Button, Box, Typography } from "@mui/material";

export const StepContainer = styled(Box)(() => ({
  position: "relative",
  animation: "slideUp 0.6s ease-out",
  animationFillMode: "both",
}));

export const StepHeader = styled(Box)(({ theme }) => ({
  textAlign: "center",
  marginBottom: theme.spacing(4),
  position: "relative",
}));

export const StepTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
  marginBottom: theme.spacing(1),
}));

export const StepSubtitle = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  maxWidth: "600px",
  margin: "0 auto",
  lineHeight: 1.6,
}));

export const StepContent = styled(Box)(() => ({
  minHeight: "300px",
  position: "relative",
}));

export const ActionArea = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: theme.spacing(4),
  paddingTop: theme.spacing(3),
  borderTop: `1px solid ${theme.palette.divider}`,
}));

export const StyledDivider = styled(Divider)(() => ({
  marginTop: "16px",
  marginBottom: "8px",
  background: "linear-gradient(90deg, transparent, #6366f1, transparent)",
  height: "2px",
  border: "none",
}));

export const BackButton = styled(Button)(({ isRTL, onBack }) => ({
  visibility: !onBack ? "hidden" : "visible",
  borderRadius: "12px",
  paddingLeft: "24px",
  paddingRight: "24px",
  paddingTop: "8px",
  paddingBottom: "8px",
  "& .MuiButton-startIcon": {
    marginRight: isRTL ? "0px" : "8px",
    marginLeft: isRTL ? "8px" : "0px",
  },
  "& .MuiButton-endIcon": {
    marginLeft: isRTL ? "0px" : "8px",
    marginRight: isRTL ? "8px" : "0px",
  },
}));

export const NextButton = styled(Button)(({ isRTL }) => ({
  borderRadius: "12px",
  padding: "12px 24px",
  fontWeight: 600,
  fontSize: "0.95rem",
  background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
  boxShadow: "0 4px 15px rgba(99, 102, 241, 0.4)",
  transition: "all 0.3s ease",
  "&:hover": {
    background: "linear-gradient(135deg, #5b21b6 0%, #7c3aed 100%)",
    boxShadow: "0 8px 25px rgba(99, 102, 241, 0.6)",
    transform: "translateY(-2px)",
  },
  "&:active": {
    transform: "translateY(0)",
  },
  "& .MuiButton-startIcon": {
    marginRight: isRTL ? "0px" : "8px",
    marginLeft: isRTL ? "8px" : "0px",
  },
  "& .MuiButton-endIcon": {
    marginLeft: isRTL ? "0px" : "8px",
    marginRight: isRTL ? "8px" : "0px",
  },
}));
