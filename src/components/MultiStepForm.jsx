import { Step, StepLabel } from "@mui/material";
import { useTranslation } from "react-i18next";
import {
  FormPaper,
  StepperBox,
  CustomConnector,
  StepContent,
  HeaderBox,
  TitleTypography,
  SubtitleTypography,
  StepChip,
  StyledStepper,
  StepCheckIcon,
  StepLabelTypography,
} from "./MultiStepForm.styles";
import { useMultiStepForm } from "../hooks/useMultiStepForm";
import { FORM_STEPS } from "../constants";
import Step1 from "./steps/step1/Step1";
import Step2 from "./steps/step2/Step2";
import Step3 from "./steps/step3/Step3";
import FinishPage from "./steps/finishPage/FinishPage";

export default function MultiStepForm() {
  const { t, i18n } = useTranslation();
  const {
    currentStep,
    completed,
    handleBack,
    handleStepValidation,
    resetForm,
    control,
    errors,
    setValue,
  } = useMultiStepForm();

  const isRTL = i18n.language === "ar";

  return (
    <FormPaper elevation={3}>
      {currentStep < 3 && (
        <>
          {/* Progress Header */}
          <HeaderBox>
            <TitleTypography variant="h4" component="h1">
              {t("Social Support Application")}
            </TitleTypography>
            <SubtitleTypography variant="body1" color="text.secondary">
              {t("Please complete all steps to submit your application")}
            </SubtitleTypography>
            <StepChip
              label={`${t("Step")} ${currentStep + 1} ${t("of")} ${
                FORM_STEPS.length
              }`}
              color="primary"
              variant="outlined"
              size="small"
            />
          </HeaderBox>

          {/* Stepper */}
          <StepperBox isrtl={isRTL.toString()}>
            <StyledStepper
              activeStep={currentStep}
              alternativeLabel
              connector={<CustomConnector isrtl={isRTL.toString()} />}
            >
              {FORM_STEPS.map((label, idx) => (
                <Step
                  key={label}
                  completed={
                    idx < currentStep ||
                    (completed && idx === FORM_STEPS.length - 1)
                  }
                >
                  <StepLabel
                    StepIconComponent={
                      idx < currentStep ||
                      (completed && idx === FORM_STEPS.length - 1)
                        ? () => <StepCheckIcon />
                        : undefined
                    }
                  >
                    <StepLabelTypography
                      variant="body2"
                      active={idx === currentStep}
                      completed={idx < currentStep}
                    >
                      {t(label)}
                    </StepLabelTypography>
                  </StepLabel>
                </Step>
              ))}
            </StyledStepper>
          </StepperBox>
        </>
      )}

      {/* Form Content */}
      <StepContent>
        {currentStep === 0 && (
          <Step1
            onNext={() => handleStepValidation(1)}
            onBack={handleBack}
            control={control}
            errors={errors}
          />
        )}
        {currentStep === 1 && (
          <Step2
            onNext={() => handleStepValidation(2)}
            onBack={handleBack}
            control={control}
            errors={errors}
          />
        )}
        {currentStep === 2 && (
          <Step3
            onNext={() => handleStepValidation(3)}
            onBack={handleBack}
            control={control}
            errors={errors}
            setValue={setValue}
          />
        )}
        {currentStep === 3 && (
          <FinishPage
            onReset={resetForm}
            onGoHome={() => (window.location.href = "/")}
          />
        )}
      </StepContent>
      {/* Form Content end */}
    </FormPaper>
  );
}
