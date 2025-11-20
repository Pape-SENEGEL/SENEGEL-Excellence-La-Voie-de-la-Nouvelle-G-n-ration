import React, { useState, useContext } from 'react';
import { leaders } from '../data/mockData';
import { Language, Leader } from '../types';
import { UserContext } from '../contexts/UserContext';
import { Card } from './common/Card';

interface Module3Props {
  t: (key: string) => string;
  currentLanguage: Language;
  onViewProfile: (leader: Leader) => void;
}

const LeaderCard: React.FC<{leader: Leader; t: (key: string) => string; currentLanguage: Language; onViewProfile: (leader: Leader) => void;}> = ({leader, t, currentLanguage, onViewProfile}) => {
    const scoreColor = leader.score > 75 ? 'text-senegal-green' : leader.score < 50 ? 'text-senegal-red' : 'text-yellow-600';
    return (
        <div className="bg-white rounded-lg shadow p-4">
            <div className="flex flex-col md:flex-row items-center md:space-x-4 space-y-3 md:space-y-0">
                <img src={leader.avatarUrl} alt={leader.name} className="w-20 h-20 rounded-full border-4 border-gray-200"/>
                <div className="flex-1 text-center md:text-left">
                    <h4 className="font-bold text-text-main">{leader.name}</h4>
                    <p className="text-sm text-text-light">{leader.title[currentLanguage]}</p>
                </div>
                <div className="text-center">
                     <p className={`text-3xl font-bold ${scoreColor}`}>{leader.score}</p>
                     <p className="text-xs text-text-light">Score</p>
                </div>
                <button 
                    onClick={() => onViewProfile(leader)}
                    className="bg-gray-100 text-sm text-text-light font-semibold py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors w-full md:w-auto"
                >
                    {t('module3.viewProfile')}
                </button>
            </div>
             <div className="mt-4 pt-4 border-t border-gray-200">
                <details>
                    <summary className="cursor-pointer text-sm font-semibold text-primary select-none">Record Summary</summary>
                    <div className="mt-2 text-xs space-y-2 animate-fade-in">
                        <div className="bg-green-50 p-2 rounded">
                            <h5 className="font-bold text-green-700">Positive Actions</h5>
                            <ul className="list-disc list-inside text-text-light pl-2">
                                {leader.record.positive.map((item, i) => <li key={i}>{item.text[currentLanguage]}</li>)}
                            </ul>
                        </div>
                        <div className="bg-red-50 p-2 rounded">
                            <h5 className="font-bold text-red-700">Negative Actions</h5>
                            <ul className="list-disc list-inside text-text-light pl-2">
                                {leader.record.negative.map((item, i) => <li key={i}>{item.text[currentLanguage]}</li>)}
                            </ul>
                        </div>
                    </div>
                </details>
            </div>
        </div>
    );
};


export const Module3_Citizenship: React.FC<Module3Props> = ({ t, currentLanguage, onViewProfile }) => {
    const { logActivity, isGuest } = useContext(UserContext);
    const exemplaryLeaders = leaders.filter(l => l.category === 'Exemplary');
    const concerningLeaders = leaders.filter(l => l.category === 'Concerning');

    const [rating, setRating] = useState('');
    const [justification, setJustification] = useState('');
    const [selectedLeaderId, setSelectedLeaderId] = useState(() => (leaders.length > 0 ? leaders[0].id.toString() : ''));
    const [submitted, setSubmitted] = useState(false);

    const handleSubmitRating = (e: React.FormEvent) => {
        e.preventDefault();
        if(!rating || !justification) {
            alert("Veuillez remplir tous les champs.");
            return;
        }

        const ratedLeader = leaders.find(l => l.id.toString() === selectedLeaderId);
        if (ratedLeader) {
            logActivity('RATE_LEADER', `Rated ${ratedLeader.name} with a score of ${rating}.`);
        }

        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setRating('');
            setJustification('');
        }, 3000);
    }

    return (
    <div className="animate-fade-in space-y-8">
        <h2 className="text-2xl font-bold text-text-main mb-6">{t('module3.title')}</h2>
        
        <Card title={t('module3.exemplaryTitle')} bg="bg-green-50">
            <div className="space-y-4">
                {exemplaryLeaders.map(leader => <LeaderCard key={leader.id} leader={leader} t={t} currentLanguage={currentLanguage} onViewProfile={onViewProfile} />)}
            </div>
        </Card>

        <Card title={t('module3.concerningTitle')} bg="bg-red-50">
            <div className="space-y-4">
                {concerningLeaders.map(leader => <LeaderCard key={leader.id} leader={leader} t={t} currentLanguage={currentLanguage} onViewProfile={onViewProfile} />)}
            </div>
        </Card>

        <Card title={t('module3.rateLeaders')}>
            {isGuest ? (
                <div className="text-center p-4 bg-gray-100 rounded-lg">
                    <p className="text-text-light font-semibold">{t('prompts.signUpToRate')}</p>
                </div>
            ) : leaders.length > 0 ? (
                <form onSubmit={handleSubmitRating} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-text-light mb-1">Sélectionner un Acteur Public</label>
                        <select value={selectedLeaderId} onChange={(e) => setSelectedLeaderId(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md">
                            {leaders.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-light mb-1">{t('module3.ratingLabel')}</label>
                        <input type="number" min="0" max="100" value={rating} onChange={(e) => setRating(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md" required/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-light mb-1">{t('module3.justificationLabel')}</label>

                        <textarea rows={3} value={justification} onChange={(e) => setJustification(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md" required />
                    </div>
                    <button type="submit" className="w-full bg-primary text-white font-bold py-3 px-4 rounded-md hover:bg-green-800 transition-colors">
                        {t('module3.submitRating')}
                    </button>
                    {submitted && <p className="text-center text-senegal-green mt-2 animate-fade-in">✔️ {t('module3.ratingSubmitted')}</p>}
                </form>
            ) : (
                 <p className="text-text-light text-center">Aucun acteur public disponible pour l'évaluation.</p>
            )}
        </Card>
    </div>
    );
};