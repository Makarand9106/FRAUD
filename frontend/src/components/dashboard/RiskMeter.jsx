import { Card } from '../common/Card';

const RiskMeter = ({ score }) => {
    const getScoreColor = (s) => {
        if (s >= 80) return 'text-red-500';
        if (s >= 50) return 'text-yellow-500';
        return 'text-green-500';
    };

    return (
        <Card className="p-4 flex flex-col items-center justify-center">
            <h3 className="text-gray-400 mb-2">Overall System Risk</h3>
            <div className={`text-5xl font-bold ${getScoreColor(score)}`}>
                {score}
            </div>
            <p className="text-xs text-gray-500 mt-2">/ 100</p>
        </Card>
    );
};

export default RiskMeter;
