import React, { useState } from 'react';
import { Language, QuizQuestion } from '../types';

interface QuizProps {
  quiz: QuizQuestion[];
  t: (key:string) => any;
  currentLanguage: Language;
  onComplete: (score: number, total: number) => void;
}

export const Quiz: React.FC<QuizProps> = ({ quiz, t, currentLanguage, onComplete }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [answers, setAnswers] = useState<(number | null)[]>(new Array(quiz.length).fill(null));
    const [showResults, setShowResults] = useState(false);
    const [showFeedback, setShowFeedback] = useState(false);

    const currentQuestion = quiz[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === quiz.length - 1;

    const handleNext = () => {
        if (selectedAnswer === null) return;

        const newAnswers = [...answers];
        newAnswers[currentQuestionIndex] = selectedAnswer;
        setAnswers(newAnswers);
        setShowFeedback(true);

        setTimeout(() => {
            setShowFeedback(false);
            setSelectedAnswer(null);

            if (isLastQuestion) {
                const score = newAnswers.filter((ans, index) => ans === quiz[index].correctAnswerIndex).length;
                onComplete(score, quiz.length);
                setShowResults(true);
            } else {
                setCurrentQuestionIndex(prev => prev + 1);
            }
        }, 1500); // Show feedback for 1.5 seconds
    };

    if (showResults) {
        const score = answers.filter((ans, index) => ans === quiz[index].correctAnswerIndex).length;
        return (
            <div className="text-center p-4">
                <h3 className="text-2xl font-bold text-primary mb-4">{t('module2.quiz.resultsTitle')}</h3>
                <p className="text-lg text-text-main">{t('module2.quiz.yourScore')}:</p>
                <p className="text-5xl font-bold text-senegal-green my-2">{score} / {quiz.length}</p>
            </div>
        );
    }

    const isCorrect = selectedAnswer === currentQuestion.correctAnswerIndex;

    return (
        <div className="space-y-6">
            <p className="text-sm font-semibold text-text-light text-center">
                {t('module2.quiz.question').replace('{current}', currentQuestionIndex + 1).replace('{total}', quiz.length)}
            </p>
            <div>
                <h4 className="text-lg font-bold text-text-main mb-4">{currentQuestion.question[currentLanguage]}</h4>
                <div className="space-y-3">
                    {currentQuestion.options.map((option, index) => {
                        const isSelected = selectedAnswer === index;
                        let feedbackClass = '';
                        if (showFeedback && isSelected) {
                            feedbackClass = isCorrect ? 'bg-green-100 border-green-500' : 'bg-red-100 border-red-500';
                        } else if (showFeedback && index === currentQuestion.correctAnswerIndex) {
                             feedbackClass = 'bg-green-100 border-green-500';
                        }

                        return (
                             <button
                                key={index}
                                disabled={showFeedback}
                                onClick={() => setSelectedAnswer(index)}
                                className={`w-full text-left p-3 border-2 rounded-lg transition-all ${
                                    isSelected ? 'border-primary bg-primary/10' : 'border-gray-300 bg-white'
                                } ${feedbackClass} disabled:cursor-not-allowed`}
                            >
                                {option[currentLanguage]}
                            </button>
                        );
                    })}
                </div>
                {showFeedback && (
                    <div className={`mt-2 text-center font-bold animate-fade-in ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                        {isCorrect ? t('module2.quiz.correct') : t('module2.quiz.incorrect')}
                        {!isCorrect && <p className="text-sm font-normal text-text-light">{t('module2.quiz.correctAnswerIs')} {currentQuestion.options[currentQuestion.correctAnswerIndex][currentLanguage]}</p>}
                    </div>
                )}
            </div>
            <button
                onClick={handleNext}
                disabled={selectedAnswer === null || showFeedback}
                className="w-full bg-primary text-white font-bold py-3 px-4 rounded-md hover:bg-green-800 transition-colors disabled:bg-gray-400"
            >
                {isLastQuestion ? t('module2.quiz.finish') : t('module2.quiz.next')}
            </button>
        </div>
    );
};
