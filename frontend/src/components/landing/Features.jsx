import { ShieldAlert, Activity, CheckCircle } from 'lucide-react';

const Features = () => {
    const features = [
        { icon: Activity, title: 'Real-time Analysis', desc: 'Sub-millisecond processing powered by C++17 engine.' },
        { icon: ShieldAlert, title: 'Adaptive Rules', desc: 'Dynamic rule-base that adapts to new threat vectors.' },
        { icon: CheckCircle, title: 'Easy Integration', desc: 'REST APIs and WebSocket streams for easy integration.' }
    ];

    return (
        <section className="py-20 bg-gray-800">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-center text-white mb-12">Core Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((f, i) => (
                        <div key={i} className="p-6 bg-gray-900 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors duration-200 text-center">
                            <f.icon className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-white mb-2">{f.title}</h3>
                            <p className="text-gray-400">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
