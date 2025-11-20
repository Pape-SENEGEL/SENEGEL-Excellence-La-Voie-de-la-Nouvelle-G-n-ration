import React from 'react';
import { Language, SearchResult } from '../types';
import { SearchResults } from './SearchResults';

interface HeaderProps {
  t: (key: string) => string;
  setLanguage: (lang: Language) => void;
  currentLanguage: Language;
  isLoggedIn: boolean;
  onLogout: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  searchResults: SearchResult[];
  isSearchFocused: boolean;
  setIsSearchFocused: (isFocused: boolean) => void;
  onSearchResultClick: (result: SearchResult) => void;
}

const LanguageButton: React.FC<{
    lang: Language;
    currentLanguage: Language;
    onClick: (lang: Language) => void;
    children: React.ReactNode;
}> = ({ lang, currentLanguage, onClick, children }) => {
    const isActive = lang === currentLanguage;
    return (
        <button
            onClick={() => onClick(lang)}
            className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors duration-200 ${
                isActive
                    ? 'bg-senegal-yellow text-primary shadow'
                    : 'bg-white text-text-light hover:bg-gray-100'
            }`}
        >
            {children}
        </button>
    );
};

export const Header: React.FC<HeaderProps> = ({ 
    t, 
    setLanguage, 
    currentLanguage, 
    isLoggedIn, 
    onLogout,
    searchQuery,
    setSearchQuery,
    searchResults,
    isSearchFocused,
    setIsSearchFocused,
    onSearchResultClick
}) => {
  return (
    <header className="bg-primary text-white p-4 shadow-lg sticky top-0 z-30">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <h1 className="text-xl md:text-2xl font-bold text-senegal-yellow">{t('appName')}</h1>
          <p className="text-xs md:text-sm opacity-90 ml-4 hidden md:block">{t('tagline')}</p>
        </div>
        <div className="flex items-center space-x-4">
            {isLoggedIn && (
                 <div className="relative flex-grow max-w-xs hidden md:block">
                    <input
                        type="search"
                        placeholder={t('search.placeholder')}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onFocus={() => setIsSearchFocused(true)}
                        onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                        className="w-full px-4 py-2 text-sm text-gray-800 bg-white rounded-full focus:outline-none focus:ring-2 focus:ring-senegal-yellow"
                    />
                    {isSearchFocused && searchQuery && (
                        <SearchResults
                        results={searchResults}
                        onResultClick={onSearchResultClick}
                        currentLanguage={currentLanguage}
                        t={t}
                        />
                    )}
                </div>
            )}
            <div className="flex items-center space-x-2 bg-white/20 p-1 rounded-full">
                <LanguageButton lang="fr" currentLanguage={currentLanguage} onClick={setLanguage}>FR</LanguageButton>
                <LanguageButton lang="en" currentLanguage={currentLanguage} onClick={setLanguage}>EN</LanguageButton>
                <LanguageButton lang="wo" currentLanguage={currentLanguage} onClick={setLanguage}>WO</LanguageButton>
            </div>
            {isLoggedIn && (
                <button
                    onClick={onLogout}
                    className="hidden md:block bg-senegal-red text-white text-sm font-bold py-2 px-4 rounded-full hover:opacity-90 transition-opacity"
                >
                    {t('dashboard.logout')}
                </button>
            )}
        </div>
      </div>
    </header>
  );
};