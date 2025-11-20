import React, { createContext, ReactNode, useState, useEffect, useCallback } from 'react';
import { useUserActivity } from '../hooks/useUserActivity';
import { UserProfile, UserActivity, BadgeId, ActivityType, Module, ALL_MODULES } from '../types';

const USER_DB_KEY = 'senegelExcellenceUsers';
const USER_SESSION_KEY = 'senegelExcellenceSession';
const USER_VISIBLE_MODULES_KEY = 'senegelExcellenceVisibleModules';

interface UserContextType {
    user: UserProfile | null;
    isGuest: boolean;
    isLoggedIn: boolean;
    isLoading: boolean;
    authError: string | null;
    login: (email: string, password: string) => Promise<void>;
    signup: (username: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    continueAsGuest: () => void;
    updateProfile: (profileData: Partial<Pick<UserProfile, 'username' | 'avatarUrl'>>) => void;
    
    activities: UserActivity[];
    civicScore: number;
    streakCount: number;
    earnedBadges: Set<BadgeId>;
    logActivity: (type: ActivityType, description: string) => void;
    
    visibleModules: Set<Module>;
    updateVisibleModules: (modules: Set<Module>) => void;
}

const GUEST_MODULES: Set<Module> = new Set([
    'dashboard', 'transparency', 'citizenship', 'civic_education', 
    'manifesto', 'lseg', 'coya', 'vep'
]);

const defaultState: UserContextType = {
    user: null,
    isGuest: false,
    isLoggedIn: false,
    isLoading: true,
    authError: null,
    login: async () => {},
    signup: async () => {},
    logout: () => {},
    continueAsGuest: () => {},
    updateProfile: () => {},
    activities: [],
    civicScore: 0,
    streakCount: 0,
    earnedBadges: new Set(),
    logActivity: () => {},
    visibleModules: new Set(ALL_MODULES),
    updateVisibleModules: () => {},
};

export const UserContext = createContext<UserContextType>(defaultState);

export const UserProvider: React.FC<{children: ReactNode}> = ({ children }) => {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [isGuest, setIsGuest] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [authError, setAuthError] = useState<string | null>(null);
    const { activities, civicScore, earnedBadges, streakCount, logActivity } = useUserActivity();

    const [visibleModules, setVisibleModules] = useState<Set<Module>>(() => {
        try {
            const stored = localStorage.getItem(USER_VISIBLE_MODULES_KEY);
            return stored ? new Set(JSON.parse(stored)) : new Set(ALL_MODULES);
        } catch {
            return new Set(ALL_MODULES);
        }
    });

    useEffect(() => {
        try {
            const session = localStorage.getItem(USER_SESSION_KEY);
            if (session) {
                setUser(JSON.parse(session));
            }
        } catch (error) {
            console.error("Failed to parse user session from localStorage", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getUsers = (): UserProfile[] => {
        try {
            return JSON.parse(localStorage.getItem(USER_DB_KEY) || '[]');
        } catch {
            return [];
        }
    };

    const saveUsers = (users: UserProfile[]) => {
        localStorage.setItem(USER_DB_KEY, JSON.stringify(users));
    };

    const login = useCallback(async (email: string, password: string) => {
        setAuthError(null);
        setIsLoading(true);
        const users = getUsers();
        const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

        // In a real app, password would be hashed and compared. Here it's plain text.
        if (foundUser) {
            setUser(foundUser);
            setIsGuest(false);
            localStorage.setItem(USER_SESSION_KEY, JSON.stringify(foundUser));
        } else {
            setAuthError("Les informations d'identification sont incorrectes.");
        }
        setIsLoading(false);
    }, []);

    const signup = useCallback(async (username: string, email: string, password: string) => {
        setAuthError(null);
        setIsLoading(true);
        const users = getUsers();
        if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
            setAuthError("Un compte avec cet e-mail existe déjà.");
            setIsLoading(false);
            return;
        }

        const newUser: UserProfile = {
            id: `user-${Date.now()}`,
            email,
            username,
            avatarUrl: `https://picsum.photos/seed/${username}/100/100`,
        };
        
        saveUsers([...users, newUser]);
        setUser(newUser);
        setIsGuest(false);
        localStorage.setItem(USER_SESSION_KEY, JSON.stringify(newUser));
        setIsLoading(false);
    }, []);

    const logout = useCallback(() => {
        setUser(null);
        setIsGuest(false);
        localStorage.removeItem(USER_SESSION_KEY);
    }, []);

    const continueAsGuest = useCallback(() => {
        setUser(null);
        setIsGuest(true);
        localStorage.removeItem(USER_SESSION_KEY);
    }, []);

    const updateProfile = useCallback((profileData: Partial<Pick<UserProfile, 'username' | 'avatarUrl'>>) => {
        if (!user) return;

        const updatedUser = { ...user, ...profileData };
        setUser(updatedUser);
        localStorage.setItem(USER_SESSION_KEY, JSON.stringify(updatedUser));

        const users = getUsers();
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex > -1) {
            users[userIndex] = updatedUser;
            saveUsers(users);
        }
    }, [user]);
    
    const updateVisibleModules = useCallback((newModules: Set<Module>) => {
        if (!newModules.has('dashboard')) newModules.add('dashboard');
        setVisibleModules(newModules);
        localStorage.setItem(USER_VISIBLE_MODULES_KEY, JSON.stringify(Array.from(newModules)));
    }, []);

    const value = {
        user,
        isGuest,
        isLoggedIn: !!user,
        isLoading,
        authError,
        login,
        signup,
        logout,
        continueAsGuest,
        updateProfile,
        activities,
        civicScore,
        streakCount,
        earnedBadges,
        logActivity,
        visibleModules: isGuest ? GUEST_MODULES : visibleModules,
        updateVisibleModules,
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
};