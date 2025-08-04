import { Box, Typography, IconButton, Slide } from "@mui/material";
import { forwardRef } from "react";
import { useTranslation } from "react-i18next";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import CloseIcon from "@mui/icons-material/Close";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import {
  StyledDialog,
  StyledDialogTitle,
  StyledDialogContent,
  StyledDialogActions,
  GenerateButtonContainer,
  GenerateAIButton,
} from "./Step3.styles";
import PromptSection from "./PromptSection";
import StreamingProgress from "./StreamingProgress";
import SuggestionDisplay from "./SuggestionDisplay";
import ActionButtons from "./ActionButtons";
import AlertsHandler from "./alertsHandler/AlertsHandler";

const Transition = forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function AIPopupDialog({
  open,
  onClose,
  currentField,
  prompt,
  onPromptChange,
  suggestion,
  onSuggestionChange,
  isStreaming,
  isEditing,
  streamComplete,
  error,
  isRTL,
  onGenerate,
  onRegenerate,
  onAccept,
  onEdit,
  onAcceptEdit,
  onDiscard,
}) {
  const { t } = useTranslation();

  return (
    <StyledDialog
      open={open}
      onClose={onClose}
      TransitionComponent={Transition}
      maxWidth="md"
      fullWidth
      isRTL={isRTL}
    >
      <StyledDialogTitle isRTL={isRTL}>
        <IconButton
          onClick={onClose}
          sx={{
            color: "white",
            order: isRTL ? 1 : 3,
          }}
        >
          <CloseIcon />
        </IconButton>
        <SmartToyIcon
          sx={{
            fontSize: 32,
            color: "#FFD700",
            order: isRTL ? 3 : 1,
          }}
        />
        <Box
          sx={{
            flex: 1,
            order: 2,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          <Typography variant="h5" fontWeight="bold">
            {t("AI Writing Assistant")}
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            {t(currentField?.label || "")}
          </Typography>
        </Box>
      </StyledDialogTitle>

      <StyledDialogContent isRTL={isRTL}>
        <AlertsHandler error={error} isRTL={isRTL} />

        <PromptSection
          prompt={prompt}
          onPromptChange={onPromptChange}
          onRegenerate={onRegenerate}
          isStreaming={isStreaming}
          isRTL={isRTL}
          streamComplete={streamComplete}
        />

        {!suggestion && !isStreaming && (
          <GenerateButtonContainer isRTL={isRTL}>
            <GenerateAIButton
              variant="contained"
              size="large"
              startIcon={isRTL ? null : <AutoAwesomeIcon />}
              endIcon={isRTL ? <AutoAwesomeIcon /> : null}
              onClick={onGenerate}
              isRTL={isRTL}
            >
              {t("Generate AI Content")}
            </GenerateAIButton>
          </GenerateButtonContainer>
        )}

        <StreamingProgress isStreaming={isStreaming} />

        <SuggestionDisplay
          suggestion={suggestion}
          onSuggestionChange={onSuggestionChange}
          isEditing={isEditing}
          isRTL={isRTL}
        />
      </StyledDialogContent>

      <StyledDialogActions isRTL={isRTL}>
        <ActionButtons
          streamComplete={streamComplete}
          suggestion={suggestion}
          isEditing={isEditing}
          isRTL={isRTL}
          onAccept={onAccept}
          onEdit={onEdit}
          onAcceptEdit={onAcceptEdit}
          onDiscard={onDiscard}
        />
      </StyledDialogActions>
    </StyledDialog>
  );
}
