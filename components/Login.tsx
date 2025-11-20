import React, { useState, useContext } from 'react';
import { UserContext } from '../contexts/UserContext';

interface LoginProps {
    t: (key: string) => string;
}

const SocialIcon: React.FC<{ platform: string }> = ({ platform }) => {
    // FIX: Replaced JSX.Element with React.ReactNode to resolve "Cannot find namespace 'JSX'" error.
    const icons: { [key: string]: React.ReactNode } = {
        google: <g><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/><path d="M1 1h22v22H1z" fill="none"/></g>,
        facebook: <path fill="#1877F2" d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/>,
        whatsapp: <g><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="#4CAF50"/><path d="M16.75 13.96c.25.13.41.2.46.3.06.11.04.61-.21 1.15-.23.5-.48.93-.73 1.08-.23.15-.56.19-.86.12-.29-.07-1.25-.48-2.36-1.32-.87-.65-1.37-1.22-1.84-1.76-.48-.54-1.04-1.2-1.04-1.84 0-.64.33-1 .48-1.15.15-.15.33-.2.48-.2.15 0 .33-.03.48.28.18.38.56 1.35.61 1.45.05.1.08.15.03.28-.05.13-.08.15-.16.23-.08.08-.14.15-.2.2-.06.05-.13.1-.04.23.09.13.41.58.87 1.01.69.65 1.22.9 1.37 1.04.15.14.23.11.33-.05.1-.16.43-.51.56-.69.13-.18.26-.15.43-.1z" fill="white"/></g>,
        tiktok: <path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.03-4.83-.95-6.43-2.88-1.59-1.92-2.31-4.58-1.97-7.18.34-2.6 1.88-4.94 4.09-6.31 2.2-1.37 4.79-1.68 7.18-1.04v3.88c-1.16-.32-2.33-.44-3.5-.32-1.75.18-3.38.92-4.5 2.12-1.12 1.2-1.74 2.78-1.71 4.41.03 1.64.63 3.21 1.75 4.35 1.12 1.14 2.71 1.74 4.32 1.71 1.61-.03 3.14-.64 4.25-1.77 1.11-1.13 1.68-2.7 1.66-4.28.01-3.39.01-6.78.01-10.16z"/>,
        instagram: <g><radialGradient id="ig-grad" cx="0.3" cy="1" r="1"><stop offset="0" stopColor="#FDCB58"/><stop offset="0.5" stopColor="#F56040"/><stop offset="1" stopColor="#D9317A"/></radialGradient><path d="M12 2c2.72 0 3.05.01 4.12.06 1.06.05 1.79.22 2.42.47.65.25 1.13.59 1.64 1.1a4.9 4.9 0 0 1 1.1 1.64c.25.63.42 1.36.47 2.42.05 1.07.06 1.4.06 4.12s-.01 3.05-.06 4.12c-.05 1.06-.22 1.79-.47 2.42a4.9 4.9 0 0 1-1.1 1.64c-.5.52-1 .86-1.64 1.1-.63.25-1.36.42-2.42.47-1.07.05-1.4.06-4.12.06s-3.05-.01-4.12-.06c-1.06-.05-1.79-.22-2.42-.47a4.9 4.9 0 0 1-1.64-1.1c-.52-.5-1-1-1.1-1.64-.25-.63-.42-1.36-.47-2.42-.05-1.07-.06-1.4-.06-4.12s.01-3.05.06-4.12c.05-1.06.22-1.79.47-2.42.25-.65.59-1.13 1.1-1.64a4.9 4.9 0 0 1 1.64-1.1c.63-.25 1.36-.42 2.42-.47C8.95 2.01 9.28 2 12 2zm0 1.8c-2.67 0-3 .01-4.05.06-1 .05-1.5.21-1.89.36-.46.18-.82.42-1.18.78-.37.37-.6.72-.78 1.18-.15.38-.31.89-.36 1.89-.05 1.05-.06 1.38-.06 4.05s.01 3 .06 4.05c.05 1 .21 1.5.36 1.89.18.46.42.82.78 1.18.37.37.72.6 1.18.78.38.15.89.31 1.89.36 1.05.05 1.38.06 4.05.06s3-.01 4.05-.06c1-.05 1.5-.21-1.89-.36.46-.18.82-.42 1.18-.78.37-.37-.6-.72.78-1.18.15-.38.31.89.36-1.89.05-1.05.06-1.38.06-4.05s-.01-3-.06-4.05c-.05-1-.21-1.5-.36-1.89a3.02 3.02 0 0 0-.78-1.18c-.37-.37-.72-.6-1.18-.78-.38-.15-.89-.31-1.89-.36C15 3.81 14.67 3.8 12 3.8zm0 3.35c-2.42 0-4.38 1.96-4.38 4.38s1.96 4.38 4.38 4.38 4.38-1.96 4.38-4.38-1.96-4.38-4.38-4.38zm0 7.02c-1.46 0-2.65-1.18-2.65-2.65s1.18-2.65 2.65-2.65 2.65 1.18 2.65 2.65-1.18 2.65-2.65 2.65zm4.9-7.38c0 .6-.48 1.08-1.08 1.08s-1.08-.48-1.08-1.08.48-1.08 1.08-1.08 1.08.48 1.08 1.08z" fill="url(#ig-grad)"/></g>,
        linkedin: <path fill="#0A66C2" d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
    };
    return (
        <svg className="w-5 h-5" role="img" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            {icons[platform]}
        </svg>
    );
};

export const Login: React.FC<LoginProps> = ({ t }) => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const { login, signup, authError, isLoading, continueAsGuest } = useContext(UserContext);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isLoading) return;

        if (isSignUp) {
            if (username && email && password) {
                signup(username, email, password);
            }
        } else {
            if (email && password) {
                login(email, password);
            }
        }
    };

    const toggleForm = () => {
        setIsSignUp(!isSignUp);
    };
    
    const inputStyles = "block w-full px-4 py-3 bg-gray-50 border-b-2 border-gray-200 focus:outline-none focus:ring-0 focus:border-primary transition-colors text-sm";
    
    const socialPlatforms = ['google', 'facebook', 'whatsapp', 'tiktok', 'instagram', 'linkedin'] as const;

    return (
        <div className="min-h-screen flex items-center justify-center font-sans p-4 md:p-8 bg-background">
            <div className="container mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center animate-fade-in-up">
                    {/* Left Column: Welcome Content */}
                    <div className="space-y-8">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-primary font-sans leading-tight">{t('login.title')}</h2>
                        <p className="text-lg text-text-light font-serif">{t('login.description')}</p>
                        <p className="text-md text-text-light font-serif mt-4">{t('login.gateway')}</p>
                        
                        <div className="relative mt-8 p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
                            <div className="absolute top-4 left-4 text-6xl text-yellow-100 font-serif opacity-75 z-0">“</div>
                            <div className="relative z-10">
                                <h3 className="font-bold text-primary font-sans">{t('login.creedTitle')}</h3>
                                <p className="mt-2 text-md text-text-main font-serif italic">"{t('login.creed')}"</p>
                            </div>
                        </div>

                        <div className="mt-8">
                            <h3 className="font-bold text-primary font-sans">{t('login.goalTitle')}</h3>
                            <p className="mt-2 text-sm text-text-light leading-relaxed font-serif" dangerouslySetInnerHTML={{ __html: t('login.goal') }} />
                        </div>
                    </div>

                    {/* Right Column: Auth Form */}
                    <div className="w-full max-w-md mx-auto">
                        <div className="space-y-8 bg-white p-8 md:p-10 rounded-xl shadow-2xl border border-gray-100">
                            <div>
                                <h2 className="text-center text-3xl font-bold text-primary font-sans">
                                    {isSignUp ? "Créer un Compte" : "Se Connecter"}
                                </h2>
                            </div>
                            <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                                <div className="space-y-4">
                                    {isSignUp && (
                                        <div>
                                            <label htmlFor="username" className="sr-only">Nom d'utilisateur</label>
                                            <input
                                                id="username"
                                                name="username"
                                                type="text"
                                                autoComplete="username"
                                                required
                                                className={inputStyles}
                                                placeholder="Nom d'utilisateur"
                                                value={username}
                                                onChange={(e) => setUsername(e.target.value)}
                                            />
                                        </div>
                                    )}
                                    <div>
                                        <label htmlFor="email-address" className="sr-only">Adresse e-mail</label>
                                        <input
                                            id="email-address"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            required
                                            className={inputStyles}
                                            placeholder="Adresse e-mail"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="password" className="sr-only">Mot de passe</label>
                                        <input
                                            id="password"
                                            name="password"
                                            type="password"
                                            autoComplete="current-password"
                                            required
                                            className={inputStyles}
                                            placeholder="Mot de passe"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                    </div>
                                </div>

                                {authError && (
                                    <p className="text-sm text-center text-accent">{authError}</p>
                                )}

                                <div>
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-lg text-white bg-primary hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary transition-all duration-300 shadow-md hover:shadow-lg disabled:bg-gray-400 disabled:shadow-none"
                                    >
                                        {isLoading ? 'Chargement...' : (isSignUp ? "S'inscrire" : t('login.button'))}
                                    </button>
                                </div>

                                <div className="text-sm text-center">
                                    <button type="button" onClick={toggleForm} className="font-medium text-primary hover:text-green-800 transition-colors">
                                    {isSignUp ? "Vous avez déjà un compte ? Connectez-vous" : "Pas de compte ? Inscrivez-vous"}
                                    </button>
                                </div>
                                <div className="relative flex pt-2 items-center">
                                    <div className="flex-grow border-t border-gray-200"></div>
                                    <span className="flex-shrink mx-4 text-gray-400 text-xs">Ou</span>
                                    <div className="flex-grow border-t border-gray-200"></div>
                                </div>
                                <div>
                                    <button
                                        type="button"
                                        onClick={continueAsGuest}
                                        className="w-full text-center font-medium text-primary hover:text-green-800 transition-colors text-sm"
                                    >
                                        {t('login.continueAsGuest')}
                                    </button>
                                </div>
                                
                                <div className="relative flex pt-2 items-center">
                                    <div className="flex-grow border-t border-gray-200"></div>
                                    <span className="flex-shrink mx-4 text-gray-400 text-xs">Ou continuer avec</span>
                                    <div className="flex-grow border-t border-gray-200"></div>
                                </div>

                                <div className="grid grid-cols-6 gap-2">
                                    {socialPlatforms.map(platform => (
                                         <button
                                            key={platform}
                                            type="button"
                                            onClick={() => alert(`Login with ${platform.charAt(0).toUpperCase() + platform.slice(1)} is not implemented in this demonstration.`)}
                                            aria-label={`Continue with ${platform}`}
                                            className="inline-flex justify-center items-center p-3 border border-gray-300 rounded-md shadow-sm bg-white text-gray-500 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary"
                                        >
                                            <SocialIcon platform={platform} />
                                        </button>
                                    ))}
                                </div>

                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <footer className="absolute bottom-0 left-0 right-0 text-center p-4 text-xs text-gray-500">
                © 2024 SENEGEL Excellence - The Path of the New Generation
            </footer>
        </div>
    );
};