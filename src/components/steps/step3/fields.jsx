import { FIELD_NAMES } from "../../../constants/formFields";
import {
  createRequiredRule,
  createMinLengthRule,
} from "../../../utils/validation";
import DescriptionIcon from "@mui/icons-material/Description";
import HelpIcon from "@mui/icons-material/Help";
import WorkIcon from "@mui/icons-material/Work";
import HomeIcon from "@mui/icons-material/Home";
import HealthIcon from "@mui/icons-material/HealthAndSafety";

export const SITUATION_FIELDS = [
  {
    name: FIELD_NAMES.CURRENT_SITUATION,
    label: "Current Situation Description",
    multiline: true,
    rows: 10,
    startIcon: <DescriptionIcon />,
    rules: [
      createRequiredRule("Current situation"),
      createMinLengthRule("Current situation", 50),
    ],
    aiPrompt:
      "Write a detailed description of my current financial and personal situation for a social support application. Include my income, expenses, and significant challenges I am facing. Write this in first person as if I am describing my own situation.",
  },
  {
    name: FIELD_NAMES.EMPLOYMENT_CHALLENGES,
    label: "Employment Challenges",
    multiline: true,
    rows: 10,
    startIcon: <WorkIcon />,
    rules: [
      createRequiredRule("Employment challenges"),
      createMinLengthRule("Employment challenges", 30),
    ],
    aiPrompt:
      "Write a detailed description of my employment challenges and job search difficulties. Include details about my skills, experience, and barriers I face in finding work. Write this in first person as if I am describing my own employment situation.",
  },
  {
    name: FIELD_NAMES.HOUSING_ISSUES,
    label: "Housing Issues",
    multiline: true,
    rows: 10,
    startIcon: <HomeIcon />,
    rules: [
      createRequiredRule("Housing issues"),
      createMinLengthRule("Housing issues", 30),
    ],
    aiPrompt:
      "Write a detailed description of my housing situation and issues I am facing. Include details about my current living situation, affordability challenges, and housing-related problems that affect my ability to maintain stable housing. Write this in first person as if I am describing my own housing situation.",
  },
  {
    name: FIELD_NAMES.HEALTH_CONCERNS,
    label: "Health Concerns",
    multiline: true,
    rows: 10,
    startIcon: <HealthIcon />,
    rules: [
      createRequiredRule("Health concerns"),
      createMinLengthRule("Health concerns", 30),
    ],
    aiPrompt:
      "Write a detailed description of my health-related concerns and medical issues that affect my situation. Include details about medical conditions, healthcare costs, and how these impact my ability to work or maintain financial stability. Write this in first person as if I am describing my own health situation.",
  },
  {
    name: FIELD_NAMES.ADDITIONAL_INFO,
    label: "Additional Information",
    multiline: true,
    rows: 10,
    startIcon: <HelpIcon />,
    rules: [createMinLengthRule("Additional information", 20)],
    aiPrompt:
      "Write additional information that might be relevant to my social support application. Include any other challenges, circumstances, or details that would help explain my need for assistance. Write this in first person as if I am describing my own situation.",
  },
];
