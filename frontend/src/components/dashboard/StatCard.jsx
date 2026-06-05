import { Card } from '../common/Card';

const StatCard = ({ title, value, icon: Icon, color = 'blue' }) => {
    const colorMap = {
        blue: 'text-blue-500 bg-blue-500/10',
        red: 'text-red-500 bg-red-500/10',
        green: 'text-green-500 bg-green-500/10',
        yellow: 'text-yellow-500 bg-yellow-500/10'
    };

    return (
        <Card className="p-6">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-400 text-sm">{title}</p>
                    <h3 className="text-3xl font-bold text-white mt-2">{value}</h3>
                </div>
                {Icon && (
                    <div className={`p-3 rounded-xl ${colorMap[color]}`}>
                        <Icon size={24} />
                    </div>
                )}
            </div>
        </Card>
    );
};

export default StatCard;
