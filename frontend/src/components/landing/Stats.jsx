const Stats = () => (
    <section className="py-16 bg-blue-600 text-white text-center">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
                <h3 className="text-4xl font-bold mb-2">99.9%</h3>
                <p className="text-blue-200">Accuracy Rate</p>
            </div>
            <div>
                <h3 className="text-4xl font-bold mb-2">&lt; 1ms</h3>
                <p className="text-blue-200">Processing Time</p>
            </div>
            <div>
                <h3 className="text-4xl font-bold mb-2">10k+</h3>
                <p className="text-blue-200">Tx/Second Supported</p>
            </div>
        </div>
    </section>
);

export default Stats;
