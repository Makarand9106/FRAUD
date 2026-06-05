import { Link } from 'react-router-dom';

const Navbar = () => (
    <nav className="bg-gray-900 p-4 flex justify-between items-center border-b border-gray-800">
        <Link to="/" className="text-2xl font-bold text-blue-500">FraudGuard AI</Link>
        <div className="space-x-4">
            <Link to="/login" className="text-gray-300 hover:text-white">Login</Link>
            <Link to="/dashboard" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Dashboard</Link>
        </div>
    </nav>
);

export default Navbar;
