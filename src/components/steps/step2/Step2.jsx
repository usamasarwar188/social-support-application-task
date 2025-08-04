import { FormField } from "../../common/formField/FormField";
import { StepLayout } from "../../common/stepLayout/StepLayout";
import { useTranslation } from "react-i18next";
import { FormContainer, ResponsiveGridItem } from "../step.styles";
import { FAMILY_FINANCIAL_FIELDS } from "./fields";

export default function Step2({ onNext, onBack, control, errors }) {
  const { t } = useTranslation();

  return (
    <StepLayout
      title={t("Family & Financial Information")}
      onNext={onNext}
      onBack={onBack}
    >
      <FormContainer container spacing={2}>
        {FAMILY_FINANCIAL_FIELDS(t).map((field) => (
          <ResponsiveGridItem item xs={12} sm={6} key={field.name}>
            <FormField
              name={field.name}
              control={control}
              label={field.label}
              type={field.type || "text"}
              select={field.select || false}
              options={field.options || []}
              startIcon={field.startIcon}
              error={errors[field.name]}
              rules={field.rules}
              {...field}
            />
          </ResponsiveGridItem>
        ))}
      </FormContainer>
    </StepLayout>
  );
}
