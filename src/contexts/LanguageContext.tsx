import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import enTranslations from '../locales/en.json';
import siTranslations from '../locales/si.json';

// Define the shape of the context
interface LanguageContextType {
  language: 'en' | 'si';
  t: (key: string) => string;
  toggleLanguage: () => void;
  setLanguage: (language: 'en' | 'si') => void;
}

// Define a more flexible type for translations that allows string indexing and arrays
type TranslationValue = string | TranslationObject | TranslationValue[];
type TranslationObject = {
  [key: string]: TranslationValue;
};

// Type assertion for translation files
const translations = {
  en: enTranslations as unknown as TranslationObject,
  si: siTranslations as unknown as TranslationObject,
};

// Create the context with a default value
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Custom hook to use the language context
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Provider component
export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<'en' | 'si'>(() => {
    const storedLang = localStorage.getItem('language');
    // Default to Sinhala ('si') if no language is stored or if the stored value is invalid
    return (storedLang === 'en' || storedLang === 'si') ? storedLang : 'si';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prevLang) => (prevLang === 'en' ? 'si' : 'en'));
  };

  const getNestedValue = (obj: any, keys: string[]): any => {
    let current = obj;
    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = current[key];
      } else {
        return undefined;
      }
    }
    return current;
  };

  const t = (key: string): string => {
    // Try to get the translation for the current language
    const langData = translations[language];
    if (!langData) return key;
    
    // First try direct access (for root level keys)
    const directValue = langData[key];
    if (typeof directValue === 'string') {
      return directValue;
    }
    
    // Then try nested access with dot notation
    const keys = key.split('.');
    const value = getNestedValue(langData, keys);
    
    // If we found a string, return it, otherwise return the key
    if (typeof value === 'string') {
      return value;
    }
    
    // If it's an array, join it with spaces (or handle as needed)
    if (Array.isArray(value)) {
      return value.join(' ');
    }
    
    // For objects, try to find a 'default' or 'text' property, or stringify
    if (value && typeof value === 'object') {
      return (value as any).default || (value as any).text || JSON.stringify(value);
    }
    
    // If we can't find anything useful, return the key
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, t, toggleLanguage, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};