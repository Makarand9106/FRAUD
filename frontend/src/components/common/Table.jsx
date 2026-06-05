export const Table = ({ headers, children }) => (
    <div className="overflow-x-auto w-full">
        <table className="w-full text-left border-collapse">
            <thead>
                <tr className="border-b border-gray-700 text-gray-400">
                    {headers.map((h, i) => <th key={i} className="py-3 px-4">{h}</th>)}
                </tr>
            </thead>
            <tbody className="text-gray-200">
                {children}
            </tbody>
        </table>
    </div>
);
