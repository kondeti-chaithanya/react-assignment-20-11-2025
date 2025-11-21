import React from 'react';
import EmployeeCard from './EmployeeCard';


export default function EmployeeGrid({ data, onSelect }) {
    // Receives data via props and maps to cards
    if (!data || data.length === 0) return <p className="empty">No users to show</p>;


    return (
        <div className="grid">
            {data.map(user => (
                <EmployeeCard key={user.id} user={user} onSelect={onSelect} />
            ))}
        </div>
    );
}