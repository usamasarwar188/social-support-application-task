import { styled } from "@mui/material/styles";
import { Box, Typography, Paper, Button } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

export const FinishContainer = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  textAlign: "center",
  borderRadius: "16px",
  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
  backgroundColor: theme.palette.background.paper,
}));

export const SuccessIcon = styled(CheckCircleIcon)(({ theme }) => ({
  fontSize: "4rem",
  color: "#10b981",
  marginBottom: theme.spacing(2),
}));

export const ActionButton = styled(Button)(({ theme }) => ({
  margin: theme.spacing(1),
  padding: theme.spacing(1, 3),
  borderRadius: "8px",
  textTransform: "none",
  fontWeight: 600,
}));

export const FinishPageContainer = styled(Box)(() => ({
  minHeight: "40vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

export const SuccessTitle = styled(Typography)(() => ({
  fontWeight: 600,
  marginBottom: "16px",
  color: "#10b981",
}));

export const DescriptionText = styled(Typography)(() => ({
  marginBottom: "32px",
  color: "text.secondary",
  maxWidth: "400px",
  marginLeft: "auto",
  marginRight: "auto",
}));

export const ActionsContainer = styled(Box)(() => ({
  display: "flex",
  justifyContent: "center",
  gap: "16px",
  flexWrap: "wrap",
}));
