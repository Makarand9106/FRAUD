
const Landing = () => {
    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
            <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 mb-6 text-center">
                AI-Powered Banking Fraud Detection
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl text-center mb-10">
                Real-time fraud detection engine powered by C++17, analyzing transactions in milliseconds with an advanced rule engine and predictive models.
            </p>
            <div className="flex space-x-4">
                <a href="/dashboard" className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-700 font-semibold transition">
                    Go to Dashboard
                </a>
            </div>
        </div>
    );
};

export default Landing;
