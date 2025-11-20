import React from 'react';
import { Language, PublicRecord } from '../types';

interface PublicRecordDetailProps {
  record: PublicRecord;
  onBack: () => void;
  t: (key: string) => string;
  currentLanguage: Language;
}

export const PublicRecordDetail: React.FC<PublicRecordDetailProps> = ({ record, onBack, t, currentLanguage }) => {
  return (
    <div className="animate-fade-in">
      <button onClick={onBack} className="mb-6 bg-white hover:bg-gray-100 text-text-light font-semibold py-2 px-4 border border-gray-300 rounded-lg shadow-sm transition-colors">
        &larr; {t('module3.backToList')}
      </button>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <header className="p-6 md:p-8 bg-gray-50 border-b">
          <p className="text-sm font-semibold text-secondary">{t('search.resultTypes.record')}</p>
          <h2 className="text-3xl font-bold text-primary">{record.title[currentLanguage]}</h2>
        </header>

        <div className="p-6 md:p-8">
          <h3 className="text-xl font-bold text-primary mb-3">Contenu du Document</h3>
          <p className="text-text-light leading-relaxed whitespace-pre-wrap">{record.content[currentLanguage]}</p>
        </div>
      </div>
    </div>
  );
};
