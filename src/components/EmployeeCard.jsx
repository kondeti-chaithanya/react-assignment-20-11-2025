import React from 'react';


export default function EmployeeCard({ user, onSelect }) {
    // uses props: user object, and onSelect callback
    return (
        <div className="card" onClick={() => onSelect && onSelect(user)}>
            <div className="card-header">
                <div className="avatar">{user.name.split(' ').map(n => n[0]).slice(0, 2).join('')}</div>
                <div>
                    <h3 className="name">{user.name}</h3>
                    <p className="email">{user.email}</p>
                </div>
            </div>
            <div className="card-body">
                <p><strong>Role:</strong> {user.role}</p>
                <p><strong>Dept:</strong> {user.dept}</p>
            </div>
        </div>
    );
}