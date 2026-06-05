export const Card = ({ children, className = '' }) => (
    <div className={`bg-gray-800 rounded-xl shadow-lg border border-gray-700 overflow-hidden ${className}`}>
        {children}
    </div>
);
