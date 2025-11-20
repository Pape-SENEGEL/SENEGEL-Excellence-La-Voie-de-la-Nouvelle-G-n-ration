import React, { useState } from 'react';
import { coyaOpportunities } from '../data/mockData';
import { Language, COYAOpportunity } from '../types';
import { Card } from './common/Card';

type OpportunityType = 'All' | 'Training' | 'Job' | 'Funding';
type FormOpportunityType = 'Training' | 'Job' | 'Funding';


interface Module12Props {
  t: (key: string) => string;
  currentLanguage: Language;
  openModal: (title: string, content: React.ReactNode) => void;
  closeModal: () => void;
  onViewDetail: (opportunity: COYAOpportunity) => void;
}

const FilterButton: React.FC<{label: string, isActive: boolean, onClick: () => void}> = ({ label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors ${isActive ? 'bg-primary text-white shadow' : 'bg-gray-200 text-text-light hover:bg-gray-300'}`}
    >
        {label}
    </button>
);

export const Module12_COYA: React.FC<Module12Props> = ({ t, currentLanguage, openModal, closeModal, onViewDetail }) => {
    const [filter, setFilter] = useState<OpportunityType>('All');

    const filteredOpportunities = coyaOpportunities.filter(op => filter === 'All' || op.type === filter);

    const handleContribute = () => {
        const ContributionForm = () => {
            const [submitted, setSubmitted] = useState(false);
            const [type, setType] = useState<FormOpportunityType>('Training');

            const handleSubmit = (e: React.FormEvent) => {
                e.preventDefault();
                setSubmitted(true);
                setTimeout(() => closeModal(), 2000);
            };

            return (
                 <form onSubmit={handleSubmit} className="space-y-4">
                    {submitted ? (
                         <p className="text-center text-senegal-green font-bold p-4 bg-green-50 rounded-lg">✔️ {t('coya.contributionSuccess')}</p>
                    ) : (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-text-light mb-1">{t('coya.opportunityTitle')}</label>
                                <input type="text" required className="w-full p-2 border border-gray-300 rounded-md" />
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-text-light mb-1">{t('coya.opportunityType')}</label>
                                <select value={type} onChange={(e) => setType(e.target.value as FormOpportunityType)} className="w-full p-2 border border-gray-300 rounded-md bg-white">
                                    <option value="Training">{t('coya.filterTraining')}</option>
                                    <option value="Job">{t('coya.filterJob')}</option>
                                    <option value="Funding">{t('coya.filterFunding')}</option>
                                </select>
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-text-light mb-1">{t('coya.organizationName')}</label>
                                <input type="text" required className="w-full p-2 border border-gray-300 rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-light mb-1">{t('coya.opportunityDescription')}</label>
                                <textarea rows={4} required className="w-full p-2 border border-gray-300 rounded-md" />
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-text-light mb-1">{t('coya.targetAudienceLabel')}</label>
                                <input type="text" required className="w-full p-2 border border-gray-300 rounded-md" />
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-text-light mb-1">{t('coya.applicationLinkLabel')}</label>
                                <input type="url" required className="w-full p-2 border border-gray-300 rounded-md" placeholder="https://..." />
                            </div>
                            <button type="submit" className="w-full bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-green-800 transition-colors">
                                {t('coya.submitOpportunity')}
                            </button>
                        </>
                    )}
                 </form>
            );
        };
        openModal(t('coya.contributeTitle'), <ContributionForm />);
    }
    
    const typeColors = {
        Training: 'bg-blue-100 text-blue-800',
        Job: 'bg-green-100 text-green-800',
        Funding: 'bg-yellow-100 text-yellow-800',
    };

    return (
        <div className="animate-fade-in space-y-8">
            <div>
                <h2 className="text-3xl font-bold text-primary mb-2">{t('coya.title')}</h2>
                <p className="text-md text-text-light max-w-3xl">{t('coya.description')}</p>
            </div>

            <Card title="Explorer les Opportunités">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div className="flex flex-wrap gap-2">
                        <FilterButton label={t('coya.filterAll')} isActive={filter === 'All'} onClick={() => setFilter('All')} />
                        <FilterButton label={t('coya.filterTraining')} isActive={filter === 'Training'} onClick={() => setFilter('Training')} />
                        <FilterButton label={t('coya.filterJob')} isActive={filter === 'Job'} onClick={() => setFilter('Job')} />
                        <FilterButton label={t('coya.filterFunding')} isActive={filter === 'Funding'} onClick={() => setFilter('Funding')} />
                    </div>
                     <button onClick={handleContribute} className="bg-secondary text-primary font-bold py-2 px-4 rounded-md hover:opacity-90 transition-opacity shadow text-sm">
                        + {t('coya.contributeAction')}
                    </button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredOpportunities.map(op => (
                        <div key={op.id} onClick={() => onViewDetail(op)} className="bg-white rounded-lg shadow-md border flex flex-col animate-fade-in-up cursor-pointer transition-transform duration-200 hover:scale-105">
                            <div className="p-5 flex-1">
                                <p className={`inline-block px-3 py-1 text-xs font-semibold rounded-full mb-2 ${typeColors[op.type]}`}>{op.typeLabel[currentLanguage]}</p>
                                <h4 className="font-bold text-text-main mb-1">{op.title[currentLanguage]}</h4>
                                <p className="text-xs text-text-light font-semibold">{op.organization}</p>
                                <p className="text-sm text-text-light mt-2">{op.description[currentLanguage].substring(0, 100)}...</p>
                            </div>
                            <div className="bg-gray-50 p-4 mt-auto">
                                <span className="block w-full text-center bg-gray-200 text-text-main font-bold py-2 px-3 rounded-md text-sm">
                                    {t('coya.learnMore')}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};
