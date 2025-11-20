import React, { useContext, useState, useEffect } from 'react';
import { Language, UserActivity, Module, ALL_MODULES, ActivityType, BadgeId } from '../types';
import { UserContext } from '../contexts/UserContext';
import { badges } from '../data/badges';
import { Leaderboard } from './Leaderboard';
import { CivicDutyChecklist } from './CivicDutyChecklist';
import { Card } from './common/Card';
import { ProfileCard } from './ProfileCard';

interface UserProfileProps {
  t: (key: string) => any;
  currentLanguage: Language;
  setActiveModule: (module: Module) => void;
  openModal: (title: string, content: React.ReactNode) => void;
  closeModal: () => void;
  setNotification: (message: string | null) => void;
}

const BadgeIcon: React.FC<{badgeId: BadgeId; t: (key: string) => any}> = ({ badgeId, t }) => {
    const badgeInfo = badges.find(b => b.id === badgeId);
    const badgeTranslationKey = `badges.${badgeId}`;
    const badgeTranslation = t(badgeTranslationKey);
    
    if (!badgeInfo || !badgeTranslation || typeof badgeTranslation === 'string') return null;

    return (
        <div className="flex flex-col items-center text-center group relative">
            <div className="text-4xl p-3 bg-gray-100 rounded-full">{badgeInfo.icon}</div>
            <div className="absolute bottom-full mb-2 w-max px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                <p className="font-bold">{badgeTranslation.name}</p>
                <p>{badgeTranslation.description}</p>
            </div>
        </div>
    );
}

const ActivityItem: React.FC<{activity: UserActivity; t: (key: string) => any;}> = ({ activity, t }) => {
    const activityIcons: Record<ActivityType, string> = {
        ANALYZE_DISTORTION: '🔍',
        RATE_LEADER: '🏛️',
        COMPLETE_MODULE: '🎓',
        SIMULATOR_RESPONSE: '🎭',
        FORUM_POST: '✍️',
        COMPLETE_DUTY: '✅',
        SUBMIT_TESTIMONIAL: '💬',
        COMPLETE_QUIZ: '🧠',
    };
    
    return (
        <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="text-lg mt-1">
                {activityIcons[activity.type] || '⚙️'}
            </div>
            <div className="flex-1">
                <p className="text-sm font-bold text-primary">{t(`dashboard.activityTypes.${activity.type}`)}</p>
                <p className="text-sm text-text-main">{activity.description}</p>
                <p className="text-xs text-text-light">{activity.timestamp.toLocaleString()}</p>
            </div>
            <div className="ml-auto text-sm font-bold text-senegal-green self-center">
                +{activity.points}
            </div>
        </div>
    );
}


const PersonalizedRecs: React.FC<{t: (key: string) => string, setActiveModule: (module: Module) => void}> = ({t, setActiveModule}) => {
    const [recommendation, setRecommendation] = useState<string | null>(null);
    const [recModule, setRecModule] = useState<Module | null>(null);

    useEffect(() => {
        let results;
        try {
            const resultsStr = localStorage.getItem('senegelExcellenceAssessmentResults');
            if (resultsStr) {
                results = JSON.parse(resultsStr);
            }
        } catch (e) {
            console.error("Failed to parse assessment results from localStorage", e);
            localStorage.removeItem('senegelExcellenceAssessmentResults'); // Clear corrupted data
        }

        if (results) {
            const weakestSection = Object.keys(results).reduce((a, b) => results[a] < results[b] ? a : b);
            
            if (results[weakestSection] < 3.5) {
                setRecommendation(t(`dashboard.recommendations.${weakestSection}`));
                if (weakestSection === 'wisdom') setRecModule('transparency');
                else if (weakestSection === 'discipline') setRecModule('competence');
                else if (weakestSection === 'ethics') setRecModule('citizenship');
            } else {
                 setRecommendation(t('dashboard.recommendations.default'));
                 setRecModule('assessment');
            }

        } else {
            setRecommendation(t('dashboard.recommendations.default'));
            setRecModule('assessment');
        }
    }, [t]);

    return (
        <Card title={t('dashboard.recommendations.title')}>
            <div className="text-center">
                <p className="text-text-light mb-4" dangerouslySetInnerHTML={{ __html: recommendation || '' }} />
                {recModule && (
                     <button onClick={() => setActiveModule(recModule)} className="bg-secondary text-primary font-bold py-2 px-4 rounded-md hover:opacity-90 transition-opacity">
                         {t(`modules.${recModule}`)}
                    </button>
                )}
            </div>
        </Card>
    );
}


export const UserProfile: React.FC<UserProfileProps> = ({ t, currentLanguage, setActiveModule, openModal, closeModal, setNotification }) => {
    const { user, earnedBadges, activities, civicScore, visibleModules, updateVisibleModules } = useContext(UserContext);

    const handleOpenCustomizeModal = () => {
        openModal(t('dashboard.customizeModulesTitle'), <ModuleCustomizationForm />);
    };
    
    const ModuleCustomizationForm = () => {
        const [tempVisibleModules, setTempVisibleModules] = useState(new Set(visibleModules));
        
        const handleToggle = (moduleId: Module) => {
            if (moduleId === 'dashboard') return; // Prevent hiding dashboard
            
            setTempVisibleModules(prev => {
                const newSet = new Set(prev);
                if (newSet.has(moduleId)) {
                    newSet.delete(moduleId);
                } else {
                    newSet.add(moduleId);
                }
                return newSet;
            });
        };
        
        const handleSave = () => {
            updateVisibleModules(tempVisibleModules);
            closeModal();
        };

        const moduleTranslations = t('modules');

        return (
            <div>
                <p className="text-text-light text-sm mb-4">{t('dashboard.customizeModulesDesc')}</p>
                <div className="grid grid-cols-2 gap-4 max-h-80 overflow-y-auto pr-2">
                    {ALL_MODULES.map(moduleId => (
                        <label key={moduleId} className="flex items-center space-x-3 p-2 bg-gray-50 rounded-md cursor-pointer">
                            <input 
                                type="checkbox"
                                checked={tempVisibleModules.has(moduleId)}
                                onChange={() => handleToggle(moduleId)}
                                disabled={moduleId === 'dashboard'}
                                className="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary disabled:opacity-50"
                            />
                            <span className={`text-sm ${moduleId === 'dashboard' ? 'text-gray-500' : 'text-text-main'}`}>
                                {moduleTranslations[moduleId] || moduleId}
                            </span>
                        </label>
                    ))}
                </div>
                <div className="flex space-x-2 pt-4 border-t mt-4">
                    <button onClick={closeModal} className="w-full bg-gray-200 text-text-light font-bold py-2 px-4 rounded-md hover:bg-gray-300 transition-colors">
                        {t('dashboard.cancelProfile')}
                    </button>
                    <button onClick={handleSave} className="w-full bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-green-800 transition-colors">
                        {t('dashboard.saveProfile')}
                    </button>
                </div>
            </div>
        );
    };
    
    if (!user) {
        return null; // Should not happen if logic in App.tsx is correct
    }

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-text-main mb-6">{t('dashboard.title')}</h2>

            <div className="grid lg:grid-cols-3 gap-8 mb-8">
                {/* Left Column */}
                <div className="lg:col-span-1 space-y-8">
                    <ProfileCard t={t} onCustomizeModules={handleOpenCustomizeModal} />
                    <Card title={t('dashboard.achievements')}>
                        <div className="flex justify-around items-center h-full">
                            {badges.map(badge => (
                                earnedBadges.has(badge.id) 
                                ? <BadgeIcon key={badge.id} badgeId={badge.id} t={t} /> 
                                : <div key={badge.id} className="text-4xl p-3 bg-gray-100 rounded-full opacity-30" title="Not earned yet">{badge.icon}</div>
                            ))}
                        </div>
                    </Card>
                    <PersonalizedRecs t={t} setActiveModule={setActiveModule} />
                </div>
                 {/* Right Column */}
                 <div className="lg:col-span-2 space-y-8">
                     <CivicDutyChecklist t={t} currentLanguage={currentLanguage} setActiveModule={setActiveModule} setNotification={setNotification} />
                     <Leaderboard currentUser={{...user, civicScore: civicScore}} t={t} />
                 </div>
            </div>
            
             <Card title={t('dashboard.recentActivity')} className="mt-8">
                 {activities.length > 0 ? (
                    <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                       {activities.map(activity => <ActivityItem key={activity.id} activity={activity} t={t} />)}
                    </div>
                 ) : (
                     <p className="text-text-light text-center py-8">{t('dashboard.noActivity')}</p>
                 )}
            </Card>
        </div>
    );
};