import { useEffect, useCallback, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { STEP_ROUTES } from "../constants";
import { STEP_FIELDS } from "../constants/formFields";
import { useForm } from "react-hook-form";
import useFormPersist from "./useFormPersist";

export function useMultiStepForm() {
  const navigate = useNavigate();
  const location = useLocation();

  const currentStep = STEP_ROUTES.findIndex((r) =>
    location.pathname.startsWith(r)
  );

  const [completed, setCompleted] = useFormPersist("form-completed", false);
  const [formData, setFormData] = useFormPersist("form-data", {
    step1: {},
    step2: {},
    step3: {},
  });
  const [currentStepPersist, setCurrentStepPersist] = useFormPersist(
    "current-step",
    0
  );
  const [shouldResetForm, setShouldResetForm] = useState(false);

  // Smart routing: Navigate to saved step on initial load
  useEffect(() => {
    const hasPersistedData =
      Object.keys(formData.step1).length > 0 ||
      Object.keys(formData.step2).length > 0 ||
      Object.keys(formData.step3).length > 0;

    // Only redirect if we're on the root path and have persisted data
    if (
      location.pathname === "/" &&
      hasPersistedData &&
      currentStepPersist >= 0
    ) {
      navigate(STEP_ROUTES[currentStepPersist], { replace: true });
    } else if (location.pathname === "/" && !hasPersistedData) {
      navigate(STEP_ROUTES[0], { replace: true });
    }
  }, [
    location.pathname,
    navigate,
    currentStepPersist,
    formData.step1,
    formData.step2,
    formData.step3,
  ]);

  // Update persisted step when current step changes
  useEffect(() => {
    if (currentStep >= 0) {
      setCurrentStepPersist(currentStep);
    }
  }, [currentStep, setCurrentStepPersist]);

  const handleNext = () => {
    if (currentStep < STEP_ROUTES.length - 1) {
      const nextStep = currentStep + 1;
      setCurrentStepPersist(nextStep);
      navigate(STEP_ROUTES[nextStep]);
    } else {
      setCompleted(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      const prevStep = currentStep - 1;
      setCurrentStepPersist(prevStep);
      navigate(STEP_ROUTES[prevStep]);
    }
  };

  const handleStepValidation = async (stepNumber) => {
    const isValid = await trigger();
    if (isValid) {
      const allFormData = getValues();
      const stepFields = STEP_FIELDS;
      const currentStepData = {};
      const fieldsForStep = stepFields[stepNumber] || [];

      fieldsForStep.forEach((field) => {
        if (allFormData[field] !== undefined) {
          currentStepData[field] = allFormData[field];
        }
      });

      setFormData((prev) => ({
        ...prev,
        [`step${stepNumber}`]: currentStepData,
      }));
      handleNext();
    }
  };

  const resetForm = () => {
    // Clear localStorage directly
    localStorage.removeItem("form-data");
    localStorage.removeItem("form-completed");
    localStorage.removeItem("current-step");

    // Reset react-hook-form immediately
    reset({});

    // Reset state
    setFormData({
      step1: {},
      step2: {},
      step3: {},
    });
    setCompleted(false);
    setCurrentStepPersist(0);

    // Use setTimeout to ensure state updates complete before navigation
    setTimeout(() => {
      setShouldResetForm(true);
      navigate(STEP_ROUTES[0]);
    }, 0);
  };

  // Create flat default values from step-based structure
  const getFlatDefaultValues = useCallback(() => {
    return {
      ...formData.step1,
      ...formData.step2,
      ...formData.step3,
    };
  }, [formData.step1, formData.step2, formData.step3]);

  const {
    control,
    formState: { errors },
    trigger,
    getValues,
    setValue,
    reset,
  } = useForm({
    mode: "onChange",
    defaultValues: getFlatDefaultValues(),
  });

  // Update form when persisted data changes or when reset is forced
  useEffect(() => {
    const flatData = getFlatDefaultValues();

    // Reset form if we have data or if we're forcing a reset
    if (Object.keys(flatData).length > 0 || shouldResetForm) {
      reset(flatData);

      // Clear the reset flag after resetting
      if (shouldResetForm) {
        setShouldResetForm(false);
      }
    }
  }, [getFlatDefaultValues, reset, shouldResetForm]);

  return {
    currentStep,
    completed,
    formData,
    handleNext,
    handleBack,
    handleStepValidation,
    resetForm,
    control,
    errors,
    setValue,
  };
}
