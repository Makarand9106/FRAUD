import { useState, useEffect } from 'react';
import { getAlerts } from '../services/fraudService';

export const useFraudAlerts = () => {
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getAlerts().then(data => {
            setAlerts(data.data || []);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    return { alerts, loading };
};
