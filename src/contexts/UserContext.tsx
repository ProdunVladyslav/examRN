import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import axios from 'axios';
import { RandomUser } from '../types/user';
import { getUsers } from '../api/users';

interface RandomUserContextType {
    users: RandomUser[];
    filteredUsers: RandomUser[];
    selectedUser: RandomUser | null;
    isLoading: boolean;
    error: string | null;
    nameFilter: string;
    totalItems: number | null;
    fetchUsers: () => Promise<void>;
    setSelectedUser: (user: RandomUser | null) => void;
    setNameFilter: (name: string) => void;
}

const RandomUserCtx = createContext<RandomUserContextType | undefined>(undefined);

export const RandomUserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [users, setUsers] = useState<RandomUser[]>([]);
    const [selectedUser, setSelectedUser] = useState<RandomUser | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [nameFilter, setNameFilter] = useState('');
    const [totalItems, setTotalItems] = useState<number | null>(null);

    const fetchUsers = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await getUsers();
            setUsers(data.results);
            setTotalItems(data.info.results);
        } catch (err) {
            if (axios.isAxiosError(err)) {
                console.error('Axios error:', err.response?.data || err.message);
            } else {
                console.error('Unexpected error:', err);
            }
            setError('Failed to load users. Check your internet connection.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    const filteredUsers = useMemo(() => {
        const q = nameFilter.toLowerCase();
        if (!q) return users;
        return users.filter(u =>
            u.name.first.toLowerCase().includes(q) ||
            u.name.last.toLowerCase().includes(q) ||
            u.email.toLowerCase().includes(q) ||
            u.location.city.toLowerCase().includes(q) ||
            u.location.country.toLowerCase().includes(q)
        );
    }, [nameFilter, users]);

    return (
        <RandomUserCtx.Provider value={{
            users,
            filteredUsers,
            selectedUser,
            isLoading,
            error,
            nameFilter,
            totalItems,
            fetchUsers,
            setSelectedUser,
            setNameFilter,
        }}>
            {children}
        </RandomUserCtx.Provider>
    );
};

export const useRandomUserContext = () => {
    const ctx = useContext(RandomUserCtx);
    if (!ctx) throw new Error('useRandomUserContext must be used inside RandomUserProvider');
    return ctx;
};