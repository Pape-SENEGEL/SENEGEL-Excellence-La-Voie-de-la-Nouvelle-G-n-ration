
import React, { useState, useMemo, useEffect } from 'react';
import { assessmentQuestions, assessmentInterpretations } from '../data/assessment';
import { Language, AssessmentQuestion, AssessmentInterpretation } from '../types';

interface Module9Props {
  t: (key: string) => string;
  currentLanguage: Language;
}

const ScoreSelector: React.FC<{
  questionId: number;
  selectedValue: number | undefined;
  onChange: (value: number) => void;
}> = ({ questionId, selectedValue, onChange }) => {
  return (
    <div className="flex justify-center items-center space-x-2 md:space-x-4">
      <span className="text-xs text-gray-500">Jamais</span>
      {[1, 2, 3, 4, 5].map((value) => (
        <label key={value} className="flex flex-col items-center cursor-pointer">
          <input
            type="radio"
            name={`question-${questionId}`}
            value={value}
            checked={selectedValue === value}
            onChange={() => onChange(value)}
            className="sr-only peer"
          />
          <span className="w-6 h-6 md:w-8 md:h-8 rounded-full border-2 border-gray-300 flex items-center justify-center transition-all peer-checked:bg-primary peer-checked:border-primary peer-checked:text-white font-bold">
            {value}
          </span>
        </label>
      ))}
      <span className="text-xs text-gray-500">Toujours</span>
    </div>
  );
};

const QuestionCard: React.FC<{
  question: AssessmentQuestion;
  currentLanguage: Language;
  answer: number | undefined;
  onAnswer: (score: number) => void;
}> = ({ question, currentLanguage, answer, onAnswer }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-5">
        <p className="font-semibold text-sm text-secondary">{question.duty[currentLanguage]}</p>
        <p className="my-2 text-text-main">{question.question[currentLanguage]}</p>
        <div className="my-4">
          <ScoreSelector
            questionId={question.id}
            selectedValue={answer}
            onChange={onAnswer}
          />
        </div>
      </div>
      <div className="bg-gray-50 p-4 border-t border-gray-200">
        <p className="text-xs text-text-light italic">{question.principle[currentLanguage]}</p>
      </div>
    </div>
  );
};

const ResultsDisplay: React.FC<{
  answers: Record<string, number>;
  t: (key: string) => string;
  currentLanguage: Language;
}> = ({ answers, t, currentLanguage }) => {
  const answeredCount = Object.keys(answers).length;
  const isComplete = answeredCount === assessmentQuestions.length;

  const results = useMemo(() => {
    if (!isComplete) return null;

    let totalScore = 0;
    for (const key in answers) {
      if (Object.prototype.hasOwnProperty.call(answers, key)) {
        totalScore += answers[key];
      }
    }
    
    const averageScore = assessmentQuestions.length > 0 ? totalScore / assessmentQuestions.length : 0;
    const alignmentPercentage = averageScore * 20;

    const interpretation = assessmentInterpretations.find(interp =>
      averageScore >= interp.scoreRange[0] && averageScore <= interp.scoreRange[1]
    ) || null;
    
    const sectionScores: Record<string, number> = { wisdom: 0, discipline: 0, ethics: 0 };
    const sectionCounts: Record<string, number> = { wisdom: 0, discipline: 0, ethics: 0 };

    assessmentQuestions.forEach(q => {
        if(answers[q.id]){
            sectionScores[q.section] += answers[q.id];
            sectionCounts[q.section]++;
        }
    });

    const sectionAverages = {
        wisdom: sectionCounts.wisdom > 0 ? sectionScores.wisdom / sectionCounts.wisdom : 0,
        discipline: sectionCounts.discipline > 0 ? sectionScores.discipline / sectionCounts.discipline : 0,
        ethics: sectionCounts.ethics > 0 ? sectionScores.ethics / sectionCounts.ethics : 0,
    };
    
    return { averageScore, alignmentPercentage, interpretation, sectionAverages };
  }, [answers, isComplete]);
  
  useEffect(() => {
      if (results && results.sectionAverages) {
          localStorage.setItem('senegelExcellenceAssessmentResults', JSON.stringify(results.sectionAverages));
      }
  }, [results]);

  if (!isComplete) {
    return (
      <div className="bg-yellow-50 border-l-4 border-senegal-yellow text-yellow-800 p-4 rounded-r-lg text-center">
        <p>{t('module9.results.incomplete')} ({answeredCount}/{assessmentQuestions.length})</p>
      </div>
    );
  }

  if (!results || !results.interpretation) return null;
  
  const { averageScore, alignmentPercentage, interpretation, sectionAverages } = results;

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg animate-fade-in">
        <h3 className="text-xl font-bold text-primary mb-6 text-center">{t('module9.results.title')}</h3>
        <div className="grid md:grid-cols-2 gap-6 items-center">
            <div className="flex flex-col items-center">
                 <div className="relative w-48 h-48">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                        <circle className="text-gray-200" strokeWidth="10" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
                        <circle className="text-primary" strokeWidth="10" strokeLinecap="round" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" 
                        strokeDasharray={2 * Math.PI * 45}
                        strokeDashoffset={2 * Math.PI * 45 * (1 - alignmentPercentage / 100)}
                        style={{transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 0.5s ease-in-out'}} />
                    </svg>
                    <span className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-bold text-primary">{alignmentPercentage.toFixed(0)}%</span>
                        <span className="text-sm text-text-light">{t('module9.results.alignmentLevel')}</span>
                    </span>
                </div>
                <p className="mt-4 text-center"><b>{t('module9.results.totalScore')}:</b> {averageScore.toFixed(2)} / 5</p>
            </div>
            <div>
                 <p className="font-semibold text-text-main">{interpretation.level[currentLanguage]} ({interpretation.alignment})</p>
                 <h4 className="font-bold text-lg text-secondary my-2">{t('module9.results.civicImpact')}</h4>
                 <p className="text-text-light" dangerouslySetInnerHTML={{ __html: interpretation.interpretation[currentLanguage]}} />
            </div>
        </div>
        <div className="mt-8 border-t pt-6">
            <h4 className="font-bold text-lg text-secondary mb-4 text-center">{t('module9.results.improvementLevers')}</h4>
            <ul className="space-y-3 text-sm">
                {sectionAverages.wisdom < 3.5 && <li className="p-3 bg-blue-50 text-blue-800 rounded-lg" dangerouslySetInnerHTML={{ __html: t('module9.results.advice.wisdom')}} />}
                {sectionAverages.discipline < 3.5 && <li className="p-3 bg-yellow-50 text-yellow-800 rounded-lg" dangerouslySetInnerHTML={{ __html: t('module9.results.advice.discipline')}} />}
                {sectionAverages.ethics < 3.5 && <li className="p-3 bg-green-50 text-green-800 rounded-lg" dangerouslySetInnerHTML={{ __html: t('module9.results.advice.ethics')}} />}
            </ul>
             <p className="text-center mt-6 text-text-light italic">{t('module9.results.journeyPrompt')}</p>
        </div>
    </div>
  )
}

export const Module9_Assessment: React.FC<Module9Props> = ({ t, currentLanguage }) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const handleAnswerChange = (questionId: number, score: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: score }));
  };
  
  const sections: { [key: string]: AssessmentQuestion[] } = {
      wisdom: assessmentQuestions.filter(q => q.section === 'wisdom'),
      discipline: assessmentQuestions.filter(q => q.section === 'discipline'),
      ethics: assessmentQuestions.filter(q => q.section === 'ethics'),
  };

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-text-main mb-2">{t('module9.title')}</h2>
        <p className="text-md text-text-light">{t('module9.description')}</p>
        <p className="mt-4 p-4 bg-blue-50 text-blue-800 border-l-4 border-blue-500 rounded-r-lg text-sm" dangerouslySetInnerHTML={{ __html: t('module9.instructions')}}/>
      </div>

      {Object.keys(sections).map(sectionKey => (
          <section key={sectionKey} className="space-y-6">
              <h3 className="text-xl font-bold text-primary p-3 bg-gray-100 rounded-lg">{t(`module9.sections.${sectionKey}`)}</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {sections[sectionKey].map((q: AssessmentQuestion) => (
                    <QuestionCard 
                        key={q.id}
                        question={q}
                        currentLanguage={currentLanguage}
                        answer={answers[q.id]}
                        onAnswer={(score) => handleAnswerChange(q.id, score)}
                    />
                ))}
              </div>
          </section>
      ))}

      <section>
          <ResultsDisplay answers={answers} t={t} currentLanguage={currentLanguage} />
      </section>

    </div>
  );
};
