import React, { useState } from 'react';
import { articlesOfConviction, ConvictionArticle } from '../data/articlesOfConviction';
import { Language } from '../types';

interface Module5Props {
  t: (key: string) => string;
  currentLanguage: Language;
}

const AccordionItem: React.FC<{
    article: ConvictionArticle;
    isOpen: boolean;
    onClick: () => void;
    currentLanguage: Language;
}> = ({ article, isOpen, onClick, currentLanguage }) => {
    return (
        <div className="border-b border-gray-200">
            <h2>
                <button
                    type="button"
                    className="flex justify-between items-center w-full p-5 font-medium text-left text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-yellow-200"
                    onClick={onClick}
                    aria-expanded={isOpen}
                    aria-controls={`accordion-body-${article.id}`}
                >
                    <span className="text-lg text-primary">{article.title[currentLanguage]}</span>
                    <svg
                        className={`w-6 h-6 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            fillRule="evenodd"
                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                            clipRule="evenodd"
                        ></path>
                    </svg>
                </button>
            </h2>
            <div
                id={`accordion-body-${article.id}`}
                className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-screen' : 'max-h-0'} overflow-hidden`}
            >
                <div className="p-5 border-t-0 border-gray-200 bg-white">
                     <p className="mb-2 text-sm italic text-gray-500">{article.principle[currentLanguage]}</p>
                    <p 
                        className="text-gray-600 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: article.belief[currentLanguage] }}
                    />
                </div>
            </div>
        </div>
    );
};

export const Module5_Conviction: React.FC<Module5Props> = ({ t, currentLanguage }) => {
    const [openId, setOpenId] = useState<number | null>(1); // Default to first item open

    const handleToggle = (id: number) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-text-main mb-2">{t('modules.conviction')}</h2>
            <p className="text-md text-text-light mb-6">{t('module5.title')}</p>
            <div id="accordion-example" className="bg-gray-50 rounded-lg shadow-md overflow-hidden">
                {articlesOfConviction.map((article) => (
                    <AccordionItem
                        key={article.id}
                        article={article}
                        isOpen={openId === article.id}
                        onClick={() => handleToggle(article.id)}
                        currentLanguage={currentLanguage}
                    />
                ))}
            </div>
        </div>
    );
};