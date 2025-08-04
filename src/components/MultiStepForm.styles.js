import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import StepConnector, {
  stepConnectorClasses,
} from "@mui/material/StepConnector";
import { Typography, Chip, Stepper } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CelebrationIcon from "@mui/icons-material/Celebration";

export const FormPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  background: "rgba(255, 255, 255, 0.95)",
  backdropFilter: "blur(20px)",
  borderRadius: "24px",
  border: "1px solid rgba(255, 255, 255, 0.3)",
  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: "linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899, #10b981)",
    borderRadius: "24px 24px 0 0",
  },
}));

export const StepperBox = styled(Box)(({ isrtl }) => ({
  direction: isrtl === "true" ? "rtl" : "ltr",
  marginBottom: "32px",
}));

export const CustomConnector = styled(StepConnector, {
  shouldForwardProp: (prop) => prop !== "isrtl",
})(({ isrtl }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 15,
    left: "calc(-50% + 20px)",
    right: "calc(50% + 20px)",
    ...(isrtl === "true" && {
      left: "calc(50% + 20px)",
      right: "calc(-50% + 20px)",
    }),
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
      borderColor: "transparent",
      height: "4px",
      borderTopWidth: 0,
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      background: "linear-gradient(90deg, #10b981, #059669)",
      borderColor: "transparent",
      height: "4px",
      borderTopWidth: 0,
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    borderColor: "#d1d5db",
    borderTopWidth: 3,
    borderRadius: 2,
    transition: "all 0.3s ease",
    height: "3px",
  },
}));

export const StepContent = styled(Box)(() => ({
  minHeight: "400px",
  display: "flex",
  flexDirection: "column",
  position: "relative",
}));

export const SuccessMessage = styled(Box)(({ theme }) => ({
  textAlign: "center",
  padding: theme.spacing(3),
  background: "linear-gradient(135deg, #10b981, #059669)",
  color: "white",
  borderRadius: "16px",
  marginTop: theme.spacing(2),
  animation: "slideUp 0.5s ease-out",
}));

export const HeaderBox = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  textAlign: "center",
}));

export const TitleTypography = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(1),
  fontWeight: 700,
}));

export const SubtitleTypography = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(3),
}));

export const StepChip = styled(Chip)(() => ({
  background: "rgba(99, 102, 241, 0.1)",
  border: "1px solid rgba(99, 102, 241, 0.3)",
}));

export const StyledStepper = styled(Stepper)(() => ({
  "& .MuiStepLabel-root": {
    "& .MuiStepLabel-iconContainer": {
      "& .MuiStepIcon-root": {
        fontSize: "2rem",
        "&.Mui-active": {
          color: "#6366f1",
          transform: "scale(1.1)",
          transition: "all 0.3s ease",
        },
        "&.Mui-completed": {
          color: "#10b981",
          transform: "scale(1.1)",
          transition: "all 0.3s ease",
        },
      },
    },
  },
}));

export const StepCheckIcon = styled(CheckCircleIcon)(() => ({
  color: "#10b981",
  width: "40px",
  height: "40px",
}));

export const StepLabelTypography = styled(Typography)(
  ({ theme, active, completed }) => ({
    fontWeight: active || completed ? 600 : 400,
    color: active
      ? "#6366f1"
      : completed
      ? "#10b981"
      : theme.palette.text.secondary,
  })
);

export const SuccessIcon = styled(CelebrationIcon)(({ theme }) => ({
  fontSize: "3rem",
  marginBottom: theme.spacing(1),
}));

export const SuccessTitleTypography = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  marginBottom: theme.spacing(1),
}));
