import { useTransactions } from '../../hooks/useTransactions';
import { Table } from '../../components/common/Table';
import { Badge } from '../../components/common/Badge';

const Transactions = () => {
    const { transactions, loading } = useTransactions();

    if (loading) return <div className="text-white">Loading...</div>;

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-white">All Transactions</h2>
            <Table headers={['ID', 'Date', 'Amount', 'Status']}>
                {transactions.map(tx => (
                    <tr key={tx._id} className="border-b border-gray-800">
                        <td className="py-3 px-4">{tx.transactionId}</td>
                        <td className="py-3 px-4">{new Date(tx.processedAt).toLocaleString()}</td>
                        <td className="py-3 px-4">{tx.amount} {tx.currency}</td>
                        <td className="py-3 px-4">
                            <Badge color={tx.status === 'blocked' ? 'red' : 'green'}>{tx.status}</Badge>
                        </td>
                    </tr>
                ))}
            </Table>
        </div>
    );
};

export default Transactions;
