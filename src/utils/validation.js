import { VALIDATION_PATTERNS } from "../constants";

// Email validation
export function isEmail(value) {
  return VALIDATION_PATTERNS.EMAIL.test(value);
}

// Required field validation
export function isRequired(value) {
  return value && value.toString().trim().length > 0;
}

// Phone number validation
export function isPhone(value) {
  return VALIDATION_PATTERNS.PHONE.test(value);
}

// National ID validation
export function isNationalId(value) {
  return VALIDATION_PATTERNS.NATIONAL_ID.test(value);
}

// Date validation
export function isFutureDate(date) {
  return new Date(date) > new Date();
}

// Number validation
export function isPositiveNumber(value) {
  return !isNaN(value) && parseFloat(value) >= 0;
}

export function isPositiveInteger(value) {
  return (
    !isNaN(value) && parseInt(value) >= 0 && Number.isInteger(parseFloat(value))
  );
}

// String validation
export function hasMinLength(value, minLength) {
  return value && value.toString().length >= minLength;
}

// Form validation helpers (for react-hook-form rules)
export function createRequiredRule(fieldName) {
  return {
    required: `${fieldName} is required`,
  };
}

export function createMinLengthRule(fieldName, minLength) {
  return {
    minLength: {
      value: minLength,
      message: `${fieldName} must be at least ${minLength} characters`,
    },
  };
}

export function createEmailRule() {
  return {
    pattern: {
      value: VALIDATION_PATTERNS.EMAIL,
      message: "Invalid email address",
    },
  };
}

export function createPhoneRule() {
  return {
    pattern: {
      value: VALIDATION_PATTERNS.PHONE,
      message: "Invalid phone number",
    },
  };
}

export function createNationalIdRule() {
  return {
    pattern: {
      value: VALIDATION_PATTERNS.NATIONAL_ID,
      message: "Invalid national ID",
    },
  };
}

export function createDateOfBirthRule() {
  return {
    validate: (value) => {
      if (!value) return "Date of birth is required";
      if (isFutureDate(value)) return "Date of birth cannot be in the future";
      return true;
    },
  };
}

export function createDependentsRule() {
  return {
    validate: (value) => {
      if (value === "" || value === null || value === undefined) return true; // Optional field
      if (!isPositiveInteger(value))
        return "Number of dependents must be a positive integer";
      if (parseInt(value) > 20) return "Number of dependents cannot exceed 20";
      return true;
    },
  };
}

export function createMonthlyIncomeRule() {
  return {
    validate: (value) => {
      if (value === "" || value === null || value === undefined) return true; // Optional field
      if (!isPositiveNumber(value))
        return "Monthly income must be a positive number";
      return true;
    },
  };
}
