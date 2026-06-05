export const Badge = ({ children, color = 'gray' }) => {
    const colors = {
        gray: 'bg-gray-700 text-gray-300',
        red: 'bg-red-500/20 text-red-500',
        green: 'bg-green-500/20 text-green-500',
        yellow: 'bg-yellow-500/20 text-yellow-500',
        blue: 'bg-blue-500/20 text-blue-500'
    };
    
    return (
        <span className={`px-2 py-1 text-xs rounded-full font-semibold ${colors[color]}`}>
            {children}
        </span>
    );
};
