import { Button, Fade } from "@mui/material";
import { useTranslation } from "react-i18next";
import CheckIcon from "@mui/icons-material/Check";
import EditIcon from "@mui/icons-material/Edit";
import CloseIcon from "@mui/icons-material/Close";
import {
  ActionButtonsContainer,
  AcceptButton,
  EditButton,
  DiscardButton,
} from "./Step3.styles";

export default function ActionButtons({
  streamComplete,
  suggestion,
  isEditing,
  isRTL,
  onAccept,
  onEdit,
  onAcceptEdit,
  onDiscard,
}) {
  const { t } = useTranslation();

  // Action buttons after streaming is complete
  if (streamComplete && suggestion && !isEditing) {
    return (
      <Fade in timeout={500}>
        <ActionButtonsContainer isRTL={isRTL}>
          <AcceptButton
            variant="contained"
            startIcon={isRTL ? null : <CheckIcon />}
            endIcon={isRTL ? <CheckIcon /> : null}
            onClick={onAccept}
            isRTL={isRTL}
          >
            {t("Accept")}
          </AcceptButton>
          <EditButton
            variant="contained"
            startIcon={isRTL ? null : <EditIcon />}
            endIcon={isRTL ? <EditIcon /> : null}
            onClick={onEdit}
            isRTL={isRTL}
          >
            {t("Edit")}
          </EditButton>
          <DiscardButton
            variant="contained"
            startIcon={isRTL ? null : <CloseIcon />}
            endIcon={isRTL ? <CloseIcon /> : null}
            onClick={onDiscard}
            isRTL={isRTL}
          >
            {t("Discard")}
          </DiscardButton>
        </ActionButtonsContainer>
      </Fade>
    );
  }

  // Edit mode buttons
  if (isEditing) {
    return (
      <Fade in timeout={500}>
        <ActionButtonsContainer isRTL={isRTL}>
          <AcceptButton
            variant="contained"
            startIcon={isRTL ? null : <CheckIcon />}
            endIcon={isRTL ? <CheckIcon /> : null}
            onClick={onAcceptEdit}
            isRTL={isRTL}
          >
            {t("Accept Changes")}
          </AcceptButton>
          <DiscardButton
            variant="contained"
            startIcon={isRTL ? null : <CloseIcon />}
            endIcon={isRTL ? <CloseIcon /> : null}
            onClick={onDiscard}
            isRTL={isRTL}
          >
            {t("Discard")}
          </DiscardButton>
        </ActionButtonsContainer>
      </Fade>
    );
  }

  // Cancel button for initial state
  return (
    <ActionButtonsContainer
      isRTL={isRTL}
      sx={{ justifyContent: isRTL ? "flex-start" : "flex-end" }}
    >
      <Button
        variant="outlined"
        onClick={onDiscard}
        sx={{
          borderColor: "rgba(255,255,255,0.5)",
          "&:hover": {
            color: "white",
            borderColor: "white",
            backgroundColor: "rgba(255,255,255,0.1)",
          },
        }}
      >
        {t("Cancel")}
      </Button>
    </ActionButtonsContainer>
  );
}
