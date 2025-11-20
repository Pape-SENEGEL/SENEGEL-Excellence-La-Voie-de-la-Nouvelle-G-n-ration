import React from 'react';
import { SearchResult, Language, Leader, LearningModule, PublicRecord } from '../types';

interface SearchResultsProps {
    results: SearchResult[];
    onResultClick: (result: SearchResult) => void;
    currentLanguage: Language;
    t: (key: string) => any;
}

const getResultTitle = (item: SearchResult['item'], type: SearchResult['type'], lang: Language): string => {
    if (type === 'leader') {
        return (item as Leader).name;
    }
    return (item as LearningModule | PublicRecord).title[lang];
}

export const SearchResults: React.FC<SearchResultsProps> = ({ results, onResultClick, currentLanguage, t }) => {
    if (results.length === 0) {
        return (
            <div className="absolute top-full mt-2 w-full md:w-80 bg-white rounded-md shadow-lg p-4 text-center text-gray-500">
                {t('search.noResults')}
            </div>
        );
    }

    const resultTypeLabels: {[key: string]: string} = t('search.resultTypes');
    const resultTypeIcons: {[key: string]: string} = {
        leader: '👤',
        module: '🎓',
        record: '📄',
    };

    return (
        <div className="absolute top-full mt-2 w-full md:w-80 bg-white rounded-md shadow-lg max-h-96 overflow-y-auto z-30">
            <ul className="divide-y divide-gray-100">
                {results.map((result, index) => (
                    <li key={`${result.type}-${index}`}>
                        <button
                            onClick={() => onResultClick(result)}
                            className="w-full text-left p-3 hover:bg-gray-50 transition-colors"
                        >
                            <p className="text-xs font-semibold text-primary uppercase">{resultTypeLabels[result.type]}</p>
                            <div className="flex items-center space-x-2 mt-1">
                                <span className="text-lg" aria-hidden="true">{resultTypeIcons[result.type]}</span>
                                <p className="text-sm text-text-main font-medium">{getResultTitle(result.item, result.type, currentLanguage)}</p>
                            </div>
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};