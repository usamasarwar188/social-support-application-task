import { TextField, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import {
  SuggestionContainer,
  getSuggestionTextFieldStyles,
} from "./Step3.styles";

export default function SuggestionDisplay({
  suggestion,
  onSuggestionChange,
  isEditing,
  isRTL,
}) {
  const { t } = useTranslation();

  if (!suggestion) return null;

  return (
    <SuggestionContainer>
      <Typography
        variant="subtitle1"
        fontWeight="bold"
        sx={{
          mb: 1,
          textAlign: isRTL ? "right" : "left",
        }}
      >
        {t("AI Suggestion")}
      </Typography>
      <TextField
        fullWidth
        multiline
        rows={8}
        value={suggestion}
        onChange={onSuggestionChange}
        disabled={!isEditing}
        InputProps={{
          sx: {
            direction: isRTL ? "rtl" : "ltr",
            textAlign: isRTL ? "right" : "left",
          },
        }}
        sx={getSuggestionTextFieldStyles(isRTL, isEditing)}
      />

      {suggestion && (
        <Typography
          variant="caption"
          sx={{
            mt: 1,
            display: "block",
            opacity: 0.7,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {t("Characters")}: {suggestion.length}
        </Typography>
      )}
    </SuggestionContainer>
  );
}
