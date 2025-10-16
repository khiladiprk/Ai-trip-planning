import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
	id: string;
	email: string;
	name: string;
	avatarUrl?: string;
}

interface AuthContextType {
	user: User | null;
	login: (email: string, password: string) => Promise<void>;
	signup: (email: string, password: string, name: string) => Promise<void>;
	logout: () => void;
	isLoading: boolean;
	updateProfile: (updates: Partial<Pick<User, 'email' | 'name' | 'avatarUrl'>>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
	const context = useContext(AuthContext);
	if (context === undefined) {
		throw new Error('useAuth must be used within an AuthProvider');
	}
	return context;
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [user, setUser] = useState<User | null>(() => {
		const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
		if (!isAuthenticated) return null;
		const savedUser = localStorage.getItem('user');
		return savedUser ? JSON.parse(savedUser) : null;
	});
	const [isLoading, setIsLoading] = useState(false);

	const login = async (email: string, password: string) => {
		setIsLoading(true);
		try {
			const res = await fetch('/api/auth/login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email, password })
			});
			if (!res.ok) {
				const err = await res.json().catch(() => ({}));
				throw new Error(err.error || 'Login failed');
			}
			const data = await res.json();
			setUser(data);
			localStorage.setItem('user', JSON.stringify(data));
			localStorage.setItem('isAuthenticated', 'true');
		} finally {
			setIsLoading(false);
		}
	};

	const signup = async (email: string, password: string, name: string) => {
		setIsLoading(true);
		try {
			const res = await fetch('/api/auth/signup', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email, password, name })
			});
			if (!res.ok) {
				const err = await res.json().catch(() => ({}));
				throw new Error(err.error || 'Signup failed');
			}
			const data = await res.json();
			setUser(data);
			localStorage.setItem('user', JSON.stringify(data));
			localStorage.setItem('isAuthenticated', 'true');
		} finally {
			setIsLoading(false);
		}
	};

	const logout = () => {
		setUser(null);
		localStorage.removeItem('user');
		localStorage.removeItem('isAuthenticated');
	};

	const updateProfile = (updates: Partial<Pick<User, 'email' | 'name' | 'avatarUrl'>>) => {
		setUser(prev => {
			if (!prev) return prev;
			const next: User = { ...prev, ...updates };
			localStorage.setItem('user', JSON.stringify(next));
			return next;
		});
	};

	return (
		<AuthContext.Provider value={{ user, login, signup, logout, isLoading, updateProfile }}>
			{children}
		</AuthContext.Provider>
	);
};