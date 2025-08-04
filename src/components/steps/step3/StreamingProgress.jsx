import { Box, Typography, LinearProgress } from "@mui/material";
import { useTranslation } from "react-i18next";
import { StreamingContainer } from "./Step3.styles";

export default function StreamingProgress({ isStreaming }) {
  const { t } = useTranslation();

  if (!isStreaming) return null;

  return (
    <StreamingContainer>
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
        <Box
          sx={{
            width: 16,
            height: 16,
            borderRadius: "50%",
            background: "#FFD700",
            animation: "pulse 1.5s ease-in-out infinite",
            "@keyframes pulse": {
              "0%": { opacity: 1, transform: "scale(1)" },
              "50%": { opacity: 0.5, transform: "scale(1.1)" },
              "100%": { opacity: 1, transform: "scale(1)" },
            },
          }}
        />
        <Typography variant="body1" fontWeight="bold">
          {t("AI is writing your content...")}
        </Typography>
      </Box>
      <LinearProgress
        sx={{
          height: 4,
          borderRadius: 2,
          backgroundColor: "rgba(255,255,255,0.2)",
          "& .MuiLinearProgress-bar": {
            backgroundColor: "#FFD700",
          },
        }}
      />
    </StreamingContainer>
  );
}
