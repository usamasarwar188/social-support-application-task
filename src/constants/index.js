// Application constants
export const APP_TITLE = "Social Support Application";
export const APP_TITLE_AR = "تقديم الدعم الاجتماعي";

// Re-export form field constants for convenience
export { FIELD_NAMES, STEP_FIELDS, ALL_FORM_FIELDS } from "./formFields";

// Form steps
export const FORM_STEPS = [
  "Personal Information",
  "Family & Financial Info",
  "Situation Descriptions",
];

export const STEP_ROUTES = ["/step-1", "/step-2", "/step-3", "/finish"];

// Form field options
export const GENDERS = ["Male", "Female", "Other"];

export const COUNTRIES = [
  "Pakistan",
  "United States",
  "Canada",
  "United Kingdom",
  "Saudi Arabia",
  "United Arab Emirates",
  "Egypt",
  "Jordan",
  "Lebanon",
  "Qatar",
  "Kuwait",
  "Bahrain",
  "Oman",
];

export const MARITAL_STATUSES = ["Single", "Married", "Divorced", "Widowed"];

export const EMPLOYMENT_STATUSES = [
  "Employed",
  "Unemployed",
  "Self-employed",
  "Student",
  "Retired",
];

export const HOUSING_STATUSES = [
  "Own",
  "Rent",
  "Living with family",
  "Homeless",
];

// Validation patterns
export const VALIDATION_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^(\+\d{1,3}[- ]?)?\d{7,15}$/,
  NATIONAL_ID: /^\d{6,}$/,
};

// API configuration
export const API_CONFIG = {
  OPENAI_MODEL: "gpt-3.5-turbo",
  OPENAI_ENDPOINT: "https://api.openai.com/v1/chat/completions",
};

// UI configuration
export const UI_CONFIG = {
  FORM_MAX_WIDTH: 1200,
  STEPPER_CONNECTOR_COLOR: "#784af4",
  STEPPER_LINE_COLOR: "#eaeaf0",
  PAPER_BACKGROUND: "#fafbfc",
};
