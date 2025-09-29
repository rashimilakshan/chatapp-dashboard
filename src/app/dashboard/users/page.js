'use client';

import { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { users } from '@/data/dummy';
import { FaUserCircle } from 'react-icons/fa';

export default function UsersPage() {
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const rowsPerPage = 5;

    const filteredUsers = useMemo(() => {
        return users.filter((u) =>
            u.name.toLowerCase().includes(search.toLowerCase())
        );
    }, [search]);

    const totalPages = Math.ceil(filteredUsers.length / rowsPerPage);
    const paginatedUsers = filteredUsers.slice(
        (page - 1) * rowsPerPage,
        page * rowsPerPage
    );

    const getRandomColor = (index) => {
        const colors = ['bg-pink-100 text-pink-800', 'bg-blue-100 text-blue-800', 'bg-green-100 text-green-800', 'bg-purple-100 text-purple-800', 'bg-yellow-100 text-yellow-800'];
        return colors[index % colors.length];
    };

    return (
        <DashboardLayout>
            <div className="p-6 md:p-10 w-full">
                <h1 className="text-3xl font-bold text-slate-900 mb-6">Users</h1>
                
                <div className="mb-6">
                    <input
                        type="text"
                        placeholder="Search by name..."
                        value={search}
                        onChange={(e) => { setPage(1); setSearch(e.target.value); }}
                        className="w-full md:w-1/3 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                <div className="overflow-x-auto bg-white border border-slate-200 rounded-lg shadow-md">
                    <table className="w-full text-sm text-left text-slate-600">
                        <thead className="bg-gradient-to-r from-blue-100 to-blue-200 text-slate-700 text-sm uppercase">
                            <tr>
                                <th className="px-4 py-3">Profile</th>
                                <th className="px-4 py-3">Name</th>
                                <th className="px-4 py-3">Phone</th>
                                <th className="px-4 py-3">Age</th>
                                <th className="px-4 py-3">Country</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedUsers.map((user, index) => {
                                const Icon = user.profileIcon || FaUserCircle;
                                return (
                                    <tr key={user.id} className={`border-t hover:bg-slate-50 ${index % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
                                        <td className="px-4 py-3">
                                            <div className={"w-10 h-10 rounded-full flex items-center justify-center "}>
                                                <Icon className="w-8 h-8  text-black" />
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 font-medium text-slate-900">{user.name}</td>
                                        <td className="px-4 py-3">{user.phone}</td>
                                        <td className="px-4 py-3">
                                            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getRandomColor(index)}`}>
                                                {user.age} yrs
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getRandomColor(index + 1)}`}>
                                                {user.country}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                            {paginatedUsers.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-4 py-6 text-center text-slate-500">
                                        No users found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                    <button
                        onClick={() => setPage((p) => Math.max(p - 1, 1))}
                        disabled={page === 1}
                        className="px-4 py-2 rounded-md border border-slate-300 text-slate-700 disabled:opacity-50 hover:bg-slate-100 transition"
                    >
                        Previous
                    </button>
                    <span className="text-slate-700 font-medium">
                        Page {page} of {totalPages}
                    </span>
                    <button
                        onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                        disabled={page === totalPages}
                        className="px-4 py-2 rounded-md border border-slate-300 text-slate-700 disabled:opacity-50 hover:bg-slate-100 transition"
                    >
                        Next
                    </button>
                </div>
            </div>
        </DashboardLayout>
    );
}
