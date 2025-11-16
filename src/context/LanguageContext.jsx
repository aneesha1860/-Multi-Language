import { createContext, useContext } from "react";

export const LanguageContext = createContext(null);        
export const LanguageUpdateContext = createContext(null);    

export const useLanguageData = () => {
    return useContext(LanguageContext);
};

export const useSetLanguage = () => {
    return useContext(LanguageUpdateContext);
};
