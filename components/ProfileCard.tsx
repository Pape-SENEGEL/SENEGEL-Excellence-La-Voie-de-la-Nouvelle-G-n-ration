

import React, { useState, useContext, useEffect } from 'react';
import { UserContext } from '../contexts/UserContext';

interface ProfileCardProps {
    t: (key: string) => any;
    onCustomizeModules: () => void;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ t, onCustomizeModules }) => {
    const { user, civicScore, streakCount, updateProfile } = useContext(UserContext);
    const [isEditing, setIsEditing] = useState(false);
    const [formState, setFormState] = useState({ username: user?.username || '', avatarUrl: user?.avatarUrl || '' });
    
    useEffect(() => {
        if (user) {
            setFormState({ username: user.username, avatarUrl: user.avatarUrl });
        }
    }, [user]);

    if (!user) return null;

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
        setFormState({ username: user.username, avatarUrl: user.avatarUrl });
    };

    const handleSave = () => {
        updateProfile({ username: formState.username, avatarUrl: formState.avatarUrl });
        setIsEditing(false);
    };

    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-primary mb-4">{t('dashboard.profileCard')}</h3>
            <div className="flex flex-col items-center space-y-4">
                <img src={user.avatarUrl} alt="User avatar" className="w-24 h-24 rounded-full border-4 border-senegal-yellow shadow-md" />
                <h4 className="text-2xl font-bold text-text-main">{user.username}</h4>
                <div className="text-center">
                    <p className="text-4xl font-bold text-primary">{civicScore}</p>
                    <p className="text-sm font-semibold text-text-light">{t('dashboard.civicScore')}</p>
                </div>
                {streakCount > 0 && (
                    <div className="flex items-center space-x-2 text-lg font-bold text-orange-500">
                        <span>🔥</span>
                        <span>{t('dashboard.streak').replace('{count}', streakCount)}</span>
                    </div>
                )}
                {!isEditing && (
                     <div className="flex flex-col sm:flex-row gap-2 w-full pt-2">
                        <button onClick={handleEdit} className="flex-1 bg-secondary text-primary text-sm font-bold py-2 px-4 rounded-full hover:opacity-90 transition-opacity">
                            {t('dashboard.editProfile')}
                        </button>
                         <button onClick={onCustomizeModules} className="flex-1 bg-gray-200 text-text-light text-sm font-bold py-2 px-4 rounded-full hover:bg-gray-300 transition-opacity">
                            {t('dashboard.customizeModulesAction')}
                        </button>
                    </div>
                )}
            </div>
            {isEditing && (
                <div className="w-full space-y-3 pt-4 border-t mt-4 animate-fade-in">
                    <div>
                        <label className="block text-sm font-medium text-text-light">{t('dashboard.username')}</label>
                        <input type="text" value={formState.username} onChange={(e) => setFormState({ ...formState, username: e.target.value })} className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-light">{t('dashboard.avatarUrl')}</label>
                        <input type="text" value={formState.avatarUrl} onChange={(e) => setFormState({ ...formState, avatarUrl: e.target.value })} className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                    </div>
                    <div className="flex space-x-2 pt-2">
                        <button onClick={handleCancel} className="w-full bg-gray-200 text-text-light font-bold py-2 px-4 rounded-md hover:bg-gray-300 transition-colors">
                            {t('dashboard.cancelProfile')}
                        </button>
                        <button onClick={handleSave} className="w-full bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-green-800 transition-colors">
                            {t('dashboard.saveProfile')}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};