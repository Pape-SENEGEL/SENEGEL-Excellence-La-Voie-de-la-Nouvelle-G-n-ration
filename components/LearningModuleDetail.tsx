import React, { useContext, useState } from 'react';
import { Language, LearningModule } from '../types';
import { UserContext } from '../contexts/UserContext';
import { Quiz } from './Quiz';

interface LearningModuleDetailProps {
  module: LearningModule;
  onBack: () => void;
  t: (key: string) => any;
  currentLanguage: Language;
  openModal: (title: string, content: React.ReactNode) => void;
  closeModal: () => void;
  setNotification: (message: string | null) => void;
}

export const LearningModuleDetail: React.FC<LearningModuleDetailProps> = ({ module, onBack, t, currentLanguage, openModal, closeModal, setNotification }) => {
  const { logActivity, isGuest } = useContext(UserContext);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleResourceClick = (e: React.MouseEvent, title: string, content: string) => {
    e.preventDefault();
    openModal(title, <p>{content}</p>);
  }

  const handleCompleteModule = () => {
      if (isGuest || isCompleted) return;
      setIsCompleted(true);
      const points = 15;
      logActivity('COMPLETE_MODULE', `Completed module: ${module.title[currentLanguage]}`);
      setNotification(t('notifications.moduleComplete').replace('{points}', points.toString()));
  }

  const handleOpenQuiz = () => {
      if (!module.quiz || isGuest) return;
      
      const handleQuizComplete = (score: number, total: number) => {
          const points = 10;
          logActivity('COMPLETE_QUIZ', `Scored ${score}/${total} on quiz for ${module.title[currentLanguage]}`);
          setNotification(t('notifications.quizComplete').replace('{score}', score.toString()).replace('{total}', total.toString()).replace('{points}', points.toString()));
          setTimeout(closeModal, 2000);
      };

      openModal(t('module2.quiz.title'), <Quiz quiz={module.quiz} t={t} currentLanguage={currentLanguage} onComplete={handleQuizComplete} />)
  }

  return (
    <div className="animate-fade-in">
        <button onClick={onBack} className="mb-6 bg-white hover:bg-gray-100 text-text-light font-semibold py-2 px-4 border border-gray-300 rounded-lg shadow-sm transition-colors">
            &larr; {t('modules.competence')}
        </button>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6 md:p-8">
                <div className="flex items-center space-x-4 mb-4">
                    <span className="text-5xl">{module.icon}</span>
                    <div>
                        <h2 className="text-3xl font-bold text-primary">{module.title[currentLanguage]}</h2>
                        <p className="text-md text-text-light">{module.description[currentLanguage]}</p>
                    </div>
                </div>
                
                <div className="mt-6 border-t pt-6">
                    <h3 className="text-xl font-bold text-primary mb-4">Détails du Module</h3>
                    <p className="text-text-light leading-relaxed whitespace-pre-wrap">{module.detailedDescription[currentLanguage]}</p>
                </div>
                
                <div className="mt-6 border-t pt-6">
                    <h3 className="text-xl font-bold text-primary mb-4">Points Clés à Retenir</h3>
                    <ul className="list-disc list-inside space-y-2 text-text-light">
                        <li>(Placeholder) Comprendre l'importance de la gestion de trésorerie.</li>
                        <li>(Placeholder) Comment créer un budget prévisionnel simple.</li>
                        <li>(Placeholder) Les erreurs communes à éviter.</li>
                    </ul>
                </div>
                
                <div className="mt-6 border-t pt-6">
                    <h3 className="text-xl font-bold text-primary mb-4">Ressources Complémentaires</h3>
                    <ul className="list-disc list-inside space-y-2 text-blue-600">
                        <li><a href="#" onClick={(e) => handleResourceClick(e, "Modèle de plan de trésorerie", "This is where a downloadable Excel template for cash flow planning would be provided.")} className="hover:underline">(Lien) Modèle de plan de trésorerie Excel</a></li>
                        <li><a href="#" onClick={(e) => handleResourceClick(e, "Vidéo explicative", "This is where an embedded video explaining the basics of accounting would be shown.")} className="hover:underline">(Lien) Vidéo explicative sur la comptabilité</a></li>
                    </ul>
                </div>
                
                <div className="mt-8 text-center flex flex-col sm:flex-row gap-4 justify-center">
                    {!isGuest && module.quiz && (
                        <button onClick={handleOpenQuiz} className="flex-1 bg-secondary text-primary font-bold py-3 px-8 rounded-lg hover:opacity-90 transition-opacity shadow-lg">
                            {t('module2.takeQuiz')}
                        </button>
                    )}
                    <button onClick={handleCompleteModule} disabled={isCompleted || isGuest} className="flex-1 bg-senegal-green text-white font-bold py-3 px-8 rounded-lg hover:opacity-90 transition-opacity shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed">
                        {isCompleted ? 'Terminé !' : 'Marquer comme Terminé & Gagner des Points'}
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};