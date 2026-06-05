import { useFraudAlerts } from '../../hooks/useFraudAlerts';
import FraudAlertCard from '../../components/dashboard/FraudAlertCard';

const FraudAlerts = () => {
    const { alerts, loading } = useFraudAlerts();

    if (loading) return <div className="text-white">Loading...</div>;

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-white">Fraud Alerts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {alerts.map(alert => (
                    <FraudAlertCard key={alert._id} alert={alert} />
                ))}
            </div>
            {alerts.length === 0 && <p className="text-gray-400">No alerts found.</p>}
        </div>
    );
};

export default FraudAlerts;
