import { Link } from 'react-router-dom';

const Sidebar = () => (
    <aside className="w-64 bg-gray-800 p-4 h-full border-r border-gray-700">
        <h1 className="text-xl font-bold text-blue-400 mb-8">AI Fraud Guard</h1>
        <nav className="space-y-4">
            <Link to="/dashboard" className="block px-4 py-2 rounded hover:bg-gray-700">Overview</Link>
            <Link to="/dashboard/transactions" className="block px-4 py-2 rounded hover:bg-gray-700">Transactions</Link>
            <Link to="/dashboard/alerts" className="block px-4 py-2 rounded hover:bg-gray-700">Fraud Alerts</Link>
        </nav>
    </aside>
);

export default Sidebar;
