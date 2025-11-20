import React, { useState, useContext, useMemo } from 'react';
import { learningModules, leaders } from '../data/mockData';
import { Language, Leader, LearningModule } from '../types';
import { UserContext } from '../contexts/UserContext';
import { Card } from './common/Card';

interface Module2Props {
  t: (key: string) => any;
  currentLanguage: Language;
  openModal: (title: string, content: React.ReactNode) => void;
  closeModal: () => void;
  onViewModuleDetail: (module: LearningModule) => void;
}

const MentorCard: React.FC<{
    mentor: Leader; 
    t: (key: string) => string; 
    currentLanguage: Language;
    onRequest: (mentor: Leader) => void;
}> = ({ mentor, t, currentLanguage, onRequest }) => (
    <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <img src={mentor.avatarUrl} alt={mentor.name} className="w-16 h-16 rounded-full" />
        <div className="flex-1">
            <h4 className="font-bold text-text-main">{mentor.name}</h4>
            <p className="text-sm text-text-light">{mentor.title[currentLanguage]}</p>
            <p className="text-sm font-semibold text-secondary">Score: {mentor.score}</p>
        </div>
        <button 
            onClick={() => onRequest(mentor)}
            className="bg-secondary text-primary font-bold py-2 px-4 rounded-md text-sm hover:opacity-90 transition-opacity"
        >
            {t('module2.requestMentorship')}
        </button>
    </div>
)

export const Module2_Competence: React.FC<Module2Props> = ({ t, currentLanguage, openModal, closeModal, onViewModuleDetail }) => {
  const { logActivity } = useContext(UserContext);
  const mentors = leaders.filter(l => l.category === 'Exemplary');
  const [sliderValue, setSliderValue] = useState(50);

  const evaluationProfile = useMemo(() => {
    const profiles = t('module2.evaluationProfiles');
    if (!profiles) return null;
    if (sliderValue < 33) return profiles.profit;
    if (sliderValue > 67) return profiles.impact;
    return profiles.balanced;
  }, [sliderValue, t]);

  const handleRequestMentorship = (mentor: Leader) => {
    const title = `${t('module2.requestMentorship')} | ${mentor.name}`;
    const content = (
        <div>
            <p className="mb-4 text-text-light">{t('module2.mentorRequestText')}</p>
            <textarea className="w-full p-2 border border-gray-300 rounded-md" rows={4} placeholder={t('module2.mentorRequestPlaceholder')}></textarea>
            <button 
                onClick={() => { logActivity('COMPLETE_MODULE', 'Requested mentorship'); alert('Request Sent!'); closeModal(); }} 
                className="mt-4 w-full bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-green-800 transition-colors"
            >
                {t('module2.sendRequest')}
            </button>
        </div>
    );
    openModal(title, content);
  };

  const sliderLabels = t('module2.sliderLabels');

  return (
    <div className="animate-fade-in space-y-8">
      <h2 className="text-2xl font-bold text-text-main mb-6">{t('module2.title')}</h2>

      <Card title={t('module2.learningTitle')}>
        <div className="grid md:grid-cols-3 gap-4">
          {learningModules.map(mod => (
            <div 
                key={mod.id} 
                onClick={() => onViewModuleDetail(mod)}
                className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-lg hover:scale-105 transition-transform cursor-pointer"
            >
              <span className="text-4xl mb-3">{mod.icon}</span>
              <h4 className="font-bold text-primary">{mod.title[currentLanguage]}</h4>
              <p className="text-sm text-text-light mt-1">{mod.description[currentLanguage]}</p>
            </div>
          ))}
        </div>
      </Card>
      
      <Card title={t('module2.mentorTitle')}>
        <div className="space-y-4">
            {mentors.map(mentor => (
                <MentorCard key={mentor.id} mentor={mentor} t={t} currentLanguage={currentLanguage} onRequest={handleRequestMentorship}/>
            ))}
        </div>
      </Card>

      <Card title={t('module2.evaluationTitle')}>
          <p className="text-text-light mb-4">{t('module2.evaluationPrompt')}</p>
          <div className="space-y-2">
            <input 
                type="range" 
                min="0" 
                max="100" 
                value={sliderValue} 
                onChange={(e) => setSliderValue(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary" 
            />
            <div className="flex justify-between text-xs text-text-light font-semibold">
                <span>{sliderLabels.profit}</span>
                <span>{sliderLabels.balanced}</span>
                <span>{sliderLabels.impact}</span>
            </div>
            
            {evaluationProfile && (
                <div key={evaluationProfile.title} className="mt-6 p-4 bg-gray-50 border-l-4 border-primary rounded-r-lg animate-fade-in">
                    <h4 className="text-xl font-bold text-primary mb-2">{evaluationProfile.title}</h4>
                    <p className="text-text-light mb-4">{evaluationProfile.description}</p>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div className="bg-green-50 p-3 rounded">
                            <h5 className="font-semibold text-green-800">{t('module2.strengths')}</h5>
                            <p className="text-green-700 mt-1">{evaluationProfile.strengths}</p>
                        </div>
                        <div className="bg-red-50 p-3 rounded">
                            <h5 className="font-semibold text-red-800">{t('module2.blindSpots')}</h5>
                            <p className="text-red-700 mt-1">{evaluationProfile.blindSpots}</p>
                        </div>
                    </div>
                </div>
            )}
          </div>
      </Card>
    </div>
  );
};