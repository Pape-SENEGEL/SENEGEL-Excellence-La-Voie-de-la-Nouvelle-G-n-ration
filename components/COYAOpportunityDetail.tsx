import React from 'react';
import { Language, COYAOpportunity } from '../types';
import { AIApplicationHelper } from './AIApplicationHelper';

interface COYAOpportunityDetailProps {
  opportunity: COYAOpportunity;
  onBack: () => void;
  t: (key: string) => any;
  currentLanguage: Language;
  openModal: (title: string, content: React.ReactNode) => void;
}

export const COYAOpportunityDetail: React.FC<COYAOpportunityDetailProps> = ({ opportunity, onBack, t, currentLanguage, openModal }) => {
  
  const handleApply = () => {
    openModal(t('coya.aiHelper.title'), <AIApplicationHelper opportunity={opportunity} t={t} currentLanguage={currentLanguage} />);
  }

  const typeColors = {
      Training: 'bg-blue-100 text-blue-800',
      Job: 'bg-green-100 text-green-800',
      Funding: 'bg-yellow-100 text-yellow-800',
  };

  return (
    <div className="animate-fade-in">
      <button onClick={onBack} className="mb-6 bg-white hover:bg-gray-100 text-text-light font-semibold py-2 px-4 border border-gray-300 rounded-lg shadow-sm transition-colors">
        &larr; {t('coya.title')}
      </button>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <header className="p-6 md:p-8 bg-gray-50 border-b">
          <p className={`inline-block px-3 py-1 text-sm font-semibold rounded-full mb-3 ${typeColors[opportunity.type]}`}>{opportunity.typeLabel[currentLanguage]}</p>
          <h2 className="text-3xl font-bold text-primary">{opportunity.title[currentLanguage]}</h2>
          <p className="text-md text-text-light font-semibold">{opportunity.organization}</p>
        </header>
        
        <div className="p-6 md:p-8">
            <h3 className="text-xl font-bold text-primary mb-3">Description</h3>
            <p className="text-text-light leading-relaxed whitespace-pre-wrap">{opportunity.description[currentLanguage]}</p>

            <div className="mt-6 border-t pt-6">
                <h3 className="text-xl font-bold text-primary mb-3">{t('coya.targetAudience')}</h3>
                <p className="text-text-light">{opportunity.targetAudience[currentLanguage]}</p>
            </div>
            
             <div className="mt-8 text-center">
                <button onClick={handleApply} className="bg-secondary text-primary font-bold py-3 px-8 rounded-lg hover:opacity-90 transition-opacity shadow-lg">
                    {t('coya.applyNow')}
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};