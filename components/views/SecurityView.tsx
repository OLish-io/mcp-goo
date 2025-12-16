import React from 'react';
import { MOCK_USERS } from '../../constants';
import { User } from '../../types';

export const SecurityView: React.FC = () => {
    return (
        <div className="p-6 h-full overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-main">User Management</h1>
                <button className="px-4 py-2 bg-accent text-accent-fg rounded-md hover:bg-accent-hover transition-colors">
                    Add User
                </button>
            </div>
            <div className="bg-surface/50 border border-surface-border rounded-lg overflow-hidden">
                <table className="w-full text-sm text-left text-surface-muted">
                    <thead className="text-xs text-main uppercase bg-surface-hover">
                        <tr>
                            <th scope="col" className="px-6 py-3">Username</th>
                            <th scope="col" className="px-6 py-3">Email</th>
                            <th scope="col" className="px-6 py-3">Role</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3">Last Login</th>
                            <th scope="col" className="px-6 py-3">
                                <span className="sr-only">Actions</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_USERS.map((user: User) => (
                            <tr key={user.id} className="border-b border-surface-border hover:bg-surface">
                                <th scope="row" className="px-6 py-4 font-medium text-main whitespace-nowrap">
                                    {user.username}
                                </th>
                                <td className="px-6 py-4">{user.email}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 text-xs rounded-full ${
                                        user.role === 'Admin' ? 'bg-red-900/50 text-red-300' :
                                        user.role === 'Developer' ? 'bg-sky-900/50 text-sky-300' :
                                        'bg-surface-hover text-surface-muted'
                                    }`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center">
                                        <div className={`h-2.5 w-2.5 rounded-full mr-2 ${user.status === 'Active' ? 'bg-green-500' : 'bg-surface-muted'}`}></div>
                                        {user.status}
                                    </div>
                                </td>
                                <td className="px-6 py-4">{new Date(user.lastLogin).toLocaleString()}</td>
                                <td className="px-6 py-4 text-right">
                                    <a href="#" className="font-medium text-accent hover:underline">Edit</a>
                                    <a href="#" className="font-medium text-red-500 hover:underline ml-4">Delete</a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};