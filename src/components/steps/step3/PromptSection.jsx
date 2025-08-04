import { TextField, Typography, Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import {
  PromptSection as StyledPromptSection,
  RegenerateButton,
  getTextFieldStyles,
} from "./Step3.styles";

export default function PromptSection({
  prompt,
  onPromptChange,
  onRegenerate,
  isStreaming,
  isRTL,
  streamComplete,
}) {
  const { t } = useTranslation();

  return (
    <StyledPromptSection isRTL={isRTL}>
      <Box sx={{ flex: 1 }}>
        <Typography
          variant="subtitle1"
          fontWeight="bold"
          sx={{
            mb: 1,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {t("Prompt Instructions")}
        </Typography>
        <TextField
          fullWidth
          multiline
          rows={3}
          value={prompt}
          onChange={onPromptChange}
          disabled={isStreaming}
          InputProps={{
            sx: {
              direction: isRTL ? "rtl" : "ltr",
              textAlign: isRTL ? "right" : "left",
            },
          }}
          sx={getTextFieldStyles(isRTL)}
        />
      </Box>

      {streamComplete && (
        <RegenerateButton
          variant="outlined"
          color="secondary"
          onClick={onRegenerate}
          disabled={isStreaming}
          startIcon={isRTL ? null : <AutoAwesomeIcon />}
          endIcon={isRTL ? <AutoAwesomeIcon /> : null}
          isRTL={isRTL}
          isStreaming={isStreaming}
        >
          {t("Regenerate")}
        </RegenerateButton>
      )}
    </StyledPromptSection>
  );
}
