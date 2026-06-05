import { useState, useEffect } from 'react';
import { getCurrentUser } from '../services/authService';

export const useAuth = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getCurrentUser().then(userData => {
            setUser(userData);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    return { user, loading };
};
