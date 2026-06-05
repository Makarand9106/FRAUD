import { Outlet, Link } from 'react-router-dom';

const DashboardLayout = () => {
  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 p-4">
        <h1 className="text-xl font-bold text-blue-400 mb-8">AI Fraud Guard</h1>
        <nav className="space-y-4">
          <Link to="/dashboard" className="block px-4 py-2 rounded hover:bg-gray-700">Overview</Link>
          <Link to="/dashboard/transactions" className="block px-4 py-2 rounded hover:bg-gray-700">Transactions</Link>
          <Link to="/dashboard/alerts" className="block px-4 py-2 rounded hover:bg-gray-700">Fraud Alerts</Link>
        </nav>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-gray-800 p-4 shadow-md flex justify-between items-center">
          <h2 className="text-lg font-semibold">Dashboard</h2>
          <div>
            <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded">Simulate Transaction</button>
          </div>
        </header>
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
