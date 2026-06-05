import { useEffect, useState } from 'react';
import { useSocket } from '../../contexts/SocketContext';
import { Activity, ShieldAlert, CheckCircle } from 'lucide-react';
import axios from 'axios';

const Overview = () => {
  const socket = useSocket();
  const [stats, setStats] = useState({ total: 0, flagged: 0, blocked: 0 });
  const [liveTransactions, setLiveTransactions] = useState([]);

  useEffect(() => {
    // Fetch initial transactions
    const fetchTransactions = async () => {
      try {
        const res = await axios.get('http://localhost:5001/api/v1/transactions');
        setLiveTransactions(res.data.data.slice(0, 10)); // keep last 10
        // simple stats calculation
        let t = res.data.data.length, f = 0, b = 0;
        res.data.data.forEach(txn => {
          if (txn.status === 'flagged') f++;
          if (txn.status === 'blocked') b++;
        });
        setStats({ total: t, flagged: f, blocked: b });
      } catch (err) {
        console.error(err);
      }
    };
    fetchTransactions();
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.on('transaction:new', (txn) => {
      setLiveTransactions(prev => [txn, ...prev].slice(0, 10));
      setStats(prev => ({ ...prev, total: prev.total + 1 }));
      if (txn.status === 'flagged') setStats(prev => ({ ...prev, flagged: prev.flagged + 1 }));
      if (txn.status === 'blocked') setStats(prev => ({ ...prev, blocked: prev.blocked + 1 }));
    });

    return () => {
      socket.off('transaction:new');
    };
  }, [socket]);

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 flex items-center justify-between">
          <div>
            <p className="text-gray-400">Total Transactions</p>
            <p className="text-2xl font-bold">{stats.total}</p>
          </div>
          <Activity className="text-blue-500 w-10 h-10" />
        </div>
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 flex items-center justify-between">
          <div>
            <p className="text-gray-400">Flagged</p>
            <p className="text-2xl font-bold text-yellow-500">{stats.flagged}</p>
          </div>
          <ShieldAlert className="text-yellow-500 w-10 h-10" />
        </div>
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 flex items-center justify-between">
          <div>
            <p className="text-gray-400">Blocked</p>
            <p className="text-2xl font-bold text-red-500">{stats.blocked}</p>
          </div>
          <CheckCircle className="text-red-500 w-10 h-10" />
        </div>
      </div>

      {/* Live Feed */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">Live Transaction Feed</h3>
        <div className="space-y-4">
          {liveTransactions.map((txn) => (
            <div key={txn._id} className="flex justify-between items-center bg-gray-900 p-4 rounded border-l-4 border-blue-500 hover:bg-gray-700 transition">
              <div>
                <p className="font-bold">TXN: {txn.transactionId}</p>
                <p className="text-sm text-gray-400">{txn.amount} {txn.currency} - {txn.merchantCategory}</p>
              </div>
              <div className="text-right">
                <span className={`px-2 py-1 rounded text-xs font-semibold 
                  ${txn.status === 'blocked' ? 'bg-red-500/20 text-red-500' : 
                    txn.status === 'flagged' ? 'bg-yellow-500/20 text-yellow-500' : 
                    'bg-green-500/20 text-green-500'}`}>
                  {txn.status.toUpperCase()}
                </span>
                <p className="text-xs text-gray-500 mt-1">Score: {txn.riskScore}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Overview;
