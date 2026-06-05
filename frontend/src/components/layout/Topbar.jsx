const Topbar = () => (
    <header className="bg-gray-800 p-4 shadow-md flex justify-between items-center border-b border-gray-700">
        <h2 className="text-lg font-semibold text-white">Dashboard</h2>
        <div>
            <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white">User Profile</button>
        </div>
    </header>
);

export default Topbar;
