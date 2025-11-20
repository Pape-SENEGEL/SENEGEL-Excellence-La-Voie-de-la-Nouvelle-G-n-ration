import React, { useState, useContext, useEffect, useMemo } from 'react';
import { analyzeDistortion, suggestStatement } from '../services/geminiService';
import { PublicRecord, Language, DistortionAnalysisResult, AnalysisHistoryItem, NewPublicRecord, Leader } from '../types';
import { UserContext } from '../contexts/UserContext';
import { Card } from './common/Card';
import { leaders } from '../data/mockData';


interface Module1Props {
  t: (key: string) => any;
  currentLanguage: Language;
  publicRecords: PublicRecord[];
  onAddPublicRecord: (record: NewPublicRecord) => void;
  openModal: (title: string, content: React.ReactNode) => void;
  closeModal: () => void;
  setNotification: (message: string | null) => void;
  onViewProfile: (leader: Leader) => void;
}

const ANALYSIS_HISTORY_KEY = 'senegelExcellenceAnalysisHistory';

const DistortionMeter: React.FC<{ value: number }> = ({ value }) => {
    const percentage = Math.max(0, Math.min(100, value));
    const rotation = (percentage / 100) * 180;
    const color = percentage > 75 ? '#E31B23' : percentage > 40 ? '#FDBB2F' : '#00853F';

    return (
        <div className="w-48 h-24 relative mx-auto">
            <div className="w-full h-full rounded-t-full overflow-hidden absolute bottom-0 bg-gray-200"></div>
            <div 
                className="w-full h-full rounded-t-full overflow-hidden absolute bottom-0"
                style={{ clipPath: `path('M 0 96 A 96 96 0 0 1 192 96 L 96 96 Z')`}}
            >
                <div 
                    className="w-full h-full rounded-t-full"
                    style={{ background: `conic-gradient(from 0.75turn at 50% 100%, ${color} ${percentage}%, transparent ${percentage}%)`}}
                ></div>
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-44 h-22 bg-gray-50 rounded-t-full"></div>
            <div 
                className="absolute bottom-0 left-1/2 w-1 h-24 origin-bottom transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-50%) rotate(${rotation-90}deg)`}}
            >
                <div className="w-1 h-22 bg-text-main rounded-full"></div>
            </div>
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-center">
                 <span className="text-3xl font-bold" style={{color}}>{percentage}</span>
                 <span className="text-xs block text-text-light">Index de Distorsion</span>
            </div>
        </div>
    );
};

const AddDataForm: React.FC<{
    t: (key: string) => any;
    onAddPublicRecord: (record: NewPublicRecord) => void;
    closeModal: () => void;
    setNotification: (message: string | null) => void;
}> = ({ t, onAddPublicRecord, closeModal, setNotification }) => {
    const [activeLangTab, setActiveLangTab] = useState<Language>('fr');
    const [formState, setFormState] = useState<NewPublicRecord>({
        title: { fr: '', en: '', wo: '' },
        content: { fr: '', en: '', wo: '' },
    });

    const handleInputChange = (lang: Language, field: 'title' | 'content', value: string) => {
        setFormState(prev => ({
            ...prev,
            [field]: { ...prev[field], [lang]: value }
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formState.title.fr.trim() || !formState.content.fr.trim()) {
            alert('Le titre et le contenu en français sont obligatoires.');
            return;
        }
        onAddPublicRecord(formState);
        setNotification(t('module1.addDataSuccess'));
        closeModal();
    };
    
    const LangTab: React.FC<{lang: Language, label: string}> = ({lang, label}) => (
        <button type="button" onClick={() => setActiveLangTab(lang)} className={`px-4 py-2 text-sm font-semibold rounded-t-lg ${activeLangTab === lang ? 'bg-white border-b-0' : 'bg-gray-100'}`}>
            {label}
        </button>
    )

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
             <div className="border-b border-gray-200">
                <LangTab lang="fr" label={t('module1.inFrench')} />
                <LangTab lang="en" label={t('module1.inEnglish')} />
                <LangTab lang="wo" label={t('module1.inWolof')} />
            </div>

            {(['fr', 'en', 'wo'] as Language[]).map(lang => (
                 <div key={lang} className={activeLangTab === lang ? 'space-y-3' : 'hidden'}>
                    <div>
                        <label className="block text-sm font-medium text-text-light mb-1">{t('module1.titleLabel')} ({lang.toUpperCase()})</label>
                        <input
                            type="text"
                            value={formState.title[lang]}
                            onChange={(e) => handleInputChange(lang, 'title', e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-md"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-light mb-1">{t('module1.contentLabel')} ({lang.toUpperCase()})</label>
                        <textarea
                            rows={5}
                            value={formState.content[lang]}
                            onChange={(e) => handleInputChange(lang, 'content', e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-md"
                         />
                    </div>
                </div>
            ))}
            
            <button type="submit" className="w-full bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-green-800 transition-colors">
                {t('module1.submitDataButton')}
            </button>
        </form>
    );
};

export const Module1_Transparency: React.FC<Module1Props> = ({ t, currentLanguage, publicRecords, onAddPublicRecord, openModal, closeModal, setNotification, onViewProfile }) => {
    
    const [analysisResult, setAnalysisResult] = useState<DistortionAnalysisResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuggesting, setIsSuggesting] = useState(false);
    const [error, setError] = useState('');
    const [filter, setFilter] = useState('');
    const [expandedRecordId, setExpandedRecordId] = useState<string | null>(null);
    const [selectedSourceId, setSelectedSourceId] = useState<string | null>(null);
    const [sortKey, setSortKey] = useState<'score' | 'name'>('score');
    const [analysisHistory, setAnalysisHistory] = useState<AnalysisHistoryItem[]>(() => {
        try {
            const storedHistory = localStorage.getItem(ANALYSIS_HISTORY_KEY);
            if (storedHistory) {
                return JSON.parse(storedHistory).map((item: any) => ({
                    ...item,
                    timestamp: new Date(item.timestamp), // re-hydrate Date object
                }));
            }
        } catch (e) {
            console.error("Failed to parse analysis history from localStorage", e);
        }
        return [];
    });
    
    const { logActivity, isGuest } = useContext(UserContext);

    const exampleStatements = useMemo(() => [
        { fr: "Le gouvernement a baissé les subventions pour l'artisanat cette année.", en: "The government has lowered craft subsidies this year.", wo: "Nguur gi wàññi na subventions artisanat yi ren ji." },
        { fr: "Les infrastructures reçoivent le plus gros morceau du budget 2024, soit 25%.", en: "Infrastructure receives the largest piece of the 2024 budget at 25%.", wo: "Infrastructures yi ñoo jël pàcc bu gën a mag ci budget 2024, di 25%." }
    ], []);

    const [publicStatement, setPublicStatement] = useState(exampleStatements[0][currentLanguage]);

    const topLeaders = useMemo(() => {
        const sorted = [...leaders].sort((a, b) => b.score - a.score);
        const top5 = sorted.slice(0, 5);

        if (sortKey === 'name') {
            top5.sort((a, b) => a.name.localeCompare(b.name));
        }
        // if score, it's already sorted that way
        return top5;
    }, [sortKey]);

    useEffect(() => {
        if (publicRecords.length > 0 && !selectedSourceId) {
            setSelectedSourceId(publicRecords[0].id);
        }
    }, [publicRecords, selectedSourceId]);

    useEffect(() => {
        try {
            localStorage.setItem(ANALYSIS_HISTORY_KEY, JSON.stringify(analysisHistory));
        } catch (e) {
            console.error("Failed to save analysis history to localStorage", e);
        }
    }, [analysisHistory]);

    useEffect(() => {
        const currentExample = exampleStatements.find(ex => Object.values(ex).includes(publicStatement));
        if (currentExample && currentExample[currentLanguage] !== publicStatement) {
            setPublicStatement(currentExample[currentLanguage]);
        }
    }, [currentLanguage, publicStatement, exampleStatements]);


    const selectedSourceRecord = useMemo(() => publicRecords.find(r => r.id === selectedSourceId), [publicRecords, selectedSourceId]);
    
    const handleAnalyze = async () => {
        if (!publicStatement.trim() || !selectedSourceRecord) return;
        setIsLoading(true);
        setError('');
        setAnalysisResult(null);
        try {
            const sourceOfTruth = selectedSourceRecord.content[currentLanguage];
            const result = await analyzeDistortion(publicStatement, sourceOfTruth, currentLanguage);
            setAnalysisResult(result);

            const newHistoryItem: AnalysisHistoryItem = {
                id: Date.now(),
                statement: publicStatement,
                sourceTitle: selectedSourceRecord.title,
                result: result,
                timestamp: new Date()
            };
            setAnalysisHistory(prev => [newHistoryItem, ...prev].slice(0, 20)); // Keep last 20

            if (!isGuest) {
              logActivity('ANALYZE_DISTORTION', `Analyzed a public statement.`);
            }
        } catch (err) {
            setError(t('module1.error'));
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleSuggest = async () => {
        if (!selectedSourceRecord) return;
        setIsSuggesting(true);
        setError('');
        try {
            const sourceOfTruth = selectedSourceRecord.content[currentLanguage];
            const suggestion = await suggestStatement(sourceOfTruth, currentLanguage);
            setPublicStatement(suggestion);
        } catch (err) {
             setError(t('module1.error'));
        } finally {
            setIsSuggesting(false);
        }
    }

    const filteredRecords = publicRecords.filter(record => {
        const lowerCaseFilter = filter.toLowerCase();
        const titleMatch = record.title[currentLanguage].toLowerCase().includes(lowerCaseFilter);
        const contentMatch = record.content[currentLanguage].toLowerCase().includes(lowerCaseFilter);
        return titleMatch || contentMatch;
    });

    const handleOpenAddModal = () => {
        openModal(t('module1.addDataTitle'), <AddDataForm t={t} onAddPublicRecord={onAddPublicRecord} closeModal={closeModal} setNotification={setNotification} />);
    };

    const LoadingSpinner: React.FC = () => (
        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
    );

    const SkeletonLoader: React.FC = () => (
         <div className="mt-4 p-4 bg-gray-50 rounded-lg">
             <div className="space-y-3 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                <div className="h-4 bg-gray-300 rounded"></div>
                <div className="h-4 bg-gray-300 rounded w-5/6"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
            </div>
         </div>
    );

    return (
        <div className="animate-fade-in space-y-8">
            <h2 className="text-2xl font-bold text-text-main mb-6">{t('module1.title')}</h2>
            
            <Card title={t('module1.publicDataTitle')}>
                 <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
                    <input
                        type="text"
                        placeholder={t('module1.filter')}
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="w-full md:w-2/3 p-2 border border-gray-300 rounded-md"
                    />
                    {!isGuest && (
                        <button 
                            onClick={handleOpenAddModal}
                            className="w-full md:w-auto bg-secondary text-primary font-bold py-2 px-4 rounded-md hover:opacity-90 transition-opacity shadow text-sm whitespace-nowrap"
                        >
                            + {t('module1.addDataAction')}
                        </button>
                    )}
                </div>

                <div className="space-y-2 max-h-72 overflow-y-auto pr-2">
                    {filteredRecords.map(record => {
                        const isExpanded = expandedRecordId === record.id;
                        const isSelectedSource = selectedSourceId === record.id;
                        const content = record.content[currentLanguage];
                        const snippet = content.length > 100 ? content.substring(0, 100) + '...' : content;

                        return (
                            <div key={record.id} className={`p-3 rounded-lg border transition-all ${isSelectedSource ? 'bg-blue-50 border-blue-300' : 'bg-gray-50 border-gray-200'}`}>
                                <div className="flex justify-between items-start">
                                    <div className="flex-1 cursor-pointer" onClick={() => setExpandedRecordId(isExpanded ? null : record.id)}>
                                        <h4 className="font-semibold text-text-main">{record.title[currentLanguage]}</h4>
                                        <p className="text-sm text-text-light mt-1">
                                            {isExpanded ? content : snippet}
                                        </p>
                                    </div>
                                    <button 
                                        onClick={() => setSelectedSourceId(record.id)}
                                        disabled={isSelectedSource}
                                        className="ml-4 text-xs font-semibold py-1 px-3 rounded-full transition-colors disabled:cursor-not-allowed whitespace-nowrap
                                            disabled:bg-primary disabled:text-white
                                            bg-gray-200 hover:bg-gray-300 text-text-main"
                                    >
                                        {isSelectedSource ? 'Source Sélectionnée' : 'Utiliser comme Source'}
                                    </button>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </Card>

            <Card title={t('module1.topTransparentActorsTitle')}>
                <div className="flex items-center gap-4 mb-4">
                    <span className="text-sm font-semibold text-text-light">{t('module1.sortBy')}:</span>
                    <div className="flex gap-2">
                        <button onClick={() => setSortKey('score')} className={`px-3 py-1 text-sm font-semibold rounded-full ${sortKey === 'score' ? 'bg-primary text-white' : 'bg-gray-200'}`}>
                            {t('module1.sortOptions.score')}
                        </button>
                        <button onClick={() => setSortKey('name')} className={`px-3 py-1 text-sm font-semibold rounded-full ${sortKey === 'name' ? 'bg-primary text-white' : 'bg-gray-200'}`}>
                             {t('module1.sortOptions.name')}
                        </button>
                    </div>
                </div>
                <div className="space-y-3">
                    {topLeaders.map(leader => {
                        const scoreColor = leader.score > 75 ? 'text-senegal-green' : leader.score < 50 ? 'text-senegal-red' : 'text-yellow-600';
                        return (
                            <div key={leader.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                                <img src={leader.avatarUrl} alt={leader.name} className="w-12 h-12 rounded-full" />
                                <div className="flex-1">
                                    <p className="font-bold text-text-main">{leader.name}</p>
                                    <p className="text-xs text-text-light">{leader.title[currentLanguage]}</p>
                                </div>
                                <div className="text-center">
                                    <p className={`text-2xl font-bold ${scoreColor}`}>{leader.score}</p>
                                </div>
                                <button
                                    onClick={() => onViewProfile(leader)}
                                    className="text-xs font-semibold py-1 px-3 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                                >
                                    {t('module3.viewProfile')}
                                </button>
                            </div>
                        )
                    })}
                </div>
            </Card>

            <Card title={t('module1.distortionAnalyzerTitle')}>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-text-light mb-1" htmlFor="source-truth">
                            {t('module1.sourceOfTruthLabel')}
                        </label>
                        <div id="source-truth" className="w-full p-3 bg-gray-100 border border-gray-200 rounded-md text-sm text-gray-700 min-h-[6rem] max-h-28 overflow-y-auto">
                           {selectedSourceRecord ? (
                               <><strong>{selectedSourceRecord.title[currentLanguage]}:</strong> {selectedSourceRecord.content[currentLanguage]}</>
                           ) : (
                               <span className="text-gray-500 italic">Veuillez sélectionner ou ajouter une source de données.</span>
                           )}
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-light mb-1" htmlFor="public-statement">
                            {t('module1.publicStatementLabel')}
                        </label>
                        <textarea
                            id="public-statement"
                            value={publicStatement}
                            onChange={(e) => setPublicStatement(e.target.value)}
                            rows={4}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary focus:border-secondary transition"
                            placeholder="e.g., 'The government has not increased the artisan budget this year.'"
                            disabled={!selectedSourceRecord}
                        />
                         <div className="text-xs text-text-light mt-1">
                            {t('module1.tryExample')}
                            {exampleStatements.map((ex, i) => (
                                <button key={i} onClick={() => setPublicStatement(ex[currentLanguage])} className="ml-2 text-blue-600 hover:underline" disabled={!selectedSourceRecord}>
                                    {t('module1.example')} {i+1}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="flex space-x-2">
                         <button
                            onClick={handleSuggest}
                            disabled={isSuggesting || isLoading || !selectedSourceRecord}
                            className="w-1/2 bg-secondary text-primary font-bold py-3 px-4 rounded-md hover:opacity-90 transition-colors disabled:bg-gray-400 flex items-center justify-center"
                        >
                            {isSuggesting && <LoadingSpinner />}
                            💡 {isSuggesting ? t('module1.suggesting') : t('module1.suggestButton')}
                        </button>
                        <button
                            onClick={handleAnalyze}
                            disabled={isLoading || isSuggesting || !publicStatement.trim() || !selectedSourceRecord}
                            className="w-1/2 bg-primary text-white font-bold py-3 px-4 rounded-md hover:bg-green-800 transition-colors disabled:bg-gray-400 flex items-center justify-center"
                        >
                            {isLoading && <LoadingSpinner />}
                            {isLoading ? t('module1.loading') : t('module1.analyzeButton')}
                        </button>
                    </div>

                    {isLoading && <SkeletonLoader />}
                    {error && <p className="text-senegal-red text-sm">{error}</p>}
                    {analysisResult && (
                         <div className="mt-4 p-4 bg-gray-50 border-t-4 rounded-b-lg animate-fade-in" style={{borderColor: analysisResult.isDistorted ? '#E31B23' : '#00853F'}}>
                            <h4 className="font-bold text-lg mb-4 text-center">{t('module1.analysisResult')}</h4>
                            <div className="text-center mb-6">
                                <p className={`text-2xl font-bold ${analysisResult.isDistorted ? 'text-senegal-red' : 'text-senegal-green'}`}>
                                    {analysisResult.isDistorted ? `⚠️ ${t('module1.verdict.distorted')}` : `✅ ${t('module1.verdict.aligned')}`}
                                </p>
                            </div>
                            
                            <DistortionMeter value={analysisResult.distortionIndex} />
                            
                             <div className="mt-6">
                                <p className="text-text-light whitespace-pre-wrap">{analysisResult.summary}</p>

                                {analysisResult.keyPoints && analysisResult.keyPoints.length > 0 && (
                                    <div className="mt-4">
                                        <h5 className="font-semibold text-text-main">{t('module1.keyPoints')}</h5>
                                        <ul className="list-disc list-inside space-y-1 text-text-light text-sm mt-2">
                                            {analysisResult.keyPoints.map((point, i) => <li key={i}>{point}</li>)}
                                        </ul>
                                    </div>
                                )}
                             </div>
                        </div>
                    )}
                </div>
            </Card>

            {analysisHistory.length > 0 && (
                <Card title={t('module1.analysisHistory')}>
                    <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                       {analysisHistory.map(item => (
                           <details key={item.id} className="bg-gray-50 p-3 rounded-lg">
                               <summary className="cursor-pointer font-semibold text-sm text-text-main">
                                   "{item.statement.substring(0, 50)}..." 
                                   <span className={`ml-2 text-xs font-bold ${item.result.isDistorted ? 'text-senegal-red' : 'text-senegal-green'}`}>
                                       ({item.result.distortionIndex}%)
                                   </span>
                                   <span className="text-xs text-gray-400 float-right">{item.timestamp.toLocaleTimeString()}</span>
                               </summary>
                               <div className="mt-2 pt-2 border-t">
                                   <p className="text-xs text-text-light"><b>Source:</b> {item.sourceTitle[currentLanguage]}</p>
                                   <p className="text-xs text-text-light mt-1 whitespace-pre-wrap">{item.result.summary}</p>
                               </div>
                           </details>
                       ))}
                    </div>
                </Card>
            )}
        </div>
    );
};