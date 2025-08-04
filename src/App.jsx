import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Container, CssBaseline, ThemeProvider } from "@mui/material";
import { useTranslation } from "react-i18next";
import LanguageIcon from "@mui/icons-material/Language";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { theme } from "./styles/theme";
import { APP_TITLE, APP_TITLE_AR } from "./constants";
import MultiStepForm from "./components/MultiStepForm";
import "./styles/global.css";
import {
  StyledAppBar,
  StyledToolbar,
  HeaderBox,
  HeaderAvatar,
  HeaderTitleBox,
  HeaderTitle,
  HeaderSubtitle,
  LangChip,
  MainContentBox,
  AnimatedBox,
} from "./styles/App.styles";

function App() {
  const { i18n } = useTranslation();
  const [lang, setLang] = useState(i18n.language || "en");

  const toggleLang = () => {
    const newLang = lang === "en" ? "ar" : "en";
    setLang(newLang);
    i18n.changeLanguage(newLang);
    document.dir = newLang === "ar" ? "rtl" : "ltr";
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <StyledAppBar position="static" elevation={0}>
        <StyledToolbar>
          <HeaderBox lang={lang}>
            <HeaderAvatar lang={lang}>
              <FavoriteIcon />
            </HeaderAvatar>
            <HeaderTitleBox lang={lang}>
              <HeaderTitle variant="h5" component="h1">
                {lang === "en" ? APP_TITLE : APP_TITLE_AR}
              </HeaderTitle>
              <HeaderSubtitle variant="body2">
                {lang === "en"
                  ? "Supporting communities together"
                  : "ندعم المجتمعات معاً"}
              </HeaderSubtitle>
            </HeaderTitleBox>
          </HeaderBox>

          <LangChip
            icon={<LanguageIcon />}
            label={lang === "en" ? "العربية" : "English"}
            onClick={toggleLang}
            variant="outlined"
            lang={lang}
          />
        </StyledToolbar>
      </StyledAppBar>

      {/* Main Content */}
      <MainContentBox>
        <Container maxWidth="lg">
          <AnimatedBox>
            <Routes>
              <Route path="/" element={<Navigate to="/step-1" replace />} />
              <Route path="/step-1" element={<MultiStepForm />} />
              <Route path="/step-2" element={<MultiStepForm />} />
              <Route path="/step-3" element={<MultiStepForm />} />
              <Route path="/finish" element={<MultiStepForm />} />
            </Routes>
          </AnimatedBox>
        </Container>
      </MainContentBox>
    </ThemeProvider>
  );
}

export default App;
