import { Card } from '../common/Card';
import { Badge } from '../common/Badge';

const LiveTransactionFeed = ({ transactions }) => (
    <Card className="p-4">
        <h3 className="text-lg font-semibold mb-4 text-white">Live Transactions</h3>
        <div className="space-y-3 max-h-96 overflow-y-auto">
            {transactions.map(tx => (
                <div key={tx._id} className="p-3 bg-gray-700/50 rounded-lg flex justify-between items-center">
                    <div>
                        <p className="text-sm font-medium text-gray-200">{tx.transactionId}</p>
                        <p className="text-xs text-gray-400">{new Date(tx.processedAt).toLocaleTimeString()}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm font-bold text-white">{tx.amount} {tx.currency}</p>
                        <Badge color={tx.status === 'blocked' ? 'red' : tx.status === 'flagged' ? 'yellow' : 'green'}>
                            {tx.status}
                        </Badge>
                    </div>
                </div>
            ))}
            {transactions.length === 0 && <p className="text-gray-400 text-center py-4">No recent transactions</p>}
        </div>
    </Card>
);

export default LiveTransactionFeed;
