
import React, { useState } from 'react';

type ActiveStage = 'ethics' | 'discipline' | 'wisdom';

interface CyclicalTrainingDiagramProps {
  t: (key: string) => string;
}

export const CyclicalTrainingDiagram: React.FC<CyclicalTrainingDiagramProps> = ({ t }) => {
  const [activeStage, setActiveStage] = useState<ActiveStage>('ethics');
  const [contentKey, setContentKey] = useState(0); // For re-triggering animation

  const handleStageClick = (stage: ActiveStage) => {
    setActiveStage(stage);
    setContentKey(prev => prev + 1);
  };

  const stages: { [key in ActiveStage]: { label: string; position: string; description: string; next: ActiveStage } } = {
    ethics: {
      label: 'Éthique (Conduite)',
      position: 'top-[0%] left-1/2 -translate-x-1/2',
      description: t('module_civic_education.cyclicalTraining.ethicsEnablesDiscipline'),
      next: 'discipline',
    },
    wisdom: {
      label: 'Sagesse (Clarté)',
      position: 'bottom-[0%] left-[0%]',
      description: t('module_civic_education.cyclicalTraining.wisdomInformsEthics'),
      next: 'ethics',
    },
    discipline: {
      label: 'Discipline (Concentration)',
      position: 'bottom-[0%] right-[0%]',
      description: t('module_civic_education.cyclicalTraining.disciplineEnablesWisdom'),
      next: 'wisdom',
    },
  };

  const activeContent = stages[activeStage];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 md:p-8 border-t-4 border-primary">
      <h3 className="text-2xl md:text-3xl font-bold text-primary text-center mb-4">{t('module_civic_education.cyclicalTrainingTitle')}</h3>
      
      <div className="max-w-4xl mx-auto">
        <div className="relative aspect-[4/3] w-full max-w-2xl mx-auto mt-12 mb-8">
            
          {/* SVG layer for paths */}
          <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 100 100">
            <defs>
              <marker id="arrowhead-gray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#CBD5E1" />
              </marker>
              <marker id="arrowhead-primary" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#005A2B" />
              </marker>
            </defs>

            {/* Ethics -> Discipline */}
            <path d="M 65 20 L 82 78" fill="none"
              className={`cycle-path transition-all duration-500 ${activeStage === 'ethics' ? `stroke-primary stroke-4 active` : 'stroke-gray-300 stroke-2'}`}
              markerEnd={activeStage === 'ethics' ? "url(#arrowhead-primary)" : "url(#arrowhead-gray)"} />
              
            {/* Discipline -> Wisdom */}
            <path d="M 80 95 L 20 95" fill="none"
              className={`cycle-path transition-all duration-500 ${activeStage === 'discipline' ? `stroke-primary stroke-4 active` : 'stroke-gray-300 stroke-2'}`}
              markerEnd={activeStage === 'discipline' ? "url(#arrowhead-primary)" : "url(#arrowhead-gray)"} />
              
            {/* Wisdom -> Ethics */}
            <path d="M 18 78 L 35 20" fill="none"
              className={`cycle-path transition-all duration-500 ${activeStage === 'wisdom' ? `stroke-primary stroke-4 active` : 'stroke-gray-300 stroke-2'}`}
              markerEnd={activeStage === 'wisdom' ? "url(#arrowhead-primary)" : "url(#arrowhead-gray)"} />
          </svg>

          {/* Buttons layer */}
          {Object.entries(stages).map(([key, stage]) => {
            const isActive = activeStage === key as ActiveStage;
            return (
              <button
                key={key}
                onClick={() => handleStageClick(key as ActiveStage)}
                className={`absolute ${stage.position} z-10 w-36 h-36 md:w-40 md:h-40 rounded-full border-2 flex items-center justify-center font-bold text-lg text-center transition-all transform duration-300
                  ${isActive ? 'bg-primary/10 border-primary text-primary scale-105 shadow-xl' : 'bg-gray-100 border-gray-300 text-text-light hover:scale-105 hover:border-gray-400 opacity-80 hover:opacity-100'}
                `}
                aria-pressed={isActive}
              >
                {stage.label}
              </button>
            );
          })}
          
          {/* Content layer */}
          <div className="absolute inset-0 flex items-center justify-center p-28 md:p-36 pointer-events-none">
            <div
              key={contentKey}
              className={`text-center text-base text-text-light p-6 bg-white rounded-lg shadow-lg animate-fade-in-up border-2 ${activeStage === 'ethics' ? 'border-primary' : activeStage === 'discipline' ? 'border-primary' : 'border-primary'}`}
              aria-live="polite"
            >
             <p dangerouslySetInnerHTML={{ __html: activeContent.description }} />
            </div>
          </div>
        </div>
        <p className="text-center mt-8 text-text-light italic">{t('module_civic_education.cyclicalTrainingConclusion')}</p>
      </div>
    </div>
  );
};
