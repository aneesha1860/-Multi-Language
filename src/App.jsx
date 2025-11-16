import LanguageProvider from "./context/LanguageProvider";
import LanguageSwitcher from "./components/LanguageSwitcher";
import TranslatedText from "./components/TranslatedText";

export default function App() {
  return (
    <LanguageProvider>
      <h1>Multi-Language / Localization Manager</h1>
      <LanguageSwitcher />
      <TranslatedText />
    </LanguageProvider>
  );
}
