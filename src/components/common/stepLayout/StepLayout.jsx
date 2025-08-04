import { useTranslation } from "react-i18next";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {
  StyledDivider,
  BackButton,
  NextButton,
  StepContainer,
  StepHeader,
  StepTitle,
  StepSubtitle,
  StepContent,
  ActionArea,
} from "./StepLayout.styles";

export function StepLayout({
  title,
  subtitle,
  children,
  onNext,
  nextButtonText,
  onBack,
  showNextButton = true,
  isLastStep = false,
}) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const finalNextButtonText =
    nextButtonText || (isLastStep ? t("Finish") : t("Next"));

  const NextIcon = isRTL ? ArrowBackIcon : ArrowForwardIcon;
  const BackIcon = isRTL ? ArrowForwardIcon : ArrowBackIcon;

  return (
    <StepContainer>
      <StepHeader>
        <StepTitle variant="h4" component="h2">
          {title}
        </StepTitle>
        {subtitle && <StepSubtitle variant="body1">{subtitle}</StepSubtitle>}
        <StyledDivider />
      </StepHeader>

      <StepContent>{children}</StepContent>

      <ActionArea>
        <BackButton
          variant="outlined"
          onClick={onBack}
          startIcon={!isRTL ? <BackIcon /> : undefined}
          endIcon={isRTL ? <BackIcon /> : undefined}
          isRTL={isRTL}
          onBack={onBack}
        >
          {t("Back")}
        </BackButton>
        {showNextButton && (
          <NextButton
            variant="contained"
            onClick={onNext}
            startIcon={isRTL && !isLastStep ? <NextIcon /> : undefined}
            endIcon={
              !isRTL ? (
                isLastStep ? (
                  <CheckCircleIcon />
                ) : (
                  <NextIcon />
                )
              ) : isLastStep ? (
                <CheckCircleIcon />
              ) : undefined
            }
            size="large"
            isRTL={isRTL}
          >
            {finalNextButtonText}
          </NextButton>
        )}
      </ActionArea>
    </StepContainer>
  );
}
