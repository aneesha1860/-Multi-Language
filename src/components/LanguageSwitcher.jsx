import { useSetLanguage } from "../context/LanguageContext";

export default function LanguageSwitcher() {
    const setLanguage = useSetLanguage();

    return (
        <div className="language-switcher">
            <button onClick={() => setLanguage("en")}>EN</button>
            <button onClick={() => setLanguage("es")}>ES</button>
            <button onClick={() => setLanguage("fr")}>FR</button>
        </div>
    );
}
