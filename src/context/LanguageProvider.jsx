import { useState } from "react";
import { LanguageContext, LanguageUpdateContext } from "./LanguageContext";
import { dictionary } from "../dict";

export default function LanguageProvider({ children }) {
    const [language, setLanguage] = useState("en");

    return (
        <LanguageContext.Provider value={{ language, dictionary }}>
        <LanguageUpdateContext.Provider value={setLanguage}>
            {children}
        </LanguageUpdateContext.Provider>
        </LanguageContext.Provider>
    );
}
