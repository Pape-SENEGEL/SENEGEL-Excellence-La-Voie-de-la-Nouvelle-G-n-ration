import React, { useState } from 'react';
import { CivicDuty, CivicDutyPeriod, Language, Module } from '../types';
import { useCivicDuties } from '../hooks/useCivicDuties';

interface CivicDutyChecklistProps {
  t: (key: string) => string;
  currentLanguage: Language;
  setActiveModule: (module: Module) => void;
  setNotification: (message: string) => void;
}

const TabButton: React.FC<{
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex-1 py-2 px-4 text-sm font-semibold rounded-t-lg transition-colors focus:outline-none ${
            isActive
                ? 'bg-white text-primary'
                : 'bg-gray-100 text-text-light hover:bg-gray-200'
        }`}
    >
        {label}
    </button>
);

export const CivicDutyChecklist: React.FC<CivicDutyChecklistProps> = ({ t, currentLanguage, setActiveModule, setNotification }) => {
    const { duties, completedDuties, completeDuty } = useCivicDuties();
    const [activeTab, setActiveTab] = useState<CivicDutyPeriod>('daily');

    const filteredDuties = duties.filter(d => d.period === activeTab);

    const handleCompleteDuty = (duty: CivicDuty) => {
        if (completedDuties.has(duty.id)) return;
        completeDuty(duty);
        const notificationMessage = t('prompts.dutyCompleted')
            .replace('{title}', duty.title[currentLanguage])
            .replace('{points}', duty.points.toString());
        setNotification(notificationMessage);
    };

    return (
        <div className="bg-white rounded-lg shadow-md h-full flex flex-col">
            <h3 className="text-xl font-bold text-primary p-6 pb-4">{t('dashboard.checklistTitle')}</h3>
            <div className="px-6">
                <div className="flex border-b border-gray-200">
                    <TabButton label={t('dashboard.checklistTabs.daily')} isActive={activeTab === 'daily'} onClick={() => setActiveTab('daily')} />
                    <TabButton label={t('dashboard.checklistTabs.weekly')} isActive={activeTab === 'weekly'} onClick={() => setActiveTab('weekly')} />
                    <TabButton label={t('dashboard.checklistTabs.monthly')} isActive={activeTab === 'monthly'} onClick={() => setActiveTab('monthly')} />
                </div>
            </div>
            <div className="p-6 space-y-3 overflow-y-auto flex-1">
                {filteredDuties.map(duty => {
                    const isCompleted = completedDuties.has(duty.id);
                    return (
                        <div key={duty.id} className={`p-3 rounded-lg flex items-center transition-colors ${isCompleted ? 'bg-green-50 text-gray-500' : 'bg-gray-50'}`}>
                            <input
                                type="checkbox"
                                id={duty.id}
                                checked={isCompleted}
                                onChange={() => handleCompleteDuty(duty)}
                                disabled={isCompleted}
                                className="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary disabled:opacity-50"
                            />
                            <label htmlFor={duty.id} className={`flex-1 ml-3 text-sm ${isCompleted ? 'line-through' : ''}`}>
                                {duty.title[currentLanguage]}
                                {duty.linkedModule && !isCompleted && (
                                    <button onClick={() => setActiveModule(duty.linkedModule!)} className="ml-2 text-xs text-blue-600 hover:underline">[Go]</button>
                                )}
                            </label>
                            {!isCompleted && <span className="text-sm font-bold text-senegal-green ml-2">+{duty.points}</span>}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};