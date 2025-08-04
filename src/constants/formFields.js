// These field names are used across Step components and useMultiStepForm hook

export const FIELD_NAMES = {
  // Step 1 fields
  NAME: "name",
  NATIONAL_ID: "nationalId",
  DOB: "dob",
  GENDER: "gender",
  ADDRESS: "address",
  CITY: "city",
  STATE: "state",
  COUNTRY: "country",
  PHONE: "phone",
  EMAIL: "email",

  // Step 2 fields
  MARITAL_STATUS: "maritalStatus",
  DEPENDENTS: "dependents",
  EMPLOYMENT_STATUS: "employmentStatus",
  MONTHLY_INCOME: "monthlyIncome",
  HOUSING_STATUS: "housingStatus",

  // Step 3 fields
  CURRENT_SITUATION: "currentSituation",
  EMPLOYMENT_CHALLENGES: "employmentChallenges",
  HOUSING_ISSUES: "housingIssues",
  HEALTH_CONCERNS: "healthConcerns",
  ADDITIONAL_INFO: "additionalInfo",
};

export const STEP1_FIELDS = [
  FIELD_NAMES.NAME,
  FIELD_NAMES.NATIONAL_ID,
  FIELD_NAMES.DOB,
  FIELD_NAMES.GENDER,
  FIELD_NAMES.ADDRESS,
  FIELD_NAMES.CITY,
  FIELD_NAMES.STATE,
  FIELD_NAMES.COUNTRY,
  FIELD_NAMES.PHONE,
  FIELD_NAMES.EMAIL,
];

export const STEP2_FIELDS = [
  FIELD_NAMES.MARITAL_STATUS,
  FIELD_NAMES.DEPENDENTS,
  FIELD_NAMES.EMPLOYMENT_STATUS,
  FIELD_NAMES.MONTHLY_INCOME,
  FIELD_NAMES.HOUSING_STATUS,
];

export const STEP3_FIELDS = [
  FIELD_NAMES.CURRENT_SITUATION,
  FIELD_NAMES.EMPLOYMENT_CHALLENGES,
  FIELD_NAMES.HOUSING_ISSUES,
  FIELD_NAMES.HEALTH_CONCERNS,
  FIELD_NAMES.ADDITIONAL_INFO,
];

// Combined mapping for easy access by step number
export const STEP_FIELDS = {
  1: STEP1_FIELDS,
  2: STEP2_FIELDS,
  3: STEP3_FIELDS,
};

// All form fields (for validation, reset, etc.)
export const ALL_FORM_FIELDS = [
  ...STEP1_FIELDS,
  ...STEP2_FIELDS,
  ...STEP3_FIELDS,
];
