import {
  MARITAL_STATUSES,
  EMPLOYMENT_STATUSES,
  HOUSING_STATUSES,
} from "../../../constants";
import {
  createRequiredRule,
  createDependentsRule,
  createMonthlyIncomeRule,
} from "../../../utils/validation";
import FamilyIcon from "@mui/icons-material/FamilyRestroom";
import WorkIcon from "@mui/icons-material/Work";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import HomeIcon from "@mui/icons-material/Home";
import PeopleIcon from "@mui/icons-material/People";
import { FIELD_NAMES } from "../../../constants/formFields";

export const FAMILY_FINANCIAL_FIELDS = (t) => [
  {
    name: FIELD_NAMES.MARITAL_STATUS,
    label: t("Marital Status"),
    select: true,
    options: MARITAL_STATUSES,
    startIcon: <FamilyIcon />,
    rules: [createRequiredRule("Marital status")],
  },
  {
    name: FIELD_NAMES.DEPENDENTS,
    label: t("Number of Dependents"),
    type: "number",
    startIcon: <PeopleIcon />,
    rules: [createDependentsRule()],
  },
  {
    name: FIELD_NAMES.EMPLOYMENT_STATUS,
    label: t("Employment Status"),
    select: true,
    options: EMPLOYMENT_STATUSES,
    startIcon: <WorkIcon />,
    rules: [createRequiredRule("Employment status")],
  },
  {
    name: FIELD_NAMES.MONTHLY_INCOME,
    label: t("Monthly Income"),
    type: "number",
    startIcon: <AttachMoneyIcon />,
    rules: [createMonthlyIncomeRule()],
  },
  {
    name: FIELD_NAMES.HOUSING_STATUS,
    label: t("Housing Status"),
    select: true,
    options: HOUSING_STATUSES,
    startIcon: <HomeIcon />,
    rules: [createRequiredRule("Housing status")],
  },
];
