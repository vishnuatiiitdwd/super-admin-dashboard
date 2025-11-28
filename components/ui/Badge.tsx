import React from 'react';

export const Badge = ({ children, status }: { children: React.ReactNode, status: 'Active' | 'Idle' | 'Paid' | 'Due' }) => {
    const styles = {
        'Active': "bg-emerald-50 text-emerald-600 border-emerald-100",
        'Idle': "bg-yellow-50 text-yellow-600 border-yellow-100",
        'Paid': "bg-emerald-50 text-emerald-600 border-emerald-100",
        'Due': "bg-orange-50 text-orange-600 border-orange-100",
    };
    return <span className={`px-2 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>{children}</span>;
};

export default Badge;