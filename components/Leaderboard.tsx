import React, { useMemo } from 'react';
import { LeaderboardUser } from '../types';

interface LeaderboardProps {
    currentUser: {
        id: string;
        username: string;
        avatarUrl: string;
        civicScore: number;
    };
    t: (key: string) => string;
}

const generateMockUsers = (currentUser: LeaderboardProps['currentUser']): LeaderboardUser[] => {
    const mockUsers: LeaderboardUser[] = [
        { id: '2', username: 'Aissatou Diallo', avatarUrl: 'https://picsum.photos/id/237/100/100', civicScore: currentUser.civicScore + 115 },
        { id: '3', username: 'Moussa Sow', avatarUrl: 'https://picsum.photos/id/238/100/100', civicScore: currentUser.civicScore + 75 },
        { id: '4', username: 'Fatou Ndiaye', avatarUrl: 'https://picsum.photos/id/239/100/100', civicScore: currentUser.civicScore + 30 },
        { id: '5', username: 'Cheikh Diop', avatarUrl: 'https://picsum.photos/id/240/100/100', civicScore: Math.max(20, currentUser.civicScore - 40) },
        { id: '6', username: 'Aminata Fall', avatarUrl: 'https://picsum.photos/id/241/100/100', civicScore: Math.max(10, currentUser.civicScore - 80) },
    ];
    return mockUsers;
}


export const Leaderboard: React.FC<LeaderboardProps> = ({ currentUser, t }) => {

    const sortedUsers = useMemo(() => {
        const allUsers = [currentUser, ...generateMockUsers(currentUser)];
        return allUsers.sort((a, b) => b.civicScore - a.civicScore);
    }, [currentUser]);

    return (
        <div className="bg-white rounded-lg shadow-md h-full flex flex-col">
            <h3 className="text-xl font-bold text-primary p-6 pb-4">{t('dashboard.leaderboardTitle')}</h3>
            <div className="flex-1 overflow-y-auto">
                 <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 sticky top-0">
                        <tr>
                            <th scope="col" className="px-6 py-3 w-1/6">{t('dashboard.rank')}</th>
                            <th scope="col" className="px-6 py-3 w-3/6">{t('dashboard.citizen')}</th>
                            <th scope="col" className="px-6 py-3 w-2/6 text-right">{t('dashboard.score')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedUsers.map((user, index) => {
                             const isCurrentUser = user.id === currentUser.id;
                             return (
                                <tr key={user.id} className={`border-b ${isCurrentUser ? 'bg-yellow-50' : 'bg-white'}`}>
                                    <td className="px-6 py-4 font-bold text-lg text-primary">#{index + 1}</td>
                                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                        <div className="flex items-center space-x-3">
                                            <img className="w-10 h-10 rounded-full" src={user.avatarUrl} alt={`${user.username} avatar`} />
                                            <span>{user.username}</span>
                                        </div>
                                    </th>
                                    <td className="px-6 py-4 text-right font-semibold text-text-main">{user.civicScore}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};