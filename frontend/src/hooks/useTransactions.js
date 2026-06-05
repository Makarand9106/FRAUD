import { useState, useEffect } from 'react';
import { getTransactions } from '../services/transactionService';

export const useTransactions = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getTransactions().then(data => {
            setTransactions(data.data || []);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    return { transactions, loading };
};
