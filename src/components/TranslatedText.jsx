import { useLanguageData } from "../context/LanguageContext";

export default function TranslatedText() {
    const { language, dictionary } = useLanguageData();

    return <h2>{dictionary[language].greeting}</h2>;
}
