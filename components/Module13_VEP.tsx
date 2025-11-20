import React, { useState } from 'react';
import { vepNominees } from '../data/mockData';
import { Language, VEPNominee } from '../types';
import { Card } from './common/Card';

interface Module13Props {
  t: (key: string) => string;
  currentLanguage: Language;
  openModal: (title: string, content: React.ReactNode) => void;
  closeModal: () => void;
  onViewDetail: (nominee: VEPNominee) => void;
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

export const Module13_VEP: React.FC<Module13Props> = ({ t, currentLanguage, openModal, closeModal, onViewDetail }) => {
    const [activeTab, setActiveTab] = useState<'winners' | 'nominees'>('winners');
    
    const winners = vepNominees.filter(n => n.status === 'Winner');
    const nominees = vepNominees.filter(n => n.status === 'Nominee');

    const handleSubmitNomination = (e: React.FormEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        // In a real app, you would handle the form data
        closeModal();
        alert(t('vep.nominationSuccess'));
    };

    const handleOpenNominationModal = () => {
        const NominationForm = () => (
             <form onSubmit={handleSubmitNomination} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-text-light mb-1" htmlFor="nominee-name">{t('vep.nomineeName')}</label>
                    <input id="nominee-name" type="text" className="w-full p-2 border border-gray-300 rounded-md" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-text-light mb-1" htmlFor="nominee-story">{t('vep.nomineeStory')}</label>
                    <textarea id="nominee-story" rows={5} className="w-full p-2 border border-gray-300 rounded-md" required />
                </div>
                <button type="submit" className="w-full bg-primary text-white font-bold py-3 px-4 rounded-md hover:bg-green-800 transition-colors">
                    {t('vep.nominateButton')}
                </button>
            </form>
        );
        openModal(t('vep.nominateTitle'), <NominationForm />);
    };
    
    const handleRate = (e: React.MouseEvent, nominee: VEPNominee) => {
        e.stopPropagation();
        const RatingForm = () => {
            const [scores, setScores] = useState({ compassion: 50, integrity: 50, communityDedication: 50 });
            const [submitted, setSubmitted] = useState(false);

            const handleSliderChange = (criterion: keyof typeof scores, value: string) => {
                setScores(prev => ({ ...prev, [criterion]: parseInt(value, 10) }));
            };

            const handleSubmit = (e: React.FormEvent) => {
                e.preventDefault();
                setSubmitted(true);
                setTimeout(() => closeModal(), 2000);
            };

            return (
                 <form onSubmit={handleSubmit} className="space-y-4">
                    {submitted ? (
                         <p className="text-center text-senegal-green font-bold p-4 bg-green-50 rounded-lg">✔️ {t('vep.ratingSuccess')}</p>
                    ) : (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-text-light mb-1">{t('vep.compassionScore')}: <b className="text-primary">{scores.compassion}</b></label>
                                <input type="range" min="0" max="100" value={scores.compassion} onChange={e => handleSliderChange('compassion', e.target.value)} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-senegal-yellow" />
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-text-light mb-1">{t('vep.integrityScore')}: <b className="text-primary">{scores.integrity}</b></label>
                                <input type="range" min="0" max="100" value={scores.integrity} onChange={e => handleSliderChange('integrity', e.target.value)} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-senegal-yellow" />
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-text-light mb-1">{t('vep.communityDedicationScore')}: <b className="text-primary">{scores.communityDedication}</b></label>
                                <input type="range" min="0" max="100" value={scores.communityDedication} onChange={e => handleSliderChange('communityDedication', e.target.value)} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-senegal-yellow" />
                            </div>
                         <button type="submit" className="w-full bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-green-800 transition-colors">
                            {t('vep.submitRating')}
                        </button>
                        </>
                    )}
                 </form>
            );
        };
         openModal(`${t('vep.ratingTitle')}: ${nominee.name}`, <RatingForm />);
    }

    return (
        <div className="animate-fade-in space-y-8">
            <div>
                <h2 className="text-3xl font-bold text-primary mb-2">{t('vep.title')}</h2>
                <p className="text-md text-text-light max-w-3xl">{t('vep.description')}</p>
            </div>

            <div className="bg-white rounded-lg shadow-md">
                <div className="border-b border-gray-200 flex justify-between items-center px-6">
                    <div>
                        <TabButton label={`🏆 ${t('vep.tabWinners')}`} isActive={activeTab === 'winners'} onClick={() => setActiveTab('winners')} />
                        <TabButton label={`🗳️ ${t('vep.tabNominees')}`} isActive={activeTab === 'nominees'} onClick={() => setActiveTab('nominees')} />
                    </div>
                     <button onClick={handleOpenNominationModal} className="bg-secondary text-primary font-bold py-2 px-4 rounded-md hover:opacity-90 transition-opacity shadow text-sm">
                        + {t('vep.nominateButton')}
                    </button>
                </div>

                <div className="p-6">
                    {activeTab === 'winners' && (
                        <div className="space-y-4 animate-fade-in">
                            {winners.map(winner => (
                                <div key={winner.id} onClick={() => onViewDetail(winner)} className="flex items-center space-x-4 p-4 bg-yellow-50 rounded-lg border-l-4 border-senegal-yellow cursor-pointer transition-transform duration-200 hover:scale-[1.02]">
                                    <img src={winner.avatarUrl} alt={winner.name} className="w-16 h-16 rounded-full" />
                                    <div className="flex-1">
                                        <h4 className="font-bold text-lg text-text-main">{winner.name}</h4>
                                        <p className="text-sm font-semibold text-secondary">{winner.category[currentLanguage]}</p>
                                    </div>
                                    <span className="bg-white text-sm text-text-main font-semibold py-2 px-4 rounded-full shadow-sm">
                                        {t('vep.readStory')}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                     {activeTab === 'nominees' && (
                        <div className="space-y-6 animate-fade-in">
                            {nominees.map(nominee => (
                                 <div key={nominee.id} onClick={() => onViewDetail(nominee)} className="bg-white p-5 rounded-lg shadow border cursor-pointer transition-transform duration-200 hover:scale-[1.02]">
                                     <div className="flex flex-col md:flex-row md:justify-between">
                                         <div className="flex items-center space-x-4">
                                            <img src={nominee.avatarUrl} alt={nominee.name} className="w-20 h-20 rounded-full" />
                                            <div>
                                                <h4 className="text-xl font-bold text-text-main">{nominee.name}</h4>
                                                <p className="text-sm font-semibold text-gray-500">{nominee.category[currentLanguage]}</p>
                                                <p className="text-sm text-text-light mt-2 italic">"{nominee.story[currentLanguage].substring(0, 100)}..."</p>
                                            </div>
                                         </div>
                                         <div className="flex items-center space-x-6 mt-4 md:mt-0 md:ml-6">
                                            <div className="text-center">
                                                <p className="text-3xl font-bold text-primary">{nominee.userScore}</p>
                                                <p className="text-xs font-semibold text-text-light">{t('vep.userScore')}</p>
                                            </div>
                                             <div className="text-center">
                                                <p className="text-3xl font-bold text-gray-600">{nominee.ratingCount}</p>
                                                <p className="text-xs font-semibold text-text-light">{t('vep.ratings')}</p>
                                            </div>
                                         </div>
                                     </div>
                                     <div className="mt-4 border-t pt-4 text-right">
                                         <button onClick={(e) => handleRate(e, nominee)} className="bg-primary text-white font-bold py-2 px-6 rounded-full hover:bg-green-800 transition-colors text-sm">
                                             {t('vep.rateAction')}
                                         </button>
                                     </div>
                                 </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
