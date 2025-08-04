import { Alert } from "@mui/material";
import { AlertContainer } from "./AlertsHandler.styles";

export default function AlertsHandler({ error, isRTL }) {
  // Check if error is quota-related
  const isQuotaError = error && error.includes("quota");
  const isBillingError = error && error.includes("billing");

  return (
    <AlertContainer isRTL={isRTL}>
      {!import.meta.env.VITE_OPENAI_API_KEY && (
        <Alert severity="info" sx={{ mb: 2 }}>
          <strong>Demo Mode:</strong> To use real AI assistance, set your OpenAI
          API key in the environment variable VITE_OPENAI_API_KEY
        </Alert>
      )}

      {(isQuotaError || isBillingError) && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          ⚠️ <strong>API Quota Exceeded:</strong> Your OpenAI account has
          reached its quota limit.
          <br />
          <strong>Solutions:</strong>
          <br />• Check your billing at{" "}
          <a
            href="https://platform.openai.com/account/billing"
            target="_blank"
            rel="noopener"
          >
            OpenAI Billing
          </a>
          <br />
          • Add payment method to your account
          <br />• Create a new API key at{" "}
          <a
            href="https://platform.openai.com/api-keys"
            target="_blank"
            rel="noopener"
          >
            OpenAI API Keys
          </a>
          <br />• The app will continue to work in demo mode
        </Alert>
      )}

      {error && !isQuotaError && !isBillingError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          <strong>AI Error:</strong> {error}
        </Alert>
      )}
    </AlertContainer>
  );
}
