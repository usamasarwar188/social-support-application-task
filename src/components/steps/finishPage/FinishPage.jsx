import React from "react";
import { useTranslation } from "react-i18next";
import HomeIcon from "@mui/icons-material/Home";
import RefreshIcon from "@mui/icons-material/Refresh";
import {
  FinishPageContainer,
  SuccessTitle,
  DescriptionText,
  ActionsContainer,
  FinishContainer,
  SuccessIcon,
  ActionButton,
} from "./FinishPage.styles";

export default function FinishPage({ onReset, onGoHome }) {
  const { t } = useTranslation();

  const handleGoHome = () => {
    if (onGoHome) {
      onGoHome();
    } else {
      window.location.href = "/";
    }
  };

  const handleReset = () => {
    if (onReset) {
      onReset();
    }
  };

  return (
    <FinishPageContainer>
      <FinishContainer elevation={3}>
        <SuccessIcon />

        <SuccessTitle variant="h4" component="h1">
          {t("Application Submitted Successfully!")}
        </SuccessTitle>

        <DescriptionText variant="body1">
          {t(
            "Thank you for your submission. We will review your application and contact you soon."
          )}
        </DescriptionText>

        <ActionsContainer>
          <ActionButton
            variant="contained"
            startIcon={<HomeIcon />}
            onClick={handleGoHome}
            color="primary"
          >
            {t("Go to Home")}
          </ActionButton>

          <ActionButton
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={handleReset}
            color="primary"
          >
            {t("Submit Another Application")}
          </ActionButton>
        </ActionsContainer>
      </FinishContainer>
    </FinishPageContainer>
  );
}
