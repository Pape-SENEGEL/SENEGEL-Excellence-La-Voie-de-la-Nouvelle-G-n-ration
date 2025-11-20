import React, { useState } from 'react';
import { COYAOpportunity, Language } from '../types';
import { generateApplicationPoints } from '../services/geminiService';

interface AIApplicationHelperProps {
  opportunity: COYAOpportunity;
  t: (key: string) => any;
  currentLanguage: Language;
}

const LoadingSpinner: React.FC = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

export const AIApplicationHelper: React.FC<AIApplicationHelperProps> = ({ opportunity, t, currentLanguage }) => {
    const [userExperience, setUserExperience] = useState('');
    const [generatedPoints, setGeneratedPoints] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [copied, setCopied] = useState(false);

    const handleGenerate = async () => {
        if (!userExperience.trim()) return;
        setIsLoading(true);
        setError('');
        setGeneratedPoints([]);
        setCopied(false);
        try {
            const points = await generateApplicationPoints(opportunity, userExperience, currentLanguage);
            setGeneratedPoints(points);
        } catch (e) {
            setError(t('coya.aiHelper.error'));
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCopy = () => {
        const textToCopy = generatedPoints.map(p => `• ${p}`).join('\n');
        navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="space-y-4">
            <p className="text-sm text-text-light">{t('coya.aiHelper.description')}</p>

            <div>
                <label className="block text-sm font-medium text-text-light mb-1" htmlFor="user-experience">
                    {t('coya.aiHelper.yourExperience')}
                </label>
                <textarea
                    id="user-experience"
                    rows={4}
                    value={userExperience}
                    onChange={(e) => setUserExperience(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md"
                    placeholder={t('coya.aiHelper.experiencePlaceholder')}
                />
            </div>

            <button
                onClick={handleGenerate}
                disabled={isLoading || !userExperience.trim()}
                className="w-full bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-green-800 transition-colors disabled:bg-gray-400 flex items-center justify-center"
            >
                {isLoading && <LoadingSpinner />}
                {isLoading ? t('coya.aiHelper.generating') : t('coya.aiHelper.generate')}
            </button>

            {error && <p className="text-center text-red-500">{error}</p>}

            {generatedPoints.length > 0 && (
                <div className="animate-fade-in space-y-3 pt-4 border-t">
                    <div className="flex justify-between items-center">
                        <h4 className="font-semibold text-primary">{t('coya.aiHelper.resultsTitle')}</h4>
                        <button
                            onClick={handleCopy}
                            className="text-sm bg-gray-200 text-text-main font-semibold py-1 px-3 rounded-md hover:bg-gray-300"
                        >
                            {copied ? t('coya.aiHelper.copied') : t('coya.aiHelper.copy')}
                        </button>
                    </div>
                    <ul className="list-disc list-inside space-y-2 text-text-main bg-gray-50 p-4 rounded-md">
                        {generatedPoints.map((point, index) => (
                            <li key={index}>{point}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};
