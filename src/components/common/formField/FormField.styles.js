import { styled } from "@mui/material/styles";
import { Typography, TextField, Box } from "@mui/material";

export const StyledTextField = styled(TextField)(
  ({ theme, error, multiline, isRTL, startIcon }) => ({
    "& .MuiOutlinedInput-root": {
      alignItems: multiline ? "flex-start" : "center",
      borderRadius: "12px",
      transition: "all 0.3s ease",
      background: "rgba(255, 255, 255, 0.9)",
      backdropFilter: "blur(10px)",
      minHeight: multiline ? "auto" : "56px",
      "&:hover": {
        background: "rgba(255, 255, 255, 0.95)",
        "& fieldset": {
          borderColor: error ? theme.palette.error.main : "#6366f1",
          borderWidth: "2px",
        },
      },
      "&.Mui-focused": {
        background: "rgba(255, 255, 255, 1)",
        "& fieldset": {
          borderColor: error ? theme.palette.error.main : "#6366f1",
          borderWidth: "2px",
        },
      },
      "& fieldset": {
        borderColor: error ? theme.palette.error.main : "#e5e7eb",
        borderWidth: "1px",
        transition: "all 0.3s ease",
      },
      ...(isRTL && {
        direction: "rtl",
        "& .MuiInputAdornment-root": {
          marginLeft: "8px",
          marginRight: "0px",
        },
      }),
    },
    "& .MuiInputLabel-root": {
      fontWeight: 500,
      "&.Mui-focused": {
        color: error ? theme.palette.error.main : "#6366f1",
      },
      ...(isRTL && {
        right: startIcon ? "48px" : "14px",
        left: "auto",
        transformOrigin: "top right",
        "&.Mui-focused, &.MuiInputLabel-shrink": {
          right: startIcon ? "18px" : "14px",
          left: "auto",
          transform: "translate(0, -9px) scale(0.75)",
          transformOrigin: "top right",
        },
      }),
    },
    "& .MuiInputAdornment-root": {
      "& .MuiSvgIcon-root": {
        color: error ? theme.palette.error.main : "#6b7280",
        transition: "color 0.3s ease",
      },
    },
    "&:hover .MuiInputAdornment-root .MuiSvgIcon-root": {
      color: error ? theme.palette.error.main : "#6366f1",
    },
    ...(isRTL && {
      "& .MuiOutlinedInput-notchedOutline": {
        textAlign: "right",
        "& legend": {
          textAlign: "right",
          marginLeft: "auto",
          marginRight: "5px",
        },
      },
    }),
    direction: isRTL ? "rtl" : "ltr",
  })
);

export const HelperText = styled(Typography)(() => ({
  fontSize: "0.75rem",
}));

export const CharCountText = styled(Typography)(() => ({
  fontSize: "0.75rem",
}));

export const HelperTextContainer = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(0.5),
  marginLeft: theme.spacing(1.5),
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
}));

export const FieldContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  marginBottom: theme.spacing(2.5),
}));
