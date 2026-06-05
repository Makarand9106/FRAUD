const HowItWorks = () => (
    <section className="py-20 bg-gray-900 text-center">
        <h2 className="text-3xl font-bold text-white mb-12">How It Works</h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 text-gray-400">
            <div className="p-6">1. Incoming Transaction</div>
            <div className="text-2xl">&rarr;</div>
            <div className="p-6">2. Node.js API Gateway</div>
            <div className="text-2xl">&rarr;</div>
            <div className="p-6 font-bold text-blue-400">3. C++ Fraud Engine</div>
            <div className="text-2xl">&rarr;</div>
            <div className="p-6">4. Risk Score & Action</div>
        </div>
    </section>
);

export default HowItWorks;
