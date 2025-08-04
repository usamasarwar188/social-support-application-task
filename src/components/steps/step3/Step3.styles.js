import { styled } from "@mui/material/styles";
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
} from "@mui/material";

export const FieldContainer = styled(Box)(() => ({
  position: "relative",
  marginBottom: "16px",
}));

export const FieldHeader = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  marginBottom: "8px",
}));

export const FieldTitle = styled(Typography)(() => ({
  flexGrow: 1,
}));

export const AIHelpButton = styled(Button)(() => ({
  minWidth: "auto",
  paddingLeft: "16px",
  paddingRight: "16px",
  paddingTop: "4px",
  paddingBottom: "4px",
  fontSize: "0.75rem",
  background: "linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)",
  boxShadow: "0 3px 5px 2px rgba(255, 105, 135, .3)",
  "&:hover": {
    background: "linear-gradient(45deg, #FE6B8B 60%, #FF8E53 90%)",
  },
}));

export const DescriptionText = styled(Typography)(() => ({
  marginBottom: "24px",
}));

export const StyledDialog = styled(Dialog, {
  shouldForwardProp: (prop) => prop !== "isRTL",
})(({ isRTL }) => ({
  "& .MuiDialog-paper": {
    borderRadius: 24,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    direction: isRTL ? "rtl" : "ltr",
  },
}));

export const StyledDialogTitle = styled(DialogTitle, {
  shouldForwardProp: (prop) => prop !== "isRTL",
})(({ isRTL }) => ({
  display: "flex",
  alignItems: "center",
  gap: 16,
  paddingBottom: 8,
  direction: isRTL ? "rtl" : "ltr",
  flexDirection: isRTL ? "row-reverse" : "row",
}));

export const StyledDialogContent = styled(DialogContent, {
  shouldForwardProp: (prop) => prop !== "isRTL",
})(({ isRTL }) => ({
  paddingLeft: 24,
  paddingRight: 24,
  paddingTop: 16,
  paddingBottom: 16,
  direction: isRTL ? "rtl" : "ltr",
}));

export const StyledDialogActions = styled(DialogActions, {
  shouldForwardProp: (prop) => prop !== "isRTL",
})(({ isRTL }) => ({
  paddingLeft: 24,
  paddingRight: 24,
  paddingBottom: 24,
  paddingTop: 8,
  gap: 8,
  direction: isRTL ? "rtl" : "ltr",
}));

export const HeaderSection = styled(Box, {
  shouldForwardProp: (prop) => prop !== "isRTL",
})(({ isRTL }) => ({
  display: "flex",
  alignItems: "center",
  gap: 16,
  paddingBottom: 8,
  direction: isRTL ? "rtl" : "ltr",
  flexDirection: isRTL ? "row-reverse" : "row",
}));

export const PromptSection = styled(Box)(() => ({
  marginBottom: 24,
  display: "flex",
  alignItems: "flex-end",
  gap: 8,
}));

export const GenerateButtonContainer = styled(Box)(() => ({
  textAlign: "center",
  marginBottom: 24,
  display: "flex",
  justifyContent: "center",
}));

export const StreamingContainer = styled(Box)(() => ({
  marginBottom: 24,
}));

export const SuggestionContainer = styled(Box)(() => ({
  marginBottom: 24,
}));

export const ActionButtonsContainer = styled(Box, {
  shouldForwardProp: (prop) => prop !== "isRTL",
})(({ isRTL }) => ({
  display: "flex",
  gap: 8,
  width: "100%",
  flexDirection: isRTL ? "row-reverse" : "row",
}));

export const RegenerateButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "isRTL",
})(({ isRTL, isStreaming }) => ({
  marginBottom: 4,
  minWidth: 0,
  paddingLeft: 16,
  paddingRight: 16,
  paddingTop: 8,
  paddingBottom: 8,
  order: 1,
  borderColor: isStreaming ? "#FFD700" : "rgba(255,255,255,0.5)",
  color: isStreaming ? "#FFD700" : "white",
  fontWeight: "bold",
  background: isStreaming ? "rgba(255,215,0,0.08)" : "transparent",
  "&:hover": {
    borderColor: "#FFD700",
    background: "rgba(255,215,0,0.15)",
    color: "#FFD700",
  },
  "& .MuiButton-startIcon": {
    marginRight: isRTL ? 0 : "8px",
    marginLeft: isRTL ? "8px" : 0,
  },
  "& .MuiButton-endIcon": {
    marginLeft: isRTL ? 0 : "8px",
    marginRight: isRTL ? "8px" : 0,
  },
}));

export const GenerateAIButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "isRTL",
})(({ isRTL }) => ({
  background: "linear-gradient(135deg, #FFD700 0%, #FF8C00 50%, #FF6B6B 100%)",
  color: "black",
  fontWeight: 700,
  fontSize: "1rem",
  paddingLeft: 40,
  paddingRight: 40,
  paddingTop: 16,
  paddingBottom: 16,
  borderRadius: 16,
  boxShadow: "0 8px 32px rgba(255, 215, 0, 0.4)",
  position: "relative",
  overflow: "hidden",
  transition: "all 0.3s ease",
  "&::before": {
    content: '""',
    position: "absolute",
    top: "-50%",
    left: "-50%",
    width: "200%",
    height: "200%",
    background:
      "conic-gradient(from 0deg, transparent, rgba(255, 255, 255, 0.3), transparent)",
    animation: "rotate 2s linear infinite",
    zIndex: -1,
  },
  "&:hover": {
    background:
      "linear-gradient(135deg, #FFE55C 0%, #FF9500 50%, #FF5E5E 100%)",
    boxShadow: "0 12px 40px rgba(255, 215, 0, 0.6)",
    transform: "translateY(-3px)",
  },
  "& .MuiButton-startIcon": {
    marginRight: isRTL ? 0 : "12px",
    marginLeft: isRTL ? "12px" : 0,
    fontSize: "1.5rem",
  },
  "& .MuiButton-endIcon": {
    marginLeft: isRTL ? 0 : "12px",
    marginRight: isRTL ? "12px" : 0,
    fontSize: "1.5rem",
  },
  "@keyframes rotate": {
    "0%": { transform: "rotate(0deg)" },
    "100%": { transform: "rotate(360deg)" },
  },
}));

export const AcceptButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "isRTL",
})(({ isRTL }) => ({
  flex: 1,
  background: "linear-gradient(45deg, #4CAF50 30%, #45a049 90%)",
  "&:hover": {
    background: "linear-gradient(45deg, #4CAF50 60%, #45a049 90%)",
  },
  "& .MuiButton-startIcon": {
    marginRight: isRTL ? 0 : "8px",
    marginLeft: isRTL ? "8px" : 0,
  },
  "& .MuiButton-endIcon": {
    marginLeft: isRTL ? 0 : "8px",
    marginRight: isRTL ? "8px" : 0,
  },
}));

export const EditButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "isRTL",
})(({ isRTL }) => ({
  flex: 1,
  background: "linear-gradient(45deg, #FF9800 30%, #F57F17 90%)",
  "&:hover": {
    background: "linear-gradient(45deg, #FF9800 60%, #F57F17 90%)",
  },
  "& .MuiButton-startIcon": {
    marginRight: isRTL ? 0 : "8px",
    marginLeft: isRTL ? "8px" : 0,
  },
  "& .MuiButton-endIcon": {
    marginLeft: isRTL ? 0 : "8px",
    marginRight: isRTL ? "8px" : 0,
  },
}));

export const DiscardButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "isRTL",
})(({ isRTL }) => ({
  flex: 1,
  background: "linear-gradient(45deg,rgb(227, 9, 45) 30%,rgb(245, 23, 64) 90%)",

  color: "white",
  "&:hover": {
    borderColor: "white",
    background:
      "linear-gradient(45deg,rgb(227, 9, 45) 60%,rgb(245, 23, 64) 90%)",
  },
  "& .MuiButton-startIcon": {
    marginRight: isRTL ? 0 : "8px",
    marginLeft: isRTL ? "8px" : 0,
  },
  "& .MuiButton-endIcon": {
    marginLeft: isRTL ? 0 : "8px",
    marginRight: isRTL ? "8px" : 0,
  },
}));

export const getTextFieldStyles = (isRTL) => ({
  "& .MuiOutlinedInput-root": {
    alignItems: "start",
    backgroundColor: "rgba(255,255,255,0.1)",
    direction: isRTL ? "rtl" : "ltr",
    "& fieldset": { borderColor: "rgba(255,255,255,0.3)" },
    "&:hover": {
      backgroundColor: "rgba(255,255,255,0.15)",
      "& fieldset": {
        borderColor: "rgba(255,255,255,0.5)",
      },
    },
    "&.Mui-focused": {
      backgroundColor: "rgba(255,255,255,0.15)",
      "& fieldset": {
        borderColor: "#FFD700",
      },
    },
    "& textarea": {
      direction: isRTL ? "rtl" : "ltr",
      textAlign: isRTL ? "right" : "left",
    },
  },
  "& .MuiInputBase-input": {
    color: "white",
    direction: isRTL ? "rtl" : "ltr",
    textAlign: isRTL ? "right" : "left",
  },
});

export const getSuggestionTextFieldStyles = (isRTL, isEditing) => ({
  "& .MuiOutlinedInput-root": {
    backgroundColor: isEditing ? "#fffbe7" : "#fffde7",
    direction: isRTL ? "rtl" : "ltr",
    "& fieldset": {
      borderColor: isEditing ? "#FFD700" : "#e0e0e0",
    },
    "&:hover fieldset": {
      borderColor: isEditing ? "#FFD700" : "#bdbdbd",
    },
    "&.Mui-focused fieldset": { borderColor: "#FFD700" },
    "& textarea": {
      direction: isRTL ? "rtl" : "ltr",
      textAlign: isRTL ? "right" : "left",
    },
  },
  "& .MuiInputBase-input": {
    color: "#222",
    fontFamily: "inherit",
    direction: isRTL ? "rtl" : "ltr",
    textAlign: isRTL ? "right" : "left",
  },
});
