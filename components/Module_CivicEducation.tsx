import React, { useState } from 'react';
import { pillarsOfAction } from '../data/pillarsOfAction';
import { commandments } from '../data/commandments';
import { Language, PillarOfAction, Commandment, Module } from '../types';
import { CyclicalTrainingDiagram } from './CyclicalTrainingDiagram';
import { Card } from './common/Card';

interface Module_CivicEducationProps {
  t: (key: string) => any;
  currentLanguage: Language;
  setActiveModule: (module: Module) => void;
}

type ActiveTab = 'pillars' | 'commandments';

const TabButton: React.FC<{ label: string; isActive: boolean; onClick: () => void }> = ({ label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex-1 py-3 px-4 text-center font-bold transition-all duration-300 border-b-2 ${
            isActive
                ? 'border-primary text-primary'
                : 'border-transparent text-text-light hover:border-gray-300'
        }`}
        aria-selected={isActive}
    >
        {label}
    </button>
);

const PillarAccordionItem: React.FC<{
    pillar: PillarOfAction;
    isOpen: boolean;
    onClick: () => void;
    currentLanguage: Language;
}> = ({ pillar, isOpen, onClick, currentLanguage }) => {
    const categoryIcon = {
        ethics: '🌿',
        wisdom: '💡',
        discipline: '🧘'
    }[pillar.category];

    return (
        <div className="border-b border-gray-200">
            <h2>
                <button
                    type="button"
                    className="flex justify-between items-center w-full p-5 font-medium text-left text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-yellow-200"
                    onClick={onClick}
                    aria-expanded={isOpen}
                >
                    <span className="flex items-center">
                        <span className="text-xl mr-3">{categoryIcon}</span>
                        <span className="text-lg text-primary">{pillar.title[currentLanguage]}</span>
                    </span>
                    <svg
                        className={`w-6 h-6 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                        fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"
                    >
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
                    </svg>
                </button>
            </h2>
            <div className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-screen' : 'max-h-0'} overflow-hidden`}>
                <div className="p-5 border-t-0 border-gray-200 bg-white">
                    <p className="mb-2 text-sm font-semibold text-secondary">{pillar.value[currentLanguage]}</p>
                    <p className="text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: pillar.duty[currentLanguage] }} />
                </div>
            </div>
        </div>
    );
};

const CommandmentCard: React.FC<{ commandment: Commandment; currentLanguage: Language }> = ({ commandment, currentLanguage }) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden border-l-4 border-senegal-red">
            <div className="p-6">
                <h4 className="text-xl font-bold text-primary">{commandment.title[currentLanguage]}</h4>
                <p className="text-sm font-semibold text-senegal-red mb-3">({commandment.principle[currentLanguage]})</p>
                <p className="text-text-light leading-relaxed" dangerouslySetInnerHTML={{ __html: commandment.implication[currentLanguage] }} />
            </div>
        </div>
    );
};

export const Module_CivicEducation: React.FC<Module_CivicEducationProps> = ({ t, currentLanguage, setActiveModule }) => {
    const [activeTab, setActiveTab] = useState<ActiveTab>('pillars');
    const [openPillarId, setOpenPillarId] = useState<number | null>(1);

    const handleTogglePillar = (id: number) => {
        setOpenPillarId(openPillarId === id ? null : id);
    };

    const ethicsPillars = pillarsOfAction.filter(p => p.category === 'ethics');
    const wisdomPillars = pillarsOfAction.filter(p => p.category === 'wisdom');
    const disciplinePillars = pillarsOfAction.filter(p => p.category === 'discipline');

    const renderPillars = () => (
        <div className="space-y-8 animate-fade-in">
            <section>
                <h3 className="text-xl font-bold text-primary mb-4 p-3 bg-green-50 rounded-lg">{t('module_civic_education.categoryEthics')}</h3>
                <div className="rounded-lg shadow-md overflow-hidden bg-white">
                    {ethicsPillars.map(p => <PillarAccordionItem key={p.id} pillar={p} isOpen={openPillarId === p.id} onClick={() => handleTogglePillar(p.id)} currentLanguage={currentLanguage} />)}
                </div>
            </section>
            <section>
                <h3 className="text-xl font-bold text-primary mb-4 p-3 bg-blue-50 rounded-lg">{t('module_civic_education.categoryWisdom')}</h3>
                 <div className="rounded-lg shadow-md overflow-hidden bg-white">
                    {wisdomPillars.map(p => <PillarAccordionItem key={p.id} pillar={p} isOpen={openPillarId === p.id} onClick={() => handleTogglePillar(p.id)} currentLanguage={currentLanguage} />)}
                </div>
            </section>
            <section>
                <h3 className="text-xl font-bold text-primary mb-4 p-3 bg-yellow-50 rounded-lg">{t('module_civic_education.categoryDiscipline')}</h3>
                 <div className="rounded-lg shadow-md overflow-hidden bg-white">
                    {disciplinePillars.map(p => <PillarAccordionItem key={p.id} pillar={p} isOpen={openPillarId === p.id} onClick={() => handleTogglePillar(p.id)} currentLanguage={currentLanguage} />)}
                </div>
            </section>
             <Card title={t('module_civic_education.cyclicalTrainingTitle')}>
                <CyclicalTrainingDiagram t={t} />
            </Card>
        </div>
    );

    const renderCommandments = () => (
        <div className="space-y-6 animate-fade-in">
            {commandments.map(c => <CommandmentCard key={c.id} commandment={c} currentLanguage={currentLanguage} />)}
        </div>
    );

    return (
        <div className="animate-fade-in space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-text-main mb-2">{t('module_civic_education.title')}</h2>
                <p className="text-md text-text-light">{t('module_civic_education.description')}</p>
            </div>

            <div className="bg-white rounded-lg shadow-md">
                <div className="flex border-b border-gray-200">
                    <TabButton label={t('module_civic_education.tabPillars')} isActive={activeTab === 'pillars'} onClick={() => setActiveTab('pillars')} />
                    <TabButton label={t('module_civic_education.tabCommandments')} isActive={activeTab === 'commandments'} onClick={() => setActiveTab('commandments')} />
                </div>
                <div className="p-4 md:p-6 bg-gray-50/50">
                    {activeTab === 'pillars' ? renderPillars() : renderCommandments()}
                </div>
            </div>
            
            <Card title={t('module_civic_education.testYourAlignmentTitle')}>
                <div className="text-center">
                    <p className="text-text-light mb-4">{t('module_civic_education.testYourAlignmentDescription')}</p>
                    <button
                        onClick={() => setActiveModule('assessment')}
                        className="bg-primary text-white font-bold py-3 px-6 rounded-md hover:bg-green-800 transition-colors shadow"
                    >
                        {t('module_civic_education.goToTestButton')}
                    </button>
                </div>
            </Card>
        </div>
    );
};
