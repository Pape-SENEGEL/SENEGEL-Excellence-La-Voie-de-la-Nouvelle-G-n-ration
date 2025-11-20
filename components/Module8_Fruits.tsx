import React from 'react';
import { fruitsOfAdherence } from '../data/fruitsOfAdherence';
import { Language, FruitOfAdherence } from '../types';

interface Module8Props {
  t: (key: string) => string;
  currentLanguage: Language;
}

const FruitCard: React.FC<{ fruit: FruitOfAdherence; currentLanguage: Language }> = ({ fruit, currentLanguage }) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
            <div className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                    <span className="text-4xl">{fruit.icon}</span>
                    <div>
                        <h4 className="text-xl font-bold text-primary">{fruit.title[currentLanguage]}</h4>
                        <p className="text-sm font-semibold text-yellow-600">{fruit.subtitle[currentLanguage]}</p>
                    </div>
                </div>
                <p 
                    className="text-text-light leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: fruit.description[currentLanguage] }}
                />
            </div>
            <div className="h-1 bg-gradient-to-r from-yellow-400 to-secondary"></div>
        </div>
    );
};

export const Module8_Fruits: React.FC<Module8Props> = ({ t, currentLanguage }) => {
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-text-main mb-2">{t('modules.fruits')}</h2>
            <p className="text-md text-text-light mb-6">{t('module8.title')}</p>
            <div className="grid md:grid-cols-2 gap-8">
                {fruitsOfAdherence.map((fruit) => (
                    <FruitCard
                        key={fruit.id}
                        fruit={fruit}
                        currentLanguage={currentLanguage}
                    />
                ))}
            </div>
        </div>
    );
};
