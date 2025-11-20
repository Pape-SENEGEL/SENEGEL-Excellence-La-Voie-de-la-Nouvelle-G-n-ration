import React from 'react';
import { Language, LSEGEntity } from '../types';

interface LSEGEntityDetailProps {
  entity: LSEGEntity;
  onBack: () => void;
  t: (key: string) => string;
  currentLanguage: Language;
}

export const LSEGEntityDetail: React.FC<LSEGEntityDetailProps> = ({ entity, onBack, t, currentLanguage }) => {

  const handlePlaceholderClick = (e: React.MouseEvent) => {
    e.preventDefault();
    alert('This is a placeholder link for downloading an official report.');
  }

  return (
    <div className="animate-fade-in">
      <button onClick={onBack} className="mb-6 bg-white hover:bg-gray-100 text-text-light font-semibold py-2 px-4 border border-gray-300 rounded-lg shadow-sm transition-colors">
        &larr; {t('lseg.title')}
      </button>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <header className="p-6 md:p-8 bg-gray-50 border-b">
          <p className="text-sm font-semibold text-secondary">{entity.type[currentLanguage]}</p>
          <h2 className="text-3xl font-bold text-primary">{entity.name[currentLanguage]}</h2>
          {entity.status === 'Awarded' && entity.awardDate && (
             <p className="text-xs text-gray-500 mt-1">{t('lseg.awardedOn')} {new Date(entity.awardDate).toLocaleDateString(currentLanguage)}</p>
          )}
        </header>

        <div className="p-6 md:p-8 grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
                {entity.status === 'Awarded' && entity.achievements && (
                     <div>
                        <h3 className="text-xl font-bold text-primary mb-3">{t('lseg.keyAchievements')}</h3>
                        <ul className="list-disc list-inside space-y-2 text-text-light">
                            {entity.achievements[currentLanguage].map((ach, index) => <li key={index}>{ach}</li>)}
                        </ul>
                    </div>
                )}
                 {entity.status === 'Candidate' && entity.justification && (
                     <div>
                        <h3 className="text-xl font-bold text-primary mb-3">{t('lseg.justification')}</h3>
                        <p className="text-text-light italic">"{entity.justification[currentLanguage]}"</p>
                    </div>
                )}
                <div>
                     <h3 className="text-xl font-bold text-primary mb-3">Rapports Officiels</h3>
                     <ul className="list-disc list-inside space-y-2 text-blue-600">
                        <li><a href="#" onClick={handlePlaceholderClick} className="hover:underline">Rapport d'activité 2023</a></li>
                        <li><a href="#" onClick={handlePlaceholderClick} className="hover:underline">Audit de transparence financière</a></li>
                    </ul>
                </div>
            </div>
            <aside className="md:col-span-1 space-y-4 text-center bg-gray-50 p-6 rounded-lg">
                 {entity.status === 'Awarded' && entity.score && (
                     <div>
                        <p className="text-5xl font-bold text-senegal-green">{entity.score}</p>
                        <p className="text-sm font-semibold text-text-light">Score Officiel LSEG</p>
                    </div>
                )}
                 {entity.status === 'Candidate' && entity.userScore && (
                     <div>
                        <p className="text-5xl font-bold text-primary">{entity.userScore}</p>
                        <p className="text-sm font-semibold text-text-light">{t('lseg.userScore')}</p>
                    </div>
                )}
                 {entity.status === 'Candidate' && entity.nominationCount && (
                     <div className="border-t pt-4">
                        <p className="text-5xl font-bold text-gray-600">{entity.nominationCount}</p>
                        <p className="text-sm font-semibold text-text-light">{t('lseg.nominations')}</p>
                    </div>
                )}
                <div className="border-t pt-4">
                     <button onClick={() => alert("Rating action placeholder")} className="w-full bg-primary text-white font-bold py-3 px-4 rounded-md hover:bg-green-800 transition-colors">
                        {t('lseg.rateAction')}
                    </button>
                </div>
            </aside>
        </div>
      </div>
    </div>
  );
};