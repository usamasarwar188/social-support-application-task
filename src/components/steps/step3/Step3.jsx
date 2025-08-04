import { Grid } from "@mui/material";
import { useState } from "react";
import { FormField } from "../../common/formField/FormField";
import { StepLayout } from "../../common/stepLayout/StepLayout";
import useOpenAI from "../../../hooks/useOpenAI";
import { useTranslation } from "react-i18next";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import AIPopupDialog from "./AIPopupDialog";
import {
  DescriptionText,
  FieldContainer,
  FieldHeader,
  FieldTitle,
  AIHelpButton,
} from "./Step3.styles";
import { SITUATION_FIELDS } from "./fields";

export default function Step3({ onNext, control, errors, setValue, onBack }) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  // Get API key from environment or use demo mode
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY || "demo-key";
  const { loading, error, streamSuggestion } = useOpenAI(apiKey);

  // Popup state management
  const [popupOpen, setPopupOpen] = useState(false);
  const [currentField, setCurrentField] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [streamComplete, setStreamComplete] = useState(false);

  // Popup handlers
  const handleOpenAIPopup = (field) => {
    setCurrentField(field);
    setPrompt(field.aiPrompt);
    setSuggestion("");
    setIsStreaming(false);
    setIsEditing(false);
    setStreamComplete(false);
    setPopupOpen(true);
  };

  const handleGenerateAI = async () => {
    try {
      setIsEditing(false); // Always go back to non-editable mode on regenerate
      setIsStreaming(true);
      setSuggestion("");
      setStreamComplete(false);

      const result = await streamSuggestion(prompt, (chunk) => {
        setSuggestion(chunk);
      });

      if (result) {
        setSuggestion(result);
      }
    } catch (err) {
      console.error("AI streaming error:", err);
    } finally {
      setIsStreaming(false);
      setStreamComplete(true);
    }
  };

  const handleAccept = () => {
    if (currentField && suggestion) {
      setValue(currentField.name, suggestion);
    }
    handleClosePopup();
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleAcceptEdit = () => {
    if (currentField && suggestion) {
      setValue(currentField.name, suggestion);
    }
    handleClosePopup();
  };

  const handleClosePopup = () => {
    setPopupOpen(false);
    setCurrentField(null);
    setPrompt("");
    setSuggestion("");
    setIsStreaming(false);
    setIsEditing(false);
    setStreamComplete(false);
  };

  const handlePromptChange = (e) => {
    setPrompt(e.target.value);
  };

  const handleSuggestionChange = (e) => {
    setSuggestion(e.target.value);
  };

  return (
    <StepLayout
      title={t("Situation Descriptions")}
      onNext={onNext}
      nextButtonText={t("Finish")}
      onBack={onBack}
    >
      <DescriptionText variant="body2" color="text.secondary">
        {t(
          'Please describe your current situation in detail. You can use the "Help Me Write" button for AI assistance with real-time streaming.'
        )}
      </DescriptionText>

      <Grid container spacing={3} direction={"column"}>
        {SITUATION_FIELDS.map((field) => (
          <Grid item key={field.name} direction={"column"}>
            <FieldContainer>
              <FieldHeader>
                <FieldTitle variant="h6">{t(field.label)}</FieldTitle>
                <AIHelpButton
                  variant="contained"
                  size="small"
                  startIcon={<AutoAwesomeIcon />}
                  onClick={() => handleOpenAIPopup(field)}
                  disabled={loading}
                >
                  {t("Help Me Write")}
                </AIHelpButton>
              </FieldHeader>

              <FormField
                name={field.name}
                control={control}
                label=""
                multiline={field.multiline}
                rows={field.rows}
                startIcon={field.startIcon}
                error={errors[field.name]}
                rules={field.rules}
                fullWidth
              />
            </FieldContainer>
          </Grid>
        ))}
      </Grid>

      <AIPopupDialog
        open={popupOpen}
        onClose={handleClosePopup}
        currentField={currentField}
        prompt={prompt}
        onPromptChange={handlePromptChange}
        suggestion={suggestion}
        onSuggestionChange={handleSuggestionChange}
        isStreaming={isStreaming}
        isEditing={isEditing}
        streamComplete={streamComplete}
        error={error}
        isRTL={isRTL}
        onGenerate={handleGenerateAI}
        onRegenerate={handleGenerateAI}
        onAccept={handleAccept}
        onEdit={handleEdit}
        onAcceptEdit={handleAcceptEdit}
        onDiscard={handleClosePopup}
      />
    </StepLayout>
  );
}
