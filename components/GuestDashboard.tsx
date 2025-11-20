import React, { useContext } from 'react';
import { UserContext } from '../contexts/UserContext';
import { Card } from './common/Card';
import { Module } from '../types';

interface GuestDashboardProps {
  t: (key: string) => any;
  setActiveModule: (module: Module) => void;
}

export const GuestDashboard: React.FC<GuestDashboardProps> = ({ t, setActiveModule }) => {
    const { logout, visibleModules } = useContext(UserContext);

    return (
        <div className="animate-fade-in text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-primary mb-4">{t('guestDashboard.title')}</h2>
            <p className="text-text-light mb-6">{t('guestDashboard.welcomeMessage')}</p>

            <Card title={t('guestDashboard.benefits')}>
                <ul className="text-left space-y-2 text-text-main list-disc list-inside">
                    <li>{t('guestDashboard.benefit1')}</li>
                    <li>{t('guestDashboard.benefit2')}</li>
                    <li>{t('guestDashboard.benefit3')}</li>
                    <li>{t('guestDashboard.benefit4')}</li>
                </ul>
                <p className="font-semibold text-primary mt-6">{t('guestDashboard.signUpPrompt')}</p>
                <div className="flex flex-col sm:flex-row gap-4 mt-4">
                    <button
                        onClick={logout}
                        className="flex-1 bg-primary text-white font-bold py-3 px-4 rounded-md hover:bg-green-800 transition-colors shadow-md"
                    >
                        {t('guestDashboard.signUpButton')}
                    </button>
                    <button
                        onClick={logout}
                        className="flex-1 bg-secondary text-primary font-bold py-3 px-4 rounded-md hover:opacity-90 transition-opacity shadow-md"
                    >
                        {t('guestDashboard.loginButton')}
                    </button>
                </div>
            </Card>

            <div className="mt-8">
                <h3 className="text-xl font-bold text-text-main mb-4">Explorez nos modules</h3>
                <div className="flex flex-wrap justify-center gap-3">
                    {Array.from(visibleModules).filter(m => m !== 'dashboard').map(moduleKey => (
                        <button
                            key={moduleKey}
                            onClick={() => setActiveModule(moduleKey)}
                            className="bg-white hover:bg-gray-100 text-text-light font-semibold py-2 px-4 border border-gray-300 rounded-lg shadow-sm transition-colors"
                        >
                            {t(`modules.${moduleKey}`)}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};