import React, { useState, useContext, useEffect } from 'react';
import { scenario } from '../data/mockData';
import { Language } from '../types';
import { UserContext } from '../contexts/UserContext';
import { Card } from './common/Card';

interface Module4Props {
  t: (key: string) => string;
  currentLanguage: Language;
}

interface ForumPost {
    id: number;
    text: string;
    attachment?: {
        name: string;
        type: string;
        url: string;
    };
}

const FORUM_POSTS_KEY = 'senegelExcellenceForumPosts';

const PostAttachment: React.FC<{attachment: ForumPost['attachment']}> = ({ attachment }) => {
    if (!attachment) return null;
    
    const attachmentElement = () => {
        if (attachment.type.startsWith('image/')) {
            return <img src={attachment.url} alt={attachment.name} className="mt-2 rounded-lg max-w-full md:max-w-sm max-h-80 object-cover" />;
        }
        if (attachment.type.startsWith('video/')) {
            return <video src={attachment.url} controls className="mt-2 rounded-lg max-w-full md:max-w-sm" />;
        }
        if (attachment.type.startsWith('audio/')) {
            return <audio src={attachment.url} controls className="mt-2 w-full" />;
        }
        // For PDF and other documents
        return (
            <div className="mt-2 p-3 bg-gray-200 rounded-lg border border-gray-300">
                <a href={attachment.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 font-semibold hover:underline flex items-center space-x-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2-2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                    </svg>
                    <span>{attachment.name}</span>
                </a>
            </div>
        );
    }

    return <div className="pt-2">{attachmentElement()}</div>;
};

export const Module4_Formation: React.FC<Module4Props> = ({ t, currentLanguage }) => {
    const { logActivity, isGuest } = useContext(UserContext);
    const [forumPosts, setForumPosts] = useState<ForumPost[]>(() => {
        try {
            const stored = localStorage.getItem(FORUM_POSTS_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    });
    const [newPost, setNewPost] = useState('');
    const [attachment, setAttachment] = useState<File | null>(null);
    const [simulatorResponse, setSimulatorResponse] = useState('');
    const [feedback, setFeedback] = useState('');

    useEffect(() => {
        try {
            localStorage.setItem(FORUM_POSTS_KEY, JSON.stringify(forumPosts));
        } catch (e) {
            console.error("Failed to save forum posts to localStorage", e);
        }
    }, [forumPosts]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setAttachment(e.target.files[0]);
        }
    };

    const handlePost = () => {
        if (newPost.trim() || attachment) {
            const newPostObject: ForumPost = { id: Date.now(), text: newPost };

            if (attachment) {
                newPostObject.attachment = {
                    name: attachment.name,
                    type: attachment.type,
                    url: URL.createObjectURL(attachment),
                };
            }

            setForumPosts(prev => [newPostObject, ...prev]);
            setNewPost('');
            setAttachment(null);
            logActivity('FORUM_POST', `Posted in the Civic Community forum.`);
        }
    };
    
    const handleSubmitResponse = (e: React.FormEvent) => {
        e.preventDefault();
        if (!simulatorResponse.trim()) return;
        setFeedback(t('module4.feedback'));
        logActivity('SIMULATOR_RESPONSE', `Responded to a social crisis simulator scenario.`);
    };

    return (
        <div className="animate-fade-in space-y-8">
            <h2 className="text-2xl font-bold text-text-main mb-6">{t('module4.title')}</h2>

            <Card title={t('module4.simulatorTitle')}>
                <div className="p-4 bg-yellow-50 border-l-4 border-senegal-yellow rounded-r-lg mb-4">
                    <p className="font-semibold text-text-main">{t('module4.scenario')}:</p>
                    <p className="text-text-light">{scenario[currentLanguage]}</p>
                </div>
                {isGuest ? (
                     <div className="text-center p-4 bg-gray-100 rounded-lg">
                        <p className="text-text-light font-semibold">{t('prompts.signUpToParticipate')}</p>
                    </div>
                ) : (
                    <>
                        <form onSubmit={handleSubmitResponse} className="space-y-2">
                            <label className="block text-sm font-medium text-text-light">{t('module4.yourResponse')}</label>
                            <textarea 
                                rows={4} 
                                value={simulatorResponse}
                                onChange={(e) => setSimulatorResponse(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded-md"
                                placeholder="Ex: 'Attendons de vérifier les sources officielles sur la plateforme SENEGEL Excellence avant de partager...'"
                            />
                            <button type="submit" className="w-full bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-green-800 transition-colors">
                                {t('module4.submitResponse')}
                            </button>
                        </form>
                        {feedback && (
                            <div className="mt-4 p-3 bg-blue-50 text-blue-800 border-l-4 border-blue-500 rounded-r-lg animate-fade-in">
                                <p><span className="font-bold">Feedback:</span> {feedback}</p>
                            </div>
                        )}
                    </>
                )}
            </Card>

            <Card title={t('module4.forumTitle')}>
                {isGuest ? (
                     <div className="text-center p-4 bg-gray-100 rounded-lg">
                        <p className="text-text-light font-semibold">{t('prompts.signUpToParticipate')}</p>
                    </div>
                ) : (
                    <div className="mb-4">
                        <div className="flex space-x-2">
                            <input 
                                type="text"
                                value={newPost}
                                onChange={(e) => setNewPost(e.target.value)}
                                placeholder={t('module4.postPlaceholder')}
                                className="flex-1 p-2 border border-gray-300 rounded-md"
                                onKeyDown={(e) => e.key === 'Enter' && handlePost()}
                            />
                             <input
                                type="file"
                                id="forum-attachment"
                                className="hidden"
                                onChange={handleFileChange}
                            />
                            <label htmlFor="forum-attachment" className="cursor-pointer bg-gray-200 text-text-light font-bold py-2 px-4 rounded-md hover:bg-gray-300 transition-opacity flex items-center" aria-label="Attach file">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M8 4a3 3 0 00-3 3v4a3 3 0 006 0V7a1 1 0 112 0v4a5 5 0 01-10 0V7a5 5 0 0110 0v4a3 3 0 11-6 0V7a1 1 0 012 0v4a1 1 0 102 0V7a3 3 0 00-3-3z" clipRule="evenodd" />
                                </svg>
                            </label>
                            <button onClick={handlePost} className="bg-secondary text-primary font-bold py-2 px-4 rounded-md hover:opacity-90 transition-opacity">
                                {t('module4.postButton')}
                            </button>
                        </div>
                        {attachment && (
                            <div className="mt-2 flex items-center justify-between p-2 bg-gray-100 rounded-md text-sm animate-fade-in">
                                <span className="text-text-light truncate pr-2">📎 {attachment.name}</span>
                                <button onClick={() => setAttachment(null)} className="text-red-500 hover:text-red-700 font-bold text-lg leading-none">&times;</button>
                            </div>
                        )}
                    </div>
                )}
                <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                    {forumPosts.map((post) => (
                        <div key={post.id} className="p-3 bg-gray-100 rounded-lg text-sm text-text-main animate-fade-in">
                           {post.text && <p className="whitespace-pre-wrap">{post.text}</p>}
                           {post.attachment && <PostAttachment attachment={post.attachment} />}
                        </div>
                    ))}
                    <div className="p-3 bg-gray-50 rounded-lg text-sm text-gray-500 italic">
                        Un citoyen a partagé le rapport budgétaire 2024.
                    </div>
                </div>
            </Card>
        </div>
    );
};