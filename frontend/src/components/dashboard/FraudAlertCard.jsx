import { Card } from '../common/Card';
import { Badge } from '../common/Badge';

const FraudAlertCard = ({ alert }) => (
    <Card className="p-4 border-l-4 border-red-500">
        <div className="flex justify-between items-start">
            <div>
                <h4 className="font-semibold text-white">Alert #{alert._id.slice(-6)}</h4>
                <p className="text-sm text-gray-400">Score: {alert.riskScore}</p>
            </div>
            <Badge color="red">{alert.severity}</Badge>
        </div>
        <div className="mt-4">
            <p className="text-sm text-gray-300">Rules Triggered:</p>
            <div className="flex flex-wrap gap-2 mt-1">
                {alert.fraudEngineResponse?.triggeredRules?.map(r => (
                    <span key={r} className="text-xs bg-gray-700 px-2 py-1 rounded">{r}</span>
                ))}
            </div>
        </div>
    </Card>
);

export default FraudAlertCard;
