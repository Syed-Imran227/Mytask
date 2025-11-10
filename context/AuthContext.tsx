
import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
    isAuthenticated: boolean;
    user: User | null;
    login: (email: string, pass: string) => Promise<void>;
    logout: () => void;
    signup: (name: string, email: string, pass: string) => Promise<void>;
    updateProfile: (name: string, email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user data storage
const MOCK_USERS_KEY = 'mock_users';
const CURRENT_USER_KEY = 'current_user';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        // Initialize mock users if not present
        if (!localStorage.getItem(MOCK_USERS_KEY)) {
            localStorage.setItem(MOCK_USERS_KEY, JSON.stringify([]));
        }
        
        // Check for a logged-in user on component mount
        const storedUser = localStorage.getItem(CURRENT_USER_KEY);
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = async (email: string, pass: string): Promise<void> => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const users: User[] = JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '[]');
                const foundUser = users.find(u => u.email === email);
                // NOTE: In a real app, password would be hashed and checked on the backend.
                if (foundUser) {
                    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(foundUser));
                    setUser(foundUser);
                    resolve();
                } else {
                    reject(new Error('Invalid email or password'));
                }
            }, 500);
        });
    };

    const signup = async (name: string, email: string, pass: string): Promise<void> => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const users: User[] = JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '[]');
                if (users.some(u => u.email === email)) {
                    reject(new Error('User with this email already exists'));
                    return;
                }
                const newUser: User = { id: Date.now().toString(), name, email };
                // NOTE: Password would be hashed and stored on the backend.
                users.push(newUser);
                localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
                localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
                setUser(newUser);
                resolve();
            }, 500);
        });
    };

    const updateProfile = async (name: string, email: string): Promise<void> => {
         if (!user) {
            throw new Error("No user to update");
        }
        return new Promise((resolve, reject) => {
             setTimeout(() => {
                const updatedUser = { ...user, name, email };
                // Update in mock users list
                let users: User[] = JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '[]');
                users = users.map(u => u.id === user.id ? updatedUser : u);
                localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));

                // Update current user
                localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));
                setUser(updatedUser);
                resolve();
            }, 500);
        });
    }

    const logout = () => {
        localStorage.removeItem(CURRENT_USER_KEY);
        setUser(null);
    };

    const isAuthenticated = !!user;

    return (
        <AuthContext.Provider value={{ isAuthenticated, user, login, logout, signup, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
