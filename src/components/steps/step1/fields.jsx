import {
  createRequiredRule,
  createMinLengthRule,
  createEmailRule,
  createPhoneRule,
  createNationalIdRule,
  createDateOfBirthRule,
} from "../../../utils/validation";
import PersonIcon from "@mui/icons-material/Person";
import BadgeIcon from "@mui/icons-material/Badge";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import WcIcon from "@mui/icons-material/Wc";
import HomeIcon from "@mui/icons-material/Home";
import LocationCityIcon from "@mui/icons-material/LocationCity";
import MapIcon from "@mui/icons-material/Map";
import PublicIcon from "@mui/icons-material/Public";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import { FIELD_NAMES } from "../../../constants/formFields";
import { GENDERS, COUNTRIES } from "../../../constants";

export const PERSONAL_INFO_FIELDS = (t) => [
  {
    name: FIELD_NAMES.NAME,
    label: t("Name"),
    startIcon: <PersonIcon />,
    rules: [createRequiredRule("Name"), createMinLengthRule("Name", 2)],
  },
  {
    name: FIELD_NAMES.NATIONAL_ID,
    label: t("National ID"),
    startIcon: <BadgeIcon />,
    rules: [createNationalIdRule()],
  },
  {
    name: FIELD_NAMES.DOB,
    label: t("Date of Birth"),
    type: "date",
    startIcon: <CalendarTodayIcon />,
    rules: [createDateOfBirthRule()],
    InputLabelProps: { shrink: true },
  },
  {
    name: FIELD_NAMES.GENDER,
    label: t("Gender"),
    select: true,
    options: GENDERS,
    startIcon: <WcIcon />,
    rules: [createRequiredRule("Gender")],
  },
  {
    name: FIELD_NAMES.ADDRESS,
    label: t("Address"),
    startIcon: <HomeIcon />,
    rules: [createRequiredRule("Address"), createMinLengthRule("Address", 5)],
  },
  {
    name: FIELD_NAMES.CITY,
    label: t("City"),
    startIcon: <LocationCityIcon />,
    rules: [createRequiredRule("City")],
  },
  {
    name: FIELD_NAMES.STATE,
    label: t("State"),
    startIcon: <MapIcon />,
    rules: [createRequiredRule("State")],
  },
  {
    name: FIELD_NAMES.COUNTRY,
    label: t("Country"),
    select: true,
    options: COUNTRIES,
    startIcon: <PublicIcon />,
    rules: [createRequiredRule("Country")],
  },
  {
    name: FIELD_NAMES.PHONE,
    label: t("Phone"),
    startIcon: <PhoneIcon />,
    rules: [createPhoneRule()],
  },
  {
    name: FIELD_NAMES.EMAIL,
    label: t("Email"),
    startIcon: <EmailIcon />,
    rules: [createEmailRule()],
  },
];
