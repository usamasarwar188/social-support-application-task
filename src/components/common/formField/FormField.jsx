import { MenuItem, InputAdornment } from "@mui/material";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  StyledTextField,
  HelperText,
  CharCountText,
  HelperTextContainer,
  FieldContainer,
} from "./FormField.styles";

export function FormField({
  name,
  control,
  label,
  type = "text",
  select = false,
  options = [],
  startIcon,
  error,
  helperText,
  rules = {},
  multiline = false,
  rows = 1,
  sx = {},
  showCharCount = false,
  maxLength,
  ...props
}) {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  // To merge validation rules
  const mergedRules = Array.isArray(rules)
    ? rules.reduce((acc, rule) => {
        if (rule.required) acc.required = rule.required;
        if (rule.minLength) acc.minLength = rule.minLength;
        if (rule.maxLength) acc.maxLength = rule.maxLength;
        if (rule.pattern) acc.pattern = rule.pattern;
        if (rule.validate) acc.validate = rule.validate;
        return acc;
      }, {})
    : rules;

  return (
    <Controller
      name={name}
      control={control}
      rules={mergedRules}
      render={({ field }) => (
        <FieldContainer dir={isRTL ? "rtl" : "ltr"}>
          <StyledTextField
            {...field}
            label={label}
            type={type}
            select={select}
            multiline={multiline}
            rows={rows}
            variant="outlined"
            fullWidth
            error={!!error}
            isRTL={isRTL}
            startIcon={!!startIcon}
            InputProps={{
              ...(isRTL
                ? {
                    endAdornment: startIcon && (
                      <InputAdornment position="end">
                        {startIcon}
                      </InputAdornment>
                    ),
                  }
                : {
                    startAdornment: startIcon && (
                      <InputAdornment position="start">
                        {startIcon}
                      </InputAdornment>
                    ),
                  }),
            }}
            sx={sx}
            {...props}
          >
            {select &&
              options.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
          </StyledTextField>

          {(error?.message || helperText || (showCharCount && maxLength)) && (
            <HelperTextContainer error={!!error}>
              <HelperText
                variant="caption"
                color={error ? "error" : "text.secondary"}
              >
                {error?.message || helperText}
              </HelperText>

              {showCharCount && maxLength && (
                <CharCountText variant="caption" color="text.secondary">
                  {field.value?.length || 0}/{maxLength}
                </CharCountText>
              )}
            </HelperTextContainer>
          )}
        </FieldContainer>
      )}
    />
  );
}
