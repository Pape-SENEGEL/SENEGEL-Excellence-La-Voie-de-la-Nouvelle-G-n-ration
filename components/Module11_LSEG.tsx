import React, { useState, useMemo } from 'react';
import { lsegEntities } from '../data/mockData';
import { Language, LSEGEntity, Module } from '../types';
import { Card } from './common/Card';

interface Module11Props {
  t: (key: string) => string;
  currentLanguage: Language;
  openModal: (title: string, content: React.ReactNode) => void;
  closeModal: () => void;
  setActiveModule: (module: Module) => void;
  onViewDetail: (entity: LSEGEntity) => void;
}

const TabButton: React.FC<{
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`py-3 px-6 text-sm font-bold transition-all duration-300 border-b-2 ${
            isActive
                ? 'border-primary text-primary'
                : 'border-transparent text-text-light hover:border-gray-300 hover:text-text-main'
        }`}
    >
        {label}
    </button>
);

export const Module11_LSEG: React.FC<Module11Props> = ({ t, currentLanguage, openModal, closeModal, setActiveModule, onViewDetail }) => {
    const [activeTab, setActiveTab] = useState<'winners' | 'candidates'>('winners');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOption, setSortOption] = useState<'scoreDesc' | 'scoreAsc' | 'userScoreDesc' | 'nominationsDesc' | 'nameAsc' | 'nameDesc'>('scoreDesc');


    const handleNominate = () => {
        const NominationForm = () => {
            const [submitted, setSubmitted] = useState(false);
            const handleSubmit = (e: React.FormEvent) => {
                e.preventDefault();
                setSubmitted(true);
                setTimeout(() => {
                    closeModal();
                }, 2000);
            };
            return (
                <form onSubmit={handleSubmit} className="space-y-4">
                    {submitted ? (
                         <p className="text-center text-senegal-green font-bold p-4 bg-green-50 rounded-lg">✔️ {t('lseg.nominationSuccess')}</p>
                    ) : (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-text-light mb-1" htmlFor="entity-name">{t('lseg.entityName')}</label>
                                <input id="entity-name" type="text" required className="w-full p-2 border border-gray-300 rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-light mb-1" htmlFor="entity-type">{t('lseg.entityType')}</label>
                                <input id="entity-type" type="text" required className="w-full p-2 border border-gray-300 rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-light mb-1" htmlFor="justification">{t('lseg.justification')}</label>
                                <textarea id="justification" rows={4} required className="w-full p-2 border border-gray-300 rounded-md" />
                            </div>
                            <button type="submit" className="w-full bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-green-800 transition-colors">
                                {t('lseg.submitNomination')}
                            </button>
                        </>
                    )}
                </form>
            );
        };
        openModal(t('lseg.nominateTitle'), <NominationForm />);
    };
    
    const handleRate = (entity: LSEGEntity) => {
        const RatingForm = () => {
            const [scores, setScores] = useState({ transparency: 50, competence: 50, citizenship: 50 });
            const [submitted, setSubmitted] = useState(false);

            const handleSliderChange = (criterion: keyof typeof scores, value: string) => {
                setScores(prev => ({ ...prev, [criterion]: parseInt(value, 10) }));
            };

            const handleSubmit = (e: React.FormEvent) => {
                e.preventDefault();
                setSubmitted(true);
            };
            
            const handleViewProfile = () => {
                closeModal();
                setActiveModule('dashboard');
            }

            return (
                 <form onSubmit={handleSubmit} className="space-y-4">
                    {submitted ? (
                         <div className="text-center p-4">
                            <p className="text-senegal-green font-bold text-lg">✔️ {t('lseg.ratingSuccess')}</p>
                            <button 
                                type="button" 
                                onClick={handleViewProfile}
                                className="mt-4 bg-secondary text-primary font-bold py-2 px-4 rounded-md hover:opacity-90 transition-opacity"
                            >
                                {t('lseg.ratingSuccessLink')}
                            </button>
                         </div>
                    ) : (
                        <>
                        {(['transparency', 'competence', 'citizenship'] as const).map(criterion => (
                            <div key={criterion}>
                                <label className="block text-sm font-medium text-text-light mb-1">{t(`lseg.${criterion}Score`)}: <b className="text-primary">{scores[criterion]}</b></label>
                                <input type="range" min="0" max="100" value={scores[criterion]} onChange={e => handleSliderChange(criterion, e.target.value)} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-senegal-yellow" />
                            </div>
                        ))}
                         <button type="submit" className="w-full bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-green-800 transition-colors">
                            {t('lseg.submitRating')}
                        </button>
                        </>
                    )}
                 </form>
            );
        };
         openModal(`${t('lseg.ratingTitle')}: ${entity.name[currentLanguage]}`, <RatingForm />);
    }

    const displayedEntities = useMemo(() => {
        const sourceList = activeTab === 'winners' 
            ? lsegEntities.filter(e => e.status === 'Awarded')
            : lsegEntities.filter(e => e.status === 'Candidate');

        let filtered = sourceList;

        if (searchTerm) {
            filtered = sourceList.filter(e => 
                e.name[currentLanguage].toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        let sorted = [...filtered];
        
        switch (sortOption) {
            case 'scoreDesc':
                sorted.sort((a, b) => (b.score || 0) - (a.score || 0));
                break;
            case 'scoreAsc':
                sorted.sort((a, b) => (a.score || 0) - (b.score || 0));
                break;
            case 'userScoreDesc':
                sorted.sort((a, b) => (b.userScore || 0) - (a.userScore || 0));
                break;
            case 'nominationsDesc':
                 sorted.sort((a, b) => (b.nominationCount || 0) - (a.nominationCount || 0));
                break;
            case 'nameAsc':
                sorted.sort((a, b) => a.name[currentLanguage].localeCompare(b.name[currentLanguage]));
                break;
            case 'nameDesc':
                sorted.sort((a, b) => b.name[currentLanguage].localeCompare(a.name[currentLanguage]));
                break;
            default:
                break;
        }

        return sorted;

    }, [activeTab, searchTerm, sortOption, currentLanguage]);

    const handleTabChange = (tab: 'winners' | 'candidates') => {
        setActiveTab(tab);
        setSearchTerm('');
        setSortOption(tab === 'winners' ? 'scoreDesc' : 'userScoreDesc'); 
    };

    const renderFilters = () => (
        <div className="p-4 bg-gray-50 flex flex-col md:flex-row gap-4 items-center rounded-t-lg">
            <input 
                type="text"
                placeholder={t('lseg.filterByNamePlaceholder')}
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full md:w-1/3 p-2 border border-gray-300 rounded-md"
            />
            <div className="w-full md:w-auto flex items-center gap-2">
                <label className="text-sm font-medium text-text-light flex-shrink-0">{t('lseg.sortBy')}:</label>
                <select 
                    value={sortOption} 
                    onChange={e => setSortOption(e.target.value as any)}
                    className="w-full md:w-auto p-2 border border-gray-300 rounded-md bg-white"
                >
                    {activeTab === 'winners' ? (
                        <>
                            <option value="scoreDesc">{t('lseg.sortOptions.scoreDesc')}</option>
                            <option value="scoreAsc">{t('lseg.sortOptions.scoreAsc')}</option>
                        </>
                    ) : (
                        <>
                            <option value="userScoreDesc">{t('lseg.sortOptions.userScoreDesc')}</option>
                            <option value="nominationsDesc">{t('lseg.sortOptions.nominationsDesc')}</option>
                        </>
                    )}
                    <option value="nameAsc">{t('lseg.sortOptions.nameAsc')}</option>
                    <option value="nameDesc">{t('lseg.sortOptions.nameDesc')}</option>
                </select>
            </div>
        </div>
    );

    return (
        <div className="animate-fade-in space-y-8">
            <div>
                <h2 className="text-3xl font-bold text-primary mb-2">{t('lseg.title')}</h2>
                <p className="text-md text-text-light max-w-3xl">{t('lseg.description')}</p>
            </div>

            <div className="bg-white rounded-lg shadow-md">
                <div className="border-b border-gray-200 flex justify-between items-center">
                    <div>
                        <TabButton label={`🏅 ${t('lseg.tabWinners')}`} isActive={activeTab === 'winners'} onClick={() => handleTabChange('winners')} />
                        <TabButton label={`🗳️ ${t('lseg.tabCandidates')}`} isActive={activeTab === 'candidates'} onClick={() => handleTabChange('candidates')} />
                    </div>
                     {activeTab === 'candidates' && (
                        <div className="pr-6">
                            <button onClick={handleNominate} className="bg-secondary text-primary font-bold py-2 px-4 rounded-md hover:opacity-90 transition-opacity shadow text-sm">
                                + {t('lseg.nominateAction')}
                            </button>
                        </div>
                    )}
                </div>

                {renderFilters()}

                <div className="p-6">
                    <div className="space-y-6 animate-fade-in">
                        {displayedEntities.map(entity => (
                             <div key={entity.id} onClick={() => onViewDetail(entity)} className="cursor-pointer transition-transform duration-200 hover:scale-[1.02]">
                             {entity.status === 'Awarded' ? (
                                <div className="bg-gradient-to-r from-green-50 to-yellow-50 p-6 rounded-lg shadow-lg border-l-4 border-primary">
                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                        <div>
                                            <p className="text-sm font-semibold text-secondary">{entity.type[currentLanguage]}</p>
                                            <h4 className="text-2xl font-bold text-primary">{entity.name[currentLanguage]}</h4>
                                            <p className="text-xs text-gray-500 mt-1">{t('lseg.awardedOn')} {new Date(entity.awardDate!).toLocaleDateString(currentLanguage)}</p>
                                        </div>
                                        <div className="flex items-center space-x-3 mt-4 md:mt-0 text-center">
                                            <span className="text-5xl">🏅</span>
                                            <div>
                                                <p className="text-4xl font-bold text-senegal-green">{entity.score}</p>
                                                <p className="text-xs font-semibold text-text-light">Score</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-4 border-t pt-4">
                                        <h5 className="font-semibold text-text-main mb-2">{t('lseg.keyAchievements')}</h5>
                                        <ul className="list-disc list-inside space-y-1 text-sm text-text-light">
                                            {entity.achievements![currentLanguage].slice(0, 2).map((ach, index) => <li key={index}>{ach}</li>)}
                                             {entity.achievements![currentLanguage].length > 2 && <li>...</li>}
                                        </ul>
                                    </div>
                                </div>
                             ) : (
                                <div className="bg-white p-5 rounded-lg shadow border-l-4 border-gray-300">
                                     <div className="flex flex-col md:flex-row md:justify-between">
                                         <div>
                                            <p className="text-sm font-semibold text-gray-500">{entity.type[currentLanguage]}</p>
                                            <h4 className="text-xl font-bold text-text-main">{entity.name[currentLanguage]}</h4>
                                            <p className="text-sm text-text-light mt-2 italic">"{entity.justification![currentLanguage]}"</p>
                                         </div>
                                         <div className="flex items-center space-x-6 mt-4 md:mt-0">
                                            <div className="text-center">
                                                <p className="text-3xl font-bold text-primary">{entity.userScore}</p>
                                                <p className="text-xs font-semibold text-text-light">{t('lseg.userScore')}</p>
                                            </div>
                                             <div className="text-center">
                                                <p className="text-3xl font-bold text-gray-600">{entity.nominationCount}</p>
                                                <p className="text-xs font-semibold text-text-light">{t('lseg.nominations')}</p>
                                            </div>
                                         </div>
                                     </div>
                                     <div className="mt-4 border-t pt-4 text-right">
                                         <button onClick={(e) => { e.stopPropagation(); handleRate(entity); }} className="bg-primary text-white font-bold py-2 px-6 rounded-full hover:bg-green-800 transition-colors text-sm">
                                             {t('lseg.rateAction')}
                                         </button>
                                     </div>
                                 </div>
                             )}
                             </div>
                        ))}
                         {displayedEntities.length === 0 && (
                            <p className="text-center text-text-light py-8">{t('search.noResults')}</p>
                         )}
                    </div>
                </div>
            </div>
        </div>
    );
};
