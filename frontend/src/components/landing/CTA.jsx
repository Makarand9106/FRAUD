import { Link } from 'react-router-dom';

const CTA = () => (
    <section className="py-20 bg-gray-800 text-center">
        <h2 className="text-3xl font-bold text-white mb-6">Ready to secure your transactions?</h2>
        <Link to="/login" className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-lg font-bold text-white transition-colors duration-200 inline-block">
            Login to Dashboard
        </Link>
    </section>
);

export default CTA;
