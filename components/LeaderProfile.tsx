import React from 'react';
import { Language, Leader, PublicRecordLink } from '../types';

interface LeaderProfileProps {
    leader: Leader;
    onBack: () => void;
    t: (key: string) => string;
    currentLanguage: Language;
    onViewPublicRecord: (recordId: string) => void;
}

const RecordList: React.FC<{title: string; items: PublicRecordLink[]; color: string; onViewPublicRecord: (recordId: string) => void; currentLanguage: Language;}> = ({title, items, color, onViewPublicRecord, currentLanguage}) => (
    <div className={`bg-${color}-50 p-4 rounded-lg`}>
        <h4 className={`font-bold text-lg mb-2 text-${color}-700`}>{title}</h4>
        <ul className="list-disc list-inside space-y-1 text-text-light">
            {items.map((item, index) => {
                const isClickable = !!item.recordId;
                const content = <li key={index}>{item.text[currentLanguage]}</li>;

                if (isClickable) {
                    return (
                        <button
                            key={index}
                            onClick={() => onViewPublicRecord(item.recordId!)}
                            className="text-left w-full hover:bg-gray-100 p-1 rounded transition-colors"
                        >
                           <span className="text-blue-600 hover:underline">{item.text[currentLanguage]}</span> 🔗
                        </button>
                    )
                }
                return <li key={index}>{item.text[currentLanguage]}</li>
            })}
        </ul>
    </div>
)

export const LeaderProfile: React.FC<LeaderProfileProps> = ({ leader, onBack, t, currentLanguage, onViewPublicRecord }) => {
    const scoreColor = leader.score > 75 ? 'text-senegal-green' : leader.score < 50 ? 'text-senegal-red' : 'text-yellow-600';
    
    return (
        <div className="animate-fade-in">
            <button onClick={onBack} className="mb-6 bg-white hover:bg-gray-100 text-text-light font-semibold py-2 px-4 border border-gray-300 rounded-lg shadow-sm transition-colors">
                {t('module3.backToList')}
            </button>

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                    <div className="flex flex-col md:flex-row items-center text-center md:text-left md:space-x-6">
                        <img src={leader.avatarUrl} alt={leader.name} className="w-32 h-32 rounded-full border-8 border-gray-200 mb-4 md:mb-0 flex-shrink-0"/>
                        <div className="flex-1">
                            <h2 className="text-3xl font-bold text-primary">{leader.name}</h2>
                            <p className="text-lg text-text-light">{leader.title[currentLanguage]}</p>
                            <div className="mt-4 inline-block bg-gray-100 p-3 rounded-lg">
                                <p className={`text-5xl font-bold ${scoreColor}`}>{leader.score}</p>
                                <p className="text-sm text-text-light font-semibold">{t('module3.publicTrustScore')}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-50 p-6">
                    <h3 className="text-xl font-bold text-primary mb-4">Dossier Public</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                        <RecordList title={t('module3.positiveActions')} items={leader.record.positive} color="green" onViewPublicRecord={onViewPublicRecord} currentLanguage={currentLanguage} />
                        <RecordList title={t('module3.negativeActions')} items={leader.record.negative} color="red" onViewPublicRecord={onViewPublicRecord} currentLanguage={currentLanguage} />
                    </div>
                </div>
            </div>
        </div>
    );
};